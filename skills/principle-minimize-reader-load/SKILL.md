---
name: principle-minimize-reader-load
description: "Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope."
disable-model-invocation: true
---

# Minimize Reader Load

Count the layers a reader has to trace and the hidden or mutable state they have to remember. The two costs are independent. Like [Guard the Context Window](../principle-guard-the-context-window/SKILL.md), this principle treats working memory as limited.

- Inline layers that only forward calls, such as one-caller wrappers and pass-through adapters.
- Prefer returns over mutations, locals over fields, fields over module state, and module state over globals. Derive values instead of keeping copies in sync.
- Name an invariant once at the boundary, not in every consumer.

Can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? If not, cut layers or shrink state scope.
