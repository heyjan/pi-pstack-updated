---
name: principle-foundational-thinking
description: "Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious."
disable-model-invocation: true
---

# Foundational Thinking

Get the data shape right before writing logic. Define core types early, trace every access pattern, and choose structures that match the most common paths. Unify repeated structures, not every repeated line.

Before sharing state between actors, ask what happens if another actor modifies it at the same time. If the change can affect the first actor, isolate the state.

Remove dead code first. Then add what every later phase needs, such as CI, tests, and shared types. Keep commits small and single-purpose.
