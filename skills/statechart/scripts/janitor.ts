import fs from "node:fs";
import { finished } from "node:stream/promises";
import { killGroup } from "./kill.ts";

const [pid, ...directories] = process.argv.slice(2);
let input = "";
process.stdin.setEncoding("utf8").on("data", (chunk: string) => (input += chunk));
await finished(process.stdin).catch(() => {});

// A Windows process tree is addressed by its live root PID. Do not target a PID
// that the worker has already released. On POSIX, the group can outlive its leader.
if (process.platform !== "win32" || !input.includes("exited\n")) await killGroup(Number(pid));
for (const dir of directories) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 });
