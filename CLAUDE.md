@AGENTS.md

## Working from issues

A change that will be committed starts from a GitHub issue. Before you change any code, find the issue that covers the change, or file one: the title starts with `Bug: ` or `Feature: `, and the body ends with a "Done when" checklist. `/make-it-so <request>` does the whole path in one session: it files the issue, implements the change, opens the pull request, gets the checks to pass and merges it.

## Writing for people

Prose that a person reads outside the chat goes through `/write`: an issue body, a pull request description, a GitHub comment, the README, `roadmap.md`, or a brief for another session. It loads the style guide (`.claude/rules/writing-style.md`), has you draft into a file, and has the `prose-judge` sub-agent check the draft before anyone else reads it. Short chat replies and commit messages follow the style guide without the judge.
