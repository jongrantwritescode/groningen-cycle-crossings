import js from "@eslint/js";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

import complexityConfig from "./eslint-rules/complexity-config.cjs";
import importTypeBlocks from "./eslint-rules/import-type-blocks.cjs";
import magicValuesConfig from "./eslint-rules/magic-values-config.cjs";
import noAnyType from "./eslint-rules/no-any-type.cjs";
import noInlineTypes from "./eslint-rules/no-inline-types.cjs";
import noMagicIdentifiers from "./eslint-rules/no-magic-identifiers.cjs";
import noNonNullAssertion from "./eslint-rules/no-non-null-assertion.cjs";
import noTsSuppression from "./eslint-rules/no-ts-suppression.cjs";
import noTypeAssertion from "./eslint-rules/no-type-assertion.cjs";
import noUnvalidatedRedirect from "./eslint-rules/no-unvalidated-redirect.cjs";
import noVacuousAssertion from "./eslint-rules/no-vacuous-assertion.cjs";
import requireEffectCleanup from "./eslint-rules/require-effect-cleanup.cjs";
import requireFileSummary from "./eslint-rules/require-file-summary.cjs";
import requireSkipIssue from "./eslint-rules/require-skip-issue.cjs";
import safeJsonParse from "./eslint-rules/safe-json-parse.cjs";
import unusedVarsConfig from "./eslint-rules/unused-vars-config.cjs";

// The project's own rules, kept in eslint-rules/. A rule at `warn` doesn't fail
// `eslint .`; `npm run lint:changed` holds the files that a change touches to zero warnings.
const custom = {
  rules: {
    "import-type-blocks": importTypeBlocks,
    "no-any-type": noAnyType,
    "no-inline-types": noInlineTypes,
    "no-magic-identifiers": noMagicIdentifiers,
    "no-non-null-assertion": noNonNullAssertion,
    "no-ts-suppression": noTsSuppression,
    "no-type-assertion": noTypeAssertion,
    "no-unvalidated-redirect": noUnvalidatedRedirect,
    "no-vacuous-assertion": noVacuousAssertion,
    "require-effect-cleanup": requireEffectCleanup,
    "require-file-summary": requireFileSummary,
    "require-skip-issue": requireSkipIssue,
    "safe-json-parse": safeJsonParse,
  },
};

const SPEC_FILES = ["**/__tests__/**/*.{ts,tsx}", "**/*.{test,spec}.{ts,tsx}"];

// Plumbing that came with Lovable's TanStack Start template or with shadcn/ui. A template
// upgrade can replace these files, so the project's own rules don't apply to them.
const TEMPLATE_FILES = [
  "src/server.ts",
  "src/start.ts",
  "src/lib/error-capture.ts",
  "src/lib/error-page.ts",
  "src/lib/lovable-error-reporting.ts",
  "src/lib/utils.ts",
  "src/hooks/use-mobile.tsx",
];

const PROJECT_RULES_OFF = Object.fromEntries(
  [
    ...Object.keys(custom.rules).map((name) => `custom/${name}`),
    "no-magic-numbers",
    "complexity",
  ].map((rule) => [rule, "off"]),
);

export default tseslint.config(
  {
    // The shadcn/ui primitives and the TanStack route tree are generated, so they keep
    // the generator's style and a regeneration never fights the lint.
    ignores: [
      "dist",
      ".output",
      ".vinxi",
      ".oj-cache",
      "eslint-rules",
      "src/components/ui/**",
      "src/routeTree.gen.ts",
    ],
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      custom,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "server-only",
              message:
                "TanStack Start does not use the Next.js `server-only` package. Rename the module to `*.server.ts` or mark it with `@tanstack/react-start/server-only`.",
            },
          ],
        },
      ],
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": ["error", unusedVarsConfig.noUnusedVarsOptions],
      "custom/import-type-blocks": "error",
      "custom/require-file-summary": "error",
      "custom/no-any-type": "warn",
      "custom/no-non-null-assertion": "warn",
      "custom/no-type-assertion": "warn",
      "custom/no-ts-suppression": "warn",
      "custom/no-inline-types": "warn",
      "custom/no-magic-identifiers": "warn",
      "custom/no-unvalidated-redirect": "warn",
      "custom/require-effect-cleanup": "warn",
      "custom/safe-json-parse": "warn",
      "no-magic-numbers": ["warn", magicValuesConfig.noMagicNumbersOptions],
      complexity: ["warn", { max: complexityConfig.COMPLEXITY_MAX }],
    },
  },
  {
    files: SPEC_FILES,
    rules: {
      // A throw from JSON.parse is the failure that a test wants, and fixtures are full of
      // coordinates that a named constant would only obscure.
      "custom/safe-json-parse": "off",
      "no-magic-numbers": "off",
      "custom/no-vacuous-assertion": "warn",
      "custom/require-skip-issue": "warn",
    },
  },
  {
    files: TEMPLATE_FILES,
    rules: PROJECT_RULES_OFF,
  },
  eslintPluginPrettier,
);
