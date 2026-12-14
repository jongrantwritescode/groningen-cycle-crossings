/**
 * no-vacuous-assertion - Flags a test that cannot fail.
 *
 * Placeholder tests such as `expect(client).toBeDefined()` on a value the
 * test made itself, or `expect(true).toBe(true)` closing a test, pass
 * whatever the code does. Reported:
 *
 *   - `expect(<literal>)`: `expect(true)`, `expect("x")`, `expect(undefined)`.
 *   - a test whose only assertions are `toBeDefined()`, `toBeTruthy()`,
 *     `not.toBeNull()` or `not.toBeUndefined()` on a value the test made
 *     itself: an import, a member of one, or a variable written from a call
 *     of an import or `vi.*`, a `new` expression or a literal, or the bare
 *     result of `render` / `renderHook` (`container`, `result`, but not
 *     `result.current`, which is the code's output).
 *   - a test (`it` / `test`, with `.only`, `.each(...)`, `.concurrent`) with
 *     no assertion at all: no `expect(...)`, `expect.assertions(...)`,
 *     `findBy*` / `findAllBy*` query (which throws when nothing matches), and
 *     no call to a helper named `expect*` or `assert*`.
 *
 * Helpers the test calls are not followed. A deliberate exception (a type
 * test, say) takes an `eslint-disable-next-line` with its reason.
 */

const TEST_FUNCTIONS = new Set(["it", "test"]);
const TEST_MODIFIERS = new Set(["only", "concurrent", "fails"]);
const EACH = "each";
const EXPECT = "expect";
const EXPECT_COUNTERS = new Set(["assertions", "hasAssertions"]);
const ASSERTING_HELPER = /^(expect|assert)[A-Z_]/;
const FIND_QUERY = /^find(All)?By[A-Z]/;
const EXISTENCE_MATCHERS = new Set(["toBeDefined", "toBeTruthy"]);
const NEGATED_EXISTENCE_MATCHERS = new Set(["toBeNull", "toBeUndefined"]);
const NOT = "not";
const UNDEFINED = "undefined";
const MOCKER = "vi";
const RENDERERS = new Set(["render", "renderHook"]);

function isFunctionNode(node) {
  return node.type === "FunctionExpression" || node.type === "ArrowFunctionExpression";
}

/** The callback of `it(...)`, `it.only(...)`, `it.each(table)(...)` and the like, or null. */
function testCallback(node) {
  let callee = node.callee;
  if (callee.type === "CallExpression") {
    const inner = callee.callee;
    if (inner.type !== "MemberExpression" || inner.computed || inner.property.name !== EACH) return null;
    callee = inner.object;
  }
  while (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.property.type === "Identifier" &&
    TEST_MODIFIERS.has(callee.property.name)
  ) {
    callee = callee.object;
  }
  if (callee.type !== "Identifier" || !TEST_FUNCTIONS.has(callee.name)) return null;
  const callback = node.arguments.find(isFunctionNode);
  return callback ?? null;
}

/** Every node under `root`, without descending into `parent`. */
function walk(root, visit) {
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    visit(node);
    for (const key of Object.keys(node)) {
      if (key === "parent") continue;
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) if (child && typeof child.type === "string") stack.push(child);
      } else if (value && typeof value.type === "string") {
        stack.push(value);
      }
    }
  }
}

function calleeName(call) {
  const { callee } = call;
  if (callee.type === "Identifier") return callee.name;
  if (callee.type === "MemberExpression" && !callee.computed && callee.property.type === "Identifier") {
    return callee.property.name;
  }
  return null;
}

function isExpectCall(node) {
  return node.type === "CallExpression" && node.callee.type === "Identifier" && node.callee.name === EXPECT;
}

/** The matcher an `expect(subject)` chain ends in: its name and whether `.not` precedes it. */
function matcherOf(expectCall) {
  let node = expectCall;
  let negated = false;
  for (;;) {
    const member = node.parent;
    if (member.type !== "MemberExpression" || member.object !== node || member.computed) return null;
    const name = member.property.name;
    if (name === NOT) {
      negated = !negated;
      node = member;
      continue;
    }
    if (member.parent.type !== "CallExpression" || member.parent.callee !== member) {
      // `.resolves` / `.rejects` sit between the subject and the matcher.
      node = member;
      continue;
    }
    return { name, negated };
  }
}

function isLiteralSubject(node) {
  if (!node) return false;
  if (node.type === "Literal") return true;
  if (node.type === "TemplateLiteral") return node.expressions.length === 0;
  return node.type === "Identifier" && node.name === UNDEFINED;
}

function findVariable(scope, name) {
  for (let current = scope; current; current = current.upper) {
    const variable = current.set.get(name);
    if (variable) return variable;
  }
  return null;
}

function rootIdentifier(node) {
  let current = node;
  while (current.type === "MemberExpression") current = current.object;
  return current.type === "Identifier" ? current : null;
}

function isImported(context, identifier) {
  const variable = findVariable(context.sourceCode.getScope(identifier), identifier.name);
  return Boolean(variable && variable.defs.some((def) => def.type === "ImportBinding"));
}

/** Whether a value written to a variable is one the test made: a literal, a `new`, or a call of an import, `vi.*` or (for the bare binding only) a renderer. */
function isMadeValue(context, value, bare) {
  if (!value) return false;
  if (["Literal", "ObjectExpression", "ArrayExpression", "NewExpression"].includes(value.type) || isFunctionNode(value)) {
    return true;
  }
  if (value.type === "AwaitExpression") return isMadeValue(context, value.argument, bare);
  if (value.type !== "CallExpression") return false;
  const root = rootIdentifier(value.callee);
  if (!root) return false;
  // `result.current` off a renderHook is the hook's own output, not something the test made.
  if (RENDERERS.has(root.name)) return bare;
  return root.name === MOCKER || isImported(context, root);
}

/** Whether the subject is an import, a member of one, or a variable every write to which is a made value. */
function isMadeSubject(context, subject) {
  const root = rootIdentifier(subject);
  if (!root) return false;
  const variable = findVariable(context.sourceCode.getScope(root), root.name);
  if (!variable) return false;
  if (variable.defs.some((def) => def.type === "ImportBinding")) return true;
  const writes = [];
  for (const def of variable.defs) {
    if (def.type !== "Variable") return false;
    // `const { container } = render(...)` writes the destructured name from the render.
    if (def.node.init) writes.push(def.node.init);
  }
  for (const reference of variable.references) {
    if (!reference.isWrite() || !reference.writeExpr) continue;
    writes.push(reference.writeExpr);
  }
  const unique = [...new Set(writes)];
  const bare = subject === root;
  return unique.length > 0 && unique.every((value) => isMadeValue(context, value, bare));
}

function isExistenceCheck(matcher) {
  return (
    (!matcher.negated && EXISTENCE_MATCHERS.has(matcher.name)) ||
    (matcher.negated && NEGATED_EXISTENCE_MATCHERS.has(matcher.name))
  );
}

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow tests that cannot fail: literal subjects, existence checks on the test's own values, and tests with no assertion",
    },
    schema: [],
    messages: {
      literalSubject:
        "`expect(<literal>)` asserts on a value the test wrote, so it passes whatever the code does. Assert on what the code produced.",
      madeValueOnly:
        "This test only checks that a value it made itself exists (an import, a mock, a render result), so it passes whatever the code does. Assert on behaviour.",
      noAssertion:
        "This test asserts nothing: no `expect`, `findBy*` or `expect.assertions`. It passes whatever the code does. Assert on the outcome, or delete it.",
    },
  },

  create(context) {
    return {
      CallExpression(node) {
        if (isExpectCall(node) && isLiteralSubject(node.arguments[0])) {
          context.report({ node, messageId: "literalSubject" });
          return;
        }
        const callback = testCallback(node);
        if (!callback) return;

        const expects = [];
        let asserts = false;
        walk(callback.body, (child) => {
          if (child.type !== "CallExpression") return;
          if (isExpectCall(child)) {
            expects.push(child);
            return;
          }
          const name = calleeName(child);
          const isCounter =
            child.callee.type === "MemberExpression" &&
            child.callee.object.type === "Identifier" &&
            child.callee.object.name === EXPECT &&
            EXPECT_COUNTERS.has(name);
          if (isCounter || (name && (FIND_QUERY.test(name) || ASSERTING_HELPER.test(name)))) asserts = true;
        });

        if (expects.length === 0) {
          if (!asserts) context.report({ node, messageId: "noAssertion" });
          return;
        }
        if (asserts) return;
        const checks = expects.map((call) => ({ subject: call.arguments[0], matcher: matcherOf(call) }));
        if (checks.some((check) => !check.matcher || !check.subject)) return;
        if (checks.every((check) => isExistenceCheck(check.matcher) && isMadeSubject(context, check.subject))) {
          context.report({ node, messageId: "madeValueOnly" });
        }
      },
    };
  },
};
