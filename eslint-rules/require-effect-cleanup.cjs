/**
 * require-effect-cleanup - Flags `setTimeout`, `setInterval`, and
 * `addEventListener` calls inside the callback of `useEffect` /
 * `useLayoutEffect` when the callback does not return a cleanup function.
 *
 * React calls the returned function on unmount (and before the next run when
 * deps change). Without it, timers keep firing and listeners keep accumulating,
 * leaking memory and producing "tried to set state on an unmounted component"
 * crashes. StrictMode's double-invoke surfaces the leak in dev; in prod it
 * usually just degrades silently.
 *
 * The rule only inspects calls that execute synchronously when the effect runs
 * — calls inside nested function definitions (handlers being declared but not
 * yet called) are deliberately ignored. A `return ...` of any function-shaped
 * value at the top of the callback body is treated as cleanup; the rule does
 * not check that the cleanup actually clears the right handle.
 */

const EFFECT_HOOKS = new Set(["useEffect", "useLayoutEffect"]);
const TIMER_FUNCS = new Set(["setTimeout", "setInterval"]);

function isFunctionNode(node) {
  return (
    node &&
    (node.type === "FunctionDeclaration" ||
      node.type === "FunctionExpression" ||
      node.type === "ArrowFunctionExpression")
  );
}

const SKIP_KEYS = new Set(["parent", "loc", "range", "tokens", "comments"]);

function findSyncSubscriptions(body) {
  const found = [];
  const seen = new WeakSet();
  function visit(node) {
    if (!node || typeof node !== "object" || typeof node.type !== "string") {
      return;
    }
    if (seen.has(node)) return;
    seen.add(node);
    if (node.type === "CallExpression") {
      const callee = node.callee;
      if (callee.type === "Identifier" && TIMER_FUNCS.has(callee.name)) {
        found.push({ node, kind: callee.name });
      } else if (
        callee.type === "MemberExpression" &&
        !callee.computed &&
        callee.property.type === "Identifier" &&
        callee.property.name === "addEventListener"
      ) {
        found.push({ node, kind: "addEventListener" });
      }
    }
    for (const key of Object.keys(node)) {
      if (SKIP_KEYS.has(key)) continue;
      const value = node[key];
      if (Array.isArray(value)) {
        for (const item of value) descend(item);
      } else {
        descend(value);
      }
    }
  }
  function descend(child) {
    if (!child || typeof child !== "object" || typeof child.type !== "string") {
      return;
    }
    if (isFunctionNode(child)) return;
    visit(child);
  }
  visit(body);
  return found;
}

function hasCleanupReturn(callbackBody) {
  if (!callbackBody) return false;
  if (callbackBody.type !== "BlockStatement") {
    return isFunctionNode(callbackBody);
  }
  for (const stmt of callbackBody.body) {
    if (stmt.type !== "ReturnStatement") continue;
    const arg = stmt.argument;
    if (!arg) continue;
    if (
      isFunctionNode(arg) ||
      arg.type === "Identifier" ||
      arg.type === "CallExpression" ||
      arg.type === "ConditionalExpression" ||
      arg.type === "LogicalExpression"
    ) {
      return true;
    }
  }
  return false;
}

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Require a cleanup return when useEffect/useLayoutEffect schedules a timer or adds an event listener.",
      category: "Correctness",
      recommended: true,
    },
    schema: [],
    messages: {
      missingCleanup:
        "`{{kind}}` inside `{{hook}}` requires a cleanup return. Without it, the {{noun}} survives unmount and dep changes — a classic React memory leak.",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        if (
          node.callee.type !== "Identifier" ||
          !EFFECT_HOOKS.has(node.callee.name)
        ) {
          return;
        }
        const callback = node.arguments[0];
        if (!callback || !isFunctionNode(callback)) return;
        const subscriptions = findSyncSubscriptions(callback.body);
        if (subscriptions.length === 0) return;
        if (hasCleanupReturn(callback.body)) return;
        for (const { node: callNode, kind } of subscriptions) {
          context.report({
            node: callNode,
            messageId: "missingCleanup",
            data: {
              kind,
              hook: node.callee.name,
              noun: kind === "addEventListener" ? "listener" : "timer",
            },
          });
        }
      },
    };
  },
};
