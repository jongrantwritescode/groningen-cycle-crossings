/**
 * no-magic-identifiers - Warns when string literals that look like identifiers
 * (status/kind/type tags, action names, lookup keys) appear in === / !== or
 * switch/case expressions. These must come from an enum or `const` object so a
 * typo in one place doesn't silently drift from the others.
 *
 * Heuristic for "looks like an identifier":
 *   - length >= 2
 *   - matches /^[A-Za-z_][A-Za-z0-9_-]*$/ (camelCase, snake_case, kebab-case,
 *     SCREAMING_SNAKE, PascalCase)
 *   - no spaces / dots / slashes (which would suggest a sentence, path, or key)
 *
 * Skips: tests, stories, fixtures, configs, migrations, types/, i18n key files.
 * Does NOT flag user-facing strings — i18next/no-literal-string covers JSX.
 */

const SKIP_PATTERNS = [
  /\.(test|spec)\.[tj]sx?$/,
  /\.stories\.[tj]sx?$/,
  /\.fixture\.[tj]sx?$/,
  /\.config\.[tj]s$/,
  /[\\/]__tests__[\\/]/,
  /[\\/]__mocks__[\\/]/,
  /[\\/]migrations[\\/]/,
  /[\\/]types[\\/]/,
  /[\\/]i18n[\\/]/,
];

const IDENTIFIER_RE = /^[A-Za-z_][A-Za-z0-9_-]*$/;

function looksLikeIdentifier(value) {
  if (typeof value !== "string") return false;
  if (value.length < 2) return false;
  return IDENTIFIER_RE.test(value);
}

function isStringLiteral(node) {
  return node && node.type === "Literal" && typeof node.value === "string";
}

// `typeof x === "string"` compares against a JS primitive tag, not a domain
// status/kind/action identifier — the operands ("string", "number", "object",
// "function", ...) are language built-ins, so exempt comparisons against typeof.
function isTypeofOperand(node) {
  return node && node.type === "UnaryExpression" && node.operator === "typeof";
}

module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow string-literal identifiers in === / !== and switch/case; require an enum or const",
      category: "Best Practices",
      recommended: true,
    },
    schema: [],
    messages: {
      compare:
        'Magic string "{{value}}" in {{op}} comparison. Move to an enum or `const` object so call sites stay in sync.',
      caseClause:
        'Magic string "{{value}}" in switch case. Move to an enum or `const` object so call sites stay in sync.',
    },
  },
  create(context) {
    const filename = context.filename || context.getFilename();
    if (SKIP_PATTERNS.some((re) => re.test(filename))) return {};

    function checkBinary(node) {
      if (node.operator !== "===" && node.operator !== "!==") return;
      if (isTypeofOperand(node.left) || isTypeofOperand(node.right)) return;
      for (const side of [node.left, node.right]) {
        if (isStringLiteral(side) && looksLikeIdentifier(side.value)) {
          context.report({
            node: side,
            messageId: "compare",
            data: { value: side.value, op: node.operator },
          });
        }
      }
    }

    function checkSwitchCase(node) {
      if (!node.test) return; // default clause
      if (isStringLiteral(node.test) && looksLikeIdentifier(node.test.value)) {
        context.report({
          node: node.test,
          messageId: "caseClause",
          data: { value: node.test.value },
        });
      }
    }

    return {
      BinaryExpression: checkBinary,
      SwitchCase: checkSwitchCase,
    };
  },
};
