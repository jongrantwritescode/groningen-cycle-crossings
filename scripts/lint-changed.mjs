#!/usr/bin/env node
/**
 * lint-changed - Holds the TypeScript files that a change touches to zero ESLint warnings.
 *
 * Most of the project's own rules are at `warn`, so `eslint .` passes with the warnings
 * that the code already had. This gate makes them count where it matters: a file that the
 * change adds or edits must have none, including the old ones. A file that the change
 * doesn't touch keeps the content it has on the base branch, so its warnings are old by
 * definition and don't block. A file that was only moved (a 100% rename) counts as
 * untouched for the same reason.
 *
 * The base is the merge base with LINT_BASE (default `origin/main`). Uncommitted edits
 * count as touched too.
 */
import { execFileSync, spawnSync } from "node:child_process";

const LINT_BASE = process.env.LINT_BASE || "origin/main";
const LINTED = /\.(ts|tsx)$/;
const FULL_RENAME = "R100";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

const mergeBase = git("merge-base", LINT_BASE, "HEAD");
const touched = new Set();
const committed = git("diff", "--name-status", "-M", "--diff-filter=ACMR", mergeBase);
for (const line of committed.split("\n").filter(Boolean)) {
  const [status, ...paths] = line.split("\t");
  if (status !== FULL_RENAME) touched.add(paths[paths.length - 1]);
}
const uncommitted = git("diff", "--name-only", "--diff-filter=ACMR", "HEAD");
for (const path of uncommitted.split("\n").filter(Boolean)) touched.add(path);

const files = [...touched].filter((path) => LINTED.test(path));
if (files.length === 0) {
  console.log("lint-changed: no TypeScript files changed.");
  process.exit(0);
}

console.log(`lint-changed: ${files.length} changed file(s), compared with ${LINT_BASE}.`);
const result = spawnSync("npx", ["eslint", "--max-warnings", "0", "--no-warn-ignored", ...files], {
  stdio: "inherit",
});
process.exit(result.status ?? 1);
