# Pi-port fixes and Orchestrate removal

November 30, 2026, 13:12 UTC. This step resolved the two items that the [0.15.42 update](20261130T113521Z-upstream-bf0c7cd.md) left pending. It also fixed three skills that still described Cursor primitives. The changes ship in `pi-pstack-updated` 0.2.0.

## Orchestrate removal

Upstream pstack 0.15.43 (`2f87c85`) deletes the Orchestrate playbook and sends program-scale work to `figure-it-out`. The Pi port does the same instead of porting the Cursor-specific rewrite in `c742dd6`. At the time of this change, three other Pi ports of pstack on npm also shipped without Orchestrate: `@casualjim/pi-pstack`, `@zenspc/pi-pstack`, and `@justjoshn/pi-pstack-v2`.

Removed:

- `skills/poteto-mode/playbooks/orchestrate.md`
- `skills/poteto-mode/scripts/orch/`

Changed:

- `skills/poteto-mode/SKILL.md`, `skills/poteto-mode/playbooks/multi-phase-plan.md`, `skills/poteto-help/SKILL.md`, and `README.md` route a standing program to `figure-it-out`.
- `skills/poteto-mode/scripts/package.json` drops `orch` from its test entry.

## Skill fixes

The swarm skill still described Cursor cloud workers. It now describes local Pi workers:

- Workers are local Pi child processes, not cloud workers.
- N is the total worker count. Pi runs at most eight tasks per `subagent` call and four at once, so a larger N runs in bounded batches.
- A worker that must start from a non-default branch gets a worktree on that branch as its task `cwd`. The Cursor `cloud_base_branch` option is gone.

The reflect skill gave all three reviewers the `reflect judgment, divergent, synthesizer` role. The Tooling reviewer now uses `reflect tooling`, and the reviewer table names roles instead of models.

The setup-pstack skill said a panel role could take a list of models only through a manual edit of the JSON file. It now says to call `pstack_config` with `action: "set"`, the role, and a `models` array. The interactive `/setup-pstack` picker still sets one model per role.

## User configuration

The five retired roles `how explorer`, `how explainer`, `how critics`, `why investigators`, and `why synthesizer` were removed from `~/.pi/agent/pstack/models.json` on the machine that ran the update. Thirteen roles remain. Other machines can delete the same entries by hand. Nothing reads them.

## Validation

- Pi's skill loader loaded 52 skills with no diagnostics.
- Every link resolved.
- The three subagent string-content tests passed.
- A fresh Pi child saw 13 roles.
- The helper tests did not run, because Bun was not installed. Only the `orch` test entry was removed from the helper package.

## Backup

A full copy of the package and `models.json` before the change was kept as a local backup.
