---
name: write
description: Write prose that a person will read outside this chat, and have it judged before it goes out. Use it before you post or commit any of these: an issue body, a GitHub comment, a pull request description, a README or docs page, a roadmap entry, a results report, a plan that someone will review, or a brief or a report for another session. It loads the writing style guide, has you draft into a file, and runs the prose-judge sub-agent on the draft until the draft passes.
---

# Write

Every piece of prose that people read outside the chat goes through this skill: issue bodies, GitHub comments, pull request descriptions, READMEs, `roadmap.md`, results reports, plans that someone will review, and briefs and reports between sessions.

The style guide, `.claude/rules/writing-style.md`, loads in every session, but text written from a memory of it drifts back to the habits that the guide is there to stop. This skill puts the guide in front of you while you write. Then a reader who didn't write the draft checks it before anyone else sees it.

It is not for code, code comments, a commit's subject line, a short reply in the chat, or text that you copy from a source, such as a quote, a log line or a data set's wording.

## Steps

1. **Read the guide.** Read `.claude/rules/writing-style.md` in full with the Read tool, even when it is already in your context. For UI text, read its "UI text" section closely, and the table of how much text each kind of screen gets.
2. **Say who reads it.** Write down, for yourself, one sentence for each of these:
   - who reads this: the owner, a reviewer, a visitor to the site, or the next agent;
   - what they already know, and what they don't;
   - what they should know, or do, after reading it.
3. **Draft it into a file,** in your scratchpad directory or another temporary folder, never in the repository unless the file belongs there. Write it in this shape:
   - **The plain answer first:** two or three sentences that say what this is, what was found or decided, and what it means for the reader. The detail comes after them.
   - **Every word that you or the work made up is explained the first time it appears,** or replaced by an everyday word. A reader who knows the site, but not its code, should be able to follow it. Name code only where the reader needs the name to find the code.
   - **Measures in words.** Never leave "F1", "precision" or "recall" bare. Say what the measure counts, or give the counts and leave the measure out. A count says what it is out of: "82 of 98".
   - **Tables with plain phrases as headers,** such as "Values read right (of 98)", and no column that only repeats another. Say what a table shows before the table.
   - **A list for anything with three or more parts,** so that no single sentence has to carry them all.
4. **Have it judged.** Run the `prose-judge` sub-agent with the Agent tool. Give it the file's path, and the reader and purpose from step 2. Don't tell it what you think of the draft, and don't hand it a summary of what the draft says.
5. **Revise.** Fix every finding that the judge marks "Must fix", and each "Should fix" that you agree with. If a suggested rewrite would change a fact, keep the fact and find other words. Then have the judge read the new draft. Run the judge at most three times in all. If it still returns REVISE the third time, take the rewrites that it gives for its "Must fix" findings, word for word, and post the draft: each revision adds new wording, and so new findings, so a long draft may never come back clean. If a "Must fix" finding has no rewrite that you can take, post nothing, and tell whoever asked for the text what the judge still reports.
6. **Post or commit the text that passed,** plus the footer or the commit trailers that the post needs. You may still take any of the judge's "Should fix" rewrites, word for word, since the judge wrote them. Any other change goes back to the judge.

## Without the judge

A session without the Agent tool can't run the judge. It still reads the guide (step 1), says who reads the text (step 2) and drafts the file (step 3). Then it goes through the draft one sentence at a time, against the "Check before sending" list at the end of the guide.

## Briefs for other sessions

A brief that starts another session tells it to use `/write` for everything that it writes for a person, its reports to you included. A session that can't run the judge follows "Without the judge" above.
