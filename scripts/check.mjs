#!/usr/bin/env node
/**
 * Look at chosen frames of an episode in one go: bundles ONCE, renders only those frames at half size in
 * parallel, and tiles them into a contact sheet.
 *
 *   node scripts/check.mjs <CompositionId> --frames 40,210,395,612     # about 1 s into each shot
 *   node scripts/check.mjs <CompositionId>                             # one frame every 2 s
 *   node scripts/check.mjs <CompositionId> --every 1.5
 *   node scripts/check.mjs <CompositionId> --frames 300 --full         # one frame at full size, no sheet
 *
 * Writes out/check/<Id>-sheet.png (open it with the Read tool); single frames are in out/check/<Id>/.
 * A dozen `remotion still` calls each re-bundle the project; this does it once.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ffmpeg = path.join(root, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const args = process.argv.slice(2);
const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args.splice(i, 2)[1] : null; };
const flag = (f) => { const i = args.indexOf(f); return i >= 0 && Boolean(args.splice(i, 1)); };
const full = flag("--full");
const framesArg = opt("--frames");
const every = Number(opt("--every") ?? 2);
const [id] = args;
if (!id) { console.error("usage: node scripts/check.mjs <CompositionId> [--frames a,b,c | --every seconds] [--full]"); process.exit(1); }

const t0 = Date.now();
const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => p && existsSync(p));
const browserOpts = chrome ? { browserExecutable: chrome, chromeMode: "chrome-for-testing" } : {};
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts"), publicDir: path.join(root, "public") });
const browser = await openBrowser("chrome", browserOpts);
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, ...browserOpts });
const last = composition.durationInFrames - 1;
const frames = (framesArg ? framesArg.split(",").map((x) => Number(x.trim())) : Array.from({ length: Math.ceil(composition.durationInFrames / (every * composition.fps)) }, (_, i) => Math.round(i * every * composition.fps) + Math.round(composition.fps / 2)))
  .filter(Number.isFinite).map((f) => Math.max(0, Math.min(last, Math.round(f))));

const dir = path.join(root, "out", "check", id);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const names = frames.map((_, i) => path.join(dir, `s${String(i).padStart(3, "0")}.png`));
const queue = frames.map((f, i) => [f, names[i]]);
const worker = async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    await renderStill({ composition, serveUrl, frame: job[0], output: job[1], scale: full ? 1 : 0.5, puppeteerInstance: browser, logLevel: "error", ...browserOpts });
  }
};
await Promise.all(Array.from({ length: Math.min(4, frames.length) }, worker));
await browser.close({ silent: true });

if (full) {
  console.log(`frames: ${names.map((n) => path.relative(root, n).replace(/\\/g, "/")).join(", ")}  (${Math.round((Date.now() - t0) / 1000)}s)`);
  process.exit(0);
}
const sheet = path.join(root, "out", "check", `${id}-sheet.png`);
const cols = Math.min(6, frames.length);
const f = spawnSync(ffmpeg, ["-v", "error", "-y", "-i", path.join(dir, "s%03d.png"), "-vf", `scale=360:-1,tile=${cols}x${Math.ceil(frames.length / cols)}`, "-frames:v", "1", sheet], { encoding: "utf8" });
if (f.status !== 0) { console.error(f.stderr); process.exit(1); }
console.log(`sheet: ${path.relative(root, sheet).replace(/\\/g, "/")}  frames ${frames.join(",")}  (${Math.round((Date.now() - t0) / 1000)}s)`);
process.exit(0);
