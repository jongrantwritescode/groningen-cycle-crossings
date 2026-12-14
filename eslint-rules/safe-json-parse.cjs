/**
 * safe-json-parse - Flags `JSON.parse(...)` calls that are not enclosed in a
 * `try { ... } catch { ... }` block. A malformed input throws `SyntaxError`,
 * which on the request path tears down the server (NestJS) or crashes a UI
 * render. The repo scan found 72 unguarded call sites, including in the
 * RabbitMQ event bus where a single bad message could halt event processing.
 *
 * The rule only checks ancestry — if the call appears anywhere inside a
 * `TryStatement`'s `block`, it is considered guarded (whether the catch
 * actually handles the error is the developer's call). Wrap the parse in a
 * shared helper (`safeJsonParse(text, fallback)` or Zod's `safeParse`) when
 * the same shape repeats.
 */

function isInsideTryBlock(ancestors) {
  for (let i = 0; i < ancestors.length - 1; i += 1) {
    const parent = ancestors[i];
    const child = ancestors[i + 1];
    if (parent.type === "TryStatement" && parent.block === child) {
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
        "Require `JSON.parse(...)` calls to be enclosed in a try/catch — malformed input throws SyntaxError synchronously.",
      category: "Correctness",
      recommended: true,
    },
    schema: [],
    messages: {
      unguarded:
        "`JSON.parse` throws SyntaxError on malformed input. Wrap in try/catch or use a safe helper (`safeJsonParse(text, fallback)` / Zod `safeParse`).",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const callee = node.callee;
        if (
          callee.type !== "MemberExpression" ||
          callee.computed ||
          callee.object.type !== "Identifier" ||
          callee.object.name !== "JSON" ||
          callee.property.type !== "Identifier" ||
          callee.property.name !== "parse"
        ) {
          return;
        }
        const ancestors =
          typeof context.sourceCode?.getAncestors === "function"
            ? context.sourceCode.getAncestors(node)
            : context.getAncestors();
        if (isInsideTryBlock([...ancestors, node])) return;
        context.report({ node, messageId: "unguarded" });
      },
    };
  },
};
