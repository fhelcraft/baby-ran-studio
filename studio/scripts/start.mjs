#!/usr/bin/env node
/** Build if needed, start the Studio on http://127.0.0.1:4321 and open it in the browser. Run from studio/. */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, statSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const studio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(studio);
const engine = path.resolve(studio, "..");
const run = (cmd, args, cwd) => spawnSync(cmd, args, { cwd, stdio: "inherit", shell: true }).status === 0;
const has = (cmd) => spawnSync(cmd, ["--version"], { stdio: "ignore", shell: true }).status === 0;

// First run on a fresh clone: check what is needed, then install both packages.
const major = Number(process.versions.node.split(".")[0]);
const problems = [];
if (major < 20) problems.push(`Node.js 20 or newer is needed (this is ${process.versions.node}). Get it at https://nodejs.org`);
if (!has("git")) problems.push("Git for Windows is needed. Get it at https://git-scm.com/download/win");
if (!has("claude")) problems.push("Claude Code is needed, signed in with your own plan. Install: npm install -g @anthropic-ai/claude-code, then run: claude");
if (problems.length) {
  console.error("\nBefore the Studio can start:\n" + problems.map((p) => "  - " + p).join("\n") + "\n");
  process.exit(1);
}
// Checked by a package that must be there, so a half-finished install is repaired too.
for (const [dir, name, probe] of [[engine, "video engine", "remotion"], [studio, "Studio", "astro"]]) {
  if (existsSync(path.join(dir, "node_modules", probe, "package.json"))) continue;
  console.log(`Installing the ${name} (first run only, a few minutes)...`);
  if (!run("npm", ["install", "--no-audit", "--no-fund"], dir)) process.exit(1);
}
const entry = path.join(studio, "dist", "server", "entry.mjs");
const newest = (dir) => readdirSync(dir, { withFileTypes: true, recursive: true }).filter((d) => d.isFile()).reduce((t, d) => Math.max(t, statSync(path.join(d.parentPath ?? d.path, d.name)).mtimeMs), 0);
if (!existsSync(entry) || newest(path.join(studio, "src")) > statSync(entry).mtimeMs || process.argv.includes("--build")) {
  console.log("Building the Studio...");
  const r = spawnSync("npx", ["astro", "build"], { stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
const port = /^\d{2,5}$/.test(process.env.STUDIO_PORT ?? "") ? process.env.STUDIO_PORT : "4321";
const url = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [entry], { stdio: "inherit", env: { ...process.env, HOST: "127.0.0.1", PORT: port } });
server.on("exit", (code) => process.exit(code ?? 0));
if (!process.argv.includes("--no-open")) setTimeout(() => spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref(), 1500);
console.log(`\nYour Page Studio: ${url}\nIwanang bukas ang window na ito habang ginagamit. Ctrl+C para isara.\n`);
