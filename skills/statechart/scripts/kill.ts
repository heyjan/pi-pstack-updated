import { spawn } from "node:child_process";
import path from "node:path";

export async function killGroup(pid: number) {
  if (!Number.isSafeInteger(pid) || pid <= 0) return;
  if (process.platform !== "win32") {
    try {
      process.kill(-pid, "SIGKILL");
    } catch (error) {
      if (!(error instanceof Error && "code" in error && error.code === "ESRCH")) throw error;
    }
    return;
  }
  const taskkill = process.env.SystemRoot
    ? path.join(process.env.SystemRoot, "System32", "taskkill.exe")
    : "taskkill.exe";
  await new Promise<void>((resolve, reject) => {
    const child = spawn(taskkill, ["/pid", String(pid), "/t", "/f"], {
      stdio: "ignore",
      windowsHide: true,
    });
    child.once("error", reject);
    child.once("close", (code) => {
      if (code === 0) return resolve();
      try {
        process.kill(pid, 0);
      } catch (error) {
        if (error instanceof Error && "code" in error && error.code === "ESRCH") return resolve();
        return reject(error);
      }
      reject(new Error(`taskkill could not stop the Statechart worker tree (exit ${code}).`));
    });
  });
}
