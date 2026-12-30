#!/usr/bin/env node
/**
 * ElevenLabs voice lines + exact word-timed captions for a whole episode (Tagalog / Taglish).
 *
 *   node scripts/voice_el.mjs --list                                   # voices this account can use
 *   node scripts/voice_el.mjs <ep> stories/<ep>/lines.tsv [--voice <id>] [--model eleven_v4] [--only 03,07]
 *   node scripts/voice_el.mjs <ep> lines.tsv --voices N=<id>,J=<id>,P=<id>   # one voice per speaker column value
 *
 * lines.tsv columns (tab separated):  id <TAB> speaker <TAB> text [<TAB> say]
 *   text = what the captions show.  say = optional respelling for the voice (numbers and years as words).
 *
 * Writes public/audio/voice/<ep>-<id>.wav (24 kHz mono, -16 LUFS, peak <= -1 dBFS),
 *        public/captions/<ep>-<id>.json (@remotion/captions Caption[]),
 *        src/stories/<ep>/voice.json    ([{ id, speaker, text, frames, words }] - the episode imports this).
 * Word times come from the ElevenLabs character alignment, so captions are frame-accurate.
 * The key is read from .env (ELEVENLABS_API_KEY); it is never printed.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import ffmpegPath from "ffmpeg-static";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(root, ".env");
if (!process.env.ELEVENLABS_API_KEY && existsSync(envFile)) process.loadEnvFile(envFile);
if (!process.env.ELEVENLABS_API_KEY) {
  console.error("ELEVENLABS_API_KEY is not set (expected in .env at the project root).");
  process.exit(1);
}

const args = process.argv.slice(2);
const opt = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args.splice(i, 2)[1] : null;
};
const has = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 && Boolean(args.splice(i, 1));
};
const client = new ElevenLabsClient();

if (has("--list")) {
  const res = await client.voices.search({ pageSize: 100 });
  for (const v of res.voices) {
    const l = v.labels ?? {};
    console.log([v.voiceId, v.name, v.category, l.gender, l.age, l.accent, l.use_case ?? l.description].filter(Boolean).join(" | "));
  }
  process.exit(0);
}

const DEFAULT_VOICE = "JBFqnCBsd6RMkjVDRZzb"; // George (premade narrator); override with --voice or VOICE_ID in .env
const voice = opt("--voice") ?? process.env.VOICE_ID ?? DEFAULT_VOICE;
const model = opt("--model") ?? process.env.ELEVEN_MODEL ?? "eleven_v4";
const lang = opt("--lang") ?? "fil";
const only = opt("--only")?.split(",");
/** Per-speaker voices: --voices N=id,J=id. A speaker with no entry uses --voice. */
const voices = Object.fromEntries((opt("--voices") ?? "").split(",").filter(Boolean).map((p) => p.split("=")));
const [ep, tsv] = args;
if (!ep || !tsv) {
  console.error("usage: node scripts/voice_el.mjs <ep> <lines.tsv> [--voice <id>] [--model <id>] [--only 03,07]");
  process.exit(1);
}

const SR = 24000;
const FPS = 30;
const LEAD = 0.04;
const TAIL = 0.1;
const TARGET_LUFS = -16;

const wavBuffer = (pcm) => {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
};

/** Integrated loudness (LUFS) of a wav file, via ffmpeg ebur128. */
const lufsOf = (file) => {
  const log = spawnSync(ffmpegPath, ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=framelog=quiet", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const m = [...log.matchAll(/I:\s*(-?[0-9.]+) LUFS/g)].pop();
  return m ? Number(m[1]) : NaN;
};

/** Spoken words with start/end seconds, from the character alignment. */
const wordsFrom = (al) => {
  const out = [];
  let cur = null;
  al.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) {
      if (cur) out.push(cur);
      cur = null;
      return;
    }
    const s = al.characterStartTimesSeconds[i];
    const e = al.characterEndTimesSeconds[i];
    if (!cur) cur = { text: ch, start: s, end: e };
    else {
      cur.text += ch;
      cur.end = e;
    }
  });
  if (cur) out.push(cur);
  return out;
};

/**
 * Start/end seconds for each caption word. Words that are the same in `text` and `say` keep their exact
 * spoken time; a run that was respelled ("CVT" -> "C V T") is spread over the spoken words it replaced.
 */
const alignDisplay = (display, spoken) => {
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
  const D = display.map(norm);
  const S = spoken.map((w) => norm(w.text));
  const lcs = Array.from({ length: D.length + 1 }, () => Array(S.length + 1).fill(0));
  for (let i = D.length - 1; i >= 0; i--) for (let j = S.length - 1; j >= 0; j--) lcs[i][j] = D[i] && D[i] === S[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  const pairs = [];
  for (let i = 0, j = 0; i < D.length && j < S.length; ) {
    if (D[i] && D[i] === S[j]) pairs.push([i++, j++]);
    else if (lcs[i + 1][j] >= lcs[i][j + 1]) i++;
    else j++;
  }
  const out = Array(display.length).fill(null);
  const fill = (d0, d1, s0, s1) => {
    // caption words d0..d1-1 share spoken words s0..s1-1
    const n = d1 - d0;
    if (n <= 0) return;
    const t0 = s1 > s0 ? spoken[s0].start : s0 > 0 ? spoken[s0 - 1].end : 0;
    const t1 = s1 > s0 ? spoken[s1 - 1].end : t0;
    for (let k = 0; k < n; k++) out[d0 + k] = [t0 + ((t1 - t0) * k) / n, t0 + ((t1 - t0) * (k + 1)) / n];
  };
  let pd = 0;
  let ps = 0;
  for (const [i, j] of pairs) {
    fill(pd, i, ps, j);
    out[i] = [spoken[j].start, spoken[j].end];
    pd = i + 1;
    ps = j + 1;
  }
  fill(pd, display.length, ps, spoken.length);
  return out;
};

const voiceDir = path.join(root, "public/audio/voice");
const capDir = path.join(root, "public/captions");
const storyDir = path.join(root, "src/stories", ep);
for (const d of [voiceDir, capDir, storyDir]) mkdirSync(d, { recursive: true });
const manifestPath = path.join(storyDir, "voice.json");
const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : [];

const lines = readFileSync(tsv, "utf8").split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("#")).map((l) => {
  const [id, speaker, text, say] = l.split("\t");
  return { id: id.trim(), speaker: (speaker ?? "N").trim(), text: (text ?? "").trim(), say: say?.trim() || null };
});

const manifest = [];
let chars = 0;
for (const [n, line] of lines.entries()) {
  if (only && !only.includes(line.id)) {
    const keep = previous.find((p) => p.id === line.id);
    if (!keep) throw new Error(`--only skips line ${line.id} but it has no earlier take in voice.json`);
    manifest.push(keep);
    continue;
  }
  const spoken = line.say ?? line.text;
  // Stitch to neighbours only when the same speaker says them; another voice would bleed into the delivery.
  const same = (o) => (o && o.speaker === line.speaker ? (o.say ?? o.text) : undefined);
  const res = await client.textToSpeech.convertWithTimestamps(voices[line.speaker] ?? voice, {
    text: spoken,
    modelId: model,
    languageCode: lang,
    outputFormat: "pcm_24000",
    previousText: same(lines[n - 1]),
    nextText: same(lines[n + 1]),
  });
  chars += spoken.length;
  let pcm = Buffer.from(res.audioBase64, "base64");
  const al = res.alignment ?? res.normalizedAlignment;
  if (!al) throw new Error(`no alignment returned for line ${line.id}`);
  const spokenWords = wordsFrom(al);

  // Trim edge silence using the alignment, keeping a short natural pad.
  const total = pcm.length / 2 / SR;
  const cutStart = Math.max(0, spokenWords[0].start - LEAD);
  const cutEnd = Math.min(total, spokenWords[spokenWords.length - 1].end + TAIL);
  pcm = pcm.subarray(Math.round(cutStart * SR) * 2, Math.round(cutEnd * SR) * 2);

  // One linear gain to -16 LUFS, peak capped at -1 dBFS (no time-stretch, no dynamic processing).
  const name = `${ep}-${line.id}`;
  const wavPath = path.join(voiceDir, `${name}.wav`);
  writeFileSync(wavPath, wavBuffer(pcm));
  const lufs = lufsOf(wavPath);
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length / 2);
  let peak = 1;
  for (const s of samples) peak = Math.max(peak, Math.abs(s));
  const peakDb = 20 * Math.log10(peak / 32768);
  const gainDb = Number.isFinite(lufs) ? Math.min(TARGET_LUFS - lufs, -1 - peakDb) : 0;
  const g = 10 ** (gainDb / 20);
  const outPcm = Buffer.alloc(pcm.length);
  samples.forEach((s, i) => outPcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(s * g))), i * 2));
  writeFileSync(wavPath, wavBuffer(outPcm));

  // Captions show `text`. When `say` respells it, spread the display words over the spoken timings.
  const display = line.text.split(/\s+/).filter(Boolean);
  const timed = alignDisplay(display, spokenWords).map(([a, b], i) => {
    const w = display[i];
    const startMs = Math.max(0, Math.round((a - cutStart) * 1000));
    const endMs = Math.max(startMs + 1, Math.round((b - cutStart) * 1000));
    return { text: (i ? " " : "") + w, startMs, endMs, timestampMs: Math.round((startMs + endMs) / 2), confidence: null, ...(/[.!?]$/.test(w) ? { pageBreakAfter: true } : {}) };
  });
  writeFileSync(path.join(capDir, `${name}.json`), JSON.stringify(timed, null, 2) + "\n");
  const seconds = outPcm.length / 2 / SR;
  manifest.push({ id: line.id, speaker: line.speaker, text: line.text, frames: Math.ceil(seconds * FPS), words: timed });
  console.log(`${name}  ${seconds.toFixed(2)}s  ${Math.ceil(seconds * FPS)}f  gain ${gainDb.toFixed(1)}dB  ${(display.length / seconds).toFixed(1)} w/s  "${line.text}"`);
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
const totalFrames = manifest.reduce((a, m) => a + m.frames, 0);
console.log(`\n${manifest.length} lines, ${(totalFrames / FPS).toFixed(1)}s of voice, ${chars} characters billed -> ${path.relative(root, manifestPath)}`);
