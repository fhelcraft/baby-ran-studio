import type { APIRoute } from "astro";
import { readFileSync, existsSync } from "node:fs";
import { fail, json } from "../../../../server/http";
import { sweepInterrupted } from "../../../../server/runner";
import { jobFile, readJob } from "../../../../server/store";
import { withTokens } from "../../../../server/usage";

export const GET: APIRoute = ({ params }) => {
  sweepInterrupted();
  const found = readJob(params.id ?? "");
  if (!found) return fail("Walang ganyang video.", 404);
  const job = withTokens(found);
  const logFile = jobFile(job.id, "events.log");
  const log = existsSync(logFile) ? readFileSync(logFile, "utf8").split("\n").filter(Boolean).slice(-40) : [];
  return json({ job, log });
};
