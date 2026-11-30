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
3. Pick the runners from the `arena runners` role in `~/.pi/agent/pstack/models.json`, available through `pstack_config`. Default to two `inherit-parent` seats. A configured scalar supplies both default seats; a list supplies one seat per entry. `auto` or `inherit-parent` means the parent model, so omit `model` and the alias role and let the tool inherit. For explicit entries, use listed Pi `provider/model` selectors. A model's family is its maker, read from the model id after the last `/` as the text before the first hyphen, such as `claude`, `gpt`, or `gemini`. The Pi provider that serves it does not count. If Pi rejects a selector, use `pstack_config` with `action: "list-models"`, run that seat on the closest listed selector of the same family, and report the fallback. When the family has no listed selector, drop the seat and say so. If dropped seats leave fewer than two runners, add runners until there are two, or one when the role has one entry. Run each added runner on a remaining runner's model, or omit `model` so it inherits the parent model when none remain, and say so. Do not change configuration. Spawn more runners when the arena covers multiple design directions. Use the same model N times when generation matters more than independent judgment; otherwise report any lack of model diversity. Size each bounded task per **poteto-mode** Subagents. Pi's tool has no per-task effort or speed property.
4. Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Spawn candidates through one Pi `subagent` call with its `tasks` array and `agent: "poteto-agent"`. Each brief includes the task, shared grounding path, its own output path, the absolute `poteto-mode/SKILL.md` path, and instructions to produce the artifact and a short rationale naming alternatives and rejections. Assign only the candidate task, not this orchestration workflow. Pi calls wait for completion and run at most four children concurrently, with at most eight tasks per call. For larger arenas use bounded batches, not an unsupported background flag.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, choose the judge from the `arena cross-judge pool` role in `~/.pi/agent/pstack/models.json`. The judge is never from the parent model's family, as step 3 of Phase A defines families. Read the parent model from `PI_PROVIDER` and `PI_MODEL`. An `auto` or `inherit-parent` entry is the parent model, so it never judges. Try only the explicit selectors from another family, in pool order, and pass each as `model`. If Pi rejects one, use the closest listed selector of the same model from `pstack_config` `list-models`, or move to the next entry when there is none. The role defaults to `inherit-parent`, so an unconfigured pool has no judge. If no entry from another family runs, skip the judge, pick the base alone in Phase D, and say so. If you cannot tell the parent's model, try the pool's explicit selectors in pool order and say that the family check did not run.

When a judge qualifies, spawn one `poteto-agent` judge on it with an explicit read-only task, the rubric, and completed candidates by path label. It scores each criterion and recommends a base with rationale. Forbid edits and nested orchestration in the brief; this is an instruction, not an enforced sandbox. The call blocks, so read the candidates yourself in Phase D after it returns. Don't spawn the judge while candidates are still writing.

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
