---
name: principle-explain-the-number
description: "Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think."
disable-model-invocation: true
---

# Explain the Number

- **Write the decision before you run.** Name the result that would change it and the noise floor. Stop when the run-to-run spread is larger than the effect.
- **Ask "why not double?"** Use a profile or counters from a run to name the resource or code path that limits the result. A guess from reading the code is not evidence.
- **List what else the number could measure.** Rule out errors, skipped or cached work, code that never ran, unequal tuning, noise, and work too small to matter.
- **Keep the run count, the spread, and the limiting factor with the number.**

For performance, use the [benchmark-checklist](../benchmark-checklist/SKILL.md) skill. For an eval, ask whether every run did the task, whether the gap holds across trials and models, and whether the scenario matters.
