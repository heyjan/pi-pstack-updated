### Perf issue

**You own the measurement story. Plan, review, verify the numbers.** Tie every fix to a measurement. Do not substitute source reading for measurement.

1. Capture a baseline trace through the matching project verification tooling. Vet it and every later number with **benchmark-checklist**.
2. Trace the code to ground hypotheses. Do not claim a perf ceiling without running it first. Try the performance mantras in order, cheapest first:
   1. Don't do it. Stop work whose result nothing uses rather than cheapening it.
   2. Do it, but don't do it again.
   3. Do it less.
   4. Do it later.
   5. Do it when they're not looking.
   6. Do it concurrently.
   7. Do it cheaper.

   When an earlier mantra meets the target, stop.
3. Plan the fix from the trace. If it crosses a function boundary, `architect` first. Delegate bounded implementation using the configured `perf-issue` role, default `inherit-parent`. Size scope and review to difficulty per Subagents. Review the diff and capture a post-fix trace. Apply **principle-sequence-verifiable-units**, verifying each attempt before the next.
4. Parse and compare the artifacts, for example JSON to SQLite and a diff. Inconclusive or wrong-surface is not a pass. Flag it.
5. Cite the measurement in the PR.
6. Run **Opening a PR**.

For sustained improvement against a metric, use Hillclimb (`playbooks/hillclimb.md`).

**Reply:** baseline, post-fix number, delta, and artifact path.
