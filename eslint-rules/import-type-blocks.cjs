module.exports = {
  meta: {
    type: 'layout',
    docs: {
      description:
        'Enforce imports in two blocks: non-type imports first, then type-only imports',
      category: 'Stylistic Issues',
      recommended: false
    },
    schema: [],
    messages: {
      mixedTypeImport:
        'Use separate type-only imports so all types can be placed in the type import block.',
      typeImportOrder:
        'Place all non-type imports before any type-only imports.',
      typeImportSpacing:
        'Separate non-type imports and type-only imports with exactly one empty line.',
      typeImportComments:
        'Do not place comments between non-type imports and type-only imports.'
    }
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode()

    function hasInlineTypeSpecifier(node) {
      return node.specifiers.some(
        (specifier) =>
          specifier.type === 'ImportSpecifier' && specifier.importKind === 'type'
      )
    }

    return {
      Program(program) {
        const imports = program.body.filter(
          (node) => node.type === 'ImportDeclaration'
        )
        if (imports.length === 0) return

        let seenTypeImport = false
        let firstTypeImport = null
        let lastValueLikeImport = null

        for (const importNode of imports) {
          const isTypeImport = importNode.importKind === 'type'
          const isMixedImport = !isTypeImport && hasInlineTypeSpecifier(importNode)

          if (isMixedImport) {
            context.report({
              node: importNode,
              messageId: 'mixedTypeImport'
            })
          }

          if (isTypeImport) {
            if (!firstTypeImport) {
              firstTypeImport = importNode
            }
            seenTypeImport = true
            continue
          }

          lastValueLikeImport = importNode
          if (seenTypeImport) {
            context.report({
              node: importNode,
              messageId: 'typeImportOrder'
            })
          }
        }

        if (!lastValueLikeImport || !firstTypeImport) {
          return
        }

        if (lastValueLikeImport.range[0] > firstTypeImport.range[0]) {
          return
        }

        const rawBetween = sourceCode.text.slice(
          lastValueLikeImport.range[1],
          firstTypeImport.range[0]
        )
        const contentBetween = rawBetween.replace(/\s/g, '')

        if (contentBetween.length > 0) {
          context.report({
            node: firstTypeImport,
            messageId: 'typeImportComments'
          })
          return
        }

        const lineDistance =
          firstTypeImport.loc.start.line - lastValueLikeImport.loc.end.line

        if (lineDistance !== 2) {
          context.report({
            node: firstTypeImport,
            messageId: 'typeImportSpacing'
          })
        }
      }
    }
  }
}
