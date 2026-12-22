### Autopilot-stack

Run `playbooks/autopilot-full.md`, but do not merge. Approval and local-process limits remain unchanged.

1. **In place of step 5, stop at verified.** Stop when each PR is verified and green at its current head, then hand the PRs to the operator. Include screenshots and video for interaction review. After the handoff, nobody pushes without explicit confirmation. Every foreground audit re-reads this file by absolute path with Autopilot-full, so each audit sees the no-merge rule.
2. **Stack a PR only when it builds on another PR.** This is the one exception to step 3. Base the PR on its parent's branch per `playbooks/opening-a-pr.md`. In place of the rebase in Autopilot-full step 2, the child owner rebases onto the parent's tip and the root PR's owner rebases onto trunk. Restack dependent PRs when a lower head changes. Follow `playbooks/shipping.md` for evidence reuse and require green CI at each new head. Each restack push follows Autopilot-full step 2's explicit confirmation and lease-pinned force-push rule.

**Reply:** list each PR with its verdict, in place of what merged.
