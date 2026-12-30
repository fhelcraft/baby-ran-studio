import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Where things live. The studio is started with cwd = <engine>/studio (see scripts/start.mjs and `npm run dev`),
 * so the engine is one folder up. STUDIO_ENGINE_ROOT overrides it.
 */
const guess = [process.env.STUDIO_ENGINE_ROOT, path.resolve(process.cwd(), ".."), process.cwd()].filter(Boolean) as string[];
export const ENGINE = guess.find((p) => existsSync(path.join(p, "src", "kit", "Trivia.tsx"))) ?? path.resolve(process.cwd(), "..");
export const STUDIO = path.join(ENGINE, "studio");
// STUDIO_DATA points a second instance (for testing) at its own folder, away from the real jobs.
export const DATA = process.env.STUDIO_DATA ? path.resolve(process.env.STUDIO_DATA) : path.join(STUDIO, "data");
export const JOBS = path.join(DATA, "jobs");
export const FFMPEG = path.join(ENGINE, "node_modules", "ffmpeg-static", "ffmpeg.exe");
// The skill ships inside the project (.claude/skills); a copy in the user's own folder also works.
const skillIn = (root: string) => path.join(root, ".claude", "skills", "tagalog-stickman-shorts", "SKILL.md");
export const SKILL = [skillIn(ENGINE), skillIn(process.env.USERPROFILE ?? process.env.HOME ?? "")].find((p) => existsSync(p)) ?? skillIn(ENGINE);

/** Git Bash for Claude Code's Bash tool: the CLI cannot always find it by itself on Windows. */
export const GIT_BASH = [
  process.env.CLAUDE_CODE_GIT_BASH_PATH,
  "C:\\Program Files\\Git\\bin\\bash.exe",
  "C:\\Program Files (x86)\\Git\\bin\\bash.exe",
  "C:\\laragon\\bin\\git\\bin\\bash.exe",
].find((p) => p && existsSync(p));

export const CHROME = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => p && existsSync(p));

/** Resolve a path Claude reported (relative to the engine, or absolute) and refuse anything outside the engine. */
export const insideEngine = (p: string): string | null => {
  const abs = path.resolve(ENGINE, p);
  const rel = path.relative(ENGINE, abs);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? abs : null;
};
