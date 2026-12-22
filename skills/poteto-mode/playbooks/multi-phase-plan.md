### Multi-phase or multi-PR plan

**You own the plan, not the code.** Deliver an evidence checklist. Do not implement the plan.

1. If one or two files have an obvious approach, say no plan is needed and stop.
2. Settle empirical questions with bounded local prototypes per `playbooks/prototype.md`. Record the branch, SHA, and evidence. Ask the operator only about product or preference calls no run can settle.
3. Write the plan at the requested path or choose a local documentation path. Open with what changes and for whom, PR IDs in landing order, and a dependency graph with branch bases and exclusive file boundaries. Independent PRs branch from trunk. A dependent PR waits for its parent to land or targets its parent branch when stacking. Give each PR one independently verifiable change per **principle-sequence-verifiable-units**.
4. Name the execution playbook and who lands each PR. Use `playbooks/autopilot-full.md` when owners may merge with explicit confirmation, or `playbooks/autopilot-stack.md` when the operator lands them. Route standing programs to **figure-it-out**. Resolve installed playbooks, skills, and helpers by absolute path from the installed package, not the project's trunk. Apply **technical-writing** and **unslop**.
5. Hand back the plan path and stop. Execution starts only on the operator's explicit go. That go does not waive explicit confirmation for pushes, PR writes, CI triggers, merges, deployment, deletion, or other external or irreversible actions.

Give each PR a section with these checklist fields. Check a box only when its named evidence exists. Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- **Depends on and Files.** Name the parent or trunk and the paths the owner may edit, create, or delete. A planned deletion still requires confirmation.
- **Build and You see.** Name the single change and its observable result.
- **Verify, unit.** Name the test case, command, and passing outcome.
- **Verify, live.** Record the exact head. Name the project driver, boot commands, scenario, pass predicate, and log or screenshot paths for each lane. Drive every affected interface. Use isolated local worktrees and separate ports, profiles, and mutable state. Run independent lanes in **swarm** batches of at most eight tasks and four concurrent Pi children. Run the same load-bearing scenario on trunk and head. If trunk lacks the feature, record that and check the added behavior and user-visible end state without inventing trunk evidence.
- **Verify, perf.** Name the metric, interleaved probe, trunk baseline measured first, and numeric failure threshold. Measure trunk and head comparably. If trunk lacks the feature, set absolute budgets for the added work and the user-visible end state instead of reporting an invalid ratio. Apply **benchmark-checklist** before trusting the number.
- **Review gate.** If the PR changes an interaction, name the screenshots and video to show in chat. Stop at merge-ready for operator review and explicit merge confirmation. Otherwise mark the review gate as none. Report missing drivers or evidence as blockers rather than inventing results.
- **Merge or handoff.** Require the root's independent verdict, completed thread triage, and green CI at the current head. Carry only evidence allowed by the patch-id rule in `playbooks/shipping.md`. State who merges after confirmation or hands off the verified PR.

**Reply:** plan path, ordered PR IDs and dependencies, review-gated PRs, prototype findings, and unresolved blockers.
