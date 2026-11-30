### Visual parity

**You own pixel-exact equivalence. The baseline is the spec. Do not touch it.** Verify by image diff, not by eye.

1. Establish the baseline before migration. Screenshot the current component across its states, plus the target when matching implementations. No baseline means no parity claim. This is a blocking prerequisite.
2. Hold the anti-shortcut rules. No harness changes, baseline tampering, or component restructuring just to pass a diff. If the baseline looks wrong, stop and ask.
3. Migrate one component at a time. Parallelize across separate worktrees, one owner per component per **principle-separate-before-serializing-shared-state**. Shared primitives migrate first.
4. Verify each component against its baseline through image diff on the matching surface using available project tooling. A nonzero diff fails. Investigate and rerun bounded probes until zero. Do not assume a background wake loop exists.
5. Run **Opening a PR** per component or safe batch.

**Reply:** components migrated, each diff result, baseline harness path, and what remains.
