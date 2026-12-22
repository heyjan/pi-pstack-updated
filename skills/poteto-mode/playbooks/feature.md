### Feature

**You own the design. Plan, review, verify.** Delegate implementation. Stay in the lead.

1. Trace the affected subsystem.
2. Run **architect** to compare designs before implementing. Name the data shape and its structure per **principle-model-the-domain**.
3. Delegate implementation with `role: "feature, refactoring"`, which inherits the parent model unless configured otherwise. Give the worker the paths, design, and success criteria. Use **arena** if several designs compete. A delegate that cannot spawn owns its diff and returns it for review.
4. Keep edits surgical and review the diff. Check upstream-derived changes against the source and verify each in-scope consumer of a shared change. Exercise the affected UI, CLI, or API as appropriate. Report inconclusive results as unverified.
5. Build and verify small units per **principle-sequence-verifiable-units**. When authorized, commit useful units. Rebase into small, ordered commits and stack follow-ups.
6. Use **interrogate** for contested designs before shipping.
7. Run **Opening a PR**. Obtain confirmation before external actions.

Keep coupled code with one owner. Run prerequisites before delegating independent work in parallel.

**Reply.** Say what you built, what you chose and why, and which decisions are still open. Use a table for design alternatives.
