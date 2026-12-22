---
name: no-prose
description: "Audit agent-facing prose, encode enforceable rules as code, types, lints, or tests, and prune the rest by blinded ablation. Use for /skill:no-prose."
disable-model-invocation: true
---

# No prose

Audit agent-facing prose, replace enforceable rules with checks, and keep only prose that proves its value when tested against versions without it. Scope defaults to the repository root or the files and directories the caller names. An audit-only request does not authorize edits. Get explicit confirmation before external or irreversible actions, including file deletions and external eval runs.

## 1. Inventory and classify

List unstructured agent-facing files in scope, including `AGENTS.md`, `CLAUDE.md`, `.pi/skills/**`, and architecture or spec docs. For multiple files, record bytes per file and in total before and after edits. Classify each claim as a restatement of code or types, mechanically enforceable, or a judgment call a check cannot replace.

## 2. Enforce first and remove redundant prose

Apply **principle-encode-lessons-in-structure** before testing any remaining prose.

1. Remove claims that restate code, types, package scripts, or rules an existing check enforces.
2. Convert the remaining enforceable claims into types, typed APIs, lints with actionable errors, or tests. Show that each new check fails on a real violation before removing the redundant text.
3. Keep operational, runtime, security, and policy guardrails until real enforcing code exists and passes verification. A speculative replacement is not enforcement.
4. Keep always-on instructions such as `AGENTS.md` short. Put task-specific judgment in on-demand skills or scoped docs, not in root instructions.

Stop here if no prose survives, or if one short file contains only necessary guardrails that no check can enforce. For an audit-only request, report findings and the next step without running an ablation or padding the reply.

## 3. Run a blinded ablation eval on surviving prose

Follow the [Eval playbook](../poteto-mode/playbooks/eval.md).

1. Pick one or two representative real tasks with an objective rubric and automated stress or probe tests.
2. Preregister the prune rule. For example, drop the larger text set unless its median beats the smaller set by at least two points with no probe regressions.
3. Run three fresh, isolated replicates per condition on clean commits that differ only in the instructions under test. Keep required operator and runtime safeguards in all arms. Use isolated Pi runs with only the assigned skills and instructions loaded. Do not let default package discovery or the bundled worker brief repopulate an arm.
   - A has the full current instructions and skills.
   - B has domain-only instructions.
   - C has minimal root instructions and no extra skills or docs.
4. Audit scoped transcripts for actual file opens and leaks. Distinguish files the agent opened from text present in the prompt. Flag any reads across arms, including sibling branches, Git history that reveals variants, or other runs.
5. Grade blinded diffs and built artifacts. Remove identifying branch names, commit SHAs, and agent notes. Use automated probes and, for subjective scoring, a judge from another vendor. Counterbalance the order of pairwise comparisons.

## 4. Report, prune, and encode failures

1. Report medians, replicate spreads, probe pass rates, and byte counts across all three conditions.
2. List instructions never opened, leaks and blinding defects, and cases where extra prose helped or hurt.
3. Apply the preregistered prune rule. Do not keep text that missed the bar unless a required guardrail prevents removal. Report the reason and obtain confirmation before deleting files.
4. Turn recurring failures into tests, types, or lints rather than adding prose.
