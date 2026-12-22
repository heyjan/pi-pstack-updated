# Changelog

This file lists user-facing changes to `pi-pstack-updated`. Pi shows new entries after an update. Sync details live in [`docs/upstream-sync/`](docs/upstream-sync/README.md).

## [0.1.1] - 2026-12-22

- Ported pstack 0.15.51. Added `/skill:no-prose` to audit agent-facing instructions, replace enforceable rules with checks, and test which prose still helps.
- The Eval playbook now preregisters decisions, pairs changes with an unchanged control, runs deterministic checks first, repeats noisy trials, and audits scoped traces for leaks. It presents blinded pairs for prose or judgment.
- Ported pstack 0.15.49 and 0.15.50. `/skill:statechart` now compiles Lean 4 proofs into dependency charts, proof trees, and audit reports. It keeps the TLA+ workflow and adopts the shorter Statechart and SVG instructions.
- Added `/skill:reframe` from upstream pstack 0.15.48. It distinguishes plausible interpretations of a brief, teaches domain terms with verified sources, and rewrites the brief without doing the work.
- Reviewed the upstream range through 0.15.46. Shortened Poteto Mode, Arena, the PR and planning playbooks, both writing skills, and 14 principle skills. Kept Pi approval gates, model roles, and subagent limits.
- `poteto-agent` starts with a compact worker brief instead of the full Poteto Mode skill. `/figure-it-out` no longer assumes every design needs an Arena panel.
- `/reflect` reads the Pi transcript in one pass instead of starting four subagents. Explicit approval is still required before skill edits or tracker submissions.
- `/architect` compares two designs without a panel by default and uses `/arena` for large or contested designs. The optional design checkpoint stays.
- `/setup-pstack` no longer offers the two reflect roles or `architect runners`. Existing model files are left untouched.
- Removed `check-plan` and its tests. The multi-phase planning playbook still reviews the evidence checklist and stops for explicit approval before execution.
- Added a native Windows `/statechart` launcher, normalized TLC's CRLF output, and made worker-tree cleanup independent of a POSIX shell. Linux keeps its existing launcher and both systems use the existing Java and TLC setup.
- Excluded local PR watcher dependencies from the npm tarball. The watcher still installs from its bundled Bun lockfile.

## [0.1.0] - 2026-11-30

First release as `pi-pstack-updated`. It continues `pi-pstack` 0.1.0 and tracks upstream pstack 0.15.42 (`bf0c7cd`).

### Added

- `sharpen` and `statechart` skills from upstream 0.15.42. `statechart` needs Java 11 or later and TLC, through either `TLA2TOOLS` and `JAVA` or mise. See the README for setup.
- `benchmark-checklist`, `ketchup`, `poteto-help`, `principle-attack-the-premise`, `principle-explain-the-number`, and `principle-test-behavior-not-implementation` skills from upstream. The package now has 52 skills.
- `upstream.json`, which records the upstream commit, version, left-out skills, and parts that were not ported.
- Regression tests for the `subagent` tool. They run it against a simulated child process in single, parallel, and chain modes and make no model requests.
- This changelog, so Pi can show what changed after an update.

### Changed

- Synced skills, playbooks, and agents to upstream pstack 0.15.42.
- `poteto-mode` restates your goal in its first message, in each subagent brief, in each PR, and in its final report.
- `how` is one file that starts one read-only `poteto-agent` delegate on the parent model. `why` answers from the commit and PR record in one short skill.
- `interrogate` reviewers must prove each finding with a run. Only findings that a rerun confirms survive.
- `arena` never takes its cross-judge from the parent model's family. An `inherit-parent` entry never judges, so an unconfigured judge pool skips the judge and says so.
- Autopilot-full blocks a PR only for a shown problem. Autopilot-stack is Autopilot-full without the merge. Every push, restack, and merge still needs your explicit confirmation.
- `swarm` runs local Pi workers in batches of at most eight tasks and four at once. A worker that needs another branch gets a worktree as its `cwd`.
- `reflect` runs its Tooling reviewer on the `reflect tooling` role. It copies approved skill edits out of the installed package before it changes them, and needs your approval for tracker submissions.
- `setup-pstack` explains how to give a panel role a list of models through `pstack_config`.
- The `statechart` wrapper runs from a copy in `~/.cache/pi-pstack/`, because Node does not strip TypeScript types under `node_modules`.
- The package requires Node 22.18 or later.

### Removed

- The Orchestrate playbook and its `orch` helper, as upstream 0.15.43 did. Program-scale work routes to `figure-it-out`.
- The `how explorer`, `how explainer`, `how critics`, `why investigators`, and `why synthesizer` model roles. Nothing reads them if they remain in `~/.pi/agent/pstack/models.json`, so you can delete them.
- The reference files of `how`, `why`, and `interrogate`, which their shorter skills no longer use.

### Fixed

- The `subagent` tool no longer crashes with a `TypeError` when a Pi message has string content instead of an array of blocks.
- The PR watcher tells fork heads apart and caps its polling sleep at the timeout.
- The plan checker handles matching multi-backtick spans.
- `swarm` no longer refers to Cursor cloud workers or `cloud_base_branch`.

## Based on `pi-pstack` 0.1.0 (2026-08-08)

This package starts from the initial Pi port of Cursor pstack by kkgogogo17, published to npm as `pi-pstack`. That port included:

- 44 pstack skills with their references, playbooks, and helper scripts.
- The `poteto-agent` and `comment-sicko` subagent definitions.
- An extension with the `subagent`, `pstack_todo`, `pstack_sessions`, and `pstack_config` tools and the `/poteto-mode` and `/setup-pstack` commands.
- Confirmation before recognizable risky shell commands, which the extension blocks in non-interactive runs.
