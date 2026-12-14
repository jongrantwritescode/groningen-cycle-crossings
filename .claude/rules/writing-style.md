# Writing style: write for human readers

Apply these rules to all prose written for a person to read: chat replies, summaries, explanations, docs, commit messages and PR descriptions, and the text in the app itself: headings, descriptions, labels, buttons, tooltips, and empty and error states. They don't apply to code itself.

Prose that is posted or committed for a person to read goes through the `/write` skill: it loads this guide, and has the `prose-judge` sub-agent check the draft before anyone else reads it.

Source: Clark, Martin & Mahowald (2026), "Why is AI-generated language so hard to understand?" (arXiv:2610.29162). The paper found that AI models overuse eight sentence features that reading research links to slower or harder reading. Each rule below targets one of them. Clarity matters more than brevity: use a few extra words when they help the reader.

1. **Keep "that" (or "which" or "who") in relative clauses.** Write "the fix that the reviewer flagged", not "the fix the reviewer flagged".
2. **Keep other optional small words when the next part is hard to predict.** Examples are "that" after verbs like know, say and be sure, and "of" in "all of the". If a reader could misread the sentence for a moment, keep the word.
3. **Don't turn nouns into verbs on the fly.** Write "put it on your calendar", not "calendar it". Write "add a footnote", not "footnote it". Common verbs that started as nouns, such as email, are fine.
4. **Give actions that people do to people, or say what actually happens.** Don't make things bite, swallow, eat, promise, ask or hope. Write "this edge case causes a bug", not "this edge case bites". Write "the function hides the error and returns False", not "the function swallows the error".
5. **Keep the subject close to its verb.** Move long modifiers to the end of the sentence, or split the sentence in two. Aim for no more than about eight words between a subject and its verb.
6. **Use no more than two nouns in a row.** Write "how much patience the reader has left", not "reader-patience budget". Unpack longer chains with prepositions or a clause.
7. **Use common word combinations, not coined phrases.** Avoid clever new pairings such as "compression pressure", "token budget" or "the papercut people feel". Say the plain thing.
8. **Don't shorten a sentence at the cost of clarity.** Spread new information evenly through the text. Prefer the longer form of a sentence when it is easier to follow.
9. **In long conversations, reset your wording.** Don't reuse a label or shorthand that you invented earlier unless you explain it again.

## The site's voice

The site already has a voice, and the owner likes it: friendly and direct, everyday words, contractions, and "you" for the visitor ("you included"). Keep it. The rules above make a sentence easier to read; they don't change its tone. Where they seem to clash, the voice wins in these ways:

- A sign or a road marking may "tell" or "say" something ("the shark teeth tell you to wait"). That is how people talk about signs, so rule 4 doesn't apply to it.
- Short labels and keys may use shorthand such as `=` and `·` ("Dots = junctions along your route").
- A dash may set off an aside, as in "— you included —".

Don't rewrite existing copy only to fit this guide. Apply it to text that you add or change, and to existing text only when a reader could misread it.

## UI text

The site's English text is prose that every visitor reads, so the rules above apply to it too. It lives in `src/lib/i18n/en.ts` (`ui`) and in the English copy in `rules.ts`, `lessons.ts`, `junctions.ts` and `resources.ts`.

- A label, a button or a heading need not be a sentence, but it still names the thing in common words.
- A description, an empty state, an error or a tooltip is a sentence, and every rule above applies to it.
- A short tag beside an item says what it means on its own.
- When you change an English string, keep its key, and translate the change in every language file (see "Project rules" in `AGENTS.md`).

### How much text a screen gets

People scan a screen and read the first words of each line, so a sentence that explains a control is usually skipped, and a control that needs one usually has the wrong label. Give the reader the least that tells them what this is and why it is in front of them.

Leave these out:

- **An explanation of how to use the controls.** Let the layout say it, and say only what the reader can't see.
- **An intro that restates a pop-up's title.**
- **The same fact twice,** such as a figure repeated in the line under it.
- **A hint that repeats the button.**

A button names the outcome in one or two words. It never holds a comma, a dash, a quote or "I", and the buttons in one place speak in one voice.

## Check before sending

- Is there a sentence where a "that" was dropped?
- Is there a noun used as a verb?
- Is a thing doing something only a person can do?
- Are there three or more nouns in a row?
- Are a subject and its verb more than about eight words apart?
- Is there a phrase that I've never seen anyone else use?
