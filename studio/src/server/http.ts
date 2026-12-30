import { st } from "./lang";

export const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
/** An error for the user. `message` is a Tagalog source string (see lib/i18n.ts); it goes out in the Studio's language. */
export const fail = (message: string, status = 400, vars?: Record<string, string | number>) => json({ error: st(message, vars) }, status);
