import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { st } from "./lang";
import { CHROME, ENGINE, FFMPEG, GIT_BASH, SKILL } from "./paths";

export interface Check {
  id: string;
  label: string;
  ok: boolean;
  detail: string;
}

/** The ElevenLabs key, read on the server only. It is never sent to the browser. */
export const elevenKey = (): string | null => {
  try {
    const m = readFileSync(path.join(ENGINE, ".env"), "utf8").match(/^ELEVENLABS_API_KEY=(.+)$/m);
    return m ? m[1].trim() : null;
  } catch {
    return null;
  }
};

export const runChecks = (): Check[] => {
  const cli = spawnSync("claude", ["--version"], { shell: true, encoding: "utf8", timeout: 15000 });
  const version = (cli.stdout ?? "").trim().split("\n")[0];
  return [
    { id: "claude", label: "Claude Code", ok: cli.status === 0 && Boolean(version), detail: version || st("Hindi nakita ang `claude` sa PATH") },
    { id: "bash", label: "Git Bash", ok: Boolean(GIT_BASH), detail: GIT_BASH ?? st("Hindi nakita; kailangan ito ng Claude para magpatakbo ng commands") },
    { id: "skill", label: "Skill", ok: existsSync(SKILL), detail: existsSync(SKILL) ? "tagalog-stickman-shorts" : st("Wala ang skill file") },
    { id: "engine", label: "Animation engine", ok: existsSync(path.join(ENGINE, "node_modules", "remotion")), detail: ENGINE },
    { id: "chrome", label: "Chrome", ok: Boolean(CHROME), detail: CHROME ?? st("Hindi nakita ang Chrome") },
    { id: "ffmpeg", label: "ffmpeg", ok: existsSync(FFMPEG), detail: existsSync(FFMPEG) ? "Bundled" : st("Wala ang ffmpeg-static") },
    { id: "eleven", label: "ElevenLabs key", ok: Boolean(elevenKey()), detail: elevenKey() ? st("Nagtatapos sa {last4}", { last4: elevenKey()!.slice(-4) }) : st("Walang ELEVENLABS_API_KEY sa .env") },
  ];
};

export type ElevenUsage = { used: number; limit: number; resetsAt?: string; tier?: string } | { problem: "permission" | "unreachable" | "nokey" };

/** Characters used / allowed this billing period, or the reason it cannot be read. */
export const elevenUsage = async (): Promise<ElevenUsage> => {
  const key = elevenKey();
  if (!key) return { problem: "nokey" };
  try {
    const res = await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: { "xi-api-key": key }, signal: AbortSignal.timeout(8000) });
    // A key limited to text-to-speech still makes videos; it just cannot read the account's usage.
    if (res.status === 401 || res.status === 403) return { problem: "permission" };
    if (!res.ok) return { problem: "unreachable" };
    const j = (await res.json()) as { character_count?: number; character_limit?: number; next_character_count_reset_unix?: number; tier?: string };
    if (typeof j.character_count !== "number" || typeof j.character_limit !== "number") return { problem: "unreachable" };
    return { used: j.character_count, limit: j.character_limit, tier: j.tier, resetsAt: j.next_character_count_reset_unix ? new Date(j.next_character_count_reset_unix * 1000).toISOString() : undefined };
  } catch {
    return { problem: "unreachable" };
  }
};

/** Does ElevenLabs accept this key? "limited" = valid, but restricted (for example it cannot read account usage). */
export const probeKey = async (key: string): Promise<"ok" | "limited" | "invalid" | "unreachable"> => {
  try {
    const res = await fetch("https://api.elevenlabs.io/v1/voices", { headers: { "xi-api-key": key }, signal: AbortSignal.timeout(8000) });
    if (res.ok) return "ok";
    const status = ((await res.json().catch(() => ({}))) as { detail?: { status?: string } }).detail?.status;
    if (status === "missing_permissions") return "limited";
    // Any other 4xx is ElevenLabs saying no to this key; 5xx or a network error means we could not find out.
    return res.status >= 400 && res.status < 500 ? "invalid" : "unreachable";
  } catch {
    return "unreachable";
  }
};

/** Replace ELEVENLABS_API_KEY in the engine's .env, leaving every other line as it is. */
export const saveElevenKey = (key: string) => {
  const file = path.join(ENGINE, ".env");
  const line = `ELEVENLABS_API_KEY=${key}`;
  const current = existsSync(file) ? readFileSync(file, "utf8") : "";
  const next = /^ELEVENLABS_API_KEY=.*$/m.test(current) ? current.replace(/^ELEVENLABS_API_KEY=.*$/m, line) : `${current.replace(/\n*$/, "")}${current ? "\n" : ""}${line}\n`;
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, next);
  renameSync(tmp, file);
};
