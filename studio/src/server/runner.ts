import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { appendFileSync, copyFileSync, existsSync, readFileSync, renameSync, rmSync } from "node:fs";
import { GOALS, isImages, type Job, type JobResult, type PictureSet, type PostPicture, type Stage, STAGES } from "../lib/types";
import { buildBrief, buildEditBrief } from "./brief";
import { buildImagesBrief, buildImagesEditBrief } from "./brief-images";
import { st } from "./lang";
import { tokensFromTranscript } from "./usage";
import { ENGINE, FFMPEG, GIT_BASH, insideEngine } from "./paths";
import { jobFile, listJobs, patchJob, readJob, readSettings } from "./store";

/**
 * Runs one job at a time (a video, or a set of picture posts) by driving the Claude Code CLI in print mode:
 *   claude -p --output-format stream-json --verbose --permission-mode acceptEdits --allowedTools ... --permission-prompts none
 * The prompt goes in on stdin (no shell quoting), cwd is the engine folder, and the user's Claude login is reused.
 * Progress comes from two places: stages.jsonl (written by Claude through scripts/stage.mjs) and the event stream.
 */
/** A 5-minute video has about 60 shots: give long pieces more time (2 h up to 2 minutes, then about 1 h more per minute). */
const timeoutFor = (job: Job, edit: boolean) => (edit ? TIMEOUT_MS : Math.max(TIMEOUT_MS, (60 + (job.input.length / 60) * 55) * 60 * 1000));
const TIMEOUT_MS = 120 * 60 * 1000; // long pieces (2-3 minutes, 30+ shots) need far more than the old 45
const TOOLS = "Bash,Read,Write,Edit,Glob,Grep,WebSearch,Skill";

interface Active {
  id: string;
  /** Set while applying an edit: what to fall back to if the edit does not produce a video (or a picture set). */
  edit?: { note: string; images: string[]; startedAt: number; backups: Backup[]; previous: Job };
  child: ChildProcess;
  poll: NodeJS.Timeout;
  timer: NodeJS.Timeout;
  cancelled: boolean;
}
// Keep the handle on globalThis so a dev-server module reload does not lose track of a running process.
const g = globalThis as unknown as { __studioActive?: Active | null; __studioSwept?: boolean };

export const activeId = (): string | null => g.__studioActive?.id ?? null;

/** A copy of a finished file, kept while an edit runs so a failed or cancelled edit can put it back. */
interface Backup { backup: string; file: string }
/** Where the finished files of a job are backed up during an edit: the MP4, or every PNG of a picture set. */
const backupsOf = (job: Job): Backup[] => {
  const files = job.pictures ? job.pictures.pictures.map((p, i) => ({ backup: jobFile(job.id, `before-edit-${i + 1}.png`), file: insideEngine(p.file) })) : job.result ? [{ backup: jobFile(job.id, "before-edit.mp4"), file: insideEngine(job.result.mp4) }] : [];
  return files.filter((b): b is Backup => Boolean(b.file));
};
const restore = (backups: Backup[]) => {
  for (const b of backups) if (existsSync(b.backup)) copyFileSync(b.backup, b.file);
};
const dropBackups = (backups: Backup[]) => {
  for (const b of backups) rmSync(b.backup, { force: true });
};

/** Is that Studio server process still alive? (Signal 0 only tests for existence.) */
const alive = (pid?: number) => {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

/**
 * On startup, anything still marked running has no process behind it, UNLESS another Studio server that is still
 * alive owns it (a second instance on another port must never mark the first one's job as interrupted).
 */
export const sweepInterrupted = () => {
  if (g.__studioSwept) return;
  g.__studioSwept = true;
  for (const job of listJobs()) {
    if (job.status === "running" && job.ownerPid !== process.pid && alive(job.ownerPid)) continue;
    if (job.status === "running" && job.id !== activeId() && job.mode === "edit" && (job.result || job.pictures)) {
      // An interrupted edit leaves the finished video (or pictures) as it was.
      const edits = [...(job.edits ?? [])];
      if (edits.length) edits[edits.length - 1] = { ...edits[edits.length - 1], status: "failed", error: st("Na-restart ang Studio habang ine-edit.") };
      const backups = backupsOf(job);
      restore(backups);
      dropBackups(backups);
      patchJob(job.id, { status: "done", mode: "create", stage: "done", activity: undefined, edits });
      continue;
    }
    if (job.status === "running" && job.id !== activeId()) {
      patchJob(job.id, { status: "interrupted", finishedAt: new Date().toISOString(), error: st("Na-restart ang Studio habang ginagawa ito. Subukan ulit."), activity: undefined });
    }
  }
};

const readStages = (id: string): Job["stageLog"] => {
  const file = jobFile(id, "stages.jsonl");
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8").split("\n").filter(Boolean).flatMap((l) => {
    try {
      const e = JSON.parse(l) as { stage: Stage; note: string; at: string };
      return STAGES.includes(e.stage) ? [e] : [];
    } catch {
      return [];
    }
  });
};

const syncStages = (id: string) => {
  const log = readStages(id);
  const last = log[log.length - 1];
  const job = readJob(id);
  if (!job || !last || job.stageLog.length === log.length) return;
  patchJob(id, { stageLog: log, stage: last.stage, stageNote: last.note });
};

/** One readable line for "what is it doing right now", from a stream event. */
const describe = (block: { type: string; name?: string; text?: string; input?: Record<string, unknown> }): string | null => {
  if (block.type === "text" && block.text?.trim()) return block.text.trim().split("\n")[0].slice(0, 160);
  if (block.type !== "tool_use") return null;
  const i = block.input ?? {};
  const pick = (k: string) => (typeof i[k] === "string" ? (i[k] as string) : "");
  switch (block.name) {
    case "Bash":
      return (pick("description") || pick("command")).slice(0, 160);
    case "WebSearch":
      return st("Naghahanap: {query}", { query: pick("query") }).slice(0, 160);
    case "Write":
    case "Edit":
    case "Read": {
      const file = pick("file_path").split(/[\\/]/).slice(-2).join("/");
      return block.name === "Read" ? st("Binabasa: {file}", { file }) : st("Sinusulat: {file}", { file });
    }
    case "Skill":
      return st("Binubuksan ang skill");
    default:
      return block.name ?? null;
  }
};

/** Length of an MP4 in seconds, parsed from ffmpeg's banner (there is no ffprobe here). */
const mp4Seconds = (file: string): number | undefined => {
  const out = spawnSync(FFMPEG, ["-hide_banner", "-i", file], { encoding: "utf8" }).stderr ?? "";
  const m = out.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
  return m ? Math.round((Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 10) / 10 : undefined;
};

export const makeThumb = (id: string, mp4: string): boolean => {
  const out = jobFile(id, "thumb.jpg");
  spawnSync(FFMPEG, ["-v", "error", "-y", "-ss", "1.2", "-i", mp4, "-frames:v", "1", "-vf", "scale=540:-2", "-q:v", "4", out]);
  return existsSync(out);
};
/** The list thumbnail of a picture set: its first picture, 540 wide. */
export const makePictureThumb = (id: string, png: string): boolean => {
  const out = jobFile(id, "thumb.jpg");
  rmSync(out, { force: true });
  spawnSync(FFMPEG, ["-v", "error", "-y", "-i", png, "-frames:v", "1", "-vf", "scale=540:-2", "-q:v", "4", out]);
  return existsSync(out);
};

/** Read and validate the result file Claude wrote. Returns a reason string when it is not usable. */
const loadResult = (id: string): { result?: JobResult; mp4?: string; problem?: string } => {
  const file = jobFile(id, "result.json");
  if (!existsSync(file)) return { problem: st("Walang result file na naisulat.") };
  let raw: Partial<JobResult>;
  try {
    raw = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch {
    return { problem: st("Hindi mabasa ang result file.") };
  }
  const mp4 = typeof raw.mp4 === "string" ? insideEngine(raw.mp4) : null;
  if (!mp4 || !mp4.toLowerCase().endsWith(".mp4") || !existsSync(mp4)) return { problem: st("Hindi nakita ang MP4 na sinabi sa result file.") };
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  return {
    mp4,
    result: {
      slug: String(raw.slug ?? ""),
      mp4: String(raw.mp4),
      title: String(raw.title ?? ""),
      description: String(raw.description ?? ""),
      hashtags: list(raw.hashtags),
      altHooks: list(raw.altHooks),
      script: list(raw.script),
      sources: list(raw.sources),
      charactersBilled: typeof raw.charactersBilled === "number" ? raw.charactersBilled : undefined,
      notes: typeof raw.notes === "string" ? raw.notes : "",
    },
  };
};

/** Read and validate the result file of a picture set: every picture must be a PNG inside the engine that exists. */
const loadPictures = (id: string): { set?: PictureSet; first?: string; problem?: string } => {
  const file = jobFile(id, "result.json");
  if (!existsSync(file)) return { problem: st("Walang result file na naisulat.") };
  let raw: Partial<PictureSet>;
  try {
    raw = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch {
    return { problem: st("Hindi mabasa ang result file.") };
  }
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  const entries: unknown[] = Array.isArray(raw.pictures) ? raw.pictures : [];
  if (!entries.length || entries.length > 24) return { problem: st("Walang larawan sa result file.") };
  const pictures: PostPicture[] = [];
  let first: string | undefined;
  for (const [i, entry] of entries.entries()) {
    const p = (entry && typeof entry === "object" ? entry : {}) as Partial<PostPicture>;
    const abs = typeof p.file === "string" ? insideEngine(p.file) : null;
    if (!abs || !abs.toLowerCase().endsWith(".png") || !existsSync(abs)) return { problem: st("Hindi nakita ang larawan {n} na sinabi sa result file.", { n: i + 1 }) };
    first ??= abs;
    pictures.push({
      file: String(p.file),
      // Anything else Claude writes here (for example "mix") is shown without a goal tag.
      goal: GOALS.some((g) => g.id === p.goal && g.id !== "mix") ? String(p.goal) : "",
      headline: typeof p.headline === "string" ? p.headline : "",
      caption: typeof p.caption === "string" ? p.caption : "",
      hashtags: list(p.hashtags),
    });
  }
  return { first, set: { slug: String(raw.slug ?? ""), title: String(raw.title ?? ""), pictures, sources: list(raw.sources), notes: typeof raw.notes === "string" ? raw.notes : "" } };
};

/** What a run left behind, for either kind of job: the fields to store when it is good, or why it is not usable. */
const loadOutcome = (job: Pick<Job, "id" | "kind">): { ok: boolean; notes?: string; problem?: string; store: () => Partial<Job> } => {
  if (isImages(job)) {
    const { set, first, problem } = loadPictures(job.id);
    return { ok: Boolean(set && first), notes: set?.notes, problem, store: () => ({ pictures: set, hasThumb: makePictureThumb(job.id, first!) }) };
  }
  const { result, mp4, problem } = loadResult(job.id);
  return { ok: Boolean(result && mp4), notes: result?.notes, problem, store: () => ({ result, durationSec: mp4Seconds(mp4!), hasThumb: makeThumb(job.id, mp4!) }) };
};

const finish = (a: Active, exitCode: number | null, resultText: string, isError: boolean) => {
  clearInterval(a.poll);
  clearTimeout(a.timer);
  if (g.__studioActive?.id === a.id) g.__studioActive = null;
  syncStages(a.id);
  const finishedAt = new Date().toISOString();
  const { ok: usable, notes, problem, store } = loadOutcome(readJob(a.id) ?? { id: a.id });
  if (a.edit) {
    // An edit never loses what was already there: on cancel or failure the previous file (or every PNG) comes back.
    const e = a.edit;
    const seconds = Math.round((Date.now() - e.startedAt) / 1000);
    const edits = [...(readJob(a.id)?.edits ?? [])];
    // The old result file is still on disk, so success means Claude reported "done" for THIS edit.
    const ok = !a.cancelled && usable && !isError && readStages(a.id).some((s) => s.stage === "done");
    if (!ok) restore(e.backups);
    dropBackups(e.backups);
    const why = a.cancelled ? st("Kinansela.") : `${problem ?? ""} ${resultText.trim().split("\n").slice(-3).join(" ").slice(0, 400)}`.trim() || st("Hindi natapos ang edit.");
    edits[edits.length - 1] = { ...edits[edits.length - 1], status: ok ? "done" : a.cancelled ? "cancelled" : "failed", seconds, summary: ok ? notes : undefined, error: ok ? undefined : why };
    if (ok) patchJob(a.id, { status: "done", mode: "create", stage: "done", finishedAt, activity: undefined, ...store(), error: undefined, edits });
    else patchJob(a.id, { ...e.previous, edits, activity: undefined, costUsd: readJob(a.id)?.costUsd, tokens: readJob(a.id)?.tokens, planUsage: readJob(a.id)?.planUsage });
    return;
  }
  if (a.cancelled) {
    patchJob(a.id, { status: "cancelled", finishedAt, activity: undefined, error: st("Kinansela.") });
    return;
  }
  if (usable) {
    patchJob(a.id, { status: "done", stage: "done", finishedAt, activity: undefined, ...store(), error: undefined });
    return;
  }
  const tail = resultText.trim().split("\n").slice(-4).join(" ").slice(0, 600);
  const limit = /usage limit|rate limit|limit reached/i.test(resultText) ? `${st("Naabot ang usage limit ng Claude plan. Subukan ulit mamaya.")} ` : "";
  patchJob(a.id, { status: "failed", finishedAt, activity: undefined, error: `${limit}${problem ?? ""}${isError || exitCode ? ` (exit ${exitCode ?? "?"})` : ""}${tail ? ` ${st("Huling sinabi: {tail}", { tail })}` : ""}`.trim() });
};

export const startJob = (job: Job, edit?: { note: string; images?: string[] }): { ok: true } | { ok: false; reason: string } => {
  if (g.__studioActive) return { ok: false, reason: st("May ginagawa pang video. Isa-isa lang muna.") };
  const settings = readSettings();
  const args = ["-p", "--output-format", "stream-json", "--verbose", "--permission-mode", "acceptEdits", "--allowedTools", TOOLS, "--permission-prompts", "none"];
  if (/^[a-z0-9.-]{2,40}$/i.test(settings.model)) args.push("--model", settings.model);
  // An edit resumes the session that made the video, so Claude does not have to re-read or re-research anything.
  const resume = edit && job.sessionId && /^[a-f0-9-]{20,60}$/i.test(job.sessionId) ? job.sessionId : null;
  if (resume) args.push("--resume", resume);
  let editState: Active["edit"];
  if (edit) {
    const backups = backupsOf(job);
    const expected = job.pictures ? job.pictures.pictures.length : 1;
    if (backups.length !== expected || !backups.every((b) => existsSync(b.file))) return { ok: false, reason: isImages(job) ? st("Hindi nakita ang mga larawan ng set na ito.") : st("Hindi nakita ang MP4 ng video na ito.") };
    for (const b of backups) copyFileSync(b.file, b.backup);
    const stages = jobFile(job.id, "stages.jsonl");
    if (existsSync(stages)) renameSync(stages, jobFile(job.id, `stages-${Date.now()}.jsonl`));
    editState = { note: edit.note, images: edit.images ?? [], startedAt: Date.now(), backups, previous: job };
    patchJob(job.id, { status: "running", mode: "edit", stage: null, stageNote: undefined, stageLog: [], activity: st("Binubuksan ulit ang session..."), error: undefined, edits: [...(job.edits ?? []), { note: edit.note, at: new Date().toISOString(), status: "running" }] });
  }

  const env = { ...process.env } as Record<string, string | undefined>;
  // Never let a stray API key turn a subscription run into a metered one, and do not look like a nested session.
  for (const k of ["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDECODE", "CLAUDE_CODE_ENTRYPOINT"]) delete env[k];
  if (GIT_BASH) env.CLAUDE_CODE_GIT_BASH_PATH = GIT_BASH;

  // `claude` is an npm .cmd shim on Windows, so it needs a shell; the arguments are fixed strings with no user text.
  const child = spawn("claude", args, { cwd: ENGINE, env, shell: true, windowsHide: true, stdio: ["pipe", "pipe", "pipe"] });
  const a: Active = {
    id: job.id,
    edit: editState,
    child,
    cancelled: false,
    poll: setInterval(() => syncStages(job.id), 1500),
    timer: setTimeout(() => {
      appendFileSync(jobFile(job.id, "events.log"), "\n[studio] time limit reached, stopping.\n");
      killTree(child);
    }, timeoutFor(job, Boolean(edit))),
  };
  g.__studioActive = a;
  patchJob(job.id, { ownerPid: process.pid });

  let buffer = "";
  let resultText = "";
  let isError = false;
  let firstLimit = true;
  let settled = false;
  const log = jobFile(job.id, "events.log");

  const onLine = (line: string) => {
    if (!line.trim()) return;
    let e: any;
    try {
      e = JSON.parse(line);
    } catch {
      return;
    }
    if (e.type === "system" && e.subtype === "init" && e.session_id) patchJob(job.id, { sessionId: e.session_id });
    if (e.type === "rate_limit_event") {
      const w = e.rate_limit_info?.unifiedWindows ?? {};
      const level = { fiveHour: w.five_hour?.utilization, sevenDay: w.seven_day?.utilization };
      patchJob(job.id, firstLimit ? { planUsage: level, planUsageStart: level } : { planUsage: level });
      firstLimit = false;
    }
    if (e.type === "assistant") {
      for (const block of e.message?.content ?? []) {
        const text = describe(block);
        if (text) {
          patchJob(job.id, { activity: text });
          appendFileSync(log, `${new Date().toISOString().slice(11, 19)} ${text}\n`);
        }
      }
    }
    if (e.type === "result") {
      resultText = String(e.result ?? "");
      isError = Boolean(e.is_error);
      const u = e.usage ?? {};
      const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
      // An edit adds to what the video already used.
      const before = edit ? job.tokens : undefined;
      const tokens = { input: n(u.input_tokens) + (before?.input ?? 0), output: n(u.output_tokens) + (before?.output ?? 0), cacheRead: n(u.cache_read_input_tokens) + (before?.cacheRead ?? 0), cacheWrite: n(u.cache_creation_input_tokens) + (before?.cacheWrite ?? 0) };
      const cost = typeof e.total_cost_usd === "number" ? e.total_cost_usd + (edit ? job.costUsd ?? 0 : 0) : undefined;
      // The session transcript counts every reply of the whole session (the first run and every edit): prefer it.
      const fromTranscript = tokensFromTranscript(readJob(job.id)?.sessionId);
      if (fromTranscript) Object.assign(tokens, fromTranscript);
      patchJob(job.id, { costUsd: cost, tokens: tokens.input + tokens.output + tokens.cacheRead + tokens.cacheWrite > 0 ? tokens : job.tokens });
    }
  };

  child.stdout?.setEncoding("utf8");
  child.stdout?.on("data", (chunk: string) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    lines.forEach(onLine);
  });
  child.stderr?.setEncoding("utf8");
  child.stderr?.on("data", (chunk: string) => appendFileSync(log, `[stderr] ${chunk}`));
  const settle = (code: number | null, extra = "") => {
    if (settled) return;
    settled = true;
    if (buffer) onLine(buffer);
    finish(a, code, resultText || extra, isError);
  };
  child.on("error", (err) => settle(1, st("Hindi mapatakbo ang Claude CLI: {message}", { message: err.message })));
  child.on("close", (code) => settle(code));

  const brief = isImages(job)
    ? edit ? buildImagesEditBrief(job, edit.note, Boolean(resume), edit.images ?? []) : buildImagesBrief(job)
    : edit ? buildEditBrief(job, edit.note, Boolean(resume), edit.images ?? []) : buildBrief(job);
  child.stdin?.write(brief);
  child.stdin?.end();
  return { ok: true };
};

const killTree = (child: ChildProcess) => {
  if (!child.pid) return;
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"]);
  else child.kill("SIGTERM");
};

export const cancelJob = (id: string): boolean => {
  const a = g.__studioActive;
  if (!a || a.id !== id) return false;
  a.cancelled = true;
  killTree(a.child);
  return true;
};
