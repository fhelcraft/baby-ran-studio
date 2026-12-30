#!/usr/bin/env node
/**
 * Applause, synthesized: a crowd of short filtered noise claps that swells in and dies away.
 *
 *   node scripts/audio/palakpak.mjs            # writes public/audio/sfx/ph-palakpak.wav (4.0 s)
 *
 * No randomness from Math.random: a small seeded generator, so the file is the same on every run.
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SR = 44100;
const SEC = 4.0;
const N = Math.round(SR * SEC);
const out = new Float32Array(N);

let s = 12345;
const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

// Each clapper claps at their own rate with a little jitter; the crowd swells in over 0.4 s and thins out after 2.6 s.
const people = 70;
for (let p = 0; p < people; p++) {
  const rate = 3.2 + rnd() * 2.6; // claps per second
  const gain = 0.25 + rnd() * 0.75;
  const tone = 0.35 + rnd() * 0.5; // one-pole low-pass coefficient: lower = darker clap
  const stop = 2.4 + rnd() * 1.4;
  let t = rnd() * 0.4;
  while (t < stop) {
    const start = Math.round(t * SR);
    const len = Math.round(SR * (0.012 + rnd() * 0.01));
    let lp = 0;
    let prev = 0;
    for (let i = 0; i < len * 4 && start + i < N; i++) {
      const env = Math.exp(-i / len);
      const n = rnd() * 2 - 1;
      lp += tone * (n - lp);
      const hp = lp - prev; // crude high-pass keeps it a slap, not a thud
      prev = lp;
      out[start + i] += (hp * 1.4 + lp * 0.5) * env * gain;
    }
    t += (1 / rate) * (0.85 + rnd() * 0.3);
  }
}

// Swell in, fade out, normalise to -3 dBFS peak.
let peak = 0;
for (let i = 0; i < N; i++) {
  const tt = i / SR;
  const env = Math.min(1, tt / 0.4) * Math.min(1, Math.max(0, (SEC - tt) / 1.2));
  out[i] *= env;
  peak = Math.max(peak, Math.abs(out[i]));
}
const norm = peak > 0 ? 0.707 / peak : 1;
const pcm = Buffer.alloc(N * 2);
for (let i = 0; i < N; i++) pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * norm * 32767))), i * 2);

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
const file = path.join(root, "public/audio/sfx/ph-palakpak.wav");
writeFileSync(file, Buffer.concat([h, pcm]));
console.log(`wrote ${path.relative(root, file)} (${SEC}s)`);
