#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const usage = `Usage:
  node scripts/sync/sync-upstream.mjs --ref <upstream ref> [--upstream-dir DIR]
  node scripts/sync/sync-upstream.mjs --finalize --ref <upstream ref>

The first form three-way merges upstream pstack changes from upstream.json's commit to <ref>
into this working tree and writes scripts/sync/last-report.json. Resolve every conflict, then
run the second form to record <ref> in upstream.json.`;

const repo = fileURLToPath(new URL("../..", import.meta.url));
const reportRel = "scripts/sync/last-report.json";
const reportPath = path.join(repo, reportRel);
const upstreamJsonPath = path.join(repo, "upstream.json");
const skippedPrefixes = ["README.md", "plugin.json", ".cursor-plugin/", "docs/", "automations/", "harness/"];
const conflictMarker = /^(<<<<<<<|>>>>>>>) |^\|\|\|\|\|\|\| /m;

class Refusal extends Error {}

const git = (cwd, args, options = {}) => execFileSync("git", args, { cwd, maxBuffer: 1 << 28, ...options });
const gitText = (cwd, args) => git(cwd, args, { encoding: "utf8" }).trim();
const gitOk = (cwd, args) => spawnSync("git", args, { cwd, stdio: "ignore" }).status === 0;
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const normalizeRemote = (url) => url.replace(/\.git$/, "").replace(/\/$/, "");

function parseCli() {
  const { values } = parseArgs({
    options: {
      ref: { type: "string" },
      "upstream-dir": { type: "string", default: path.join(homedir(), ".cache/pi-pstack-updated/upstream") },
      finalize: { type: "boolean", default: false },
      help: { type: "boolean", default: false },
    },
  });
  if (values.help) {
    console.log(usage);
    process.exit(0);
  }
  if (!values.ref) throw new Refusal(`--ref is required.\n\n${usage}`);
  return { ref: values.ref, upstreamDir: path.resolve(values["upstream-dir"]), finalize: values.finalize };
}

function prepareUpstream(upstreamDir, repository) {
  if (!existsSync(path.join(upstreamDir, ".git"))) {
    mkdirSync(path.dirname(upstreamDir), { recursive: true });
    console.log(`Cloning ${repository} into ${upstreamDir}`);
    git(path.dirname(upstreamDir), ["clone", "--filter=blob:none", "--no-checkout", repository, upstreamDir], { stdio: "inherit" });
    return;
  }
  const origin = gitText(upstreamDir, ["remote", "get-url", "origin"]);
  if (normalizeRemote(origin) !== normalizeRemote(repository)) {
    throw new Refusal(`${upstreamDir} tracks ${origin}, not ${repository}.`);
  }
  git(upstreamDir, ["fetch", "--quiet", "--tags", "origin"], { stdio: "inherit" });
}

function resolveRef(upstreamDir, ref) {
  for (const candidate of [`refs/remotes/origin/${ref}`, ref]) {
    if (gitOk(upstreamDir, ["rev-parse", "--verify", "--quiet", `${candidate}^{commit}`])) {
      return gitText(upstreamDir, ["rev-parse", `${candidate}^{commit}`]);
    }
  }
  if (/^[0-9a-f]{40}$/.test(ref) && gitOk(upstreamDir, ["fetch", "--quiet", "origin", ref])) return ref;
  throw new Refusal(`Cannot resolve ${ref} in ${upstreamDir}.`);
}

function porcelainPaths() {
  const fields = git(repo, ["status", "--porcelain=v1", "-z", "--untracked-files=all"], { encoding: "utf8" }).split("\0");
  const paths = [];
  for (let i = 0; i < fields.length; i++) {
    const entry = fields[i];
    if (!entry) continue;
    paths.push(entry.slice(3));
    if (entry[0] === "R" || entry[0] === "C") paths.push(fields[++i]);
  }
  return paths.filter((rel) => rel !== reportRel);
}

function inHead(rel) {
  return gitOk(repo, ["cat-file", "-e", `HEAD:${rel}`]);
}

function pruneEmptyDirs(rel) {
  for (let dir = path.dirname(path.join(repo, rel)); dir.startsWith(repo) && dir !== path.resolve(repo); dir = path.dirname(dir)) {
    if (!existsSync(dir) || readdirSync(dir).length > 0) return;
    rmdirSync(dir);
  }
}

// A previous run's untouched output is the only dirt we accept; reset it to HEAD so reruns converge.
function reconcileWorkingTree() {
  const dirty = porcelainPaths();
  if (dirty.length === 0) return;
  const written = existsSync(reportPath) ? readJson(reportPath).written ?? {} : {};
  const foreign = dirty.filter((rel) => {
    if (!(rel in written)) return true;
    const file = path.join(repo, rel);
    return written[rel] === null ? existsSync(file) : !existsSync(file) || sha256(readFileSync(file)) !== written[rel];
  });
  if (foreign.length > 0) {
    throw new Refusal(`Working tree has changes this script did not write. Commit or stash them first:\n  ${foreign.join("\n  ")}`);
  }
  for (const rel of dirty) {
    if (inHead(rel)) {
      git(repo, ["restore", "--source=HEAD", "--staged", "--worktree", "--", rel]);
    } else {
      unlinkSync(path.join(repo, rel));
      pruneEmptyDirs(rel);
    }
  }
  console.log(`Reset ${dirty.length} file(s) left by the previous sync run.`);
}

function changedUpstreamPaths(upstreamDir, base, sha, prefix) {
  const fields = git(upstreamDir, ["diff", "--no-renames", "--name-status", "-z", base, sha, "--", prefix], { encoding: "utf8" }).split("\0");
  const changes = [];
  for (let i = 0; i + 1 < fields.length; i += 2) {
    changes.push({ status: fields[i], upstreamPath: fields[i + 1], rel: fields[i + 1].slice(prefix.length + 1) });
  }
  return changes;
}

function skipReason(rel, excludedSkills) {
  const prefix = skippedPrefixes.find((p) => (p.endsWith("/") ? rel.startsWith(p) : rel === p));
  if (prefix) return `not ported (${prefix})`;
  const skill = excludedSkills.find((name) => rel.startsWith(`skills/${name}/`));
  return skill ? `excluded skill ${skill}` : null;
}

function mergeThreeWay(scratch, ours, base, theirs) {
  const files = ["ours", "base", "theirs"].map((name) => path.join(scratch, name));
  [ours, base, theirs].forEach((buffer, i) => writeFileSync(files[i], buffer));
  const { status, stderr } = spawnSync("git", ["merge-file", "-L", "pi", "-L", "base", "-L", "upstream", ...files], { encoding: "utf8" });
  if (status === null || status < 0 || status > 127) throw new Error(`git merge-file failed: ${stderr}`);
  return { content: readFileSync(files[0]), conflicts: status };
}

function plan(upstreamDir, upstream, sha, scratch) {
  const show = (rev, upstreamPath) => git(upstreamDir, ["show", `${rev}:${upstreamPath}`]);
  const report = { merged: [], conflicted: [], added: [], deleted: [], skipped: [] };
  const writes = [];
  for (const { status, upstreamPath, rel } of changedUpstreamPaths(upstreamDir, upstream.commit, sha, upstream.path)) {
    const reason = skipReason(rel, upstream.excludedSkills ?? []);
    if (reason) {
      report.skipped.push({ path: rel, status, reason });
      continue;
    }
    const local = path.join(repo, rel);
    const exists = existsSync(local);
    if (status === "D") {
      if (!exists) report.skipped.push({ path: rel, status, reason: "already absent locally" });
      else {
        report.deleted.push(rel);
        writes.push({ rel, content: null });
      }
    } else if (status === "A") {
      const theirs = show(sha, upstreamPath);
      const mode = gitText(upstreamDir, ["ls-tree", sha, "--", upstreamPath]).split(" ")[0];
      if (!exists) {
        report.added.push(rel);
        writes.push({ rel, content: theirs, executable: mode === "100755" });
      } else if (readFileSync(local).equals(theirs)) {
        report.skipped.push({ path: rel, status, reason: "already identical locally" });
      } else {
        const merged = mergeThreeWay(scratch, readFileSync(local), Buffer.alloc(0), theirs);
        (merged.conflicts ? report.conflicted : report.merged).push(merged.conflicts ? { path: rel, conflicts: merged.conflicts } : rel);
        writes.push({ rel, content: merged.content });
      }
    } else if (status === "M") {
      if (!exists) {
        report.skipped.push({ path: rel, status, reason: "absent locally" });
        continue;
      }
      const merged = mergeThreeWay(scratch, readFileSync(local), show(upstream.commit, upstreamPath), show(sha, upstreamPath));
      if (merged.conflicts) report.conflicted.push({ path: rel, conflicts: merged.conflicts });
      else report.merged.push(rel);
      writes.push({ rel, content: merged.content });
    } else {
      report.skipped.push({ path: rel, status, reason: "unsupported change type" });
    }
  }
  return { report, writes };
}

function apply(writes) {
  for (const { rel, content, executable } of writes) {
    const file = path.join(repo, rel);
    if (content === null) {
      unlinkSync(file);
      pruneEmptyDirs(rel);
      continue;
    }
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, content);
    if (executable) chmodSync(file, 0o755);
  }
}

function commitLog(upstreamDir, base, sha, prefix) {
  const out = git(upstreamDir, ["log", "--format=%H%x1f%s%x1f%b%x1e", `${base}..${sha}`, "--", prefix], { encoding: "utf8" });
  return out
    .split("\x1e")
    .map((record) => record.trim())
    .filter(Boolean)
    .map((record) => {
      const [commit, subject, body] = record.split("\x1f");
      return { commit, subject, body: body.trim() };
    });
}

function sync({ ref, upstreamDir }) {
  const upstream = readJson(upstreamJsonPath);
  reconcileWorkingTree();
  prepareUpstream(upstreamDir, upstream.repository);
  const sha = resolveRef(upstreamDir, ref);
  if (!gitOk(upstreamDir, ["cat-file", "-e", `${upstream.commit}^{commit}`])) {
    throw new Refusal(`Base ${upstream.commit} from upstream.json is not in ${upstreamDir}.`);
  }
  if (!gitOk(upstreamDir, ["merge-base", "--is-ancestor", upstream.commit, sha])) {
    throw new Refusal(`Base ${upstream.commit} is not an ancestor of ${ref} (${sha}). Pick a newer ref.`);
  }
  const upstreamVersion = JSON.parse(git(upstreamDir, ["show", `${sha}:${upstream.path}/plugin.json`], { encoding: "utf8" })).version;

  const scratch = mkdtempSync(path.join(tmpdir(), "pstack-sync-"));
  try {
    const { report, writes } = plan(upstreamDir, upstream, sha, scratch);
    const written = Object.fromEntries(writes.map(({ rel, content }) => [rel, content === null ? null : sha256(content)]));
    const full = { ref, sha, base: upstream.commit, upstreamVersion, ...report, commits: commitLog(upstreamDir, upstream.commit, sha, upstream.path), written };
    writeFileSync(reportPath, `${JSON.stringify(full, null, 2)}\n`);
    apply(writes);
    printSummary(full);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function printSummary(report) {
  console.log(`\nUpstream ${report.ref} (${report.sha.slice(0, 7)}, pstack ${report.upstreamVersion}) from base ${report.base.slice(0, 7)}`);
  console.log(`${report.commits.length} upstream commits touch pstack.`);
  console.log(`merged ${report.merged.length}, conflicted ${report.conflicted.length}, added ${report.added.length}, deleted ${report.deleted.length}, skipped ${report.skipped.length}`);
  for (const { path: rel, conflicts } of report.conflicted) console.log(`  CONFLICT(${conflicts}) ${rel}`);
  for (const rel of report.added) console.log(`  ADD      ${rel}`);
  for (const rel of report.deleted) console.log(`  DELETE   ${rel}`);
  console.log(`\nReport: ${reportRel}`);
  console.log(
    report.conflicted.length > 0
      ? `Resolve the conflicts per scripts/sync/PORT-CONTRACT.md, then run: npm run sync:upstream -- --finalize --ref ${report.ref}`
      : `Review the diff, then run: npm run sync:upstream -- --finalize --ref ${report.ref}`,
  );
}

function finalize({ ref }) {
  if (!existsSync(reportPath)) throw new Refusal(`No ${reportRel}. Run the sync for ${ref} first.`);
  const report = readJson(reportPath);
  if (report.ref !== ref && !report.sha.startsWith(ref)) {
    throw new Refusal(`${reportRel} is for ${report.ref} (${report.sha}), not ${ref}.`);
  }
  const files = git(repo, ["ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);
  const marked = files.filter((rel) => {
    const file = path.join(repo, rel);
    if (!existsSync(file)) return false;
    try {
      const buffer = readFileSync(file);
      return !buffer.includes(0) && conflictMarker.test(buffer.toString("utf8"));
    } catch {
      return false;
    }
  });
  if (marked.length > 0) throw new Refusal(`Conflict markers remain in:\n  ${marked.join("\n  ")}`);
  const text = readFileSync(upstreamJsonPath, "utf8")
    .replace(/("commit"\s*:\s*)"[^"]*"/, `$1"${report.sha}"`)
    .replace(/("version"\s*:\s*)"[^"]*"/, `$1"${report.upstreamVersion}"`);
  const updated = JSON.parse(text);
  if (updated.commit !== report.sha || updated.version !== report.upstreamVersion) throw new Error("upstream.json update did not apply.");
  writeFileSync(upstreamJsonPath, text);
  console.log(`upstream.json now records ${report.sha} (pstack ${report.upstreamVersion}).`);
}

try {
  const options = parseCli();
  if (options.finalize) finalize(options);
  else sync(options);
} catch (error) {
  if (!(error instanceof Refusal)) throw error;
  console.error(`sync-upstream: ${error.message}`);
  process.exit(1);
}
