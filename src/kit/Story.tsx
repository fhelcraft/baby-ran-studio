import React from "react";
import { AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "./style";

/** Small SVG pieces for story episodes (use inside <Svg>), plus the speaker name pill. */

/** Quick bump 0 -> 1 -> 0 starting `at`, `w` frames wide (eyebrow flicks, hops). */
export const flick = (f: number, at: number, w = 9) => Math.max(0, 1 - Math.abs(f - at - w / 2) / (w / 2));

/** Spring-pop its children in at (x, y) from frame `at`; gone again from `until`. */
export const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; until?: number }> = ({ at, x, y, children, until = Infinity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= until) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 320, damping: 13 } });
  return <g transform={`translate(${x},${y}) scale(${s})`}>{children}</g>;
};

/** Big outlined text: "!", "?", "PSST!". */
export const Mark: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = C.capYellow, size = 120 }) => (
  <text textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={color} stroke={C.ink} strokeWidth={size * 0.09} paintOrder="stroke fill">{text}</text>
);

/** Dark pill label with a coloured border. */
export const Label: React.FC<{ text: string; w?: number; color?: string }> = ({ text, w, color = C.capYellow }) => {
  const width = w ?? text.length * 34 + 110;
  return (
    <g>
      <rect x={-width / 2} y={-44} width={width} height={74} rx={14} fill={C.ink} stroke={color} strokeWidth={6} />
      <text y={12} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill="white" letterSpacing={2}>{text}</text>
    </g>
  );
};

/** Twinkles scattered in a box. */
export const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; n?: number; seed?: string }> = ({ x, y, w, h, n = 6, seed = "sp" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const lap = Math.floor((frame + i * 9) / 30);
        const t = ((frame + i * 9) % 30) / 30;
        const s = Math.sin(t * Math.PI) * (14 + random(`${seed}s${i}`) * 16);
        const cx = x + random(`${seed}x${i}-${lap}`) * w;
        const cy = y + random(`${seed}y${i}-${lap}`) * h;
        return <path key={i} d={`M${cx},${cy - s} L${cx + s * 0.25},${cy - s * 0.25} L${cx + s},${cy} L${cx + s * 0.25},${cy + s * 0.25} L${cx},${cy + s} L${cx - s * 0.25},${cy + s * 0.25} L${cx - s},${cy} L${cx - s * 0.25},${cy - s * 0.25}Z`} fill="#fffbe8" />;
      })}
    </g>
  );
};

/** Falling drops: sweat or tears. */
export const Sweat: React.FC<{ x: number; y: number; n?: number; spread?: number; size?: number }> = ({ x, y, n = 3, spread = 90, size = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame + i * 11) % 32) / 32;
        const dx = (i - (n - 1) / 2) * spread;
        return <path key={i} d={`M${x + dx},${y + t * 150 * size} q${-14 * size},${26 * size} 0,${36 * size} q${14 * size},${-10 * size} 0,${-36 * size}Z`} fill={C.water} stroke={C.ink} strokeWidth={3.5} opacity={1 - t} />;
      })}
    </g>
  );
};

/** One heart at the origin. `broken` draws the crack. */
export const Heart: React.FC<{ r?: number; broken?: boolean; color?: string }> = ({ r = 40, broken, color = "#ff6a8a" }) => (
  <g transform={`scale(${r / 40})`}>
    <path d="M0,34 C-76,-22 -42,-82 0,-42 C42,-82 76,-22 0,34Z" fill={color} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    {broken ? <path d="M2,-40 L-12,-14 L10,0 L-6,30" stroke={C.ink} strokeWidth={6} fill="none" strokeLinejoin="round" /> : null}
  </g>
);

/** Hearts drifting up from a point, from frame `at`. */
export const Hearts: React.FC<{ x: number; y: number; at?: number; n?: number; spread?: number; seed?: string }> = ({ x, y, at = 0, n = 4, spread = 160, seed = "ht" }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame - at + i * (36 / n)) % 36) / 36;
        const dx = (random(`${seed}${i}`) - 0.5) * spread + Math.sin(frame / 7 + i) * 14;
        return (
          <g key={i} transform={`translate(${x + dx},${y - t * 260})`} opacity={Math.min(1, t * 5) * (1 - t)}>
            <Heart r={22 + random(`${seed}r${i}`) * 20} />
          </g>
        );
      })}
    </g>
  );
};

/** Who is talking: a small name pill above the captions. Move `top` when it would cover a face. */
export const Speaker: React.FC<{ name: string; color: string; top?: number }> = ({ name, color, top = 1318 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center" }}>
      <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: C.ink, background: color, border: `5px solid ${C.ink}`, borderRadius: 12, padding: "4px 22px" }}>{name}</span>
    </div>
  </AbsoluteFill>
);
