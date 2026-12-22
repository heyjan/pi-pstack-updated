# Selective 0.15.43 port: shorter workflows

Source: Cursor pstack 0.15.43, [`2f87c854fe`](https://github.com/cursor/plugins/commit/2f87c854fe), [upstream PR #1249](https://github.com/cursor/plugins/pull/1249). `upstream.json` stays at 0.15.42 (`bf0c7cd`). This does not finish the 0.15.43 sync.

## Ported

- `reflect` reads the scoped Pi transcript in one pass instead of starting three reviewers and a synthesizer. It reports Accepted, Rejected, and Backlog, then waits for approval before copying or editing a skill. Installed packages stay untouched. Tracker submissions require separate approval.
- `architect` sketches two designs without a panel for ordinary work and routes large or contested designs to `arena`. It keeps the optional design checkpoint. Callers no longer promise parallel design exploration.
- Removed the two reflect roles and `architect runners` from Pi's default role list. Existing per-machine model files were not migrated or rewritten. The old prompt references are no longer called by either workflow.
- Removed `check-plan.mjs` and its test from both helper test commands and the package. The planning playbook reviews its checklist against the template and still stops before execution. Unit, live, and performance evidence and Pi confirmation gates still apply.

Cursor model defaults, `worker.md`, and the other 0.15.43 workflow rewrites were not part of this port.

## Verification

- `npm test`: 282 passed, 70 TLC-dependent tests skipped, no failures.
- `npm run test:helpers` with Bun 1.5.0: 54 PR watcher tests passed.
- Pi 1.11.0 loaded the updated checkout skills in isolated smoke runs. `reflect` read a synthetic session, proposed a durable preflight check, rejected a one-off, named a backlog test, and waited for approval without editing files. `architect` compared two designs, gave an observable check, and stopped at the checkpoint without writing files.
- `git diff --check` passed. No lockfiles, upstream baseline, or installed Pi package changed.
