# Upstream sync records

These records describe each change that brought the Pi port closer to Cursor pstack, or fixed it for Pi. Each record names the upstream commit, the changes, what was left out, and how the change was checked. For the user-facing summary, read [`CHANGELOG.md`](../../CHANGELOG.md).

[`upstream.json`](../../upstream.json) holds the latest reviewed upstream commit and version. [`last-sync.json`](last-sync.json) records the current sync from 0.15.50 to 0.15.51 and its prior history.

## Records in date order

| Date | Record | Upstream |
|---|---|---|
| 2026-09-30 | [String message content fix](20260930-string-message-content-fix.md) | none, Pi-only fix |
| 2026-10-27 | [Scoped pstack skill update to 0.15.34](20261027T150816Z-upstream-519d36a.md) | 0.15.25 to 0.15.34 (`519d36a`) |
| 2026-11-30 11:35 UTC | [Scoped pstack skill update to 0.15.42](20261130T113521Z-upstream-bf0c7cd.md) | 0.15.34 to 0.15.42 (`bf0c7cd`) |
| 2026-11-30 13:01 UTC | [Add sharpen and statechart](20261130T130126Z-add-sharpen-statechart.md) | 0.15.42 (`bf0c7cd`) |
| 2026-11-30 13:12 UTC | [Pi-port fixes and Orchestrate removal](20261130-pi-fixes-orchestrate.md) | follows 0.15.43 (`2f87c85`) |
| 2026-12-22 11:45 UTC | [Shorter reflect and architect workflows, remove check-plan](20261222T114538Z-shorter-workflows.md) | selective 0.15.43 port (`2f87c85`) |
| 2026-12-22 12:32 UTC | [Statechart on Windows](20261222T123208Z-statechart-windows.md) | selective 0.15.46 port (`0b46ec3`) |
| 2026-12-22 15:30 UTC | [Reviewed sync to 0.15.46](20261222T153040Z-upstream-0b46ec3.md) | 0.15.42 to 0.15.46 (`0b46ec3`) |
| 2026-12-22 16:04 UTC | [Add reframe](20261222T160419Z-upstream-9e278fe.md) | 0.15.46 to 0.15.48 (`9e278fe`) |
| 2026-12-22 16:36 UTC | [Add Lean 4 Statechart support](20261222T163614Z-upstream-eb55343.md) | 0.15.48 to 0.15.50 (`eb55343`) |
| 2026-12-22 17:21 UTC | [Add no-prose and eval controls](20261222T172143Z-upstream-aa9d1df.md) | 0.15.50 to 0.15.51 (`aa9d1df`) |

An earlier update on 2026-10-15 moved the port to upstream 0.15.25 (`99743e9`). It has no record in this repository.

The first five changes ship together in `pi-pstack-updated` 0.1.0. Before that release, each change was applied to an installed copy of `pi-pstack` 0.1.0. The local backups, logs, and validator scripts that the records mention stayed on the machine that ran the update.

## Add a record

[Update from upstream pstack](../../README.md#update-from-upstream-pstack) in the main README lists the sync steps. After a sync, add a record here:

1. Name the file `<UTC timestamp>-<short description>.md`, such as `20261215T090000Z-upstream-abc1234.md`.
2. Give the upstream commit and version, the changes, what you skipped and why, and the checks you ran with their results.
3. Use `~` paths for files in the user's home directory, and paths relative to the repository root for package files.
4. Add a row to the table above.
