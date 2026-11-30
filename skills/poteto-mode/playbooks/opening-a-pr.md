### Opening a PR

Invoked at the end of other implementation playbooks. This step never supplies approval by itself. Obtain explicit confirmation before a push, PR creation or update, CI trigger, merge, or other external action. A bounded delegate returns local work when its brief forbids these actions.

**Worktree.** Work from a git worktree off trunk. Set each delegate's `cwd` explicitly. Give parallel writers separate worktrees. Preserve unrelated dirty work before moving to a fresh checkout. Never reset or discard user changes without confirmation.

**Commits.** Commit useful units when authorized. Rebase into small ordered commits before opening PRs. Each commit is landable and tells one part of the story. Amend when a fix belongs in a just-made commit. Use a new commit for separable work. Bodies do not restate the subject.

**PRs.** Inspect and clean the diff with **unslop** before commit and **no-comments** before review. Use **technical-writing** for titles, descriptions, and commit bodies, every layer except Diátaxis. Use one word per action, keep articles, and prefer plain verbs.

**Titles.** Use Conventional Commits `type(scope): subject`, no trailing period. Types include `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, and `perf`. Scope names the area. Keep the subject short, imperative, and specific, naming a symbol when useful.

**Descriptions.** Write a one-minute briefing for a reviewer who has the diff, not a lab notebook. Explain why, scope, risk, and proof. Keep the squash commit body under about 40 lines. Use these `##` headings in order. Drop empty sections except Scope:

- `## Why`. One to three short sentences on the problem and approach. No SHAs or rebase genealogy.
- `## What changed`. One to three bullets. Name symbols or paths only when they carry the change. Name both sides of a rename or retarget.
- `## Scope`. Always present. One to three short items on coverage and deliberate exclusions. No file-by-file essay.
- `## Tradeoffs`. Rejected alternatives the reviewer would otherwise ask about. Omit when there was no real choice.
- `## Blast Radius`. One or two sentences on who or what changes and why that is safe or risky. If trunk is red, state the cost of leaving it red.
- `## Verification`. One to three real run paths and outcomes. For perf, give one primary number with units, before to after, and link the artifacts. Keep methodology, lane recitals, and metric tables in the artifact.

Attach screenshots or video when they prove a claim. Put full SHAs, lane reports, detailed checklists, and verdicts in linked artifacts rather than the body.

**Forge.** Resolve once before the first PR operation. Default to GitHub CLI `gh`. If `command -v origin` succeeds and Origin can resolve the repository, prefer `origin pr` throughout. Otherwise record the fallback to `gh`. Never require Graphite `gt`. Forge selection does not authorize writes.

**PR tools.** Pi pstack provides no built-in PR tool. If the current run separately exposes one, use it for the operations it owns, including create, edit, retarget, and readiness. Use the resolved forge for the rest. Do not invent a tool or its arguments.

**Size and stacks.** Prefer five narrow PRs to one large PR. A stack is a base-branch chain. The root targets trunk. Each child rebases onto its parent's exact tip and targets the parent branch. After a parent lands, move its child onto trunk per `playbooks/shipping.md` step 4. Without another PR tool, create a child with `origin pr create --status open --base <parent-branch>` or `gh pr create --base <parent-branch>`. Retarget with `origin pr edit <pr> --base <parent-branch>` or `gh pr edit <pr> --base <parent-branch>`. Branch from trunk for independent work. Rebase on trunk before substantial stack work.

**Readiness.** Open ready, never draft, after approval. For an exposed PR tool, set its documented ready option explicitly. With Origin pass `--status open`. With `gh` omit `--draft`. If still draft, mark ready through that tool or `origin pr ready <number>` or `gh pr ready <number>`. Read status back before referring to it.

**Babysit.** Opening does not start babysitting. Post the URL and keep building. Finish the phase or stack. Run a separate pass when the user asks. Push back when feedback drifts from intent.

A delegate authorized to open a PR runs diff cleanup and **no-comments**, then returns the URL without babysitting. An Autopilot-full or Autopilot-stack owner's explicit brief is the exception. It assigns babysit after the code-ready report and ends at merge-ready. That bounded lifecycle does not transfer root routing or verification ownership.
