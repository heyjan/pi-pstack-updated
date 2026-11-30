# Add sharpen and statechart from upstream 0.15.42

November 30, 2026. Added two skills from Cursor pstack `bf0c7cd` (0.15.42) to the installed port. Both ship in `pi-pstack-updated` 0.1.0.

## Changes

- `sharpen` is the upstream text with a `/skill:sharpen` description.
- `statechart` is the upstream skill and scripts, including tests. Its `SKILL.md` names `TLA2TOOLS` and `JAVA` as an alternative to mise. It tells agents not to install mise, Java, or TLC without approval.
- The `scripts/statechart` wrapper copies the TypeScript sources to `~/.cache/pi-pstack/statechart-<checksum>` when it runs from under `node_modules`, because Node refuses to strip types there. The checksum comes from the file contents, so a package update makes a new copy.
- `poteto-help` and its recipes list both skills as installed.

## Validation

- A local script, `validate-add.mjs`, passed. Pi's skill loader loaded 52 skills with no diagnostics. Only the two skills were added, and only the two help files changed. Links resolved.
- The upstream statechart tests passed 270, failed 0, and skipped 70. The skipped tests need a real TLC.
- The installed wrapper ran from the installed path and stopped at the TLC lookup, because neither mise nor Java was installed.

`statechart` cannot check a model until TLC and Java are available, through mise or through `TLA2TOOLS` and `JAVA`.

## Backup

A full copy of the package before the change was kept as a local backup.
