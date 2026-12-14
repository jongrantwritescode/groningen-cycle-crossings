/**
 * no-inline-types - Warns when `type` or `interface` declarations live outside
 * a `types/` folder. Project convention: one type per file under types/.
 * Skips: files already inside types/, *.d.ts, tests, stories, config files,
 * and Props types declared inline in component files (CVA variants, etc).
 */

const ALLOWED_PATTERNS = [
  /[\\/]types[\\/]/,
  /\.types\.[tj]sx?$/,
  /\.d\.ts$/,
  /\.(test|spec)\.[tj]sx?$/,
  /\.stories\.[tj]sx?$/,
  /\.fixture\.[tj]sx?$/,
  /\.config\.[tj]s$/,
  /[\\/]__tests__[\\/]/,
  /[\\/]__mocks__[\\/]/,
  /[\\/]migrations[\\/]/,
  /eslint\.config\.[cm]?js$/,
];

module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Disallow top-level type/interface declarations outside types/ folders",
      category: "Best Practices",
      recommended: true,
    },
    schema: [],
    messages: {
      moveType:
        'Move `{{name}}` to a `types/` folder (e.g. `types/{{name}}.ts`). Convention: one type per file.',
    },
  },
  create(context) {
    const filename = context.filename || context.getFilename();
    if (ALLOWED_PATTERNS.some((re) => re.test(filename))) return {};

    function report(node, name) {
      context.report({ node, messageId: "moveType", data: { name } });
    }

    return {
      "Program > TSTypeAliasDeclaration"(node) {
        report(node, node.id.name);
      },
      "Program > TSInterfaceDeclaration"(node) {
        report(node, node.id.name);
      },
      "Program > ExportNamedDeclaration > TSTypeAliasDeclaration"(node) {
        report(node, node.id.name);
      },
      "Program > ExportNamedDeclaration > TSInterfaceDeclaration"(node) {
        report(node, node.id.name);
      },
    };
  },
};
