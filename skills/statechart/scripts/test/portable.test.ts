import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const scripts = path.resolve(import.meta.dirname, "..");
const launcher = path.join(scripts, "statechart.cjs");
const makeWorkspace = (t: TestContext) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "statechart portable "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 }));
  const spec = path.join(dir, "Counter.tla");
  fs.writeFileSync(spec, [
    "---- MODULE Counter ----",
    "VARIABLE x",
    "Init == x = 0",
    "Next == IF x = 0 THEN x' = 1 ELSE UNCHANGED x",
    "NotOne == x # 1",
    "====",
  ].join("\r\n"));
  fs.writeFileSync(path.join(dir, "Counter.cfg"), "INIT Init\r\nNEXT Next\r\nINVARIANT NotOne\r\n");
  return { dir, spec };
};

const packageLauncher = (dir: string) => {
  const installed = path.join(dir, "node_modules", "pi-pstack-updated", "skills", "statechart", "scripts");
  fs.cpSync(scripts, installed, { recursive: true, filter: (file) => file !== import.meta.dirname });
  return path.join(installed, "statechart.cjs");
};

test("the Node launcher loads an npm-installed skill outside node_modules", (t) => {
  const { dir } = makeWorkspace(t);
  const cache = path.join(dir, "cache");
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", packageLauncher(dir)], {
    env: { ...process.env, XDG_CACHE_HOME: cache },
    encoding: "utf8",
    timeout: 15_000,
  });
  assert.equal(r.status, 2, r.stderr);
  assert.match(r.stderr, /Usage: statechart SPEC\.tla/);
  const parent = path.join(cache, "pi-pstack");
  const [copy] = fs.readdirSync(parent);
  assert.ok(fs.existsSync(path.join(parent, copy, "worker.ts")));
  assert.ok(fs.existsSync(path.join(parent, copy, "janitor.ts")));
  assert.ok(fs.existsSync(path.join(parent, copy, "lean", "Extract.lean")));
});

test("real TLC reports a broken rule from the installed launcher and fills an empty output folder", {
  skip: !process.env.TLA2TOOLS && "set TLA2TOOLS to run real TLC",
  timeout: 60_000,
}, (t) => {
  const { dir, spec } = makeWorkspace(t);
  const dest = path.join(dir, "empty output");
  const tmp = fs.mkdtempSync(path.join(dir, "tmp-"));
  fs.mkdirSync(dest);
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", packageLauncher(dir), spec, "--out", dest], {
    cwd: dir,
    env: { ...process.env, XDG_CACHE_HOME: path.join(dir, "cache"), TMPDIR: tmp, TMP: tmp, TEMP: tmp },
    encoding: "utf8",
    timeout: 45_000,
  });
  assert.equal(r.status, 1, r.stderr || r.error?.message);
  assert.equal(r.stderr, "");
  assert.match(fs.readFileSync(path.join(dest, "report.md"), "utf8"), /NotOne/);
  assert.match(fs.readFileSync(path.join(dest, "chart.mmd"), "utf8"), /stateDiagram-v2/);
  const output = fs.readFileSync(path.join(dest, "tlc.out"), "utf8");
  assert.match(output, /Invariant NotOne is violated/);
  assert.doesNotMatch(output, /\r|@!@!@/);
  assert.deepEqual(fs.readdirSync(tmp), []);
});

test("real Lean elaborates a theorem through the installed launcher", {
  skip: !process.env.LEAN_SYSROOT && "set LEAN_SYSROOT to run real Lean",
  timeout: 60_000,
}, (t) => {
  const { dir } = makeWorkspace(t);
  const file = path.join(dir, "Clean.lean");
  fs.copyFileSync(path.join(import.meta.dirname, "lean-corpus", "Clean", "Clean.lean"), file);
  const dest = path.join(dir, "proof output");
  fs.mkdirSync(dest);
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", packageLauncher(dir), file, "Clean.main", "--out", dest], {
    cwd: dir,
    env: { ...process.env, XDG_CACHE_HOME: path.join(dir, "cache") },
    encoding: "utf8",
    timeout: 45_000,
  });
  assert.equal(r.status, 0, r.stderr || r.error?.message);
  assert.equal(r.stderr, "");
  assert.deepEqual(fs.readdirSync(dest).sort(), ["facts.json", "lemmas.mmd", "proof.mmd", "report.md"]);
  assert.match(fs.readFileSync(path.join(dest, "report.md"), "utf8"), /Clean\. Closed proof/);
});

const waitFor = async (check: () => boolean, why: string) => {
  const deadline = Date.now() + 15_000;
  while (!check()) {
    assert.ok(Date.now() < deadline, why);
    await sleep(20);
  }
};

function isRunning(pid: number) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ESRCH") return false;
    throw error;
  }
}

for (const signal of ["SIGINT", "SIGKILL"] as const) {
  test(`${signal} cleans up an active worker tree and leaves no output`, { timeout: 45_000 }, async (t) => {
    const { dir, spec } = makeWorkspace(t);
    const out = fs.mkdtempSync(path.join(dir, "out-"));
    const tmp = fs.mkdtempSync(path.join(dir, "tmp-"));
    const ready = path.join(dir, "ready.pid");
    const view = path.join(dir, "hold.mjs");
    fs.writeFileSync(view, `
      import { spawn } from "node:child_process";
      import { once } from "node:events";
      const leaf = spawn(process.execPath, ["-e", ${JSON.stringify(
        `require("node:fs").writeFileSync(${JSON.stringify(ready)}, String(process.pid)); setTimeout(() => {}, 30_000);`,
      )}], { windowsHide: true, stdio: "ignore" });
      await once(leaf, "exit");
    `);
    const args = ["--disable-warning=ExperimentalWarning"];
    if (process.platform === "win32" && signal === "SIGINT") {
      // Windows ChildProcess.kill(SIGINT) terminates the process rather than delivering Ctrl+C.
      const trigger = path.join(dir, "emit-interrupt.mjs");
      fs.writeFileSync(trigger, `
        import { statSync } from "node:fs";
        if (process.argv[1] === ${JSON.stringify(launcher)}) {
          const timer = setInterval(() => {
            if ((statSync(${JSON.stringify(ready)}, { throwIfNoEntry: false })?.size ?? 0) > 0) {
              clearInterval(timer);
              process.emit("SIGINT");
            }
          }, 20);
          timer.unref();
        }
      `);
      args.push("--import", pathToFileURL(trigger).href);
    }
    const command = spawn(process.execPath, [...args, launcher, spec, "--view", view, "--out", path.join(out, "chart")], {
      env: { ...process.env, TMPDIR: tmp, TMP: tmp, TEMP: tmp },
      windowsHide: true,
      stdio: ["ignore", "ignore", "pipe"],
    });
    t.after(() => {
      if (command.exitCode === null && command.signalCode === null) command.kill("SIGKILL");
    });
    let stderr = "";
    command.stderr.setEncoding("utf8").on("data", (text: string) => (stderr += text));
    const closed = once(command, "close");
    await waitFor(() => (fs.statSync(ready, { throwIfNoEntry: false })?.size ?? 0) > 0,
      `the worker never reached the ready marker: ${stderr}`);
    const pid = Number(fs.readFileSync(ready, "utf8"));
    assert.ok(Number.isSafeInteger(pid) && pid > 0);
    if (process.platform !== "win32" || signal === "SIGKILL") command.kill(signal);
    const [exit] = await closed;
    if (signal === "SIGINT") {
      assert.equal(exit, 130, stderr);
      assert.match(stderr, /SIGINT stopped the check/);
    }
    await waitFor(() => !isRunning(pid), `worker descendant ${pid} still running`);
    await waitFor(() => fs.readdirSync(tmp).length + fs.readdirSync(out).length === 0, "temporary files remain");
  });
}

test("the Windows janitor does not kill a live process after receiving the worker exit marker", {
  skip: process.platform !== "win32" && "requires Windows taskkill semantics",
  timeout: 20_000,
}, async (t) => {
  const { dir } = makeWorkspace(t);
  const stage = fs.mkdtempSync(path.join(dir, "stage-"));
  const sentinel = spawn(process.execPath, ["-e", "setTimeout(() => {}, 30_000)"], {
    stdio: "ignore",
    windowsHide: true,
  });
  const exited = once(sentinel, "exit");
  t.after(async () => {
    if (sentinel.exitCode === null && sentinel.signalCode === null) sentinel.kill("SIGKILL");
    await exited;
  });
  assert.ok(sentinel.pid !== undefined);
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", path.join(scripts, "janitor.ts"), String(sentinel.pid), stage], {
    input: "exited\n",
    encoding: "utf8",
    timeout: 15_000,
  });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(stage), false);
  assert.equal(isRunning(sentinel.pid), true);
});
