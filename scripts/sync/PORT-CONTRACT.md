# pstack upstream port contract (0.15.34 to 0.15.42)

You are porting upstream Cursor pstack changes into the local Pi port of pstack. You own only the files your task lists. Do not write any other file.

## Locations

- `UP=/tmp/pstack-upstream/plugins` is the upstream git repo. Read-only.
- `BASE=519d36a` is upstream 0.15.34, which the Pi port was last synced to.
- `THEIRS=bf0c7cd` is upstream 0.15.42, the target.
- `INST=/home/heyjan/.pi/agent/npm/node_modules/pi-pstack` is the installed Pi port. Read-only. Never edit it.
- `WORK=/tmp/pstack-port/work` is the staging copy. Write your assigned files here only.

For each assigned file `<f>` (path relative to the package root, e.g. `skills/how/SKILL.md`):

- Upstream change: `git -C $UP diff $BASE $THEIRS -- pstack/<f>`
- Upstream rationale: `git -C $UP log --format='%h%n%B' $BASE..$THEIRS -- pstack/<f>`
- Pi adaptation: `diff <(git -C $UP show $BASE:pstack/<f>) $INST/<f>`

`$WORK/<f>` currently contains a failed `git merge-file` result with conflict markers. Ignore it. Start from `$INST/<f>` and rewrite it.

## Goal

`$WORK/<f>` = the Pi version (`$INST/<f>`) plus every upstream semantic change that applies to Pi, written in the Pi port's voice. Port meaning, not upstream wording. When upstream shrinks or deletes a section, shrink or delete the Pi section too, keeping the Pi-only facts listed under Preserve.

## Pi mappings

- Cursor `Task` tool, `subagent_type`, `generalPurpose`, `readonly: true` → Pi `subagent` tool with `agent: "poteto-agent"`. Pi has no read-only sandbox. A read-only delegate gets the bounded read-only task prefix the Pi files already use.
- Model slugs and `~/.cursor/rules/pstack-models.mdc` → a `role` from `~/.pi/agent/pstack/models.json`, configured by `/setup-pstack` or `pstack_config`. Unconfigured roles and an omitted role inherit the parent model.
- AskQuestion → a plain question in chat. Cursor todo tool → `pstack_todo`.
- Cursor plugin cache (`plugins/cache/`) → the installed Pi package directory.
- `/skill:<name>` invokes a skill in Pi.

## Skip (not applicable to Pi)

- Default model slugs, budgets, effort tokens, `-fast` speeds, `# defaults:` markers, Grok or Fable or Gemini migration rules, and model-family slug tables. Keep any family-based rule (for example "a judge must come from a different model family than the parent" or "inherit-parent never judges"), expressed in Pi terms.
- Background agents, steering, resume, messaging a running agent. Pi has none of these.
- Cloud environments, Cursor Project tracker or store, PR and CI event subscriptions, Claude Code harness notes.
- Pointers to upstream-only skills not installed in Pi: `sharpen`, `statechart`, `ketchup-video`, `correct`, `in-your-own-words`, `make-bot-ui`, `create-formal-verification-skill`, `maintain-formal-verification-skill`. Drop such pointers or keep the local wording that calls them upstream-only.

## Preserve (Pi-only facts)

- Explicit confirmation before external or irreversible actions: pushes, force-pushes, PR creation or updates, CI triggers, merges, deployments, data deletion, customer messages. Upstream text that lets an agent do these on its own must keep the Pi confirmation requirement.
- Pi subagent limits: at most eight tasks and four concurrent children per call, calls block until done, no resume API.
- Scoped Pi session lookup via `pstack_sessions`. Never glob other projects' session directories.
- `reflect` copies approved edits out of the installed package, preserves sibling references, validates the copy, and needs approval for tracker submissions.
- Pi role names that still exist.

## Decisions already made for this port

- Retired roles: `how explorer`, `how explainer`, `how critics`, `why investigators`, `why synthesizer`. Remove them from your files. `how` and `why` become single short files. `how` starts one read-only `poteto-agent` delegate and omits `role`.
- Deleted in WORK already: everything under `skills/how/references/`, `skills/why/references/`, and `skills/interrogate/references/`. Leave no pointer to them.
- Orchestrate (`skills/poteto-mode/playbooks/orchestrate.md`, `scripts/orch/`, `scripts/package.json`) is pending user approval. Do not edit them. If your file mentions Orchestrate or the orch helper, keep that mention unchanged.
- `hardest tasks`, `reflect` roles, `architect runners`, `arena` roles, `interrogate reviewers`, `swarm workers` stay in 0.15.42.

## Voice

The Pi port is unslopped. Short declarative sentences. No long dash character (U+2014). No colon as a mid-sentence connector; a colon before a list is fine. Keep `$INST` frontmatter, except port a changed `description` meaning.

## Uncertainty

If a change is a judgment call, do not apply it. Examples: Pi lacks the primitive, the change conflicts with a Preserve item, or the change alters user-visible behavior beyond what upstream intended. Leave the Pi text and report it as UNSURE with the file, the upstream intent, and the options.

## Verify before reporting

Run for your files:

```
grep -nE '^(<<<<<<<|=======|>>>>>>>)' <files>            # must be empty
grep -n '—' <files>                                         # must be empty
grep -nE 'claude-|grok-|gemini-|gpt-|AskQuestion|pstack-models\.mdc|subagent_type|generalPurpose|readonly: true|how explorer|how explainer|how critics|why investigators|why synthesizer|references/(explorer|explainer|investigator|synthesizer-prompt|epistemics|source-playbook|rubric|reviewer-prompt|lead-judgment|code-quality-review)' <files>
```

The third grep may match only where `$INST` already had the same Pi-legitimate text. Check that every relative Markdown link and every `../<skill>/SKILL.md` or `references/...` path in your files resolves inside `$WORK`.

## Report

Per file: APPLIED (bullets, upstream change to Pi wording), SKIPPED (bullet and reason), UNSURE (bullet, upstream intent, options). Then the verify output. Keep it under 60 lines per file group.
