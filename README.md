# pi-pstack-updated

[![npm](https://img.shields.io/npm/v/pi-pstack-updated)](https://www.npmjs.com/package/pi-pstack-updated) [![CI](https://github.com/heyjan/pi-pstack-updated/actions/workflows/ci.yml/badge.svg)](https://github.com/heyjan/pi-pstack-updated/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) [![pstack](https://img.shields.io/badge/upstream%20pstack-0.15.51-black)](upstream.json)

Cursor's [pstack](https://github.com/cursor/plugins/tree/main/pstack) for [Pi](https://pi.dev). You get Poteto Mode, 54 skills, 22 playbooks, two bundled agents, and an extension that runs isolated Pi subagents. Agents ask before any external or irreversible action.

```sh
pi install npm:pi-pstack-updated
```

## Why this package

The original Pi port, [`pi-pstack`](https://github.com/kkgogogo17/pi-pstack) 0.1.0, has had no release since 2026-08-08. Upstream pstack has moved on since then. This package continues that port and keeps it current.

- **Based on upstream pstack 0.15.51.** [`upstream.json`](upstream.json) records the commit. The [sync records](https://github.com/heyjan/pi-pstack-updated/tree/main/docs/upstream-sync) explain what changed and what stays different on Pi.
- **Self-contained.** It ships its own `subagent` tool, so it needs no other Pi package.
- **Stricter about external actions.** Upstream lets agents post to chat, update tickets, and start evals without asking. Here, agents ask before every push, PR change, CI trigger, merge, deploy, deletion, or outside message. The extension also asks before risky shell commands.
- **Fixed for Pi.** It includes a fix for a `subagent` crash on string message content, `statechart` running from a Pi install, and skills that no longer mention Cursor-only features.

## Install

The package needs Node 22.18 or later. It was tested with Pi 1.6.0 and smoke-tested with Pi 1.11.0. Pick one source:

```sh
# Latest release from npm
pi install npm:pi-pstack-updated

# A pinned npm version
pi install npm:pi-pstack-updated@0.1.1

# A pinned git tag
pi install git:github.com/heyjan/pi-pstack-updated@v0.1.1
```

To share the package with everyone who works in one repository, run the install from the repository root with `-l`. Pi writes the entry to `.pi/settings.json` instead of `~/.pi/agent/settings.json`:

```sh
pi install -l npm:pi-pstack-updated@0.1.1
```

Restart Pi after an install. Run `pi config` to turn single skills or the extension on or off.

Do not load this package together with another pstack package or any package that registers a `subagent` tool. Only one of them can own the tool and the `/poteto-mode` command.

## Quick start

```text
/poteto-mode investigate the flaky retry test, fix it, then verify it
/poteto-mode off
/skill:poteto-help which skill should I use to review this diff?
```

`/poteto-mode` turns on Poteto Mode for the current session and loads the `poteto-mode` skill. It picks a playbook for the task, keeps a checklist, delegates bounded work to subagents, and verifies the result before it reports. The mode persists in the session until you run `/poteto-mode off`. `/skill:poteto-mode` loads the skill for one request.

Every model role uses the current session's model by default, so no setup is needed. Run `/setup-pstack` to pick models per role. See [Model roles](#model-roles).

## What you get

| Skill | Use it to |
|---|---|
| `/poteto-mode` | Work any non-trivial task with a playbook: investigation, bug fix, perf issue, feature, refactoring, prototype, PR babysitting, shipping, autonomous runs, and more |
| `/skill:poteto-help` | Find the right skill or playbook for a task |
| `/skill:how`, `/skill:why` | Explain how code works now, or why it was built that way, from the commit and PR record |
| `/skill:architect`, `/skill:arena` | Settle a design before coding, or compare several attempts and merge the best parts |
| `/skill:interrogate` | Have adversaries try to break a change, keeping only findings proven by a run |
| `/skill:swarm` | Fan out parallel workers over slices or as a race |
| `/skill:blast-radius` | Check what a small diff breaks outside itself |
| `/skill:tdd`, `/skill:benchmark-checklist` | Fix test-first, or vet a measured performance number |
| `/skill:recall`, `/skill:ketchup` | Rebuild context from recent sessions, or catch up on this one |
| `/skill:sharpen` | Rewrite a prompt deeper, not bigger, before sending it |
| `/skill:reframe` | Tell similar problems apart, learn the domain terms, and rewrite your brief using them |
| `/skill:statechart` | Draw a checked TLA+ model or an audited Lean 4 proof as Mermaid |
| `/skill:unslop`, `/skill:technical-writing` | Remove AI tells from prose, or write docs, PRs, and commit messages |
| `/skill:reflect`, `/skill:automate-me` | Turn a finished run or your habits into skill edits |
| [`/skill:no-prose`](skills/no-prose/SKILL.md) | Audit agent instructions, replace enforceable rules with checks, and test which prose still helps |

The other skills cover verification drivers, comment review, catch-ups, plain restatements, TypeScript rules, decision trails, and 24 engineering principles such as Prove It Works and Fix Root Causes. Run `ls skills` in the package, or `/skill:poteto-help`, for the full list.

### Audit and test agent instructions

Use `/skill:no-prose audit <dir> without editing` to find prose that repeats the code and rules that belong in types, lints, or tests. For prose that remains, the skill compares full, domain-only, and minimal instructions in blinded runs. It reports what helped before pruning, and required guardrails stay in place.

Use `/poteto-mode run the eval playbook on <change>` to test a skill or prompt change against an unchanged baseline. The [Eval playbook](skills/poteto-mode/playbooks/eval.md) sets success criteria before running, uses deterministic checks first, repeats noisy trials, and checks traces for leaks. For subjective output it shows blinded pairs for direct review. External runs still need approval.

## Deploy to several workplaces

Do these steps once on each machine.

1. Remove any other pstack package. Run `pi list` and pass each one's source to `pi remove`:

	```sh
	pi list
	pi remove <source>
	```

2. Install a pinned version:

	```sh
	pi install npm:pi-pstack-updated@0.1.1
	```

3. Optional. Start Pi and run `/setup-pstack` to pick models for each role. Without it, every role uses the model of the current session. Model choices live in `~/.pi/agent/pstack/models.json` on each machine and are not part of the package.

4. Restart Pi and run `/poteto-mode off`. If the extension loaded, Pi replies "Poteto Mode disabled for this session."

A pinned version stays where it is. `pi update --extensions` reconciles installed packages, but it does not move a pinned npm version or a git tag. To upgrade a pinned install, run `pi install` with the new version. Pi replaces the old entry for the same package. An unpinned `npm:pi-pstack-updated` moves to the newest release on `pi update --extensions`.

For a team, declare the package in the repository instead of installing it on each machine:

```json
{
	"packages": ["npm:pi-pstack-updated@0.1.1"]
}
```

Save this as `.pi/settings.json` in the repository, or create it with `pi install -l`. Pi installs project packages after each user grants project trust. A project entry replaces a personal entry for the same package. Another pstack package that a user installed personally still has to be removed on that machine.

After an update, Pi shows the new `CHANGELOG.md` entries under "Extension Updates" on the next fresh start.

## Extension, tools, and agents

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

- `poteto-agent` is a bounded implementation or investigation delegate. It reads the [worker brief](skills/poteto-mode/worker.md) before starting. The parent owns the playbook.
- `comment-sicko` reviews comments only.

The `subagent` tool also reads user agents from `~/.pi/agent/agents/*.md`. It reads project agents from `.pi/agents/*.md` only with `agentScope: "project"` or `"both"`, and asks before it runs them.

The `skills/` folder holds 54 skills. To count them, run `ls skills | wc -l`. They include `poteto-mode` with its playbooks, 24 `principle-*` skills, and workflow skills such as `architect`, `arena`, `interrogate`, `swarm`, `reflect`, `how`, `why`, `sharpen`, `reframe`, and `statechart`. Run `/skill:poteto-help` for a guided tour.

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

The skills add a second rule. An agent must get your explicit confirmation before any external or irreversible action. That includes pushes, force-pushes, PR creation or updates, CI triggers, merges, deployments, data deletion, and customer messages. Phrases such as "don't stop" or "run until done" never waive it. Upstream lets agents post to team chat, update tickets, and start evals without asking. This port requires confirmation for those external actions too.

## Statechart prerequisites

The first argument selects the mode: `SPEC.tla` checks a TLA+ model, and `FILE.lean THEOREM` audits a Lean 4 proof. TLA+ charts mark broken rules and report the shortest paths. Lean charts show lemma dependencies and tactic proof steps, including gaps, failing steps, native code, and custom axioms.

- On Linux, use `skills/statechart/scripts/statechart` with Node 22.18 to 22.x, Node 23.6 or later, Bun 1.1.5 or later, or Deno 2.0 or later.
- On native Windows, use Node 22.18 to 22.x or Node 23.6 or later with `node --disable-warning=ExperimentalWarning "<skill dir>\scripts\statechart.cjs"`, then pass the mode arguments.
- TLA+ needs Java 11 or later and TLC. Set `TLA2TOOLS` to `tla2tools.jar` and use `JAVA` or `java` on `PATH`. Otherwise mise installs both on first use.
- Lean needs Lean `v4.34.1`. Set `LEAN_SYSROOT` or put `lean` and `lake` on `PATH`. The supported Linux and macOS builds can also install through mise. Lake can write build files, so run on a scratch copy of the package.

The skill asks before installing toolchains. See the [Statechart skill](skills/statechart/SKILL.md) for flags, files, and exit codes.

Node does not strip TypeScript types under `node_modules`. The launchers copy the installed sources to a content-keyed cache before running them, including the Lean extractor. The default cache is `~/.cache/pi-pstack` on Linux and `%LOCALAPPDATA%\pi-pstack` on Windows. Set `XDG_CACHE_HOME` to override the cache root.

## Model roles

Each role names a kind of delegated work. The extension offers these 10 roles:

- `feature, refactoring`
- `bug-fix`
- `perf-issue`
- `hillclimb`
- `judgment and prose`
- `hardest tasks`
- `arena runners`
- `arena cross-judge pool`
- `swarm workers`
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

The file is per machine. Run `/setup-pstack` again when your models or provider access change. Older `/reflect` and `/architect` role entries can stay in the file. The skills no longer use them.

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

The helper scripts in `skills/poteto-mode/scripts/` keep their upstream runtime, and their tests use Bun. The PR watcher installs its Bun dependencies from the bundled lockfile on first use. The PR workflows need an authenticated `gh`.

## What's not included

These upstream skills are left out. [`upstream.json`](upstream.json) lists them.

| Upstream skill | Reason |
|---|---|
| `make-bot-ui` | Describes a Cursor-only bot UI |
| `ketchup-video` | Renders a slide video, which a terminal cannot play inline. `/skill:ketchup` gives the same content as text |
| `correct`, `in-your-own-words` | Not ported yet |
| `create-formal-verification-skill`, `maintain-formal-verification-skill` | Not ported yet. The `setup-pstack` formal-verification offer that depends on them is left out too |

The port also leaves out Cursor's default model names and their migrations, and the Orchestrate playbook, which upstream removed in 0.15.43. Program-scale work routes to `figure-it-out`.

## Update from upstream pstack

[`CHANGELOG.md`](CHANGELOG.md) lists every user-facing change, and the [sync records](https://github.com/heyjan/pi-pstack-updated/tree/main/docs/upstream-sync) document each upstream update.

[`upstream.json`](upstream.json) records the upstream commit and version this package matches, the upstream skills it leaves out, and what it does not port. To move to a newer upstream commit:

1. Stage the upstream changes:

	```sh
	npm run sync:upstream -- --ref <sha>
	```

2. Resolve each conflict by the rules in the [port contract](https://github.com/heyjan/pi-pstack-updated/blob/main/scripts/sync/PORT-CONTRACT.md). Port the meaning of each upstream change, and keep the Pi confirmation rules and subagent limits.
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
- `test:statechart` runs the upstream Statechart tests. Live cases need `TLA2TOOLS` for TLC or `LEAN_SYSROOT` for Lean.

`npm run test:helpers` runs the `watch-pr` tests and needs Bun.

To release:

1. Run `npm version <version> --no-git-tag-version` to update the manifest and lockfile. Update the pinned examples above.
2. Add a `## [x.y.z] - YYYY-MM-DD` section to `CHANGELOG.md`. Pi matches it to the installed version.
3. Run the tests and check `npm pack --dry-run`. Commit and push `main`, then wait for CI to pass.
4. From an authenticated terminal, run `npm publish --access public` and complete npm's approval prompt. `prepublishOnly` runs `npm test`.
5. Verify the npm version, push the matching `v<version>` tag, and create the GitHub release from the changelog. The tag workflow skips publishing if the version is already on npm.

The `pi-package` keyword in `package.json` lists the package in the [Pi package gallery](https://pi.dev/packages).

## Provenance and license

The package is MIT licensed. See [`LICENSE`](LICENSE).

- pstack for Cursor is by Lauren Tan (poteto), MIT licensed, at [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack).
- This package is maintained by Jan Mayer ([heyjan](https://github.com/heyjan)), at [heyjan/pi-pstack-updated](https://github.com/heyjan/pi-pstack-updated).

