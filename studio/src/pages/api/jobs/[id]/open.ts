import type { APIRoute } from "astro";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { fail, json } from "../../../../server/http";
import { insideEngine } from "../../../../server/paths";
import { readJob } from "../../../../server/store";

/** Show the MP4 (or the first picture of a set) in Windows Explorer. The path comes from the stored job, never from the request. */
export const POST: APIRoute = ({ params }) => {
  const job = readJob(params.id ?? "");
  const target = job?.result?.mp4 ?? job?.pictures?.pictures[0]?.file;
  const file = target ? insideEngine(target) : null;
  if (!file || !existsSync(file)) return fail("Hindi nakita ang file.", 404);
  spawn("explorer.exe", [`/select,${file}`], { detached: true, stdio: "ignore" }).unref();
  return json({ ok: true });
};
