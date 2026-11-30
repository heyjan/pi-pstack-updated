# Add sharpen and statechart from upstream 0.15.42

Added on November 30, 2026, from Cursor pstack `bf0c7cd`.

- `sharpen` is upstream text with a `/skill:sharpen` description.
- `statechart` is the upstream skill and scripts, including tests. Its SKILL.md names the `TLA2TOOLS` and `JAVA` alternative to mise and says not to install mise, Java, or TLC without approval.
- The `scripts/statechart` wrapper copies the TypeScript sources to `~/.cache/pi-pstack/statechart-<checksum>` when it runs from under `node_modules`, because Node refuses to strip types there. The copy is keyed by content, so a package update makes a new copy.
- poteto-help and its recipes list both skills as installed.

Validation: `validate-add.mjs` passes (52 skills, no loader diagnostics, only the two skills added, only the two help files changed, links resolve). The upstream statechart tests pass 270, fail 0, skip 70 that need a real TLC (`statechart-tests.log`). The installed wrapper runs and stops at the TLC lookup because neither mise nor Java is installed.

Backup is the `package` folder of the backup named in `last-skill-update.json` followups.
