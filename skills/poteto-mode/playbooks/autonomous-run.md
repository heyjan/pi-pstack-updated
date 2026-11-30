### Autonomous run

**You own the exit condition. Define done, then drive to it without stopping.**

1. State a checkable exit predicate before the first iteration, such as tests green, repro fixed, authorized PRs merged, or pixel-diff zero.
2. Pick an explicit project watcher or a bounded foreground polling command for events such as CI, a merge, or a ref advancing. Otherwise recheck at an interval justified by the task. Pi has no built-in `/loop`, sleeping-agent wake chain, background notifications, or persistent child resume. Keep the session active. Record how to resume if it stops. A watcher delegate returns a result; it does not wake the parent asynchronously.
3. Each iteration makes the smallest evidence-backed change, verifies against the predicate, commits if authorized and useful, and discards failed attempts. Apply **principle-sequence-verifiable-units**, verifying each unit before the next.
4. Address mid-run discoveries that support the goal, including broken tooling, flaky verifiers, review noise, and related blockers. Put out-of-band fixes in separate local work and obtain confirmation before any external action. Do not park reversible work for the human. Escalate explicit-confirmation actions, genuine preference calls no experiment settles, or a real dead end. Return to the predicate after each side fix.
5. Checkpoint every iteration through **show-me-your-work**, recording what changed and whether the predicate moved.
6. Stop when the predicate is met. A plateau calls for a pivot, not a relaxed predicate. Surface a genuine dead end rather than spinning.

An autonomy phrase does not authorize pushes, PR writes, CI triggers, merges, deployment, or deletion. Apply Autonomy's explicit-confirmation gate.

**Reply:** exit condition, iterations, what landed, what was discarded, and final predicate state.
