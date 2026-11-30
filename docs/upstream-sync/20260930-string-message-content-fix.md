# String message content fix

September 30, 2026. Applied first as a local patch to an installed copy of `pi-pstack` 0.1.0. It ships in `pi-pstack-updated` 0.2.0.

## Problem

The extension's `textParts` function assumed that every Pi message had array content. System and user messages can hold a plain string. Progress rendering and child-process close then threw an uncaught `TypeError`, and the `subagent` call failed.

## Fix

`textParts` in [`extensions/pstack/index.ts`](../../extensions/pstack/index.ts) checks for string content before it calls `flatMap`. No Pi core change and no skill change was needed.

## Tests

[`tests/subagent-content.test.mjs`](../../tests/subagent-content.test.mjs) runs the real `subagent` tool against a simulated JSON-mode child process. It covers string and block messages, image filtering, tool-call details, usage, progress updates, and child exit in single, parallel, and chain modes. It makes no model requests.

Run the test from the repository root:

```sh
npm install
npm run test:extension
```

The test loads Pi from `node_modules/@earendil-works/pi-coding-agent`. To test against another Pi install, set `PI_PACKAGE_ROOT` to its package directory.

The test uses Node's `module.registerHooks` and `stripTypeScriptTypes`. The original patch note asked for Node 24 or newer to run it.

## Before 0.2.0

Reinstalling or updating the old `pi-pstack` package overwrote the local patch, so it had to be applied again by hand. Installing `pi-pstack-updated` 0.2.0 or later removes that step.
