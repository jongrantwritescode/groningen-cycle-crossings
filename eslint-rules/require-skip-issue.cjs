/**
 * require-skip-issue - Flags a skipped or placeholder test that does not
 * cite the issue tracking it: `describe.skip`, `it.skip`, `test.skip`,
 * `xdescribe`, `xit`, `xtest`, and `.todo` on any of the three.
 *
 * A skip with no issue is a test nobody is coming back for. A comment on
 * the same line or the line above naming the
 * issue (`#1234`, or a link to `/issues/1234`) passes. A `#` number counts
 * only without a leading zero and not running into a letter or digit, so a
 * colour (`#000`, `#0f0`, `#1a2b3c`) or an HTML entity (`&#123;`) is not a
 * citation. A conditional skip
 * (`describe.skipIf(...)`, or `describe.skip` picked as a value) is a
 * decision about the environment, not a parked test, and is not checked.
 */

const SUITES = new Set(["describe", "it", "test"]);
const SKIP_METHODS = new Set(["skip", "todo"]);
const SKIPPED_ALIASES = new Set(["xdescribe", "xit", "xtest"]);
const ISSUE_CITATION = /(?<!&)#[1-9]\d*(?!\w)|\/issues\/\d+/;

function skipName(callee) {
  if (callee.type === "Identifier") return SKIPPED_ALIASES.has(callee.name) ? callee.name : null;
  if (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.object.type === "Identifier" &&
    SUITES.has(callee.object.name) &&
    callee.property.type === "Identifier" &&
    SKIP_METHODS.has(callee.property.name)
  ) {
    return `${callee.object.name}.${callee.property.name}`;
  }
  return null;
}

module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Require a skipped or todo test to cite its tracking issue in a comment on the same line or the line above",
    },
    schema: [],
    messages: {
      uncited:
        "`{{name}}` with no issue: a skipped test nobody tracks goes stale. Cite the issue (`// #1234 — why`) on this line or the line above, or delete the test.",
    },
  },

  create(context) {
    const { sourceCode } = context;

    function cited(node) {
      const line = node.loc.start.line;
      return sourceCode
        .getAllComments()
        .some(
          (comment) =>
            (comment.loc.end.line === line - 1 || comment.loc.start.line === line || comment.loc.end.line === line) &&
            ISSUE_CITATION.test(comment.value),
        );
    }

    return {
      CallExpression(node) {
        const name = skipName(node.callee);
        if (!name || cited(node)) return;
        context.report({ node, messageId: "uncited", data: { name } });
      },
    };
  },
};
