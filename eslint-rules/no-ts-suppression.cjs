/**
 * no-ts-suppression - Bans compiler-suppression comments that hide type errors
 * permanently, while allowing the one that cleans itself up.
 *
 * `@ts-ignore` and `@ts-nocheck` silence an error and keep silencing it after the
 * underlying problem is fixed, so they rot invisibly. `@ts-expect-error` is the
 * opposite: the compiler *errors* when the suppressed error goes away, so a stale
 * one fails the build instead of hiding. It is allowed here when it carries a
 * description explaining why, matching the `allow-with-description` default of
 * upstream `@typescript-eslint/ban-ts-comment`.
 */

const MINIMUM_DESCRIPTION_LENGTH = 3;

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow `@ts-ignore` and `@ts-nocheck`; require a description on `@ts-expect-error`',
      category: 'TypeScript',
      recommended: true,
    },
    schema: [],
    messages: {
      noSuppression:
        'Suppression directive `{{directive}}` bypasses the TypeScript compiler and never expires. Fix the underlying type error, or use `@ts-expect-error: <reason>` so the suppression fails once the error is gone.',
      needsDescription:
        '`@ts-expect-error` needs a description of at least {{minimum}} characters explaining why the error is expected — write `@ts-expect-error: <reason>`.',
    },
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    const pattern = /@ts-(ignore|expect-error|nocheck)\b(.*)$/s;

    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          const match = pattern.exec(comment.value);
          if (!match) continue;
          const [, directive, trailing] = match;

          if (directive !== 'expect-error') {
            context.report({
              node: comment,
              messageId: 'noSuppression',
              data: { directive: `@ts-${directive}` },
            });
            continue;
          }

          const description = trailing.replace(/^\s*:?\s*/, '').trim();
          if (description.length < MINIMUM_DESCRIPTION_LENGTH) {
            context.report({
              node: comment,
              messageId: 'needsDescription',
              data: { minimum: MINIMUM_DESCRIPTION_LENGTH },
            });
          }
        }
      },
    };
  },
};
