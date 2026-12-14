/**
 * magic-values-config - Shared ESLint config for the magic-number and
 * magic-identifier rules. Keeps the ignore list in one place so the
 * whole project agrees on what counts as "ambient" vs "magic".
 *
 * Use as:
 *   const { noMagicNumbersOptions } = require("./magic-values-config.cjs");
 *   ...
 *   rules: {
 *     "no-magic-numbers": ["warn", noMagicNumbersOptions],
 *     "custom/no-magic-identifiers": "warn",
 *   }
 */

const noMagicNumbersOptions = {
  ignore: [
    -1, 0, 1, 2,
    // common base sizes / radixes
    8, 10, 16, 24, 32, 36, 60, 64, 100, 128, 256, 1000, 1024,
    // milliseconds-in-minute / hour / day
    3600, 86400,
    // HTTP status codes (ports/codes are routinely written by hand; allowlist
    // keeps the rule focused on domain magic numbers instead)
    200, 201, 204, 301, 302, 304,
    400, 401, 403, 404, 409, 422, 429,
    500, 502, 503,
    // common dev ports (referenced in configs/tests)
    3000, 4000, 5000, 5173, 5174,
  ],
  ignoreArrayIndexes: true,
  ignoreDefaultValues: true,
  ignoreClassFieldInitialValues: true,
  enforceConst: true,
  detectObjects: false,
};

module.exports = { noMagicNumbersOptions };
