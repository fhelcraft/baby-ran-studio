import { t } from "./i18n";
import { CATEGORIES } from "./types";

/** Small fetch helpers for the React screens. Errors carry the server's own message. */
export async function api<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(path, {
    method: init?.method ?? "GET",
    headers: init?.body !== undefined || init?.method ? { "Content-Type": "application/json" } : undefined,
    body: init?.body !== undefined ? JSON.stringify(init.body) : init?.method ? "{}" : undefined,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error ?? t("May problema ({status}).", { status: res.status }));
  return data;
}

export const fmtDuration = (sec?: number) => (sec == null ? "" : `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`);
export const fmtElapsed = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
/** A job's stored label starts with its video type in Tagalog ("Trivia na wow: ...", or "Larawan: ..." for a picture set): show that part in the UI language. */
export const showLabel = (label: string) => {
  const head = [...CATEGORIES.map((c) => c.label as string), "Video", "Larawan"].find((l) => label === l || label.startsWith(`${l}: `));
  return head ? t(head) + label.slice(head.length) : label;
};
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
/** "1 larawan" / "5 larawan": how many pictures a set has, in the UI language. */
export const picturesLabel = (n: number) => (n === 1 ? t("1 larawan") : t("{n} larawan", { n }));
