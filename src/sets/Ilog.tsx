import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Set for the mindset race "Tawid-ilog": a river at night seen in CROSS-SECTION. The left bank is flat ground at
 * y = 0 for x < 0, the bed dips to a chest-deep channel with a boulder in it, and rises to the right bank at
 * x ≈ 950. The water surface sits at y = IL.WS; the water body is drawn translucent by <IlogFront> AFTER the
 * figures, so legs, stones and the boulder's foot show through it. Moonlight is the light (a shimmering column on
 * the water); on the far bank a kubo with a small lamp is the goal, and `gold` 0..1 flares it in the brand yellow.
 * Everything is in one world space (y down, bank top at 0); the episode moves a camera over it.
 */
export const IL = {
  WS: 30, // water surface
  boulder: 640, // x of the boulder in the channel
  boulderTop: -34, // y of its crown (above the surface)
  kubo: 1250, // x of the kubo on the far bank
  edgeL: 10, // where the water meets the left bank (g = WS)
  edgeR: 934, // where it meets the right bank
};
const ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const sstep = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };

/** The riverbed profile: knots (x, y) joined with smooth steps. Flat bank at 0 on both sides. */
const KNOTS: [number, number][] = [[-20, 0], [70, 64], [160, 118], [340, 172], [450, 280], [700, 280], [820, 172], [900, 86], [950, 0]];
export const bed = (x: number) => {
  if (x <= KNOTS[0][0] || x >= KNOTS[KNOTS.length - 1][0]) return 0;
  for (let i = 0; i < KNOTS.length - 1; i++) {
    const [x0, y0] = KNOTS[i];
    const [x1, y1] = KNOTS[i + 1];
    if (x >= x0 && x <= x1) return y0 + (y1 - y0) * sstep((x - x0) / (x1 - x0));
  }
  return 0;
};
/** Water depth under the surface at x (0 on the banks). */
export const depth = (x: number) => Math.max(0, bed(x) - IL.WS);

const profile = (g: (x: number) => number, x0: number, x1: number, step = 12) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += step) pts.push(`${x},${g(x)}`);
  return pts;
};

export const IlogDefs: React.FC = () => (
  <defs>
    <linearGradient id="ilSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#04060b" />
      <stop offset="0.55" stopColor="#0a0f1a" />
      <stop offset="1" stopColor="#151b2a" />
    </linearGradient>
    <radialGradient id="ilMoon">
      <stop offset="0" stopColor="#e3e9f4" stopOpacity={0.38} />
      <stop offset="1" stopColor="#e3e9f4" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ilWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4d93a8" stopOpacity={0.58} />
      <stop offset="0.3" stopColor="#2a6274" stopOpacity={0.62} />
      <stop offset="1" stopColor="#0d2a36" stopOpacity={0.8} />
    </linearGradient>
    <linearGradient id="ilColumn" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#dfe8f2" stopOpacity={0} />
      <stop offset="0.5" stopColor="#dfe8f2" stopOpacity={0.45} />
      <stop offset="1" stopColor="#dfe8f2" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="ilWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.45} />
      <stop offset="0.5" stopColor="#ffd98a" stopOpacity={0.12} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="ilGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.7} />
      <stop offset="0.4" stopColor={C.capYellow} stopOpacity={0.22} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ilGoldRay" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.38} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </linearGradient>
    <radialGradient id="ilMoonPool">
      <stop offset="0" stopColor="#c9d8e8" stopOpacity={0.16} />
      <stop offset="1" stopColor="#c9d8e8" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ilBankShade" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1f2430" />
      <stop offset="0.08" stopColor="#141821" />
      <stop offset="1" stopColor="#0b0d13" />
    </linearGradient>
  </defs>
);

/** Screen-space sky: gradient, stars, a full moon high right, the night going gold at the end. */
export const IlogSky: React.FC<{ gold?: number }> = ({ gold = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#ilSky)" />
    <g opacity={1 - 0.7 * gold}>
      {Array.from({ length: 80 }).map((_, i) => (
        <circle key={i} cx={random(`is${i}`) * 1080} cy={random(`iy${i}`) * 1000} r={1.1 + random(`ir${i}`) * 1.6} fill="#e9e4d4" opacity={0.18 + 0.4 * random(`io${i}`)} />
      ))}
      <circle cx={790} cy={470} r={260} fill="url(#ilMoon)" />
      <circle cx={790} cy={470} r={54} fill="#e9eef6" />
      <circle cx={772} cy={456} r={9} fill="#cfd6e2" opacity={0.7} />
      <circle cx={806} cy={486} r={6} fill="#cfd6e2" opacity={0.6} />
    </g>
    <rect x={-200} y={-200} width={1480} height={2320} fill={C.capYellow} opacity={0.08 * gold} />
  </g>
);

/** Far hills behind the river (draw inside a parallax group). */
export const IlogFar: React.FC<{ gold?: number }> = ({ gold = 0 }) => (
  <g>
    <polygon points="-5000,2400 -5000,-160 -3600,-420 -2200,-240 -900,-560 400,-300 1700,-640 3000,-360 4400,-700 6000,-300 8000,-200 8000,2400" fill="#0e121c" />
    <polygon points="-5000,2400 -5000,-160 -3600,-420 -2200,-240 -900,-560 400,-300 1700,-640 3000,-360 4400,-700 6000,-300 8000,-200 8000,2400" fill="#ffb347" opacity={0.1 * gold} />
    <polygon points="-5000,2400 -5000,40 -3800,-160 -2400,-40 -1200,-260 200,-80 1500,-340 2900,-120 4300,-380 5800,-60 8000,20 8000,2400" fill="#0a0d15" />
    {/* river mist above the far bank */}
    <rect x={-5000} y={-90} width={13000} height={200} fill="#1a2030" opacity={0.3} />
  </g>
);

const Damo: React.FC<{ x: number; y: number; h: number; seed: string; color?: string; w?: number }> = ({ x, y, h, seed, color = "#0b0e14", w = 3 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    {Array.from({ length: 6 }).map((_, i) => {
      const a = -0.8 + (i / 5) * 1.6 + (random(`${seed}a${i}`) - 0.5) * 0.3;
      const l = h * (0.6 + 0.4 * random(`${seed}l${i}`));
      return <path key={i} d={`M${x},${y} q${Math.sin(a) * l * 0.3},${-l * 0.6} ${Math.sin(a) * l},${-Math.cos(a) * l}`} />;
    })}
  </g>
);

/** A clump of bamboo: tall poles leaning the same way, with leaf tufts. Base at (x, y). */
const Kawayanan: React.FC<{ x: number; y: number; h?: number; lean?: number; n?: number; seed?: string }> = ({ x, y, h = 620, lean = 40, n = 7, seed = "kw" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const bx = x + (i - (n - 1) / 2) * 22 + (random(`${seed}x${i}`) - 0.5) * 10;
      const hh = h * (0.7 + 0.3 * random(`${seed}h${i}`));
      const tx = bx + lean * (0.7 + 0.6 * random(`${seed}l${i}`));
      return (
        <g key={i}>
          <path d={`M${bx},${y} Q${bx + lean * 0.2},${y - hh * 0.5} ${tx},${y - hh}`} stroke="#1a1f17" strokeWidth={9} fill="none" strokeLinecap="round" />
          {[0.25, 0.45, 0.65, 0.85].map((t) => {
            const px = bx + (tx - bx) * t * t;
            const py = y - hh * t;
            return <line key={t} x1={px - 7} y1={py} x2={px + 7} y2={py} stroke="#2a3024" strokeWidth={3} />;
          })}
          {[0.55, 0.75, 0.95].map((t) => {
            const px = bx + (tx - bx) * t * t;
            const py = y - hh * t;
            return (
              <g key={`lf${t}`} fill="#0d110e">
                <path d={`M${px},${py} q40,-30 90,-18 q-50,20 -90,18Z`} />
                <path d={`M${px},${py} q-30,-36 -70,-30 q40,24 70,30Z`} />
                <path d={`M${px},${py} q30,-50 60,-62 q-30,36 -60,62Z`} />
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/** A banana plant: a short trunk and five broad leaves. Base at (x, y). */
const Saging: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} fill="#0c110f" stroke="#1d241d" strokeWidth={2}>
    <path d="M-14,0 L14,0 L10,-150 L-10,-150Z" />
    {[[-1, -0.3], [1, -0.2], [-1, -0.8], [1, -0.7], [0.3, -1.3]].map(([k, a], i) => (
      <path key={i} d={`M0,-150 q${k * 90},${a * 60} ${k * 190},${a * 40 + 40} q${-k * 70},${-30} ${-k * 110},${-50} q${-k * 50},${-20} ${-k * 80},${10 - a * 40}Z`} />
    ))}
  </g>
);

/** The kubo on the far bank with the lamp under its eave: faint warm at `gold` 0, flaring brand yellow at 1. */
const KuboIlaw: React.FC<{ x: number; y: number; gold: number }> = ({ x, y, gold }) => {
  const lx = x + 150;
  const ly = y - 196;
  return (
    <g>
      <circle cx={lx} cy={ly + 40} r={300} fill="url(#ilWarm)" opacity={0.7 * (1 - gold)} />
      {gold > 0 ? (
        <g opacity={gold}>
          <ellipse cx={lx} cy={ly + 260} rx={760} ry={620} fill="url(#ilGold)" />
          <polygon points={`${lx - 22},${ly} ${lx + 22},${ly} ${lx + 640},${ly + 760} ${lx - 760},${ly + 760}`} fill="url(#ilGoldRay)" />
        </g>
      ) : null}
      {[x + 22, x + 150, x + 280].map((px) => <rect key={px} x={px - 8} y={y - 62} width={16} height={62} fill="#2a2119" {...ink} />)}
      <rect x={x} y={y - 78} width={304} height={16} fill="#3b2f23" {...ink} />
      <rect x={x + 14} y={y - 236} width={276} height={158} fill="#25201b" {...ink} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x + 14} y1={y - 236 + 28 * i + 22} x2={x + 290} y2={y - 236 + 28 * i + 22} stroke="#1a1612" strokeWidth={2} />)}
      <rect x={x + 44} y={y - 212} width={72} height={64} fill={gold > 0.5 ? "#ffd98a" : "#3a2e1c"} {...ink} />
      <rect x={x + 180} y={y - 222} width={66} height={144} fill="#120f0c" {...ink} />
      {/* nipa roof */}
      <path d={`M${x - 40},${y - 236} L${x + 86},${y - 356} L${x + 218},${y - 356} L${x + 344},${y - 236}Z`} fill="#3a2f22" {...ink} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={x - 20 + i * 24} y1={y - 254 - i * 24} x2={x + 324 - i * 24} y2={y - 254 - i * 24} stroke="#2a2118" strokeWidth={2} />)}
      {/* ladder */}
      <line x1={x + 150} y1={y - 78} x2={x + 118} y2={y} stroke="#3b2f23" strokeWidth={6} />
      <line x1={x + 178} y1={y - 78} x2={x + 146} y2={y} stroke="#3b2f23" strokeWidth={6} />
      {/* the lamp */}
      <line x1={lx} y1={y - 240} x2={lx} y2={ly - 12} stroke="#1a1612" strokeWidth={3} />
      <circle cx={lx} cy={ly} r={12} fill={gold > 0 ? C.capYellow : "#f0d9a0"} stroke={C.ink} strokeWidth={2.5} />
      <circle cx={lx} cy={ly} r={46} fill={gold > 0 ? "url(#ilGold)" : "url(#ilWarm)"} />
    </g>
  );
};

/** A small hand-painted sign on the left bank: TAWIRAN, with an arrow across. */
const Karatula: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 7} y={y - 150} width={14} height={150} fill="#3a3024" {...ink} />
    <g transform={`translate(${x},${y - 136}) rotate(-4)`}>
      <path d="M-104,-22 L84,-22 L112,0 L84,22 L-104,22Z" fill="#4a3b2c" {...ink} />
      <text x={-8} y={9} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} letterSpacing={3} fill="#d9d2bd">TAWIRAN</text>
    </g>
  </g>
);

const Bato: React.FC<{ x: number; y: number; r: number; seed: string; shade?: boolean }> = ({ x, y, r, seed, shade }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={r * (0.5 + 0.2 * random(`${seed}q`))} fill={shade ? "#1b1f27" : random(`${seed}c`) > 0.5 ? "#2a2e38" : "#333843"} {...ink} />
    <path d={`M${x - r * 0.5},${y - r * 0.2} q${r * 0.4},${-r * 0.3} ${r * 0.9},${-r * 0.05}`} stroke="#4a4f5c" strokeWidth={2} fill="none" strokeLinecap="round" opacity={shade ? 0.4 : 0.8} />
  </g>
);

/**
 * The river in world coordinates: both banks, the bed with its stones and weeds, the boulder, the kubo and the
 * plants. Children (the figures and their labels) are drawn after the bed and BEFORE the water (see IlogFront).
 */
export const Boulder: React.FC = () => (
  <g>
    <path d={`M${IL.boulder - 86},${bed(IL.boulder) + 10} Q${IL.boulder - 96},${IL.boulderTop + 70} ${IL.boulder - 44},${IL.boulderTop + 6} Q${IL.boulder + 4},${IL.boulderTop - 14} ${IL.boulder + 58},${IL.boulderTop + 14} Q${IL.boulder + 100},${IL.boulderTop + 90} ${IL.boulder + 84},${bed(IL.boulder) + 10}Z`} fill="#2f333d" {...ink} strokeWidth={4} />
    <path d={`M${IL.boulder - 40},${IL.boulderTop + 22} q34,-16 78,-2`} stroke="#4c515e" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

/** `boulder` false lets the episode draw <Boulder /> itself between two figures (one behind it, one clinging to it). */
export const Ilog: React.FC<{ gold?: number; boulder?: boolean; children?: React.ReactNode }> = ({ gold = 0, boulder = true, children }) => {
  const frame = useCurrentFrame();
  const X0 = -2400;
  const X1 = 4200;
  const prof = profile(bed, X0, X1);
  const ground = `M${prof.join(" L")} L${X1},3200 L${X0},3200Z`;
  return (
    <g>
      <IlogDefs />
      {/* the ground on both sides and the riverbed as one body */}
      <path d={ground} fill="url(#ilBankShade)" />
      <path d={ground} fill="#ffb347" opacity={0.08 * gold} />
      {/* moonlight on the crossing */}
      <ellipse cx={420} cy={-40} rx={1100} ry={520} fill="url(#ilMoonPool)" />
      {/* the topsoil band along the profile */}
      <path d={`M${prof.join(" L")}`} stroke="#262c38" strokeWidth={14} fill="none" strokeLinejoin="round" />
      <path d={`M${prof.join(" L")}`} stroke="#3a4150" strokeWidth={4} fill="none" strokeLinejoin="round" opacity={0.8} />
      {/* bank grass, left and right */}
      {Array.from({ length: 60 }).map((_, i) => {
        const x = -1500 + random(`lg${i}`) * 1480;
        return <Damo key={`l${i}`} x={x} y={-2} h={26 + random(`lh${i}`) * 44} seed={`l${i}`} />;
      })}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = 960 + random(`rg${i}`) * 1800;
        return <Damo key={`r${i}`} x={x} y={-2} h={26 + random(`rh${i}`) * 44} seed={`r${i}`} />;
      })}
      {/* stones on the banks */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = -1400 + random(`bs${i}`) * 1300;
        return <Bato key={`bs${i}`} x={x} y={-6} r={8 + random(`br${i}`) * 16} seed={`bs${i}`} />;
      })}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 980 + random(`cs${i}`) * 1200;
        return <Bato key={`cs${i}`} x={x} y={-6} r={8 + random(`cr${i}`) * 16} seed={`cs${i}`} />;
      })}
      {/* stones on the riverbed and weeds swaying in the current */}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = 20 + random(`ws${i}`) * 900;
        if (Math.abs(x - IL.boulder) < 100) return null;
        return <Bato key={`ws${i}`} x={x} y={bed(x) - 4} r={10 + random(`wr${i}`) * 22} seed={`ws${i}`} shade />;
      })}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = 40 + random(`wd${i}`) * 860;
        const sway = Math.sin(frame / 14 + i) * 6;
        const h = 40 + random(`wh${i}`) * 60;
        return (
          <g key={`wd${i}`} stroke="#1f3a3a" strokeWidth={3} fill="none" strokeLinecap="round">
            <path d={`M${x},${bed(x)} q${sway},${-h * 0.5} ${sway * 2},${-h}`} />
            <path d={`M${x + 8},${bed(x + 8)} q${sway + 6},${-h * 0.4} ${sway * 2 + 10},${-h * 0.8}`} />
          </g>
        );
      })}
      {boulder ? <Boulder /> : null}
      {/* left bank: bamboo, the sign */}
      <Kawayanan x={-820} y={0} />
      <Kawayanan x={-1180} y={0} h={520} lean={-30} n={5} seed="kw2" />
      <Karatula x={-720} y={0} />
      {/* right bank: banana plants, the kubo */}
      <Saging x={1120} y={0} s={0.95} />
      <KuboIlaw x={IL.kubo} y={0} gold={gold} />
      <Saging x={1600} y={0} s={1.1} flip />
      <Saging x={1700} y={0} s={0.8} />
      {children}
    </g>
  );
};

/** A waterline disturbance: where a figure meets the surface. `r` scales the foam; `splash` 0..1 throws drops. */
export interface Foam {
  x: number;
  r?: number;
  splash?: number;
}

/**
 * Drawn after the figures: the translucent water body, the surface line, the moon's column, drifting shimmer,
 * foam at every waterline, bubbles. `gold` warms the water with the lamp at the end.
 */
export const IlogFront: React.FC<{ foam?: Foam[]; gold?: number }> = ({ foam = [], gold = 0 }) => {
  const frame = useCurrentFrame();
  const WS = IL.WS;
  const top = profile((x) => WS + Math.sin(x / 38 + frame / 9) * 1.6 + Math.sin(x / 11 - frame / 6) * 0.8, IL.edgeL - 4, IL.edgeR + 4, 10);
  const bottom = profile((x) => bed(x) + 2, IL.edgeL - 4, IL.edgeR + 4, 10).reverse();
  const body = `M${top.join(" L")} L${bottom.join(" L")}Z`;
  return (
    <g>
      <path d={body} fill="url(#ilWater)" />
      <path d={body} fill={C.capYellow} opacity={0.14 * gold} />
      {/* the moon's column on the water */}
      <g opacity={0.9 - 0.5 * gold}>
        {Array.from({ length: 12 }).map((_, i) => {
          const y = WS + 10 + i * 20;
          const w = 190 - i * 9 + Math.sin(frame / 7 + i * 1.3) * 26;
          const cx = 300 + Math.sin(frame / 11 + i * 0.7) * 14;
          if (y > bed(cx) - 6) return null;
          return <rect key={i} x={cx - w / 2} y={y} width={w} height={6} fill="url(#ilColumn)" opacity={0.55 - i * 0.035} />;
        })}
      </g>
      {/* drifting shimmer on the surface */}
      {Array.from({ length: 34 }).map((_, i) => {
        const span = IL.edgeR - IL.edgeL;
        const x = IL.edgeL + ((random(`sh${i}`) * span + frame * (0.6 + random(`sv${i}`) * 0.9)) % span);
        const len = 18 + random(`sl${i}`) * 40;
        const o = 0.2 + 0.4 * Math.abs(Math.sin(frame / 13 + i));
        return <line key={i} x1={x} y1={WS + 6 + random(`sy${i}`) * 10} x2={x + len} y2={WS + 6 + random(`sy${i}`) * 10} stroke="#dfe8f2" strokeWidth={2} strokeLinecap="round" opacity={o} />;
      })}
      {/* the surface line */}
      <path d={`M${top.join(" L")}`} stroke="#c6d8e6" strokeWidth={3} fill="none" opacity={0.85} />
      <path d={`M${top.join(" L")}`} stroke={C.capYellow} strokeWidth={2.5} fill="none" opacity={0.6 * gold} />
      {/* foam and bubbles at each waterline */}
      {foam.map((fm, i) => {
        const r = fm.r ?? 1;
        const wob = Math.sin(frame / 3 + i * 2);
        return (
          <g key={i}>
            <ellipse cx={fm.x} cy={WS + 2} rx={(30 + 6 * wob) * r} ry={5 * r} fill="#eaf1f6" opacity={0.55} />
            <ellipse cx={fm.x + 18 * r} cy={WS + 1} rx={(16 - 4 * wob) * r} ry={3.5 * r} fill="#eaf1f6" opacity={0.4} />
            <ellipse cx={fm.x - 24 * r} cy={WS + 3} rx={12 * r} ry={3 * r} fill="#eaf1f6" opacity={0.35} />
            {[0, 1, 2].map((b) => {
              const t = ((frame * (0.9 + 0.3 * b) + b * 17 + i * 9) % 40) / 40;
              return <circle key={b} cx={fm.x + (b - 1) * 10 * r + Math.sin(frame / 5 + b) * 3} cy={WS + 70 * r * (1 - t) + 8} r={2 + b} fill="#dfe8f2" opacity={0.35 * (1 - t)} />;
            })}
            {fm.splash && fm.splash > 0 ? (
              <g opacity={fm.splash}>
                {Array.from({ length: 10 }).map((_, d) => {
                  const a = -0.3 - (d / 9) * 2.5;
                  const k = 1 - fm.splash!;
                  const L = (60 + random(`sp${d}`) * 70) * (0.4 + 0.6 * (1 - k) + k);
                  return <circle key={d} cx={fm.x + Math.cos(a) * L * (1 - k * 0.3)} cy={WS - Math.abs(Math.sin(a)) * L + k * k * 120} r={3 + random(`sr${d}`) * 4} fill="#eaf1f6" />;
                })}
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};
