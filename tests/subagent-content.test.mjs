import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { registerHooks, stripTypeScriptTypes } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

const root = process.env.PI_PACKAGE_ROOT ?? fileURLToPath(new URL("../node_modules/@earendil-works/pi-coding-agent", import.meta.url));
const hostURL = pathToFileURL(path.join(root, "dist/index.js")).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (["@earendil-works/pi-ai", "@earendil-works/pi-coding-agent", "typebox"].includes(specifier)) {
      return nextResolve(specifier, { ...context, parentURL: hostURL });
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && url.endsWith(".ts")) {
      return { format: "module", source: stripTypeScriptTypes(readFileSync(fileURLToPath(url), "utf8")), shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
const { default: register } = await import("../extensions/pstack/index.ts");

const messages = [
  { role: "system", content: "System instructions" },
  { role: "user", content: "User task", timestamp: 1 },
  { role: "system", content: [{ type: "text", text: "System patch" }] },
  { role: "user", content: [{ type: "text", text: "With image" }, { type: "image", data: "fixture", mimeType: "image/png" }], timestamp: 2 },
  { role: "toolResult", toolName: "read", content: [{ type: "text", text: "Tool output" }, { type: "image", data: "fixture", mimeType: "image/png" }] },
  { role: "assistant", content: [{ type: "thinking", thinking: "Private reasoning" }, { type: "toolCall", name: "read", arguments: {} }, { type: "text", text: "child complete" }], stopReason: "stop", model: "fixture", usage: { input: 1, output: 2, cacheRead: 3, cacheWrite: 4, cost: { total: 0.01 } } },
];

for (const mode of ["single", "parallel", "chain"]) {
  test(`${mode} subagent updates and process exit accept string and block content`, async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "pstack-content-test-"));
    const cli = path.join(directory, "fake-pi.cjs");
    const originalScript = process.argv[1];
    try {
      const workerPath = fileURLToPath(new URL("../skills/poteto-mode/worker.md", import.meta.url));
      const kickoff = `Before any work, use the read tool to load ${JSON.stringify(workerPath)} in full.`;
      await writeFile(cli, `
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const promptPath = process.argv[process.argv.indexOf("--append-system-prompt") + 1];
assert.ok(readFileSync(promptPath, "utf8").startsWith(${JSON.stringify(kickoff)}));
for (const message of ${JSON.stringify(messages)}) process.stdout.write(JSON.stringify({ type: "message_end", message }) + "\\n");
`);
      let subagent;
      register({
        on() {},
        registerCommand() {},
        registerTool(tool) { if (tool.name === "subagent") subagent = tool; },
      });
      assert.ok(subagent);
      const task = { agent: "poteto-agent", task: "fixture task" };
      const params = mode === "single" ? task : mode === "parallel" ? { tasks: [task, task] } : { chain: [task, { ...task, task: "next {previous}" }] };
      const updates = [];
      process.argv[1] = cli;
      const result = await subagent.execute("fixture", params, undefined, (update) => updates.push(update), { cwd: directory, hasUI: false });
      assert.equal(result.details.mode, mode);
      assert.ok(updates.length > 0);
      const completed = updates.flatMap((update) => update.details.results).filter((entry) => entry.messages.length === messages.length);
      assert.ok(completed.length > 0, "completed progress updates must render before and after child exit");
      for (const entry of [...completed, ...result.details.results]) {
        assert.equal(entry.exitCode, 0);
        assert.deepEqual(entry.messages.map((message) => message.text), ["System instructions", "User task", "System patch", "With image", "Tool output", "child complete"]);
        assert.deepEqual(entry.messages.at(-1).toolCalls, ["read"]);
        assert.equal(entry.usage.turns, 1);
        assert.equal(entry.usage.cost, 0.01);
      }
      assert.match(result.content[0].text, /child complete/);
    } finally {
      process.argv[1] = originalScript;
      await rm(directory, { recursive: true, force: true });
    }
  });
}
