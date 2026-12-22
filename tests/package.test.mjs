import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const piRoot = process.env.PI_PACKAGE_ROOT ?? path.join(repo, "node_modules/@earendil-works/pi-coding-agent");
const skillsDir = path.join(repo, "skills");
const read = (rel) => readFileSync(path.join(repo, rel), "utf8");
const manifest = JSON.parse(read("package.json"));
const upstream = JSON.parse(read("upstream.json"));

const repoFiles = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z"], { cwd: repo, encoding: "utf8" })
  .split("\0")
  .filter((rel) => rel && existsSync(path.join(repo, rel)) && statSync(path.join(repo, rel)).isFile());
const textOf = (rel) => {
  const buffer = readFileSync(path.join(repo, rel));
  return buffer.includes(0) ? null : buffer.toString("utf8");
};
const shippedMarkdown = repoFiles.filter(
  (rel) => /^(skills|agents)\//.test(rel) && rel.endsWith(".md") && !rel.startsWith("skills/statechart/scripts/test/"),
);
const skillDirNames = readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);

test("Pi's skill loader loads every skill directory without diagnostics", async () => {
  const { loadSkillsFromDir } = await import(pathToFileURL(path.join(piRoot, "dist/core/skills.js")).href);
  const { skills, diagnostics } = loadSkillsFromDir({ dir: skillsDir, source: "path" });
  assert.deepEqual(diagnostics, []);
  assert.equal(skills.length, skillDirNames.length);
  assert.equal(new Set(skills.map((skill) => skill.name)).size, skills.length, "skill names are unique");
  for (const skill of skills) assert.equal(skill.name, path.basename(skill.baseDir), `${skill.filePath} name matches its directory`);
});

function linkCandidates(fileRel, target) {
  const fileDir = path.join(repo, path.dirname(fileRel));
  const [top, skill] = fileRel.split("/");
  const ownerDir = top === "skills" ? path.join(skillsDir, skill) : path.join(repo, top);
  const candidates = [path.resolve(fileDir, target), path.resolve(ownerDir, target), path.resolve(repo, target)];
  if (target.startsWith("playbooks/")) candidates.push(path.join(skillsDir, "poteto-mode", target));
  return candidates;
}

test("relative Markdown links and playbook or reference mentions resolve", () => {
  const missing = [];
  for (const rel of shippedMarkdown) {
    const text = read(rel);
    for (const [, raw] of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
      if (/^(?:[a-z][a-z+.-]*:|#)/i.test(raw)) continue;
      const target = raw.split("#")[0];
      if (!existsSync(path.resolve(repo, path.dirname(rel), target))) missing.push(`${rel} links ${raw}`);
    }
    for (const [mention] of text.matchAll(/(?:\.\.?\/)*(?:[\w-]+\/)*(?:playbooks|references)\/[\w./-]+\.md/g)) {
      if (!linkCandidates(rel, mention).some(existsSync)) missing.push(`${rel} mentions ${mention}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("no git conflict markers in repository text files", () => {
  const conflicted = repoFiles.filter((rel) => /^(<<<<<<<|>>>>>>>) |^\|\|\|\|\|\|\| /m.test(textOf(rel) ?? ""));
  assert.deepEqual(conflicted, []);
});

test("skills and agents carry no Cursor-only tokens", () => {
  const cursorOnly = /AskQuestion|pstack-models\.mdc|subagent_type|generalPurpose/;
  const hits = shippedMarkdown.filter((rel) => cursorOnly.test(read(rel))).map((rel) => `${rel}: ${read(rel).match(cursorOnly)[0]}`);
  assert.deepEqual(hits, []);
});

test("every role used in skills exists and no retired role survives", async () => {
  const { ROLE_NAMES } = await import("../extensions/pstack/config.ts");
  const used = new Set(shippedMarkdown.flatMap((rel) => [...read(rel).matchAll(/role: "([^"]+)"/g)].map((match) => match[1])));
  assert.ok(used.size > 0, "skills name at least one role");
  assert.deepEqual([...used].filter((role) => !ROLE_NAMES.includes(role)), []);

  const retired = /how explorer|how explainer|how critics|why investigators|why synthesizer|reflect tooling|reflect judgment, divergent, synthesizer|architect runners/;
  assert.deepEqual(ROLE_NAMES.filter((role) => retired.test(role)), []);
  const allowed = new Map([
    ["CHANGELOG.md", "release notes record the retirement"],
    ["docs/upstream-sync/", "sync records describe the retirement"],
    ["scripts/sync/PORT-CONTRACT.md", "the porting brief tells delegates to remove these roles"],
    ["tests/package.test.mjs", "this test names the retired roles"],
  ]);
  const hits = repoFiles.filter((rel) => ![...allowed.keys()].some((prefix) => rel.startsWith(prefix)) && retired.test(textOf(rel) ?? ""));
  assert.deepEqual(hits, []);
});

test("Pi confirmation gates survive", () => {
  assert.match(read("skills/poteto-mode/SKILL.md"), /Always obtain explicit confirmation/);
  assert.match(read("skills/poteto-mode/playbooks/autopilot-full.md"), /only after explicit confirmation/);
  assert.match(read("skills/poteto-mode/worker.md"), /Always obtain explicit confirmation.*before external or irreversible actions/);
  assert.match(read("skills/reflect/SKILL.md"), /explicit approval.*before writing/);
  assert.match(read("skills/poteto-mode/playbooks/multi-phase-plan.md"), /Execution starts only on the operator's explicit go/);
});

test("statechart launcher is executable", () => {
  assert.notEqual(statSync(path.join(repo, "skills/statechart/scripts/statechart")).mode & 0o111, 0);
});

test("Pi manifest paths exist and excluded upstream skills stay absent", () => {
  for (const entry of [...manifest.pi.extensions, ...manifest.pi.skills]) assert.ok(existsSync(path.join(repo, entry)), entry);
  for (const name of upstream.excludedSkills) assert.ok(!existsSync(path.join(skillsDir, name)), `${name} is excluded`);
});

test("npm pack ships the package without local dependencies, tests, sync tooling, or docs", () => {
  const [{ files }] = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: repo, encoding: "utf8" }));
  const paths = files.map((file) => file.path);
  for (const required of [
    "skills/poteto-mode/SKILL.md",
    "skills/poteto-mode/worker.md",
    "skills/poteto-mode/scripts/bun.lock",
    "skills/poteto-mode/scripts/watch-pr/watch-pr",
    "skills/reframe/SKILL.md",
    "skills/no-prose/SKILL.md",
    "extensions/pstack/index.ts",
    "skills/statechart/scripts/statechart.cjs",
    "skills/statechart/scripts/janitor.ts",
    "skills/statechart/scripts/lean/Extract.lean",
  ]) assert.ok(paths.includes(required), required);
  const forbidden = /^(skills\/(?:statechart\/scripts\/test|(?:architect|reflect)\/references)|tests|scripts\/sync|docs)\//;
  assert.deepEqual(paths.filter((file) => forbidden.test(file)), []);
  assert.deepEqual(paths.filter((file) => file.split("/").includes("node_modules")), []);
  assert.deepEqual(paths.filter((file) => /\/check-plan\./.test(file)), []);
});
