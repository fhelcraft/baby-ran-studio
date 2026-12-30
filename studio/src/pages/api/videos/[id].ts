import type { APIRoute } from "astro";
import { createReadStream, existsSync, statSync } from "node:fs";
import { Readable } from "node:stream";
import { insideEngine } from "../../../server/paths";
import { jobFile, readJob } from "../../../server/store";

/** Stream a job's MP4 (with Range, so the player can seek) or its thumbnail (?thumb=1). */
export const GET: APIRoute = ({ params, request, url }) => {
  const job = readJob(params.id ?? "");
  if (!job) return new Response("Not found", { status: 404 });
  if (url.searchParams.has("thumb")) {
    const thumb = jobFile(job.id, "thumb.jpg");
    if (!existsSync(thumb)) return new Response("Not found", { status: 404 });
    return new Response(Readable.toWeb(createReadStream(thumb)) as ReadableStream, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "max-age=3600" } });
  }
  const file = job.result ? insideEngine(job.result.mp4) : null;
  if (!file || !existsSync(file)) return new Response("Not found", { status: 404 });
  const size = statSync(file).size;
  const headers: Record<string, string> = { "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Cache-Control": "no-cache" };
  if (url.searchParams.has("download")) headers["Content-Disposition"] = `attachment; filename="${(job.result?.slug || job.id).replace(/[^a-z0-9-_]/gi, "-")}.mp4"`;
  const range = request.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    return new Response(Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) } });
  }
  return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, { headers: { ...headers, "Content-Length": String(size) } });
};
