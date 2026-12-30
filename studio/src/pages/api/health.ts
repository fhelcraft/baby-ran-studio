import type { APIRoute } from "astro";
import { elevenUsage, runChecks } from "../../server/health";
import { json } from "../../server/http";

export const GET: APIRoute = async () => json({ checks: runChecks(), eleven: await elevenUsage() });
