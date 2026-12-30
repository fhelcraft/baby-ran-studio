import type { APIRoute } from "astro";
import { ENDINGS, ESTILO, isLength, LANGS, type Settings, TONES, VOICES } from "../../lib/types";
import { fail, json } from "../../server/http";
import { readSettings, writeSettings } from "../../server/store";

export const GET: APIRoute = () => json(readSettings());

export const PUT: APIRoute = async ({ request }) => {
  let b: Partial<Settings>;
  try {
    b = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  const cur = readSettings();
  const has = <T extends { id: string }>(list: readonly T[], v: unknown) => list.some((x) => x.id === v);
  const next: Settings = {
    handle: typeof b.handle === "string" && b.handle.trim() ? b.handle.trim().slice(0, 40) : cur.handle,
    voice: has(VOICES, b.voice) ? (b.voice as string) : cur.voice,
    style: has(ESTILO, b.style) ? (b.style as string) : cur.style,
    tone: has(TONES, b.tone) ? (b.tone as string) : cur.tone,
    ending: has(ENDINGS, b.ending) ? (b.ending as string) : cur.ending,
    length: isLength(b.length) ? b.length : cur.length,
    lang: has(LANGS, b.lang) ? (b.lang as string) : (cur.lang ?? "taglish"),
    uiLang: b.uiLang === "tl" || b.uiLang === "en" ? b.uiLang : cur.uiLang,
    model: typeof b.model === "string" && /^[a-z0-9.-]{0,40}$/i.test(b.model) ? b.model : cur.model,
  };
  writeSettings(next);
  return json(next);
};
