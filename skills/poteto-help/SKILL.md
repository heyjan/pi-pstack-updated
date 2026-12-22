---
name: poteto-help
description: Guides users through Pi pstack setup, sticky /poteto-mode, and choosing a skill, playbook, or principle. Use /skill:poteto-help with a question.
disable-model-invocation: true
---

# Poteto help

Answer the question, offer a prompt the user can send, and link the source. Do not start work for a help question. A request such as "use pstack to fix this bug" is work, not help. Read [poteto-mode](../poteto-mode/SKILL.md), do the work within its approval gates, and mention once that `/poteto-mode` enables sticky mode.

Read the routed file before quoting it. Its current instructions outrank this map. Keep the [Pi port README](../../README.md) link local. For upstream skills and guides, use public `https://github.com/cursor/plugins/blob/main/pstack/` URLs. The public guide describes Cursor, not Pi instructions. Do not link nonexistent installed `docs/guide` files or present upstream-only skills as installed.

## Find the need

Infer the need from the message. A named situation routes directly. If unclear, ask one multiple-choice question with these options:

- Get set up.
- Start a task with `/poteto-mode`.
- Pick a skill.
- Fix a run.
- Make pstack my own.

Check only state that changes the answer:

- Role mappings live in `~/.pi/agent/pstack/models.json`. Without a file, roles inherit the parent model. An existing file may also set every role to `inherit-parent`. It does not prove deliberate model choices were made.
- Without a project `verify-*` skill or other app driver, agents may lack a scripted way to drive the app. For verification questions, mention `/skill:create-verification-skill`.

When setup or cost matters, offer `/setup-pstack` once per chat to choose role models, now or later. Answer the question either way. Do not offer a reasoning budget. Current Pi pstack setup configures model mappings only, not per-role effort, reasoning levels, or speed.

## Get set up

1. Follow the [Pi port README](../../README.md) to install this package and restart Pi.
2. Run `/setup-pstack`, the Pi extension command, to map roles to available models. It writes `~/.pi/agent/pstack/models.json`. The [setup skill](../setup-pstack/SKILL.md) explains the tool fallback.
3. Start `/poteto-mode` with a goal and a pass-or-fail done check.

All configured roles support `inherit-parent`; unconfigured roles inherit too. Model selectors use Pi's listed `provider/model` values. Never invent upstream slugs. The setup UI sets role models. Ordered panel model lists can be configured deliberately through `pstack_config` or the JSON as the setup skill documents. Config changes affect later subagent calls; they do not change already running children. Do not require a new chat merely to pick up a role mapping.

pstack spends extra tokens on delegated work and independent review. For lower cost, choose cheaper available role models, keep suitable roles on `inherit-parent`, narrow the task, or deliberately shorten panel lists. Each panel entry means a reviewer. Current setup has no reasoning-budget control. Use `/poteto-mode` for work that benefits from its rigor rather than every casual turn.

The [upstream setup guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/01-setup.md) is Cursor reference material. Its plugin install command, model rules, Custom Modes, and `/loop` are not Pi features.

## Start a task

`/poteto-mode` enables the sticky Pi extension, loads the skill, selects a playbook, and tracks its steps with `pstack_todo`. Skipped steps stay as `skip: <reason>`. It remains enabled for the session until `/poteto-mode off`. `/skill:poteto-mode` loads the skill for one request without enabling the sticky extension. Other bundled skills use `/skill:name`.

A good prompt names the goal and how to tell it is done, not a hand-written list of skills. Read [prompting](references/prompting.md) before helping word it. "New task" asks the root to choose a fresh playbook.

The root owns routing, the playbook, and its todo list. Implementation delegates use `subagent` with `agent: "poteto-agent"`, bounded scope, a role, an explicit worktree `cwd`, and the absolute mode skill path. They do not recursively run the root's playbook. New rounds use fresh agents with consolidated scope. Pi children are local and share the machine. There is no background resume, cloud environment, or read-only sandbox. Parallel writers need separate worktrees. The tool accepts eight tasks and runs four at a time.

The [upstream mode guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md) describes Cursor behavior. Use the Pi rules above instead of its keybindings and Custom Modes.

## Pick a skill

Default to `/poteto-mode` for nontrivial work. Name a skill directly when the user wants a narrower operation or an override. Read the skill before recommending it and give one example prompt.

| Goal | Pi command and source |
|---|---|
| Run a rigorous task | [`/poteto-mode`](../poteto-mode/SKILL.md), sticky extension |
| Explain code or placement | [`/skill:how`](../how/SKILL.md) |
| Explain rationale or a threshold | [`/skill:why`](../why/SKILL.md) |
| Explain a change plainly | [`/skill:teach`](../teach/SKILL.md) |
| Rebuild context across recent work | [`/skill:recall`](../recall/SKILL.md) |
| Catch up on this chat and list every pending user decision with evidence and risk | [`/skill:ketchup`](../ketchup/SKILL.md) |
| Check what a small diff breaks elsewhere | [`/skill:blast-radius`](../blast-radius/SKILL.md) |
| Settle types and module shape before implementation | [`/skill:architect`](../architect/SKILL.md) |
| Compare attempts at the same brief and merge the best parts | [`/skill:arena`](../arena/SKILL.md) |
| Cover slices or race bounded local workers | [`/skill:swarm`](../swarm/SKILL.md) |
| Adversarial diff review | [`/skill:interrogate`](../interrogate/SKILL.md) |
| Fix test-first through a cheap local path | [`/skill:tdd`](../tdd/SKILL.md) |
| Apply TypeScript rules | [`/skill:typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Review comments independently | [`/skill:no-comments`](../no-comments/SKILL.md) |
| Remove AI tells from prose | [`/skill:unslop`](../unslop/SKILL.md) |
| Write docs, RFCs, readmes, PRs, or commit messages | [`/skill:technical-writing`](../technical-writing/SKILL.md) |
| Restate the last reply plainly | [`/skill:bro`](../bro/SKILL.md) |
| Build a scripted app driver | [`/skill:create-verification-skill`](../create-verification-skill/SKILL.md) |
| Update a verification skill and feature map | [`/skill:maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Vet a measured performance number | [`/skill:benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Design a bespoke large or cross-cutting run | [`/skill:figure-it-out`](../figure-it-out/SKILL.md) |
| Keep and review a decision trail | [`/skill:show-me-your-work`](../show-me-your-work/SKILL.md) |
| Pick role models, with no reasoning-budget setting | [`/setup-pstack`](../setup-pstack/SKILL.md), extension command |
| Turn personal habits into a mode | [`/skill:automate-me`](../automate-me/SKILL.md) |
| Propose skill edits from a finished run | [`/skill:reflect`](../reflect/SKILL.md) |
| Audit agent-facing prose, enforce rules with checks, and test which instructions are worth keeping | [`/skill:no-prose`](../no-prose/SKILL.md) |
| Rewrite a prompt deeper, not bigger, before sending it. It returns the prompt and does not do the task | [`/skill:sharpen`](../sharpen/SKILL.md) |
| Tell similar problems apart, learn the terms specialists use, and rewrite the brief with verified sources | [`/skill:reframe`](../reframe/SKILL.md) |
| Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`/skill:statechart`](../statechart/SKILL.md) |
| Find the right workflow | `/skill:poteto-help` |

These skills remain upstream-only and are not installed by this Pi port. Do not suggest their slash commands as available:

- [in-your-own-words](https://github.com/cursor/plugins/blob/main/pstack/skills/in-your-own-words/SKILL.md) checks understanding before work.
- [correct](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md) encodes repeated corrections.
- [make-bot-ui](https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md) describes a bot-triggering UI.
- [create-formal-verification-skill](https://github.com/cursor/plugins/blob/main/pstack/skills/create-formal-verification-skill/SKILL.md) generates a check for a property that tests rarely reach.
- [maintain-formal-verification-skill](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-formal-verification-skill/SKILL.md) checks whether verification still describes the current code.
- [ketchup-video](https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup-video/SKILL.md) presents a catch-up as a subtitled slide video.

The upstream setup's formal-verification offer depends on skills that this Pi port does not install. Do not present that offer as part of `/setup-pstack`.

Read frontmatter for installed skills missing from this table and route by description. Principles are covered below.

Close calls:

- **how** explains mechanics. It starts one read-only `poteto-agent` delegate on the parent model and presents its explanation. **why** explains reasons. It answers from commits, PR discussions, and other records, cites what the authors wrote, and labels inferences. **teach** makes their results plain.
- **arena** compares the same brief. **swarm** covers slices or races and reports one result.
- **architect** compares two designs and uses **arena** for large or contested choices. Add "with checkpoint" to review before code.
- **interrogate** reviews the diff. **blast-radius** probes breakage outside it.
- **recall** spans recent chats. **ketchup** covers this chat since the last user turn. Session pickup resumes one specific handoff.
- **figure-it-out** designs a bespoke run, including a standing multi-day program. Autonomous run drives one predicate.
- **reflect** starts from a finished session. **no-prose** starts from existing docs and skills. Upstream-only **correct** starts from recurring mistakes.

Cursor Team Kit's `deslop`, `control-cli`, and `control-ui`, and Cursor's `/loop` and `create-skill`, are not bundled Pi capabilities. Detect project drivers instead.

## Playbooks and principles

Playbooks are step lists inside poteto-mode, not slash commands. Describe the task or name the playbook:

- "Babysit this PR" drives to merge-ready. "Check on PR 123" is one status pass. Neither authorizes merging or unapproved writes.
- "Land the stack" routes to Shipping and its independent verification and explicit confirmation gates.
- "Take over this branch" routes to Session pickup.
- "Pause safely" records a resumable checkpoint.
- "Full autopilot on this queue" selects independent PR owners. "Autopilot, don't merge" selects Autopilot-stack, which is Autopilot-full without the merge. External writes still need approval.
- "Run the eval playbook" selects a blinded comparison with an unchanged baseline, deterministic checks first, and repeat trials when results vary.

The [mode index](../poteto-mode/SKILL.md) lists every playbook. `poteto-agent` reads the [worker brief](../poteto-mode/worker.md) and its task, not the full mode by default. The [upstream verification guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md) is Cursor reference, not Pi shipping instructions.

pstack has no planning skill. Asking for a multi-phase plan runs the [planning playbook](../poteto-mode/playbooks/multi-phase-plan.md), which hands back an evidence checklist and waits for explicit approval before execution. Prototype or architect settles open design questions first. Do not promise a Cursor Plan Mode integration.

Principles are one-rule skills. Mode reads their leaves and cites the decisions they changed. Users can steer by name, such as "apply prove it works and show real output", or load `/skill:principle-<name>`. The mode's Principles index is the installed source. The [upstream principles guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md) describes the Cursor package.

## Fix a run

| Symptom | Fix |
|---|---|
| Mode faded | `/skill:poteto-mode` was one request. Enable sticky `/poteto-mode`. |
| A question became the last task's next step | Say "new task" or disable sticky mode for casual turns. |
| A model choice had no effect | Check the role and available selector. Changes affect later child calls, not running processes. |
| Cost is high | Choose cheaper role models or narrower panels. There is no setup reasoning-budget control. |
| A skill did not load | Force `/skill:name`. Explicit-only skills do not auto-load. |
| Parallel writers collided | Give each task exclusive paths and a separate worktree `cwd`. They share the local machine. |
| An overnight run stopped | Keep the session active and use bounded foreground watchers with a pass-or-fail predicate. Pi offers no background wake or cloud continuation. |
| A build was called proof | Ask for the real flow, command output, stored value, or profile. |
| A risky command was blocked | Obtain explicit confirmation. Never bypass the extension. Non-interactive runs block recognizable risky shell commands. |

[Prompting](references/prompting.md) has short steers. The [upstream pitfalls guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md) is Cursor reference only.

## Make it yours

- **automate-me** drafts a personal mode from the user's history.
- **reflect** proposes lesson-driven skill edits for approval.
- `/poteto-mode write a skill for <workflow>` routes to authoring. Eval tests structural changes blind.
- Keep a broken skill fix separate from the feature where it failed. External PR actions require approval.

The [upstream customization guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/09-make-it-yours.md) describes Cursor, not installed Pi configuration.

## Reply

Lead with the answer. Give at most one adapted prompt from [recipes](references/recipes.md), then its source link. Keep it short unless the user asks for the map.
