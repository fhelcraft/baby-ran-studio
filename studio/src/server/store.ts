import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { DEFAULT_SETTINGS, type Job, type Settings } from "../lib/types";
import { DATA, ENGINE, JOBS } from "./paths";

/** Jobs and settings are plain JSON files under studio/data, so they survive restarts and are easy to inspect. */
mkdirSync(JOBS, { recursive: true });

const readJson = <T>(file: string): T | null => {
  try {
    return JSON.parse(readFileSync(file, "utf8")) as T;
  } catch {
    return null;
  }
};
/** Write to a temp file then rename, so a reader never sees half a file. */
const writeJson = (file: string, value: unknown) => {
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(value, null, 2));
  renameSync(tmp, file);
};

export const validId = (id: string) => /^[a-z0-9-]{6,40}$/.test(id);
export const jobDir = (id: string) => path.join(JOBS, id);
export const jobFile = (id: string, name: string) => path.join(JOBS, id, name);

export const readJob = (id: string): Job | null => (validId(id) ? readJson<Job>(jobFile(id, "job.json")) : null);
export const writeJob = (job: Job) => {
  mkdirSync(jobDir(job.id), { recursive: true });
  writeJson(jobFile(job.id, "job.json"), job);
};
export const patchJob = (id: string, patch: Partial<Job>): Job | null => {
  const job = readJob(id);
  if (!job) return null;
  const next = { ...job, ...patch };
  writeJob(next);
  return next;
};

export const listJobs = (): Job[] =>
  (existsSync(JOBS) ? readdirSync(JOBS) : [])
    .map((id) => readJob(id))
    .filter((j): j is Job => Boolean(j))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const readSettings = (): Settings => {
  const s = { ...DEFAULT_SETTINGS, ...(readJson<Partial<Settings>>(path.join(DATA, "settings.json")) ?? {}) };
  // The page was renamed on 2026-12-26: never hand the old name to a new video.
  const clean: Settings = { ...s, uiLang: s.uiLang === "en" ? "en" : "tl" };
  return /gulat\s*ka\s*no/i.test(clean.handle) ? { ...clean, handle: DEFAULT_SETTINGS.handle } : clean;
};
export const writeSettings = (s: Settings) => {
  writeJson(path.join(DATA, "settings.json"), s);
  // The engine reads the page name from brand.json (BRAND in src/kit/style.ts), so every new video carries it.
  if (!process.env.STUDIO_DATA) writeJson(path.join(ENGINE, "brand.json"), { name: s.handle });
};

export const newId = () => {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `${stamp}-${Math.random().toString(36).slice(2, 8)}`;
};
