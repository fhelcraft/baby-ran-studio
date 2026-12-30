#!/usr/bin/env node
/**
 * Final render in one command: full-quality render, loudness normalisation, measurement, and a frame strip.
 *
 *   node scripts/finish.mjs <CompositionId> <slug>
 *
 * Writes out/<slug>.mp4 (and out/<slug>-raw.mp4), out/check/<slug>-strip.png, and prints one JSON line with the
 * duration, integrated loudness and peak. Read the strip before reporting: every shot in order, no blank frames.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ffmpeg = path.join(root, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const [id, slug] = process.argv.slice(2);
if (!id || !slug || !/^[a-z0-9-]+$/.test(slug)) { console.error("usage: node scripts/finish.mjs <CompositionId> <slug>   (slug: lowercase-with-dashes)"); process.exit(1); }
mkdirSync(path.join(root, "out", "check"), { recursive: true });
const raw = path.join(root, "out", `${slug}-raw.mp4`);
const mp4 = path.join(root, "out", `${slug}.mp4`);
const strip = path.join(root, "out", "check", `${slug}-strip.png`);

const t0 = Date.now();
const r = spawnSync("npx", ["remotion", "render", "src/index.ts", id, `"${raw}"`, "--concurrency=6", "--log=error"], { cwd: root, stdio: "inherit", shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);
const n = spawnSync(ffmpeg, ["-v", "error", "-y", "-i", raw, "-c:v", "copy", "-af", "loudnorm=I=-17:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", mp4], { encoding: "utf8" });
if (n.status !== 0) { console.error(n.stderr); process.exit(1); }
const m = spawnSync(ffmpeg, ["-hide_banner", "-nostats", "-i", mp4, "-af", "ebur128=framelog=quiet:peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr ?? "";
const dur = m.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
const seconds = dur ? Number(dur[1]) * 3600 + Number(dur[2]) * 60 + Number(dur[3]) : null;
const lufs = Number(([...m.matchAll(/I:\s*(-?[0-9.]+) LUFS/g)].pop() ?? [])[1]);
const peak = Number(([...m.matchAll(/Peak:\s*(-?[0-9.]+) dBFS/g)].pop() ?? [])[1]);
const rows = Math.max(1, Math.ceil((seconds ?? 60) / 2.1 / 10));
spawnSync(ffmpeg, ["-v", "error", "-y", "-i", mp4, "-vf", `fps=1/2.1,scale=216:-1,tile=10x${rows}`, "-frames:v", "1", strip]);
console.log(JSON.stringify({ mp4: path.relative(root, mp4).replace(/\\/g, "/"), seconds, lufs, peak, strip: path.relative(root, strip).replace(/\\/g, "/"), tookSeconds: Math.round((Date.now() - t0) / 1000) }));
