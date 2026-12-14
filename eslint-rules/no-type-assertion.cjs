module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow type assertions (`x as T` and `<T>x`), which bypass the compiler\'s type checks',
      category: 'TypeScript',
      recommended: true,
    },
    schema: [],
    messages: {
      noAsAssertion:
        'Type assertion (`as`) bypasses type checking. Narrow with a type guard or fix the source type instead.',
      noAngleAssertion:
        'Angle-bracket type assertion bypasses type checking. Narrow with a type guard or fix the source type instead.',
    },
  },
  create(context) {
    function isAsConst(node) {
      const typeAnnotation = node.typeAnnotation;
      return (
        typeAnnotation &&
        typeAnnotation.type === 'TSTypeReference' &&
        typeAnnotation.typeName &&
        typeAnnotation.typeName.type === 'Identifier' &&
        typeAnnotation.typeName.name === 'const'
      );
    }

    return {
      TSAsExpression(node) {
        if (isAsConst(node)) return;
        context.report({
          node,
          messageId: 'noAsAssertion',
        });
      },
      TSTypeAssertion(node) {
        if (isAsConst(node)) return;
        context.report({
          node,
          messageId: 'noAngleAssertion',
        });
      },
    };
  },
};
