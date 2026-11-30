### Feature

**You own the design. Plan, review, verify.** Delegate implementation. Stay in the lead.

1. Trace the affected subsystem.
2. `architect` for parallel design exploration.
3. Write the throughput checkpoint as four todo items. A dimension that does not apply keeps its item with `n/a: <reason>`:
   - **Blocking first steps.** Gates run before fan-out.
   - **Independent workstreams.** Disjoint writes parallelize. Shared writes serialize.
   - **Shared mutable state.** Split the target first per **principle-separate-before-serializing-shared-state**. Serialize only for real invariants.
   - **Smallest safe decomposition.** If one worker is best, name why.
4. Delegate bounded code-writing with the configured `feature, refactoring` role, default `inherit-parent`. Name the files, data shape, organizing structure per **principle-model-the-domain**, and success criteria before logic. Size scope and review to difficulty per Subagents. When several valid shapes compete, use **arena** so runners expose alternatives and a cross-judge guards the pick. Delegation provides review separation, not saved lines, and is mandatory for the root. A delegate forbidden to spawn owns its bounded diff and returns it for independent review instead of waiting on a nested agent. Review the diff yourself. Follow Comments. Make surgical edits and re-ground upstream-derived files against their source. Port shared-primitive improvements to all in-scope consumers and verify each. Commit useful units when authorized.
5. Verify on the matching surface. Inconclusive or wrong-surface is not a pass. Flag it.
6. Rebase into small, ordered commits. Stack follow-ups. Apply **principle-sequence-verifiable-units**, building and verifying each unit before the next.
7. If the design is contested, `interrogate` before shipping.
8. Run **Opening a PR**.

Code-coupled work goes to one bounded owner with the checkpoint inline. The root keeps the playbook. That owner may fan out within its assigned slice when permitted. Root fan-out is for independent artifacts such as audits, investigations, and competing experiments. Rewrite the checkpoint at phase boundaries. Spawn a fresh owner with consolidated scope for each new round.

**Reply:** what you built, what you chose and why, the throughput checkpoint, and open decisions. Tables for design alternatives.
