# pi-pstack-updated

`pi-pstack-updated` is a maintained [Pi](https://pi.dev) package that ports Cursor's [pstack](https://github.com/cursor/plugins/tree/main/pstack) to Pi. It ships Poteto Mode, 52 skills with their playbooks and helper scripts, two subagent definitions, and an extension that runs isolated Pi subagents. It tracks upstream pstack 0.15.42 (commit `bf0c7cd`), recorded in [`upstream.json`](upstream.json). It continues the original Pi port, [`pi-pstack`](https://github.com/kkgogogo17/pi-pstack) 0.1.0 by kkgogogo17, which has had no release since 2026-08-08. Agents in this package ask before any external or irreversible action, which is stricter than upstream pstack.

## Install

The package needs Node 22.18 or later. Pick one source:

```sh
# Latest release from npm
pi install npm:pi-pstack-updated

# A pinned npm version
pi install npm:pi-pstack-updated@0.2.0

# A pinned git tag
pi install git:github.com/heyjan/pi-pstack-updated@v0.2.0
```

To share the package with everyone who works in one repository, run the install from the repository root with `-l`. Pi writes the entry to `.pi/settings.json` instead of `~/.pi/agent/settings.json`:

```sh
pi install -l npm:pi-pstack-updated@0.2.0
```

Restart Pi after an install. Run `pi config` to turn single skills or the extension on or off.

## Deploy to several workplaces

Do these steps once on each machine.

1. Remove the original `pi-pstack` if it is installed. It registers the same `subagent` tool and the same `/poteto-mode` and `/setup-pstack` commands, so the two packages conflict. Run `pi list` to see the exact source, then remove it:

	```sh
	pi list
	pi remove npm:pi-pstack
	```

	If `pi list` shows a git source such as `git:github.com/kkgogogo17/pi-pstack@v0.1.0`, pass that source to `pi remove` instead.

2. Install a pinned version:

	```sh
	pi install npm:pi-pstack-updated@0.2.0
	```

3. Optional. Start Pi and run `/setup-pstack` to pick models for each role. Without it, every role uses the model of the current session. Model choices live in `~/.pi/agent/pstack/models.json` on each machine and are not part of the package.

4. Restart Pi and run `/poteto-mode off`. If the extension loaded, Pi replies "Poteto Mode disabled for this session."

A pinned version stays where it is. `pi update --extensions` reconciles installed packages, but it does not move a pinned npm version or a git tag. To upgrade a pinned install, run `pi install` with the new version. Pi replaces the old entry for the same package. An unpinned `npm:pi-pstack-updated` moves to the newest release on `pi update --extensions`.

For a team, declare the package in the repository instead of installing it on each machine:

```json
{
	"packages": ["npm:pi-pstack-updated@0.2.0"]
}
```

Save this as `.pi/settings.json` in the repository, or create it with `pi install -l`. Pi installs project packages after each user grants project trust. A project entry replaces a personal entry for the same package. A personal install of the old `npm:pi-pstack` is a different package, so each user still removes it by hand.

After an update, Pi shows the new `CHANGELOG.md` entries under "Extension Updates" on the next fresh start.

## Quick start

```text
/setup-pstack
/poteto-mode investigate the flaky retry test, fix it, then verify it
/poteto-mode off
```

`/poteto-mode` turns on Poteto Mode for the current session and loads the `poteto-mode` skill. The mode persists in the session until you run `/poteto-mode off`. `/skill:poteto-mode` loads the skill for one request. Other skills use Pi's standard form, such as `/skill:how`, `/skill:unslop`, or `/skill:poteto-help`.

## What the package contains

The extension in `extensions/pstack/` registers four tools and two commands.

| Name | Kind | Purpose |
|---|---|---|
| `subagent` | tool | Runs Pi subagents as separate processes. |
| `pstack_todo` | tool | Keeps the task checklist for the session. |
| `pstack_sessions` | tool | Lists Pi session files for the current working directory only. |
| `pstack_config` | tool | Reads and writes role-to-model settings. |
| `/poteto-mode` | command | Turns Poteto Mode on or off for the session. |
| `/setup-pstack` | command | Picks a model for each role. |

Each child of the `subagent` tool is a separate `pi --mode json --print --no-session` process. The parent receives only the child's final answer. The tool takes one task, a `tasks` array for parallel work, or a `chain` for sequential work with `{previous}` interpolation. It accepts up to eight tasks per call and runs at most four at once. Children are local and fresh. Pi has no resume API.

The `agents/` folder holds two bundled agents:

- `poteto-agent` is a bounded implementation or investigation delegate. It reads the full `poteto-mode` skill before it starts.
- `comment-sicko` reviews comments only.

The `subagent` tool also reads user agents from `~/.pi/agent/agents/*.md`. It reads project agents from `.pi/agents/*.md` only with `agentScope: "project"` or `"both"`, and asks before it runs them.

The `skills/` folder holds 52 skills. To count them, run `ls skills | wc -l`. They include `poteto-mode` with its playbooks, 24 `principle-*` skills, and workflow skills such as `architect`, `arena`, `interrogate`, `swarm`, `reflect`, `how`, `why`, `sharpen`, and `statechart`. Run `/skill:poteto-help` for a guided tour.

## Safety model

pstack agents run shell commands, so this package keeps two separate guards.

The extension checks each `bash` call against a fixed list of risky commands:

- `git push`
- `gh pr create`, `edit`, `merge`, or `close`
- `gt submit`, `merge`, or `create`
- `terraform` or `tofu` `apply` or `destroy`
- `kubectl apply`, `delete`, or `rollout`
- `vercel`, `flyctl`, or `railway` `deploy` or `promote`
- `rm` with a recursive flag

In an interactive session, Pi asks you to allow or decline each match. In a non-interactive run, such as a subagent child or `pi --print`, the extension blocks the command. A command that the list does not recognize runs without a prompt, so treat this as a guardrail and not a sandbox.

The skills add a second rule. An agent must get your explicit confirmation before any external or irreversible action. That includes pushes, force-pushes, PR creation or updates, CI triggers, merges, deployments, data deletion, and customer messages. Phrases such as "don't stop" or "run until done" never waive it. Upstream pstack 0.15.42 lets agents do external actions such as team chat, ticket updates, and evals without asking, and pauses only for irreversible writes. This port asks for both.

## Statechart prerequisites

The `statechart` skill checks a TLA+ model with TLC and draws a Mermaid chart. It needs:

- Node 22.18 or later, Bun, or Deno to run `skills/statechart/scripts/statechart.ts`.
- Java 11 or later and TLC.

There are two ways to provide Java and TLC:

- Set `TLA2TOOLS` to the path of `tla2tools.jar`. Set `JAVA` to a Java binary, or put `java` on your `PATH`.
- Install mise. On its first run, the script installs TLC and Java through mise, which needs network access.

The skill tells agents not to install mise, Java, or TLC without your approval. Without either setup, the skill reports the blocker.

Node does not strip TypeScript types for files under `node_modules`, and Pi installs npm packages there. The `scripts/statechart` wrapper therefore copies the TypeScript sources to `~/.cache/pi-pstack/statechart-<checksum>`, or under `$XDG_CACHE_HOME` when set, and runs the copy. The checksum comes from the file contents, so each package update makes a new copy. You can delete old copies at any time.

## Model roles

Each role names a kind of delegated work. The extension knows these 13 roles:

- `feature, refactoring`
- `bug-fix`
- `perf-issue`
- `hillclimb`
- `judgment and prose`
- `hardest tasks`
- `reflect tooling`
- `reflect judgment, divergent, synthesizer`
- `arena runners`
- `arena cross-judge pool`
- `swarm workers`
- `architect runners`
- `interrogate reviewers`

Every role defaults to `inherit-parent`, so a child uses the model of the parent session. The package works with no setup. If `~/.pi/agent/pstack/models.json` is missing or invalid, every role inherits.

To set roles interactively, run `/setup-pstack`. It lists the models your Pi session can use and saves one model per role. To give a panel role such as `interrogate reviewers` a list of models, ask the agent to call `pstack_config` with `action: "set"` and a `models` array. Each entry in the list is one subagent. The file uses Pi `provider/model` selectors:

```json
{
	"version": 1,
	"roles": {
		"hardest tasks": "provider/model",
		"interrogate reviewers": ["provider/model-a", "provider/model-b"]
	}
}
```

The file is per machine. Run `/setup-pstack` again when your models or provider access change.

## Cursor-to-Pi mapping

The port replaces Cursor-only behavior with Pi equivalents:

| Cursor pstack | Pi port |
|---|---|
| `Task` and `subagent_type` | `subagent` tool and Markdown agent definitions |
| Cursor model slugs and rules | `/setup-pstack`, `pstack_config`, and Pi `provider/model` selectors |
| sticky `mode: true` | session-persisted `/poteto-mode` extension command |
| Cursor todo list | `pstack_todo` tool |
| Cursor transcript directories | `$PI_SESSION_FILE` and `pstack_sessions` |
| `/loop`, cloud-agent resume | explicit project watchers, with local and fresh child Pi processes |
| cloud swarm workers and `cloud_base_branch` | local Pi workers in bounded batches, with a worktree as the task `cwd` |
| Cursor Team Kit skills | capability detection and project-native verification tooling |

The helper scripts in `skills/poteto-mode/scripts/` keep their upstream runtime, and their tests use Bun. The PR workflows in the skills need an authenticated `gh`.

## Changes since pi-pstack 0.1.0

This fork differs from the original `pi-pstack` 0.1.0 in these ways:

- It syncs to upstream pstack 0.15.42.
- It adds eight skills, including `sharpen`, `statechart`, `ketchup`, `poteto-help`, and `benchmark-checklist`. The original shipped 44.
- It fixes a `subagent` crash when a Pi message has string content, and adds regression tests for it.
- It removes the Orchestrate playbook and its `orch` helper, as upstream 0.15.43 did. Program-scale work routes to `figure-it-out`.
- `how` and `why` are single files. Their five retired model roles are gone.
- `swarm`, `reflect`, and `setup-pstack` use Pi primitives instead of leftover Cursor ones.

[`CHANGELOG.md`](CHANGELOG.md) lists every user-facing change. [`docs/upstream-sync/`](docs/upstream-sync/README.md) records each sync in detail.

## Update from upstream pstack

[`upstream.json`](upstream.json) records the upstream commit and version this package matches, the upstream skills it leaves out, and what it does not port. To move to a newer upstream commit:

1. Stage the upstream changes:

	```sh
	npm run sync:upstream -- --ref <sha>
	```

2. Resolve each conflict by the rules in [`scripts/sync/PORT-CONTRACT.md`](scripts/sync/PORT-CONTRACT.md). Port the meaning of each upstream change, and keep the Pi confirmation rules and subagent limits.
3. Run the tests:

	```sh
	npm test
	```

4. Record the sync:

	```sh
	npm run sync:upstream -- --finalize --ref <sha>
	```

5. Add a record to `docs/upstream-sync/` and an entry to `CHANGELOG.md`.

## Develop and release

Install the dev dependencies, then run the tests:

```sh
npm install
npm test
```

The tests load Pi from `node_modules/@earendil-works/pi-coding-agent`. To test against another Pi install, set `PI_PACKAGE_ROOT` to its package directory.

`npm test` runs three suites:

- `test:package` loads every skill with Pi's skill loader and checks links, model roles, the confirmation gates, and the contents of `npm pack`.
- `test:extension` runs the `subagent` tool against a simulated child process. It makes no model requests.
- `test:statechart` runs the upstream statechart tests. Tests that need a real TLC are skipped unless `TLA2TOOLS` is set.

`npm run test:helpers` runs the `watch-pr` and `check-plan` tests and needs Bun.

To release:

1. Raise `version` in `package.json`.
2. Add a `## [x.y.z] - YYYY-MM-DD` section to `CHANGELOG.md`. Pi matches these headings against the installed version.
3. Commit, then push a tag such as `v0.2.1`.

A tag that starts with `v` starts the publish workflow in `.github/workflows/`. It publishes to npm with the `NPM_TOKEN` repository secret. `prepublishOnly` runs `npm test` before each publish.

The `pi-package` keyword in `package.json` lists the package in the [Pi package gallery](https://pi.dev/packages).

## Provenance and license

The package is MIT licensed. See [`LICENSE`](LICENSE).

- pstack for Cursor is by Lauren Tan (poteto), MIT licensed, at [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack).
- The original Pi port, `pi-pstack` 0.1.0, is by kkgogogo17, MIT licensed, at [kkgogogo17/pi-pstack](https://github.com/kkgogogo17/pi-pstack).
- This fork is by Jan Mayer ([heyjan](https://github.com/heyjan)), at [heyjan/pi-pstack-updated](https://github.com/heyjan/pi-pstack-updated).

