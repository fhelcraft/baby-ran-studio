import type { APIRoute } from "astro";
import { CATEGORIES, ENDINGS, ESTILO, isLength, type Job, type JobInput, LANGS, TONES, VOICES } from "../../../lib/types";
import { saveImages } from "../../../server/attachments";
import { labelFor } from "../../../server/brief";
import { fail, json } from "../../../server/http";
import { activeId, startJob, sweepInterrupted } from "../../../server/runner";
import { st } from "../../../server/lang";
import { listJobs, newId, readSettings, writeJob, writeSettings } from "../../../server/store";

export const GET: APIRoute = () => {
  sweepInterrupted();
  return json({ jobs: listJobs(), active: activeId() });
};

/** The page was renamed; an old saved setting must not bring the old name back. */
const brandOf = (h: string) => (/gulat\s*ka\s*no/i.test(h) || !h.trim() ? "YOUR PAGE" : h);

const oneOf = <T extends { id: string }>(list: readonly T[], value: unknown, fallback: string) => (list.some((x) => x.id === value) ? (value as string) : fallback);

export const POST: APIRoute = async ({ request }) => {
  sweepInterrupted();
  let body: Partial<Omit<JobInput, "images">> & { images?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  const s = readSettings();
  const category = oneOf(CATEGORIES, body.category, "");
  if (!category) return fail("Pumili ng klase ng video.");
  const idea = typeof body.idea === "string" ? body.idea.slice(0, 100000) : "";
  if (category === "sarili" && idea.trim().length < 8) return fail("Ilagay ang topic o idea mo (kahit isang pangungusap).");
  const input: JobInput = {
    category,
    idea,
    length: isLength(body.length) ? body.length : isLength(s.length) ? s.length : 45,
    ending: oneOf(ENDINGS, body.ending, s.ending),
    tone: oneOf(TONES, body.tone, s.tone),
    voice: oneOf(VOICES, body.voice, s.voice),
    handle: brandOf(s.handle),
    style: oneOf(ESTILO, body.style, s.style),
    lang: oneOf(LANGS, body.lang, s.lang ?? "taglish"),
  };
  if (activeId()) return fail("May ginagawa pang video. Hintayin munang matapos o i-cancel ito.", 409);
  const id = newId();
  const images = saveImages(id, "idea", body.images);
  if (images.length) input.images = images;
  const job: Job = { id, status: "running", input, label: labelFor({ input }), createdAt: new Date().toISOString(), stage: null, stageLog: [], activity: st("Sinisimulan ang Claude...") };
  writeJob(job);
  const started = startJob(job);
  if (!started.ok) {
    writeJob({ ...job, status: "failed", error: started.reason, finishedAt: new Date().toISOString() });
    return fail(started.reason, 409);
  }
  // The choices just used become the starting choices next time (the Settings page no longer has them).
  writeSettings({ ...s, length: input.length, tone: input.tone, voice: input.voice, lang: input.lang ?? s.lang, style: category === "mindset" ? s.style : (input.style ?? s.style) });
  return json({ id: job.id }, 201);
};
