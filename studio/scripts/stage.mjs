#!/usr/bin/env node
/**
 * Progress beacon for a Studio job. Claude runs this from the engine root at the start of each stage:
 *   node studio/scripts/stage.mjs <jobId> <research|script|voice|build|check|render|done> "<short note>"
 * It appends one line to studio/data/jobs/<jobId>/stages.jsonl, which the Studio server reads.
 */
import { appendFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const STAGES = ["research", "script", "voice", "build", "check", "render", "done"];
const [id, stage, ...rest] = process.argv.slice(2);
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "jobs", id ?? "");
if (!id || !/^[a-z0-9-]{6,40}$/.test(id) || !existsSync(dir)) {
  console.error(`stage.mjs: unknown job "${id}"`);
  process.exit(1);
}
if (!STAGES.includes(stage)) {
  console.error(`stage.mjs: stage must be one of ${STAGES.join(", ")}`);
  process.exit(1);
}
appendFileSync(path.join(dir, "stages.jsonl"), JSON.stringify({ stage, note: rest.join(" ").slice(0, 200), at: new Date().toISOString() }) + "\n");
console.log(`stage: ${stage}`);
