# pstack upstream port contract

You are porting upstream Cursor pstack changes into this Pi port of pstack. You own only the files your task lists. Do not write any other file.

## Locations

Paths are relative to the repository root. Run commands from there.

- `upstream.json` records the upstream repository, the last synced commit, its version, and `excludedSkills`.
- `npm run sync:upstream -- --ref <ref> [--upstream-dir DIR]` merges upstream changes from the recorded commit to `<ref>` into the working tree. It refuses a dirty tree, except for its own unedited output from an earlier run, which it resets and redoes.
- `scripts/sync/last-report.json` is that run's report: `base`, the resolved `sha`, `upstreamVersion`, the merged, conflicted, added, deleted and skipped files, and the upstream commit messages.
- `UP` is the upstream git repo, `~/.cache/pi-pstack-updated/upstream` unless `--upstream-dir` says otherwise. Read-only apart from `git fetch`.
- `BASE` is `base` in the report. `THEIRS` is `sha` in the report.
- `HEAD` is the committed Pi port. Read it with `git show HEAD:<f>`.
- The working tree is the staging copy. Write your assigned files there only.

For each assigned file `<f>` (path relative to the repository root, e.g. `skills/how/SKILL.md`):

- Upstream change: `git -C $UP diff $BASE $THEIRS -- pstack/<f>`
- Upstream rationale: `git -C $UP log --format='%h%n%B' $BASE..$THEIRS -- pstack/<f>`
- Pi adaptation: `diff <(git -C $UP show $BASE:pstack/<f>) <(git show HEAD:<f>)`

A conflicted `<f>` holds a `git merge-file` result with conflict markers labeled `pi`, `base` and `upstream`. Ignore it. Start from `git show HEAD:<f>` and rewrite it. A cleanly merged `<f>` still needs review against the rules below.

When every assigned file is done and `npm test` passes, the owner runs `npm run sync:upstream -- --finalize --ref <ref>`. It refuses while any conflict marker remains, then records the new commit and version in `upstream.json`.

## Goal

`<f>` = the Pi version (`git show HEAD:<f>`) plus every upstream semantic change that applies to Pi, written in the Pi port's voice. Port meaning, not upstream wording. When upstream shrinks or deletes a section, shrink or delete the Pi section too, keeping the Pi-only facts listed under Preserve.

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
- Pointers to upstream-only skills, the ones listed in `upstream.json` `excludedSkills`. Drop such pointers or keep the local wording that calls them upstream-only.

## Preserve (Pi-only facts)

- Explicit confirmation before external or irreversible actions: pushes, force-pushes, PR creation or updates, CI triggers, merges, deployments, data deletion, customer messages. Upstream text that lets an agent do these on its own must keep the Pi confirmation requirement.
- Pi subagent limits: at most eight tasks and four concurrent children per call, calls block until done, no resume API.
- Scoped Pi session lookup via `pstack_sessions`. Never glob other projects' session directories.
- `reflect` copies approved edits out of the installed package, preserves sibling references, validates the copy, and needs approval for tracker submissions.
- Pi role names that still exist.

## Decisions already made for this port

- Retired roles: `how explorer`, `how explainer`, `how critics`, `why investigators`, `why synthesizer`. Never reintroduce them. `how` and `why` are single short files. `how` starts one read-only `poteto-agent` delegate and omits `role`.
- `skills/how/references/`, `skills/why/references/`, and `skills/interrogate/references/` are gone. Leave no pointer to them.
- Items in `upstream.json` `notPorted` stay unported, including Orchestrate. Drop upstream text that reintroduces them.
- Every `role: "..."` in a skill must name a role in `ROLE_NAMES` in `extensions/pstack/config.ts`. `npm test` checks this.

## Voice

The Pi port is unslopped. Short declarative sentences. No long dash character (U+2014). No colon as a mid-sentence connector; a colon before a list is fine. Keep the `HEAD` frontmatter, except port a changed `description` meaning.

## Uncertainty

If a change is a judgment call, do not apply it. Examples: Pi lacks the primitive, the change conflicts with a Preserve item, or the change alters user-visible behavior beyond what upstream intended. Leave the Pi text and report it as UNSURE with the file, the upstream intent, and the options.

## Verify before reporting

Run `npm test`, then for your files:

```
grep -nE '^(<<<<<<<|=======|>>>>>>>)' <files>            # must be empty
grep -n '—' <files>                                         # must be empty
grep -nE 'claude-|grok-|gemini-|gpt-|AskQuestion|pstack-models\.mdc|subagent_type|generalPurpose|readonly: true|how explorer|how explainer|how critics|why investigators|why synthesizer|references/(explorer|explainer|investigator|synthesizer-prompt|epistemics|source-playbook|rubric|reviewer-prompt|lead-judgment|code-quality-review)' <files>
```

The third grep may match only where `HEAD` already had the same Pi-legitimate text. `npm test` checks that every relative Markdown link and every `playbooks/...` or `references/...` path resolves.

## Report

Per file: APPLIED (bullets, upstream change to Pi wording), SKIPPED (bullet and reason), UNSURE (bullet, upstream intent, options). Then the verify output. Keep it under 60 lines per file group.
