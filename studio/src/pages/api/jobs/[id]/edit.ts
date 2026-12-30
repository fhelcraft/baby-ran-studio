import type { APIRoute } from "astro";
import { saveImages } from "../../../../server/attachments";
import { fail, json } from "../../../../server/http";
import { activeId, startJob, sweepInterrupted } from "../../../../server/runner";
import { readJob } from "../../../../server/store";

/** Ask for a change to a finished video or picture set. The same job goes back to "running" in edit mode. */
export const POST: APIRoute = async ({ params, request }) => {
  sweepInterrupted();
  const job = readJob(params.id ?? "");
  if (!job) return fail("Walang ganyang video.", 404);
  if (job.status !== "done" || !(job.result || job.pictures)) return fail("Tapos na video lang ang puwedeng i-edit.", 409);
  let body: { note?: unknown; images?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 100000) : "";
  if (note.length < 5) return fail("Isulat kung ano ang babaguhin.");
  if (activeId()) return fail("May ginagawa pang video. Hintayin munang matapos.", 409);
  const images = saveImages(job.id, `edit-${Date.now()}`, body.images);
  const started = startJob(job, { note, images });
  return started.ok ? json({ ok: true }, 202) : fail(started.reason, 409);
};
