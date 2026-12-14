module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow use of the TypeScript `any` type',
      category: 'TypeScript',
      recommended: true,
    },
    schema: [],
    messages: {
      noAny:
        'Use of the `any` type is forbidden. Replace with a specific type, `unknown`, or a generic.',
    },
  },
  create(context) {
    return {
      TSAnyKeyword(node) {
        context.report({
          node,
          messageId: 'noAny',
        });
      },
    };
  },
};
