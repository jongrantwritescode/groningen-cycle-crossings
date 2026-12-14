module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow the non-null assertion operator (`!`), which bypasses compile-time null checks',
      category: 'TypeScript',
      recommended: true,
    },
    schema: [],
    messages: {
      noNonNull:
        'Non-null assertion (`!`) bypasses null/undefined checks. Use a real null check, optional chaining, or fix the type instead.',
    },
  },
  create(context) {
    return {
      TSNonNullExpression(node) {
        context.report({
          node,
          messageId: 'noNonNull',
        });
      },
    };
  },
};
