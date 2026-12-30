import React, { createContext, useContext } from "react";
import { random, useCurrentFrame } from "remotion";

/**
 * 2.5D "cinematic" camera for code-drawn scenes: a scene is a stack of depth layers, and one camera moves over
 * them. Far layers move and zoom less than near ones, so a simple pan or push-in reads as real depth.
 *
 *   <Cine cam={[[0, { x: 400, y: 1000, z: 1 }], [dur, { x: 620, y: 1100, z: 1.25 }]]}>
 *     <Layer depth={0.05}>sky</Layer>
 *     <Layer depth={0.4}>buildings</Layer>
 *     <Layer depth={1}>characters and the ground they stand on</Layer>
 *     <Layer depth={1.6} blur={10}>foreground leaves</Layer>
 *   </Cine>
 *
 * depth 0 = infinitely far (never moves), 1 = the subject plane (follows the camera exactly), above 1 = in front
 * of the subject. All drawing is in the usual 1080 x 1920 space.
 */
export interface CamPos {
  x: number; // point of the subject plane the camera looks at
  y: number;
  z: number; // zoom on the subject plane (1 = no zoom)
  roll?: number; // degrees
}
export type CamKeys = CamPos | [number, CamPos][];

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Camera at frame f from keyframes [[frame, pos], ...]: eased between keys, held outside them. */
export const camAt = (keys: CamKeys, f: number): CamPos => {
  if (!Array.isArray(keys)) return keys;
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, b] = keys[i];
    const [f0, a] = keys[i - 1];
    if (f <= f1) {
      const t = smooth((f - f0) / Math.max(1, f1 - f0));
      const m = (p: number, q: number) => p + (q - p) * t;
      return { x: m(a.x, b.x), y: m(a.y, b.y), z: m(a.z, b.z), roll: m(a.roll ?? 0, b.roll ?? 0) };
    }
  }
  return keys[keys.length - 1][1];
};

/** Ready-made moves. `dur` = shot length in frames. */
export const move = {
  /** Slow push toward a point. */
  push: (dur: number, at: [number, number] = [540, 1100], from = 1, to = 1.22): CamKeys => [[0, { x: 540 + (at[0] - 540) * 0.3, y: 960 + (at[1] - 960) * 0.3, z: from }], [dur, { x: at[0], y: at[1], z: to }]],
  /** Pull back to reveal. */
  pull: (dur: number, at: [number, number] = [540, 1100], from = 1.5, to = 1): CamKeys => [[0, { x: at[0], y: at[1], z: from }], [dur, { x: 540, y: 960, z: to }]],
  /** Sideways travel: the parallax shot. */
  track: (dur: number, fromX = 300, toX = 780, y = 1040, z = 1.15): CamKeys => [[0, { x: fromX, y, z }], [dur, { x: toX, y, z }]],
  /** Rise from the ground up to the sky line (or the reverse). */
  crane: (dur: number, fromY = 1400, toY = 760, z = 1.12): CamKeys => [[0, { x: 540, y: fromY, z }], [dur, { x: 540, y: toY, z: z * 1.06 }]],
  /** Fast snap-zoom onto a point at frame `at`, for a punchline. */
  snap: (dur: number, at: number, to: [number, number], zoom = 1.7): CamKeys => [[0, { x: 540, y: 1000, z: 1.04 }], [Math.max(1, at - 1), { x: 540, y: 1010, z: 1.1 }], [at + 6, { x: to[0], y: to[1], z: zoom }], [dur, { x: to[0], y: to[1], z: zoom * 1.05 }]],
};

const Ctx = createContext<CamPos>({ x: 540, y: 960, z: 1 });
const W = 1080;
const H = 1920;

/** The camera and the canvas. `shake` adds a small handheld drift (px on the subject plane). */
export const Cine: React.FC<{ cam: CamKeys; bg?: string; shake?: number; children: React.ReactNode }> = ({ cam, bg = "#000", shake = 0, children }) => {
  const frame = useCurrentFrame();
  const c = camAt(cam, frame);
  const pos: CamPos = shake ? { ...c, x: c.x + Math.sin(frame / 17) * shake + Math.sin(frame / 7.3) * shake * 0.4, y: c.y + Math.cos(frame / 13) * shake * 0.7 } : c;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0, background: bg }}>
      <Ctx.Provider value={pos}>{children}</Ctx.Provider>
    </svg>
  );
};

/**
 * One depth plane. `blur` (px) puts it out of focus; `dim` 0..1 darkens it (haze for far layers, silhouette for
 * near ones). Extra `dx`/`dy` slide the whole layer, for drifting clouds.
 */
export const Layer: React.FC<{ depth: number; blur?: number; dim?: number; dx?: number; dy?: number; opacity?: number; children: React.ReactNode }> = ({ depth, blur = 0, dim = 0, dx = 0, dy = 0, opacity = 1, children }) => {
  const c = useContext(Ctx);
  const z = 1 + (c.z - 1) * depth;
  const px = W / 2 + (c.x - W / 2) * depth;
  const py = H / 2 + (c.y - H / 2) * depth;
  const filter = [blur ? `blur(${blur}px)` : "", dim ? `brightness(${1 - dim})` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <g transform={`translate(${W / 2},${H / 2}) rotate(${(c.roll ?? 0) * depth}) scale(${z}) translate(${-px + dx},${-py + dy})`} style={{ filter }} opacity={opacity}>
      {children}
    </g>
  );
};

/** Soft contact shadow under a character or prop standing at (x, floor). */
export const Shadow: React.FC<{ x: number; floor: number; w?: number; opacity?: number }> = ({ x, floor, w = 150, opacity = 0.32 }) => <ellipse cx={x} cy={floor + 6} rx={w} ry={w * 0.16} fill="#000" opacity={opacity} />;

/** Slanted shafts of light. Put in a mid layer, over the background. */
export const LightRays: React.FC<{ x?: number; color?: string; opacity?: number; n?: number; spread?: number }> = ({ x = 760, color = "#fff3c4", opacity = 0.16, n = 5, spread = 150 }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: n }).map((_, i) => {
        const o = opacity * (0.55 + 0.45 * Math.sin(frame / 40 + i * 1.7));
        const x0 = x + (i - n / 2) * spread;
        return <polygon key={i} points={`${x0},-100 ${x0 + 90},-100 ${x0 - 520},2100 ${x0 - 760},2100`} fill={color} opacity={o} />;
      })}
    </g>
  );
};

/** Slow floating specks (dust, pollen, embers). Put in a near layer for depth. */
export const Dust: React.FC<{ n?: number; color?: string; size?: number; seed?: string; rise?: number }> = ({ n = 26, color = "#fff6d8", size = 5, seed = "dust", rise = 0.5 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = random(`${seed}x${i}`) * W + Math.sin(frame / 30 + i) * 26;
        const y = (((random(`${seed}y${i}`) * H - frame * rise * (0.4 + random(`${seed}v${i}`))) % H) + H) % H;
        return <circle key={i} cx={x} cy={y} r={size * (0.4 + random(`${seed}r${i}`))} fill={color} opacity={0.18 + 0.4 * Math.abs(Math.sin(frame / 22 + i))} />;
      })}
    </g>
  );
};

/** Colour grade over everything (draw last, outside the layers): a tint plus a gentle vignette. */
export const Grade: React.FC<{ tint?: string; strength?: number; vignette?: number }> = ({ tint = "#ffb45a", strength = 0.1, vignette = 0.45 }) => (
  <g style={{ pointerEvents: "none" }}>
    <defs>
      <radialGradient id="cineVig" cx="50%" cy="46%" r="75%">
        <stop offset="0.45" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={vignette} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={tint} opacity={strength} style={{ mixBlendMode: "soft-light" }} />
    <rect width={W} height={H} fill="url(#cineVig)" />
  </g>
);

/** Clouds that drift on their own. Draw inside a far layer. */
export const Clouds: React.FC<{ y?: number; n?: number; color?: string; speed?: number; seed?: string; scale?: number }> = ({ y = 420, n = 4, color = "#ffffff", speed = 0.25, seed = "cl", scale = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const w = (260 + random(`${seed}w${i}`) * 240) * scale;
        const x = (((random(`${seed}x${i}`) * 1700 + frame * speed * (0.6 + random(`${seed}s${i}`))) % 1900) + 1900) % 1900 - 400;
        const cy = y + (random(`${seed}y${i}`) - 0.5) * 420;
        return (
          <g key={i} opacity={0.92}>
            <ellipse cx={x} cy={cy} rx={w * 0.5} ry={w * 0.16} fill={color} />
            <ellipse cx={x - w * 0.2} cy={cy - w * 0.1} rx={w * 0.24} ry={w * 0.17} fill={color} />
            <ellipse cx={x + w * 0.12} cy={cy - w * 0.15} rx={w * 0.28} ry={w * 0.2} fill={color} />
          </g>
        );
      })}
    </g>
  );
};
