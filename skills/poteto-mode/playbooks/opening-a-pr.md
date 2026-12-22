### Opening a PR

Invoked at the end of other implementation playbooks. Obtain explicit confirmation before pushing, creating or updating a PR, triggering CI, merging, or taking any other external or irreversible action. Name any CI the push or PR action will trigger. A delegate whose brief forbids external writes returns local work.

Work in a git worktree off trunk. Give parallel writers separate worktrees and set each delegate's `cwd`. Preserve unrelated work. Do not reset or discard user changes without confirmation. Rebase into small, landable commits. Use **unslop** before committing and **no-comments** before review. Apply **technical-writing** to titles, descriptions, and commit bodies.

Use `type(scope): subject` with no trailing period. Name a real symbol when it carries the change. Write a one-minute PR body under 40 lines. Use these headings in order and omit empty sections except Scope: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs`, `## Blast Radius`, `## Verification`. State deliberate exclusions in Scope and include only rejected alternatives a reviewer would ask about. Give real run paths and outcomes. Link detailed evidence and attach media when it proves a claim.

Resolve the forge once. Default to `gh`. Prefer `origin pr` when its CLI exists and resolves the repository. Record any fallback. Never require `gt`. Stack only dependent follow-ups. The root targets trunk, and each child rebases onto its parent's tip and targets the parent branch. After the parent lands, follow `playbooks/shipping.md` step 4.

Open ready, not draft. If the run exposes a PR tool, use it for the operations it owns and set its documented ready option explicitly (`draft: false` if supported). Pi pstack does not provide such a tool. Otherwise use `gh pr create --base <base-branch>` without `--draft` or `origin pr create --status open --base <base-branch>`. If it opened as a draft, get confirmation before marking it ready. Read the PR back and post the real URL in chat.

Opening alone does not start babysitting. Keep building, or return the URL to the parent if delegated. Run Babysit separately when requested. An Autopilot owner's brief assigns babysitting after code-ready and does not transfer root verification or grant write approval.
