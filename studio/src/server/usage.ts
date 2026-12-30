import { existsSync, readdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Job } from "../lib/types";
import { patchJob } from "./store";

/**
 * Tokens one video used, read from the Claude Code transcript of the session that made it (edits resume the same
 * session, so they are included). This is per video, and it also works for videos made before the Studio counted.
 */
const transcriptOf = (sessionId: string): string | null => {
  if (!/^[a-f0-9-]{20,60}$/i.test(sessionId)) return null;
  const root = path.join(os.homedir(), ".claude", "projects");
  if (!existsSync(root)) return null;
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const file = path.join(root, dir.name, `${sessionId}.jsonl`);
    if (existsSync(file)) return file;
  }
  return null;
};

export const tokensFromTranscript = (sessionId?: string): Job["tokens"] | undefined => {
  const file = sessionId ? transcriptOf(sessionId) : null;
  if (!file) return undefined;
  // One reply is written as several lines with the same message id: count each reply once, by its last line.
  const byMessage = new Map<string, Record<string, unknown>>();
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line.includes('"usage"')) continue;
    try {
      const e = JSON.parse(line);
      if (e.type === "assistant" && e.message?.id && e.message.usage) byMessage.set(e.message.id, e.message.usage);
    } catch {
      // a half-written last line while a job is running
    }
  }
  const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
  const t = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  for (const u of byMessage.values()) {
    t.input += n(u.input_tokens);
    t.output += n(u.output_tokens);
    t.cacheRead += n(u.cache_read_input_tokens);
    t.cacheWrite += n(u.cache_creation_input_tokens);
  }
  return t.input + t.output + t.cacheRead + t.cacheWrite > 0 ? t : undefined;
};

/** Fill in the token count of a finished video that does not have one yet. Returns the job as it now is. */
export const withTokens = (job: Job): Job => {
  if (job.tokens || job.status === "running" || !job.sessionId) return job;
  const tokens = tokensFromTranscript(job.sessionId);
  if (!tokens) return job;
  patchJob(job.id, { tokens });
  return { ...job, tokens };
};
