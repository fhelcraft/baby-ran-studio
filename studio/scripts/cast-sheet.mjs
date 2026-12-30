#!/usr/bin/env node
/**
 * Rebuild the Studio's "Mga Tauhan" page data from the engine's cast list:
 *   node studio/scripts/cast-sheet.mjs        (run from the engine root, after editing src/kit/cast.json)
 * Renders the CastSheet still, cuts one portrait per character into studio/public/cast/, and copies the list
 * (without drawing data) to studio/src/lib/cast.json. Rebuild or restart the Studio afterwards.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const studio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const engine = path.resolve(studio, "..");
const ffmpeg = path.join(engine, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const cast = JSON.parse(readFileSync(path.join(engine, "src", "kit", "cast.json"), "utf8"));
const COLS = 6;
const CELL = { w: 400, h: 520 };
const sheet = path.join(engine, "out", "cast-sheet.png");
mkdirSync(path.join(engine, "out"), { recursive: true });
mkdirSync(path.join(studio, "public", "cast"), { recursive: true });

const r = spawnSync("npx", ["remotion", "still", "src/index.ts", "CastSheet", sheet, "--log=error"], { cwd: engine, stdio: "inherit", shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);
cast.forEach((m, i) => {
  const x = (i % COLS) * CELL.w;
  const y = Math.floor(i / COLS) * CELL.h;
  spawnSync(ffmpeg, ["-v", "error", "-y", "-i", sheet, "-vf", `crop=${CELL.w}:${CELL.h}:${x}:${y}`, "-q:v", "3", path.join(studio, "public", "cast", `${m.id}.jpg`)]);
});
writeFileSync(path.join(studio, "src", "lib", "cast.json"), JSON.stringify(cast.map(({ look, ...rest }) => rest), null, 1));
console.log(`${cast.length} portraits -> studio/public/cast/`);
