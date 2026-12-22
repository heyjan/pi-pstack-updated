# Selective 0.15.46 port: Statechart on Windows

Source: Cursor pstack 0.15.46, [`0b46ec399d`](https://github.com/cursor/plugins/commit/0b46ec399d55f2829e88822998f53b84944837d3), [upstream PR #1292](https://github.com/cursor/plugins/pull/1292). The full-sync baseline in `upstream.json` stays at 0.15.42.

## Ported and adapted for Pi

- Parse Windows line endings in TLC messages and DOT files. Start Java and mise without opening console windows. Keep the existing mise and `TLA2TOOLS`/`JAVA` toolchain choices.
- Clean up the worker tree without a POSIX shell. On Windows, use `taskkill` on the live worker tree. The janitor skips the PID if it has received the worker's exit marker. Keep TLC result files open only while reading them, and finish consuming output before removing scratch files.
- Provide a Node launcher for npm-installed skills on Windows. It copies sources outside `node_modules` before loading TypeScript. Keep the existing Linux launcher. On Windows, an existing empty output folder can be filled, while a nonempty destination is still protected.
- Add Windows CI coverage for live TLC, the installed layout, cancellation, and the worker exit marker. Cursor manifests and model-routing changes are out of scope.

## Verification

- Linux `npm test`: 319 passed, 72 skipped. The skips cover tests gated on TLC and the Windows-only janitor case.
- With a scratch Temurin 25 JDK and pinned TLC 1.7.4, the installed Node launcher reported a broken invariant and filled an existing empty output folder. TLC also ran through the Linux launcher from a temporary npm tarball and produced a chart for a passing spec. No Java or TLC shipped in the tarball.
- Focused tests covered real TLC with a non-ASCII path, scratch cleanup, interruption and forced exit, and CRLF parsing. The JDK-backed 4,000-case config check also passed. The full optional TLC-enabled suite was not completed.
- The native Windows tests were not run on this Linux host. The new Windows job will run after the change reaches GitHub Actions.
