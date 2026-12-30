import type { APIRoute } from "astro";
import { fail, json } from "../../../../server/http";
import { cancelJob } from "../../../../server/runner";

export const POST: APIRoute = ({ params }) => (cancelJob(params.id ?? "") ? json({ ok: true }) : fail("Hindi na tumatakbo ang video na ito.", 409));
