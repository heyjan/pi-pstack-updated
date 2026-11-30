### Autopilot-stack

Run the Autopilot-full playbook, but do not merge. Approval and local-process limits remain unchanged.

1. **In place of step 5, stop at verified.** Stop when each PR is verified and green at its current head, then hand the PRs to the operator. After the handoff, nobody pushes without the operator's go. Every foreground audit re-reads this file by absolute path with Autopilot-full, so each audit sees the no-merge rule.
2. **Stack a PR only when it builds on another PR.** This is the one exception to step 3. Base the PR on the other PR's branch instead of trunk, per **Size and stacks** in `playbooks/opening-a-pr.md`. In place of step 2's rebase onto trunk, each PR rebases onto its parent PR's branch, and the stack root rebases onto trunk. A new head on the lower PR restacks the PRs above it. A PR whose `git patch-id` the restack leaves unchanged keeps its verdict. Each restack push follows step 2's explicit confirmation and lease-pinned force-push rule.

**Reply:** list each PR with its verdict, in place of what merged.
