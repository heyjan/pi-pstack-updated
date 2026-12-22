---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /skill:arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Open `pstack_todo` with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Read `arena runners` in `~/.pi/agent/pstack/models.json` through `pstack_config`. Default to two `inherit-parent` seats. A single value fills both seats. A list supplies one seat per entry. For `auto` or `inherit-parent`, omit `model` and `role`. Otherwise use listed Pi `provider/model` selectors.

   If Pi rejects a selector, use `pstack_config` with `action: "list-models"` to try the closest selector in the same family. Drop the seat if no substitute runs. Match families by the prefix before the first hyphen in the model ID's last segment. Restore the minimum of two seats, or one for a one-entry list. Repeat a remaining model or inherit the parent if none remain. Report fallbacks, dropped seats, and any lack of model diversity. Don't change configuration.

   Add runners for distinct designs. Repeat a model when generation matters more than independent judgment. Size tasks per **poteto-mode** Subagents.
4. Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Pass `tasks` with `agent: "poteto-agent"` to `subagent` in bounded batches. Give each candidate the shared task, grounding path, exclusive output path, and a request for the artifact and a short rationale. The tool supplies the worker brief. Assign the candidate task only, not the arena workflow. Limit writes to the assigned path. External or irreversible actions require explicit confirmation. Calls block with at most eight tasks and four children at once.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

Wait for all candidates to finish. Read the parent model from `PI_PROVIDER` and `PI_MODEL`. Try explicit selectors in `arena cross-judge pool` in order. `auto` and `inherit-parent` never judge. Use only a model from a different maker, regardless of Pi provider. If you can't identify the parent model, try the explicit entries and report that the vendor check didn't run.

If Pi rejects a selector, use `pstack_config` with `action: "list-models"` to try the closest substitute from the same family and maker, preferring the same model. Report the fallback and move to the next entry if it doesn't run. An unconfigured pool has only `inherit-parent`. If no judge runs, report the skip and pick the base yourself in Phase D.

Run one `poteto-agent` judge with the chosen `model`, the rubric, and candidate paths. Forbid edits and nested orchestration in the brief. Pi doesn't enforce a read-only sandbox. Ask for scores on each criterion and a recommended base with rationale. Read the candidates yourself after the blocking call returns.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
