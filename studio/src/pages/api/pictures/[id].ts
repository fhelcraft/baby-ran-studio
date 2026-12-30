import type { APIRoute } from "astro";
import { createReadStream, existsSync, statSync } from "node:fs";
import { Readable } from "node:stream";
import { insideEngine } from "../../../server/paths";
import { readJob } from "../../../server/store";

/**
 * One picture of a picture set: /api/pictures/<job id>?n=2 (n counts from 1), with &download=1 to save it.
 * The file path comes from the job's validated result, never from the request; n only picks an entry of that list.
 */
export const GET: APIRoute = ({ params, url }) => {
  const job = readJob(params.id ?? "");
  const raw = url.searchParams.get("n") ?? "1";
  const n = /^\d{1,2}$/.test(raw) ? Number(raw) : 0;
  const picture = job?.pictures?.pictures[n - 1];
  const file = picture ? insideEngine(picture.file) : null;
  if (!job || !file || !file.toLowerCase().endsWith(".png") || !existsSync(file)) return new Response("Not found", { status: 404 });
  const headers: Record<string, string> = { "Content-Type": "image/png", "Content-Length": String(statSync(file).size), "Cache-Control": "no-cache" };
  if (url.searchParams.has("download")) headers["Content-Disposition"] = `attachment; filename="${(job.pictures?.slug || job.id).replace(/[^a-z0-9-_]/gi, "-")}-${n}.png"`;
  return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, { headers });
};
