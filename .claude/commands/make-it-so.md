---
description: Take a request from idea to merged: file the issue, implement, open the pull request, get it green and merge it
argument-hint: <what to build or fix, or issue numbers>
---

Take this request all the way to a merged pull request, in this session, without stopping for approval at each step:

$ARGUMENTS

Running `/make-it-so` is the user's approval to file issues, commit, push, open a pull request and merge it. It is not approval to widen the scope. Stop and ask only when a decision is genuinely the user's (a product choice, or a trade-off between two behaviours), or when you are blocked. Put the options and your recommendation to them, then carry on.

If `$ARGUMENTS` is empty, ask what to build and stop.

## 1. Issues

1. If the arguments name existing issues (`#12`), read them and use them. Otherwise search the open issues for one that already covers the request (`gh issue list --search "<words>"`), and use it if there is one.
2. File what is missing, one issue for each change that makes sense as its own pull request.
   - The title starts with `Bug: ` for something that works wrongly, or `Feature: ` for something new or different.
   - The body says what is wrong or missing, why it matters, and ends with a "Done when" checklist. Write it through `/write`.
   - Add one label: `bug` or `enhancement`. Add `accessibility` or `documentation` as well when it fits.
3. Comment on each issue that you start, naming the branch, so that anyone reading it knows the work has started.

## 2. Implement

- Create `claude/<short-name>` from `origin/main`. Never commit to `main`: it syncs straight into Lovable.
- Follow `AGENTS.md`, its "Project rules" and its "Code conventions". Add or update specs for the new behaviour.
- Keep the change to what the issue asks for. Old lint warnings in a file that you touch are part of the work: `npm run lint:changed` fails until they are cleared.
- Run `npm run typecheck`, `npm run lint`, `npm run lint:changed` and `npm test` until they all pass.
- Commit with a conventional message (`feat:`, `fix:`, `chore:`).

## 3. Pull request

1. Merge `origin/main` into the branch with a merge commit, never a rebase, then push with `git push -u origin <branch>`. The pre-push hook runs the same checks; if it fails, fix the cause and never use `--no-verify`. Never force-push: Lovable keeps its own copy of the history.
2. Open the pull request with `gh pr create`. Write its description through `/write`. It has a short summary of the change, the test plan, and `Closes #n` for each issue that it finishes (`Part of #n` and what is left, for one that it doesn't).
3. Wait for the `Check` workflow with `gh pr checks <n> --watch`.

## 4. Get it green and merge

- When a check fails, read its log, fix the cause on the branch, and push again. Don't skip or delete a test to get a pass.
- When `main` has moved and the branch conflicts, merge `origin/main` into the branch again and resolve the conflict.
- When the checks pass, merge with `gh pr merge <n> --merge --delete-branch`. The merge lands on `main`, so Lovable picks it up.

## Report

Keep each update short: what happened, what you did, what is next. End with each issue and pull request as a GitHub link and its state (filed, in review, merged, or waiting on the user).
