import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "./style";

/**
 * Product-demo pieces: show real app screenshots inside a browser window and walk a cursor through them.
 * Screenshots are 1080 px wide (phone layout captured at 2x). Everything placed "on the page" (cursor, ripples,
 * highlights) uses screenshot pixel coordinates, so it stays glued to the UI while the view pans and zooms.
 */
export const FRAME = { x: 60, y: 196, w: 960, bar: 66, h: 1090 };
const IMG_W = 1080;

export interface View {
  x: number; // screenshot px that should sit at the centre of the window
  y: number;
  z: number; // 1 = screenshot fills the window's width
}

const smooth = (t: number) => t * t * (3 - 2 * t);
/** View at frame f from keyframes [[frame, view], ...] (eased between them, held outside). */
export const viewAt = (keys: [number, View][], f: number): View => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, b] = keys[i];
    const [f0, a] = keys[i - 1];
    if (f <= f1) {
      const t = smooth((f - f0) / Math.max(1, f1 - f0));
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t };
    }
  }
  return keys[keys.length - 1][1];
};

export interface Layer {
  src: string; // file under public/, e.g. "promo/create-a.png"
  opacity?: number;
  dx?: number; // slide offset in window widths (-1 = fully out to the left)
}

/** A browser window showing one or more stacked screenshots under a moving view. Children are drawn on the page. */
export const Browser: React.FC<{ view: View; pageH: number; layers: Layer[]; url?: string; children?: React.ReactNode; pop?: number }> = ({ view, pageH, layers, url = "127.0.0.1:4321", children, pop = 1 }) => {
  const s = (FRAME.w / IMG_W) * view.z;
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const tx = clamp(FRAME.w / 2 - view.x * s, FRAME.w - IMG_W * s, 0);
  const ty = clamp(FRAME.h / 2 - view.y * s, Math.min(0, FRAME.h - pageH * s), 0);
  return (
    <div style={{ position: "absolute", left: FRAME.x, top: FRAME.y, width: FRAME.w, height: FRAME.bar + FRAME.h, transform: `scale(${pop})`, transformOrigin: "50% 60%", borderRadius: 34, overflow: "hidden", border: "5px solid #3a2f22", background: "#0f0c09", boxShadow: "0 0 0 2px #130f0b, 0 40px 120px rgba(0,0,0,0.75), 0 0 140px rgba(255,195,56,0.16)" }}>
      <div style={{ height: FRAME.bar, background: "#1c1610", borderBottom: "3px solid #2e251b", display: "flex", alignItems: "center", padding: "0 26px", gap: 12 }}>
        {["#ec594a", "#ffc338", "#3ecf6e"].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
        ))}
        <div style={{ marginLeft: 22, flex: 1, height: 38, borderRadius: 19, background: "#0f0c09", border: "2px solid #2e251b", display: "flex", alignItems: "center", padding: "0 20px", fontFamily: FONT.mono, fontWeight: 700, fontSize: 21, color: "#a89f8a", letterSpacing: 1 }}>{url}</div>
      </div>
      <div style={{ position: "relative", width: FRAME.w, height: FRAME.h, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: IMG_W, height: pageH, transform: `translate(${tx}px,${ty}px) scale(${s})`, transformOrigin: "0 0" }}>
          {layers.map((l) => (
            <Img key={l.src} src={staticFile(l.src)} style={{ position: "absolute", left: (l.dx ?? 0) * IMG_W, top: 0, width: IMG_W, opacity: l.opacity ?? 1 }} />
          ))}
          {children}
        </div>
      </div>
    </div>
  );
};

/** Mouse pointer on the page at (x, y) screenshot px. `press` 0..1 squeezes it on a click. */
export const Cursor: React.FC<{ x: number; y: number; press?: number; size?: number }> = ({ x, y, press = 0, size = 2.6 }) => (
  <svg width={60 * size} height={60 * size} viewBox="0 0 60 60" style={{ position: "absolute", left: x, top: y, overflow: "visible", transform: `scale(${1 - 0.18 * press})`, transformOrigin: "0 0", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }}>
    <path d="M2,2 L2,30 L9.5,23.5 L14.5,35 L19.5,33 L14.5,21.5 L24,21Z" fill="#fffbe8" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
  </svg>
);

/** Cursor position along waypoints [[frame, x, y], ...]. */
export const cursorAt = (keys: [number, number, number][], f: number): [number, number] => {
  const v = viewAt(keys.map(([k, x, y]) => [k, { x, y, z: 1 }] as [number, View]), f);
  return [v.x, v.y];
};

/** Expanding ring where a click landed, starting at frame `at`. */
export const ClickRipple: React.FC<{ at: number; x: number; y: number; color?: string }> = ({ at, x, y, color = C.capYellow }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / 14;
  if (t < 0 || t > 1) return null;
  const r = 20 + 120 * t;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, border: `${10 * (1 - t) + 2}px solid ${color}`, opacity: 1 - t }} />;
};

/** A yellow pulse ring on the page (draws the eye to something that just changed). */
export const Pulse: React.FC<{ at: number; x: number; y: number; r?: number }> = ({ at, x, y, r = 44 }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / 18;
  if (t < 0 || t > 1) return null;
  const rr = r * (1 + 1.4 * t);
  return <div style={{ position: "absolute", left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: rr, background: "rgba(255,195,56,0.35)", opacity: 1 - t }} />;
};

/** Dark stage behind the browser window, with a soft glow and slow drifting dots. */
export const DemoStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0b0907" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 45% at 50% 40%, rgba(255,195,56,0.16), rgba(255,195,56,0) 70%)" }} />
      {Array.from({ length: 18 }).map((_, i) => {
        const x = (i * 197) % 1080;
        const y = ((i * 331 + frame * (0.6 + (i % 5) * 0.2)) % 2100) - 90;
        return <div key={i} style={{ position: "absolute", left: x, top: 1920 - y, width: 6, height: 6, borderRadius: 3, background: C.capYellow, opacity: 0.12 + (i % 4) * 0.05 }} />;
      })}
      {children}
    </AbsoluteFill>
  );
};

/** 0 -> 1 over `len` frames from `at`, clamped. */
export const prog = (f: number, at: number, len: number) => interpolate(f, [at, at + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
