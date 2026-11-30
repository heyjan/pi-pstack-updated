# Changelog

This file lists user-facing changes to `pi-pstack-updated`. Pi shows new entries after an update. Sync details live in [`docs/upstream-sync/`](docs/upstream-sync/README.md).

## [0.1.0] - 2026-11-30

First release as `pi-pstack-updated`. It continues `pi-pstack` 0.1.0 and tracks upstream pstack 0.15.42 (`bf0c7cd`). If you have `pi-pstack` installed, remove it before you install this package, because both register the `subagent` tool and the `/poteto-mode` and `/setup-pstack` commands.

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
