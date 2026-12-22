const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

function* sources(dir, prefix = "") {
  for (const name of fs.readdirSync(path.join(dir, prefix)).sort()) {
    const rel = path.join(prefix, name);
    if (name === "test") continue;
    const entry = fs.lstatSync(path.join(dir, rel));
    if (entry.isDirectory()) yield* sources(dir, rel);
    else if (entry.isFile() && (name.endsWith(".ts") || name.endsWith(".lean"))) yield rel;
  }
}

function entry() {
  if (!__dirname.split(path.sep).some((part) => part.toLowerCase() === "node_modules")) {
    return path.join(__dirname, "statechart.ts");
  }

  // Node does not strip TypeScript inside node_modules, including Pi's package install.
  const files = ["package.json", ...sources(__dirname)].map((rel) => ({
    rel,
    bytes: fs.readFileSync(path.join(__dirname, rel)),
  }));
  const hash = createHash("sha256");
  for (const { rel, bytes } of files) hash.update(`${rel}\0${bytes.length}\0`).update(bytes);
  const cache = path.join(
    process.env.XDG_CACHE_HOME || process.env.LOCALAPPDATA || path.join(os.homedir(), ".cache"),
    "pi-pstack",
  );
  const dest = path.join(cache, `statechart-${hash.digest("hex")}`);
  const script = path.join(dest, "statechart.ts");
  if (!fs.existsSync(script)) {
    fs.mkdirSync(cache, { recursive: true });
    const draft = fs.mkdtempSync(path.join(cache, ".statechart-"));
    try {
      for (const { rel, bytes } of files) {
        const file = path.join(draft, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, bytes);
      }
      try {
        fs.renameSync(draft, dest);
      } catch (error) {
        if (!fs.existsSync(script)) throw error;
      }
    } finally {
      fs.rmSync(draft, { recursive: true, force: true });
    }
  }
  return script;
}

Promise.resolve()
  .then(() => import(pathToFileURL(entry()).href))
  .catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 2;
  });
