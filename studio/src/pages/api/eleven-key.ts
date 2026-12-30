import type { APIRoute } from "astro";
import { elevenKey, probeKey, saveElevenKey } from "../../server/health";
import { fail, json } from "../../server/http";
import { activeId } from "../../server/runner";

/** Only ever reports the last four characters. The key itself never leaves the server. */
export const GET: APIRoute = () => {
  const key = elevenKey();
  return json({ last4: key ? key.slice(-4) : null });
};

/** Check a new key with ElevenLabs first, then store it. A key ElevenLabs rejects is not saved. */
export const PUT: APIRoute = async ({ request }) => {
  let body: { key?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Hindi mabasa ang request.");
  }
  const key = typeof body.key === "string" ? body.key.trim() : "";
  if (!/^sk_[A-Za-z0-9]{20,100}$/.test(key)) return fail("Hindi mukhang ElevenLabs key. Nagsisimula ito sa \"sk_\" at walang space.");
  if (activeId()) return fail("May ginagawang video. Palitan ang key pagkatapos nito para hindi maputol ang boses.", 409);
  const verdict = await probeKey(key);
  if (verdict === "invalid") return fail("Tinanggihan ng ElevenLabs ang key na ito. Hindi ito na-save; nasa dati pa rin.");
  if (verdict === "unreachable") return fail("Hindi maabot ang ElevenLabs para i-check ang key. Hindi ito na-save. Subukan ulit.", 502);
  saveElevenKey(key);
  return json({ last4: key.slice(-4), limited: verdict === "limited" });
};
