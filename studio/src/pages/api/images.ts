import type { APIRoute } from "astro";
import { GOALS, isCount, type Job, type JobInput, LANGS, SIZES, TONES } from "../../lib/types";
import { saveImages } from "../../server/attachments";
import { labelFor } from "../../server/brief";
import { fail, json } from "../../server/http";
import { st } from "../../server/lang";
import { activeId, startJob, sweepInterrupted } from "../../server/runner";
import { newId, readSettings, writeJob } from "../../server/store";

/** The page was renamed; an old saved setting must not bring the old name back. */
const brandOf = (h: string) => (/gulat\s*ka\s*no/i.test(h) || !h.trim() ? "YOUR PAGE" : h);
const has = <T extends { id: string }>(list: readonly T[], value: unknown): value is string => list.some((x) => x.id === value);

/**
 * Start a set of picture posts (the Larawan page). It is a job like a video: same store, one at a time.
 * Unlike a video, nothing here falls back silently: a wrong count, size or goal is refused.
 */
export const POST: APIRoute = async ({ request }) => {
  sweepInterrupted();
  let body: Partial<Omit<JobInput, "images">> & { images?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  if (!body || typeof body !== "object") return fail("Hindi mabasa ang request.");
  const s = readSettings();
  if (!isCount(body.count)) return fail("Pumili kung ilang larawan: 1 hanggang 8.");
  if (body.size !== undefined && !has(SIZES, body.size)) return fail("Hindi kilala ang sukat ng larawan.");
  if (body.goal !== undefined && !has(GOALS, body.goal)) return fail("Hindi kilala ang pakay ng larawan.");
  if (body.lang !== undefined && !has(LANGS, body.lang)) return fail("Hindi kilala ang wika.");
  if (body.tone !== undefined && !has(TONES, body.tone)) return fail("Hindi kilala ang tono.");
  const input: JobInput = {
    // The video-only fields stay in the shape so one JobInput serves both kinds; they are not used for pictures.
    category: "larawan",
    length: 0,
    ending: "",
    voice: "",
    idea: typeof body.idea === "string" ? body.idea.slice(0, 100000) : "",
    count: body.count,
    size: body.size ?? SIZES[0].id,
    goal: body.goal ?? GOALS[0].id,
    lang: body.lang ?? (has(LANGS, s.lang) ? s.lang : "taglish"),
    tone: body.tone ?? (has(TONES, s.tone) ? s.tone : TONES[0].id),
    handle: brandOf(s.handle),
  };
  if (activeId()) return fail("May ginagawa pang iba. Hintayin munang matapos o i-cancel ito.", 409);
  const id = newId();
  const images = saveImages(id, "idea", body.images);
  if (images.length) input.images = images;
  const job: Job = { id, kind: "images", status: "running", input, label: labelFor({ kind: "images", input }), createdAt: new Date().toISOString(), stage: null, stageLog: [], activity: st("Sinisimulan ang Claude...") };
  writeJob(job);
  const started = startJob(job);
  if (!started.ok) {
    writeJob({ ...job, status: "failed", error: started.reason, finishedAt: new Date().toISOString() });
    return fail(started.reason, 409);
  }
  return json({ id: job.id }, 201);
};
