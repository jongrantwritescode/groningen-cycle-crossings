/**
 * unused-vars-config - Shared options for `@typescript-eslint/no-unused-vars`, so
 * the project agrees that a `_`-prefixed name is deliberately unused.
 *
 * Use as:
 *   const { noUnusedVarsOptions } = require("./unused-vars-config.cjs");
 *   ...
 *   rules: {
 *     "@typescript-eslint/no-unused-vars": ["error", noUnusedVarsOptions],
 *   }
 */

const noUnusedVarsOptions = {
  argsIgnorePattern: "^_",
  varsIgnorePattern: "^_",
  caughtErrors: "none",
  ignoreRestSiblings: true,
};

module.exports = { noUnusedVarsOptions };
