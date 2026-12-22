---
name: principle-make-operations-idempotent
description: "Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs."
disable-model-invocation: true
---

# Make Operations Idempotent

Make every state-changing operation converge to the correct state, no matter how many times it runs or where the previous run stopped.

Read the current state, compare it to the goal, and apply only the difference. Do not rely on what the previous run intended to do.

Use evidence that lets the next run tell what is stale at every possible stopping point. This applies to locks, temporary files, partial records, and claimed jobs. For example, write to a temporary path and rename it into place.

Ask what happens if the operation runs twice or if the previous run crashed at each possible stopping point. If the answer depends on what the previous run left behind, add a reconciliation step.
