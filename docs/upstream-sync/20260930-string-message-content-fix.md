# String message content fix

The installed pi-pstack extension's textParts function assumed all Pi messages had array content. System and user messages may contain a string. Progress rendering and child process close then raised an uncaught TypeError.

The local fix checks for string content before calling flatMap. No Pi core or skill changes are needed.

Patched file: ~/.pi/agent/npm/node_modules/pi-pstack/extensions/pstack/index.ts
Regression tests: ~/.pi/agent/npm/node_modules/pi-pstack/tests/subagent-content.test.mjs

Run the tests with Node 24 or newer. Set PI_PACKAGE_ROOT to the installed @earendil-works/pi-coding-agent package directory:

```sh
PI_PACKAGE_ROOT=/path/to/node_modules/@earendil-works/pi-coding-agent \
  node --test ~/.pi/agent/npm/node_modules/pi-pstack/tests/subagent-content.test.mjs
```

The tests run the actual subagent tool with a simulated JSON-mode child process. They cover string and block messages, image filtering, tool-call details, usage, progress updates and child exit in single, parallel and chain modes. They make no model requests.

Run /reload or restart Pi to load the patched extension. An npm package reinstall/update can overwrite this local patch. The patch is preserved here and can be reapplied if the upstream package still lacks the check:

```sh
patch --forward -p1 -d ~/.pi/agent/npm/node_modules/pi-pstack \
  < ~/.pi/agent/pstack/patches/string-message-content.patch
```
