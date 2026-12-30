import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { makeDuck } from "./mix";
import type { CapLine } from "./Overlays";
import { type Pose, STAND } from "./Stick";
import { BRAND, C, FONT } from "./style";

/** One entry of src/stories/<ep>/voice.json, written by scripts/voice_el.mjs. */
export interface VoiceLine {
  id: string;
  speaker: string;
  text: string;
  frames: number;
  words: Caption[];
}

/**
 * Timeline from the voice manifest. `gaps[i]` = silent frames after line i+1 (default 8).
 * st(n) = first frame of line n (1-based); wf(n, i) = frame word i of line n is spoken;
 * word(n, "pera") = frame of the first word in line n that contains that text.
 */
export const buildTimeline = (voice: VoiceLine[], gaps: number[] = [], yellow: string[][] = [], fps = 30) => {
  const START = voice.reduce<number[]>((acc, v, i) => [...acc, acc[i] + v.frames + (gaps[i] ?? 8)], [0]);
  const st = (n: number) => START[n - 1];
  const wf = (n: number, i: number) => st(n) + Math.round((voice[n - 1].words[Math.min(i, voice[n - 1].words.length - 1)].startMs / 1000) * fps);
  const word = (n: number, text: string) => {
    const i = voice[n - 1].words.findIndex((w) => w.text.toLowerCase().includes(text.toLowerCase()));
    if (i < 0) throw new Error(`line ${n} has no word containing "${text}"`);
    return wf(n, i);
  };
  // `yellow` is given as plain words ("PERA"); Captions matches its own cleaned form, which keeps . , ? so map to that.
  const plain = (w: string) => w.toUpperCase().replace(/[^A-Z0-9-]/g, "");
  const capsClean = (w: string) => w.trim().toUpperCase().replace(/[^A-Z0-9'-]/g, "");
  const caps: CapLine[] = voice.map((v, i) => {
    const want = (yellow[i] ?? []).map(plain);
    return { start: START[i], end: START[i + 1], words: v.words, yellow: v.words.filter((w) => want.includes(plain(w.text))).map((w) => capsClean(w.text)) };
  });
  const spans = voice.map((v, i) => [START[i], START[i] + v.frames] as [number, number]);
  return { START, TOTAL: START[voice.length], st, wf, word, caps, spans, duck: makeDuck(spans, 0.3, 8) };
};

export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Jump loop: crouch, spring up, land. Returns dy (add to `floor`) and the pose.
 * `period` frames per jump, `height` px at the top. Start it at a different `f` per character so they don't sync.
 */
export const jump = (f: number, period = 26, height = 170, armsUp = true): { dy: number; pose: Pose; air: number } => {
  const t = (((f % period) + period) % period) / period;
  const crouch = t < 0.22 ? ease(t / 0.22) : t < 0.72 ? 0 : 0.85 * (1 - ease((t - 0.72) / 0.28)) * (t < 0.8 ? (t - 0.72) / 0.08 : 1);
  const air = t >= 0.22 && t < 0.72 ? Math.sin((Math.PI * (t - 0.22)) / 0.5) : 0;
  const up = t < 0.22 ? -0.5 * crouch : t < 0.72 ? Math.min(1, (t - 0.22) / 0.12) : 1 - ease((t - 0.72) / 0.28);
  const arm = armsUp ? up * 2.85 : up * 0.6;
  return {
    dy: -height * air,
    air,
    pose: {
      ...STAND,
      legF: [0.55 * crouch + 0.18 * air, 1.15 * crouch + 0.3 * air],
      legB: [0.3 * crouch - 0.12 * air, 0.95 * crouch + 0.45 * air],
      armF: [arm, 0.12],
      armB: [arm * 0.92, 0.18],
      lean: 0.14 * crouch,
    },
  };
};

/** Big tilted hook title for the first seconds. `accent` words are yellow. Lives in the top third. */
export const HookTitle: React.FC<{ lines: string[]; accent?: string[]; at?: number; top?: number; size?: number }> = ({ lines, accent = [], at = 0, top = 250, size = 132 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top, width: "100%", textAlign: "center", transform: "rotate(-4deg)" }}>
        {lines.map((l, i) => {
          const s = frame < at + i * 5 ? 0 : spring({ frame: frame - at - i * 5, fps, config: { stiffness: 300, damping: 13 } });
          return (
            <div key={l} style={{ fontFamily: FONT.title, fontSize: size, lineHeight: 1.02, color: "white", transform: `scale(${s})`, WebkitTextStroke: "10px #130f0b", paintOrder: "stroke fill", textShadow: "0 10px 0 #130f0b" }}>
              {l.split(" ").map((w, k) => (
                <span key={k} style={{ color: accent.includes(w) ? C.capYellow : "white" }}>{w} </span>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Numbered list badge ("1 / UNA"). Slams in at `at`, stays top-left. */
export const NumberBadge: React.FC<{ n: number; label: string; at?: number; of?: number }> = ({ n, label, at = 0, of }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 320, damping: 14 } });
  return (
    <div style={{ position: "absolute", left: 56, top: 250, display: "flex", alignItems: "center", transform: `scale(${interpolate(s, [0, 1], [1.7, 1])}) rotate(-4deg)`, transformOrigin: "left center", opacity: Math.min(1, s * 2) }}>
      <div style={{ width: 150, height: 150, borderRadius: 75, background: C.capYellow, border: `8px solid ${C.ink}`, boxShadow: "8px 10px 0 rgba(0,0,0,0.5)", fontFamily: FONT.title, fontSize: 112, color: C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
      <div style={{ marginLeft: -18, padding: "10px 34px 10px 40px", background: C.ink, border: `6px solid ${C.capYellow}`, borderRadius: 14, fontFamily: FONT.title, fontSize: 70, color: "white", letterSpacing: 2 }}>
        {label}
        {of ? <span style={{ fontFamily: FONT.mono, fontSize: 30, color: "#c9c4b4", marginLeft: 16 }}>{n}/{of}</span> : null}
      </div>
    </div>
  );
};

/** Rubber stamp (e.g. "WALANG PATUNAY"). Slams in tilted at `at`. */
export const Stamp: React.FC<{ text: string[]; at?: number; top?: number; color?: string }> = ({ text, at = 0, top = 520, color = C.alertRed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 340, damping: 15 } });
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ transform: `scale(${interpolate(s, [0, 1], [2.4, 1])}) rotate(-9deg)`, opacity: Math.min(1, s * 1.6), border: `12px solid ${color}`, borderRadius: 18, padding: "8px 40px 14px", background: "rgba(19,15,11,0.78)", textAlign: "center" }}>
        {text.map((t) => (
          <div key={t} style={{ fontFamily: FONT.title, fontSize: 124, lineHeight: 1, color, letterSpacing: 3 }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

/** Paper label for history / source notes. Pops in at `at`. */
export const PaperTag: React.FC<{ label: string; text: string[]; at?: number; top?: number }> = ({ label, text, at = 0, top = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 300, damping: 15 } });
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ transform: `scale(${interpolate(s, [0, 1], [1.5, 1])}) rotate(3deg)`, opacity: Math.min(1, s * 2), background: C.paper, border: `5px solid ${C.ink}`, boxShadow: "10px 12px 0 rgba(0,0,0,0.45)", padding: "18px 40px 22px", textAlign: "center" }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: C.alertRed }}>{label}</div>
        {text.map((t) => (
          <div key={t} style={{ fontFamily: FONT.title, fontSize: 98, lineHeight: 1, color: C.ink }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

/** End card: the question to answer in the comments, with a bouncing arrow. */
export const CommentCard: React.FC<{ question: string[]; cta?: string; at?: number; ctaAt?: number; top?: number }> = ({ question, cta = "I-COMMENT MO", at = 0, ctaAt = 20, top = 250 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 260, damping: 14 } });
  const c = frame < ctaAt ? 0 : spring({ frame: frame - ctaAt, fps, config: { stiffness: 300, damping: 12 } });
  const bob = Math.sin(frame / 5) * 12;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top, left: 70, right: 70, transform: `scale(${s})`, background: "#fffbe8", border: `8px solid ${C.ink}`, borderRadius: 40, padding: "30px 30px 38px", textAlign: "center", boxShadow: "12px 14px 0 rgba(0,0,0,0.5)" }}>
        {question.map((q, i) => (
          <div key={q} style={{ fontFamily: FONT.title, fontSize: 104, lineHeight: 1.04, color: i === question.length - 1 ? C.alertRed : C.ink }}>{q}</div>
        ))}
        <div style={{ position: "absolute", left: 120, bottom: -52, width: 0, height: 0, borderLeft: "34px solid transparent", borderRight: "34px solid transparent", borderTop: `56px solid ${C.ink}` }} />
      </div>
      {c > 0 ? (
        <div style={{ position: "absolute", top: top + 420, width: "100%", textAlign: "center", transform: `scale(${c}) translateY(${bob}px)` }}>
          <span style={{ fontFamily: FONT.title, fontSize: 92, color: C.ink, background: C.capYellow, border: `7px solid ${C.ink}`, borderRadius: 18, padding: "6px 36px 10px", boxShadow: "8px 10px 0 rgba(0,0,0,0.5)" }}>{cta} ▼</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Thin progress bar across the top: a small retention device (viewers see how close the payoff is). */
export const ProgressBar: React.FC<{ total: number }> = ({ total }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: `${(frame / total) * 100}%`, background: C.capYellow }} />
    </AbsoluteFill>
  );
};

/** Page handle, small, in the lower safe area. */
export const Handle: React.FC<{ text: string }> = ({ text }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "rgba(255,255,255,0.6)", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{text}</div>
  </AbsoluteFill>
);

/**
 * The HUD: on screen every frame, like the engine's own Hud (STYLE.md section 5). It is what makes a frame look
 * designed rather than empty, and it carries the brand.
 *   top-left   red dot + page name / big line (series or topic, 1-2 words) / place line (changes with the shot)
 *   top-right  optional label + value in caption yellow: a count ("2 / 3"), a running total, a day, a clock
 * Pass `place` from the current shot so it updates on every cut.
 */
export const TopHud: React.FC<{ brand?: string; title: string; place?: string; label?: string; value?: string }> = ({ brand = BRAND, title, place, label, value }) => {
  const shadow = "0 2px 8px rgba(0,0,0,0.75)";
  return (
    <AbsoluteFill style={{ fontFamily: FONT.mono, textShadow: shadow, pointerEvents: "none" }}>
      {/* a soft shade so the HUD reads on bright skies as well as dark ones */}
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 300, background: "linear-gradient(rgba(0,0,0,0.42), rgba(0,0,0,0))" }} />
      <div style={{ position: "absolute", left: 46, top: 66 }}>
        <div style={{ color: C.hudRed, fontSize: 23, fontWeight: 800, letterSpacing: 3.5 }}>● {brand}</div>
        <div style={{ color: "white", fontFamily: FONT.title, fontSize: 54, lineHeight: 1.08, letterSpacing: 1.5, marginTop: 2 }}>{title}</div>
        {place ? <div style={{ color: "#dcd7c8", fontSize: 18, fontWeight: 700, letterSpacing: 3, marginTop: 4 }}>{place}</div> : null}
      </div>
      {value ? (
        <div style={{ position: "absolute", right: 46, top: 66, textAlign: "right" }}>
          {label ? <div style={{ color: "#dcd7c8", fontSize: 18, fontWeight: 700, letterSpacing: 3 }}>{label}</div> : null}
          <div style={{ color: C.capYellow, fontSize: 40, fontWeight: 700, marginTop: 2 }}>{value}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Wrap a shot's content so every cut lands: a 6-frame settle from slightly zoomed and slightly dim.
 * Use it around each entry of SHOTS (the main component's `s.render(...)`), not around overlays.
 */
export const ShotIn: React.FC<{ children: React.ReactNode; frames?: number }> = ({ children, frames = 6 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, frames], [0, 1], { extrapolateRight: "clamp" });
  const e = 1 - (1 - t) ** 3;
  return <AbsoluteFill style={{ transform: `scale(${1.045 - 0.045 * e})`, filter: e < 1 ? `brightness(${0.82 + 0.18 * e})` : undefined }}>{children}</AbsoluteFill>;
};

const GRAIN_TILE = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.9 0"/></filter><rect width="240" height="240" filter="url(#n)"/></svg>')}")`;
/** Fine film grain over the whole frame. It takes the "vector clip-art" edge off flat colour. Draw it once, last. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / 2);
  return <AbsoluteFill style={{ pointerEvents: "none", backgroundImage: GRAIN_TILE, backgroundSize: "240px 240px", backgroundPosition: `${(step * 67) % 240}px ${(step * 113) % 240}px`, opacity, mixBlendMode: "overlay" }} />;
};
