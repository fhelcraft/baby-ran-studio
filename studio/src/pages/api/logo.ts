import type { APIRoute } from "astro";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { decodeImage } from "../../server/attachments";
import { fail, json } from "../../server/http";
import { DATA, STUDIO } from "../../server/paths";

/** The Studio's own logo (sidebar and browser tab). The user's upload lives in the data folder; the default ships in public/. */
const TYPES: Record<string, string> = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" };
const mine = () => Object.keys(TYPES).map((ext) => path.join(DATA, `logo.${ext}`)).find((f) => existsSync(f));
const clear = () => Object.keys(TYPES).forEach((ext) => rmSync(path.join(DATA, `logo.${ext}`), { force: true }));

export const GET: APIRoute = () => {
  const file = mine() ?? path.join(STUDIO, "public", "logo.png");
  if (!existsSync(file)) return new Response("Not found", { status: 404 });
  return new Response(readFileSync(file), { headers: { "Content-Type": TYPES[path.extname(file).slice(1)] ?? "image/png", "Cache-Control": "no-store" } });
};

/** { dataUrl } saves an uploaded picture as the logo. */
export const PUT: APIRoute = async ({ request }) => {
  let body: { dataUrl?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  const img = decodeImage(body.dataUrl);
  if (!img) return fail("PNG, JPG o WebP na larawan lang, hanggang 8 MB.");
  clear();
  mkdirSync(DATA, { recursive: true });
  writeFileSync(path.join(DATA, `logo.${img.ext}`), img.bytes);
  return json({ ok: true });
};

export const DELETE: APIRoute = () => {
  clear();
  return json({ ok: true });
};
