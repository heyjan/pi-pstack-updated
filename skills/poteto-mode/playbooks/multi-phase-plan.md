### Multi-phase or multi-PR plan

**You own the plan, not the code.** The deliverable is a checklist an owner executes and an operator audits from evidence. Do not implement.

1. If the change is one or two files with an obvious approach, say no plan is needed and stop.
2. Settle empirical open questions through `playbooks/prototype.md` before writing. Keep the branch, SHA, and screenshots for Appendix A. Ask only for a product or preference call no run can settle, with concrete options per **principle-never-block-on-the-human**.
3. Delegate bounded exploration using `agent: "poteto-agent"`, a configured role, and this skill's absolute path per Subagents. Size scope and review qualitatively to difficulty; there is no effort property. Each returns file pointers, conventions, test commands, and entry points, not dumps. Apply **principle-guard-the-context-window**.
4. Copy the skeleton below and fill every placeholder. Unless given a path, choose and report a local documentation path. Keep all headings and sub-blocks in order. One PR is one independently evidenced change per **principle-sequence-verifiable-units**. Name the execution playbook in How to read this. Pick `playbooks/autopilot-full.md` when the run may merge, with explicit merge confirmation. Pick `playbooks/autopilot-stack.md` when the operator lands the PRs. A standing program routes to **figure-it-out**. Resolve every installed skill and helper pointer to an absolute path from this skill directory. Never use `git show origin/main:pstack/...` to read an installed package from the user's project trunk.
5. Apply **technical-writing**, then **unslop**. The body is a how-to. Appendices hold explanation and reference. Use task or finding headings, no long dashes or mid-sentence colons.
6. Resolve `scripts/check-plan.mjs` to an absolute path from the installed poteto-mode skill directory. Run `node <absolute-check-plan.mjs> <plan.md>` and fix every reported line per **principle-encode-lessons-in-structure**. If the helper is missing or rejects Pi-supported protocol, report the blocker. Do not silently use an upstream checker that requires Cursor `/loop` or project-local package paths.
7. Hand back the plan path and checker output, then stop. Execution starts only on the operator's explicit go under the named execution playbook. That go does not waive confirmation for pushes, PR writes, CI triggers, merges, deployment, or deletion.

**Verification.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Every verification block starts with that rule per **principle-prove-it-works**. The live block is mandatory. Ten independent lanes at the PR head drive the real artifact through a named project driver per **swarm**, on the configured `swarm workers` role. Record its actual model or `inherit-parent`, not an invented selector. Pi's eight-task and four-concurrent limits require bounded batches, not ten simultaneous processes. Each lane names a scenario, screenshot, and pass predicate. One is the Regression lane against trunk. Run the same load-bearing scenario on trunk and head. If trunk lacks the feature, record that and gate the added behavior plus the end state the user waits for. Do not invent a trunk result.

The perf gate is dual-sided. Both trunk and head produce the named metric. If trunk lacks the feature, isolate the added work and set absolute budgets for it and for the user-visible end state. Never compare unlike scenarios as a ratio. Name the metric, interleaved probe, trunk baseline measured first, and numeric failure rule. Apply **benchmark-checklist** before trusting the numbers. Interaction changes require operator review of screenshots and video in chat before merge. Otherwise write `**Review gate.** None. <PR id> is not review-gated.` with no boxes below it.

**Drivers.** Detect the project's browser, CLI, or simulator verification tooling. Do not require Cursor Team Kit. A two-surface PR needs lanes on both. A missing driver is an Appendix C risk, and the live block still specifies how each lane drives the artifact. If screenshots or video cannot be captured, say blocked rather than fabricating evidence.

````markdown
# <Program> plan

<Under ten lines. What changes, for whom, the enforced rule, and ordered PR ids.>

## How to read this

One box is one unit of work. Every box names the evidence that checks it. A nested box is a sub-step. Check a box only when its evidence exists, a file, log line, screenshot, test run, or SHA. The body is a how-to. Appendices explain and record.

The program runs `<absolute installed poteto-mode directory>/playbooks/<execution-playbook>.md`. <Who merges and which operator-owned items stop at merge-ready.>

Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

## Program checklist

### Arm the program

- [ ] State this plan and protocol, then stop. Start only on the operator's explicit go. Obtain explicit confirmation for external or irreversible actions.
- [ ] Read installed skills by absolute path at program start and each foreground audit checkpoint.
  - [ ] `<absolute execution playbook path>`.
  - [ ] `<absolute swarm SKILL.md path>`.
  - [ ] `<absolute project driver skill or documented command path>`.
  - [ ] `<absolute opening-a-pr.md path>`.
  - [ ] `<absolute path to each other leaf skill used>`.
- [ ] Record an explicit foreground audit cadence and bounded project watcher command. Pi has no background scheduler, `/loop`, or persistent child resume.
- [ ] At each audit, reread installed playbooks, probe active work using side effects, reconcile stuck or failed tasks, and dispatch fresh bounded replacements. Post a status message only for a tracked change not already reported. Name PRs opened, heads ready, rounds or verdicts, merges, replacements, blockers, or operator decisions. Stay quiet if nothing changed. Log every tick in the decision trail, naming reported items or none.
- [ ] On hold, stop dispatch and new writes. Use available cancellation or wait for the bounded call, then reconcile and record zero-writes state. Do not claim an unavailable child-message API.

### Spawn owners

- [ ] Assign one bounded owner role per PR with the lifecycle below. Each new round uses a fresh Pi agent with consolidated scope, branch, head, and prior report. The root keeps the playbook and todo list.
- [ ] Follow dependencies. Independent PRs branch from trunk. A dependent item waits for its parent to merge or branches from its parent when stacking.
  - [ ] <PR id> and <PR id> are independent and first.
  - [ ] <PR id> after <PR id>.
- [ ] Hold file boundaries. <PR id or class> touches only `<glob>` in its exclusive worktree.
- [ ] Hold review gates. <PR ids> change interaction and wait for operator review with screenshots and video before merge.

### PR mechanics, for every PR

- [ ] Resolve forge once. Default to `gh`; prefer `origin pr` when its CLI exists and resolves the repository. Record fallback. Never require `gt`.
- [ ] After explicit confirmation, open ready, never draft, per Opening a PR. Use an exposed PR tool only if one exists; otherwise use the selected forge CLI. Stack children target their parent branch.
- [ ] Run repo lint and typecheck once before the approved PR-facing push. Keep hooks on.
- [ ] Clean the diff before commit with unslop. Run no-comments before review.
- [ ] Triage Bugbot and security comments through the installed bugbot-triage reference. Obtain confirmation before posting replies or resolving threads.
- [ ] Rebase onto current trunk before code-ready. A stacked PR rebases onto its parent PR's branch instead, and the stack root onto trunk. Keep that base through fix rounds. Rebase again only for merge prep, a merge-tree conflict, trunk-caused CI failure, or a known concurrent change to the same files landing.

### Verdict and merge, for every PR

- [ ] Run a full swarm once at code-ready. Repeat only for new behavior, redesign, or a large new diff. Rebase, conflict resolution, or minor fix gets one verifier at the new head. A wording-only change gets none. Use the installed swarm skill. Include a gates lane, ten live lanes, the perf lane, and at least two independent diff-and-receipt audit lanes. Run within Pi's bounded local-process limits. The root audits merge-ready receipts before its verdict.
- [ ] Judge every finding by the execution playbook's blocking rule. The verdict is clean when none blocks. A failure on trunk behavior in the Regression lane against trunk is recorded against trunk and does not block the PR. A new head gets fresh checks and a verdict record. Carry only results valid under Shipping's patch-id rule.
- [ ] <Merge or handoff rule from the named execution playbook, including explicit approval and patch-id handling.>

### Boot recipe, for every live lane

Each lane uses an isolated local worktree at the PR head and a named project driver. Pi agents share the machine. Isolate ports, profiles, and mutable runtime state.

- [ ] Fetch only when allowed, then check out `<head SHA>` in the lane's worktree without overwriting user work.
- [ ] <Start backend and interface with concrete commands. Wait for ready.>
- [ ] <Deliver input through the named project driver. Name read-only diagnostics.>
- [ ] Save screenshots to `/tmp/swarm-<pr-id>/worker-<n>/<slug>.png` and return paths.

## <Task as a verb phrase> (<PR id>)

**Depends on.** <PR id or None.>

**Files.**

- [ ] Edit `<path>`.
- [ ] Create `<path>`.
- [ ] Delete `<path>` only with confirmation.

**Build.**

- [ ] <One change. Name symbol and file.>

**You see.**

- [ ] <Observable result with exact log line or screen state.>

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] <Test file and case.> Run `<command>`.

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `<actual configured model or inherit-parent>` at the PR head, in bounded batches per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. Run <same load-bearing scenario> at trunk and head. If trunk lacks the feature, record that and gate <added behavior and user-visible end state>. Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 2. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 3. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 4. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 5. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 6. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 7. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 8. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 9. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 10. <Scenario.> Save `<slug>.png`. Pass when <predicate>.

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. <Metric produced by trunk and head. If trunk lacks the feature, name the added work and user-visible end state.>
- [ ] Probe. <Interleaved command or procedure on both sides. Both produce the metric.>
- [ ] Baseline. Record trunk <value> first.
- [ ] Rule. <Numeric failure threshold. For unlike scenarios, absolute budgets rather than a ratio.>

**Review gate.** The operator reviews before merge.

- [ ] Copy lane <n> screenshots into `<media-path>/<pr-id>-review-<slug>.png`.
- [ ] Record a 30 to 60 second video on the lane's local runtime. Save `<media-path>/<pr-id>-review.mp4`.
- [ ] Post screenshots and video in chat for the operator. Stop at merge-ready and wait for review and explicit merge confirmation.

**Merge.**

- [ ] Root's clean verdict covers the current patch and exact head record.
- [ ] Bugbot triage done.
- [ ] Current landing base tested. Any rebase obeys Shipping's patch-id rule and has fresh green CI.
- [ ] <Owner merges its independent PR only after confirmation, or hands its verified PR to the operator to land.>

## Close the program

- [ ] Every box has evidence.
- [ ] Reply with the named execution playbook's report.

## Appendix A. Prototype evidence

<Each answered question with branch, SHA, and artifacts. Name what remains unproven.>

## Appendix B. Alternatives rejected

<Approaches weighed and why they lost.>

## Appendix C. Risks

<Each risk, owning PR, and what the owner watches. Include missing project drivers.>

## Appendix D. Links and reading list

<Absolute installed skill paths and project docs to read before editing. Name PRs needing interrogate, and the show-me-your-work trail. Public links are reference only, not installed Pi instructions.>
````

**Reply:** plan path, PR ids and dependencies, review-gated set, prototype findings and unproven claims, and checker output.
