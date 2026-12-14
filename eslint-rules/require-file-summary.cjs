/**
 * require-file-summary - Warns when a source file is missing the `/** ... *\/`
 * summary block that should appear after imports and before the first declaration.
 * Skips index.ts, *.d.ts, tests, stories, fixtures, configs.
 */

const SKIP_BASENAMES = new Set(["index.ts", "index.tsx"]);
const SKIP_PATTERNS = [
  /\.d\.ts$/,
  /\.(test|spec)\.[tj]sx?$/,
  /\.stories\.[tj]sx?$/,
  /\.fixture\.[tj]sx?$/,
  /\.config\.[tj]s$/,
  /[\\/]__tests__[\\/]/,
  /[\\/]__mocks__[\\/]/,
  /[\\/]types[\\/]/,
];

module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Require a /** ... */ summary block after imports in source files",
      category: "Documentation",
      recommended: true,
    },
    schema: [],
    messages: {
      missing:
        'Source file missing summary block. Add `/** <filename> - <one-line role>. */` after imports.',
    },
  },
  create(context) {
    const filename = context.filename || context.getFilename();

    if (SKIP_BASENAMES.has(filename.split(/[\\/]/).pop())) return {};
    if (SKIP_PATTERNS.some((re) => re.test(filename))) return {};

    return {
      Program(node) {
        const sourceCode = context.sourceCode || context.getSourceCode();
        const comments = sourceCode.getAllComments();
        const hasBlockSummary = comments.some(
          (c) => c.type === "Block" && c.value.startsWith("*") && c.value.length > 30
        );
        if (hasBlockSummary) return;

        // Only flag if the file has real declarations to summarize.
        const hasDeclarations = node.body.some(
          (n) => n.type !== "ImportDeclaration"
        );
        if (!hasDeclarations) return;

        context.report({ node, messageId: "missing" });
      },
    };
  },
};
