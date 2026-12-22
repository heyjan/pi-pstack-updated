### Bug fix

**You own this task. Plan, review, verify.** Delegate investigation and the fix in bounded tasks. Stay in the lead. Size each task's scope and review to difficulty per Subagents.

Be scientific. Every shipped line traces to runtime evidence. A change that might help is a hypothesis, not a fix. Revert changes motivated by a refuted hypothesis. Ship only the smallest change the evidence justifies.

1. Reproduce it yourself on the matching surface with available project tooling, even when a debug protocol says to ask the user. Ask only after driving as far as the tooling permits and stating why it cannot reach the target. If direct repro fails, synthesize the trigger, tighten conditions, or instrument until it fires.
2. Binary-search the cause. Seed hypotheses with a trace of the affected subsystem and **why** for regression history. Each pass takes the split that eliminates the most candidates using runtime evidence. Instrument unclear program state and read it while the code runs. Use bounded foreground probes for a stubborn hunt. Pi has no built-in wake loop. Confirm the surviving mechanism before choosing a design or requesting independent review.
3. Plan the fix. If it crosses a function boundary, `architect` first. Delegate a specific scope using the configured `bug-fix` role, default `inherit-parent`, and review its diff.
4. Verify on the same surface. The original repro now passes. Inconclusive or wrong-surface is not a pass. Unit tests show branch behavior, not bug absence.
5. Stage the failing repro before the fix in git history when commits are authorized. Use **tdd** when a cheap local test path exists. Skip when expensive, integration-heavy, or unclear. Apply **principle-sequence-verifiable-units**, failing test first and fix on top.
6. Run **Opening a PR**.

**Reply:** what was broken, root cause, fix, and verification. Paste failing-then-passing repro output verbatim.
