---
name: technical-writing
description: "Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules, Global English syntax. Use for /skill:technical-writing or when writing or reviewing docs, RFCs, readmes, PR descriptions, or commit messages."
disable-model-invocation: true
---

# Technical writing

Write so a tired engineer understands on the first read.

- Cut every word that does no work. Prefer the short, everyday word.
- If a rule makes a sentence worse, rewrite the sentence another way or leave it alone.
- Write the real symbol, file, flag, or command name. Don't invent jargon. Define a named pattern the first time you use it.

## Vary the rhythm

- Mix sentence lengths. Split sentences that carry two thoughts. Keep a long sentence that carries one.
- Take a view in explanation. Keep reference dry.
- Be specific. Write "a column rename fails the build" instead of "schema changes can cause issues".

## Pick the mode first (Diátaxis)

Use one mode per document. Split documents where modes meet and link them.

- **Tutorial.** Say what the learner will build and what result to expect after every step. Keep explanation to a clause and a link.
- **How-to.** Solve the reader's problem. Assume competence, give steps, allow forks, and name the guide by the task.
- **Reference.** State the facts without opinion or instruction. Mirror the structure of the thing you describe.
- **Explanation.** Cover one topic and answer why. Give the decisions, history, constraints, or alternatives that matter. Save opinions for this mode.

Source: diataxis.fr.

## Write sentences to the reader (Google developer style)

- Talk to the reader as "you" in the present tense.
- Say who does what. Use passive voice only if the actor is unknown or beside the point.
- Give instructions as commands. Put the condition before the instruction and the common case first.
- Avoid buzzwords and figurative language. Leave "please", "simply", "easy", and "quickly" out of procedures.
- Don't pre-announce or start consecutive sentences with the same phrase.
- Use link text that names the destination.
- Write headings in sentence case and give each one a point. Use one h1 per page and don't skip levels.
- Number sequences. Use bullets for other lists. Introduce lists with a complete sentence and make the items parallel.
- Use code font for code, bold for UI elements, and serial commas. Drop "etc.".

Source: developers.google.com/style.

## Make statements load one at a time (STE rules)

- Give one instruction per sentence and one thought per other sentence.
- Split instructions longer than about 20 words and other sentences longer than about 25.
- Put the warning or condition before the step it guards.
- Keep "the" and "a". Use one meaning per word and one word per action.
- Write procedures as commands, not as narration or in the passive voice.
- Avoid "-ing" words where you can.

Source: asd-ste100.org (Issue 9, 2025).

## Leave no sentence open to two readings (Global English)

- Put "only" and "not" next to the words they change. Break up long noun strings.
- Make every pronoun point to one obvious thing. Don't use "this" or "which" to refer to a whole clause.
- Keep verbs and small words such as "that" when they make the structure clear.
- Repeat articles when they prevent a misread. Make clear what "and" or "or" joins.
- Use periods instead of semicolons or em dashes. Avoid slashes and plural forms such as "file(s)". Make any parentheses contain a grammatical unit.
- Call each thing by one name. Skip idioms, colloquialisms, Latin abbreviations, and metaphors.

Source: John R. Kohl, *The Global English Style Guide* (SAS Press).

## Voice and repo specifics

- Apply [unslop](../unslop/SKILL.md) to every doc.
- Apply every layer except Diátaxis to PR descriptions and commit messages. Keep PR descriptions brief. Link long logs, SHA lists, and metric tables instead of pasting them.
- Follow the product's copy guidelines for UI strings.
- Indent code snippets with tabs. Use real paths and symbols. For each count or tree claim, include the command that verifies it at the commit that lands it.
