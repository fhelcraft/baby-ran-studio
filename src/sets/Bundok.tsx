import React from "react";
import { random } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Set for the mindset race "Karera sa Bundok": a mountain seen in profile at night. The trail rises from a jump-off
 * hut at the bottom left (x < 0, y = 0) to a summit cross at the top right, through a steep first ascent, a dark
 * forest band, a fork with a hand-painted SHORTCUT sign (the side path climbs back up-left into the trees and ends
 * in talahib), and a rope section. Everything is drawn in one world space (y up is negative); the episode moves a
 * camera over it. The geometry comes from `makeBundok(marks)`, so the places where the runners stop are the places
 * the set draws. `gold` 0..1 is the sunrise behind the summit.
 */
export interface BundokMarks {
  rock: number; // x of the boulder on the first ascent
  forestFrom: number;
  forestTo: number;
  fork: number; // x of the SHORTCUT sign
  summit: number; // x where the summit flat begins
}
export interface BundokGeo {
  m: BundokMarks;
  ground: (x: number) => number;
  branchGround: (x: number) => number; // the shortcut, valid for x in [fork - BRANCH, fork]
  branchEnd: number; // x where the shortcut dies in the talahib
  slope: (x: number) => number; // dy/dx (negative going up)
  summitTop: number; // y of the summit flat
}
export const BRANCH = 240;
export const BOULDER = { rx: 66, ry: 42, top: 68 }; // the rock Tol sits on: its top is `top` above the trail
const ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

/** Rounded ramp: 0 for u < -w, u for u > w, a quadratic blend between (C1 corners on the profile). */
const R = (u: number, w = 60) => (u <= -w ? 0 : u >= w ? u : ((u + w) * (u + w)) / (4 * w));

export const makeBundok = (m: BundokMarks): BundokGeo => {
  const steepEnd = Math.min(m.rock + 180, m.forestFrom - 80);
  const ropeEnd = Math.min(m.fork + 340, m.summit - 40);
  // slope of each segment, starting at these x knots (flat before 0, flat on the summit, down the far side)
  const knots: [number, number][] = [
    [0, -0.72],
    [steepEnd, -0.32],
    [m.forestTo, -0.42],
    [m.fork, -0.64],
    [ropeEnd, -0.46],
    [m.summit, 0],
    [m.summit + 420, 0.85],
  ];
  const ground = (x: number) => {
    let y = 0;
    let prev = 0;
    for (const [k, s] of knots) {
      y += (s - prev) * R(x - k);
      prev = s;
    }
    return y;
  };
  const slope = (x: number) => (ground(x + 1) - ground(x - 1)) / 2;
  const yFork = ground(m.fork);
  const branchGround = (x: number) => {
    const u = Math.max(0, Math.min(BRANCH, m.fork - x));
    return yFork - (1.3 * R(u, 30) - 1.0 * R(u - 160, 30));
  };
  return { m, ground, branchGround, branchEnd: m.fork - BRANCH, slope, summitTop: ground(m.summit + 200) };
};

const profile = (g: (x: number) => number, x0: number, x1: number, step = 24) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += step) pts.push(`${x},${g(x)}`);
  return pts;
};

export const BundokDefs: React.FC = () => (
  <defs>
    <linearGradient id="bkSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#04050a" />
      <stop offset="0.5" stopColor="#0a0d16" />
      <stop offset="1" stopColor="#171b27" />
    </linearGradient>
    <radialGradient id="bkDawn" cx="0.78" cy="0.6" r="0.75">
      <stop offset="0" stopColor="#ffd27a" stopOpacity={0.95} />
      <stop offset="0.25" stopColor="#f08a3a" stopOpacity={0.6} />
      <stop offset="0.6" stopColor="#5a3550" stopOpacity={0.35} />
      <stop offset="1" stopColor="#171b27" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="bkWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
      <stop offset="0.5" stopColor="#ffd98a" stopOpacity={0.14} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="bkMoon">
      <stop offset="0" stopColor="#dfe6f2" stopOpacity={0.35} />
      <stop offset="1" stopColor="#dfe6f2" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="bkSun">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.75} />
      <stop offset="0.4" stopColor={C.capYellow} stopOpacity={0.22} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="bkRay" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.35} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </linearGradient>
    <radialGradient id="bkCone">
      <stop offset="0" stopColor="#fff6dc" stopOpacity={0.5} />
      <stop offset="0.55" stopColor="#fff6dc" stopOpacity={0.14} />
      <stop offset="1" stopColor="#fff6dc" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Screen-space sky: gradient, stars, the moon as the clock (`moonT` 0..1 crosses the frame), the dawn at `gold`. */
export const BundokSky: React.FC<{ gold?: number; moonT?: number }> = ({ gold = 0, moonT = 0 }) => {
  const mx = 150 + 780 * moonT;
  const my = 640 - 110 * Math.sin(Math.PI * moonT);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="url(#bkSky)" />
      <g opacity={1 - gold}>
        {Array.from({ length: 90 }).map((_, i) => (
          <circle key={i} cx={random(`bs${i}`) * 1080} cy={random(`by${i}`) * 1300} r={1.1 + random(`br${i}`) * 1.6} fill="#e9e4d4" opacity={0.18 + 0.4 * random(`bo${i}`)} />
        ))}
        <circle cx={mx} cy={my} r={210} fill="url(#bkMoon)" />
        <circle cx={mx} cy={my} r={46} fill="#e6ebf3" />
        <circle cx={mx - 22} cy={my - 10} r={42} fill="#0a0d16" />
      </g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="url(#bkDawn)" opacity={gold} />
    </g>
  );
};

/** Far ridges (draw inside a parallax group). Two silhouettes, lighter behind. */
export const BundokFar: React.FC<{ gold?: number }> = ({ gold = 0 }) => (
  <g>
    <polygon points="-4000,2400 -4000,-120 -2800,-520 -1600,-260 -400,-760 900,-380 2200,-900 3400,-460 4800,-1000 6200,-520 8000,-300 8000,2400" fill="#111520" />
    <polygon points="-4000,2400 -4000,-120 -2800,-520 -1600,-260 -400,-760 900,-380 2200,-900 3400,-460 4800,-1000 6200,-520 8000,-300 8000,2400" fill="#ffb347" opacity={0.12 * gold} />
    <polygon points="-4000,2400 -4000,200 -3000,-200 -1800,80 -600,-360 600,-40 1800,-500 3000,-120 4400,-640 5800,-200 8000,60 8000,2400" fill="#0c0f17" />
    {/* a mist band in the valley */}
    <rect x={-4000} y={-60} width={12000} height={300} fill="#1a1f2c" opacity={0.35} />
  </g>
);

const Talahib: React.FC<{ x: number; y: number; h: number; seed: string; color?: string; w?: number }> = ({ x, y, h, seed, color = "#0b0c11", w = 3 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    {Array.from({ length: 7 }).map((_, i) => {
      const a = -0.9 + (i / 6) * 1.8 + (random(`${seed}a${i}`) - 0.5) * 0.3;
      const l = h * (0.6 + 0.4 * random(`${seed}l${i}`));
      return <path key={i} d={`M${x},${y} q${Math.sin(a) * l * 0.3},${-l * 0.6} ${Math.sin(a) * l},${-Math.cos(a) * l}`} />;
    })}
  </g>
);

const Puno: React.FC<{ x: number; y: number; h: number; seed: string; front?: boolean }> = ({ x, y, h, seed }) => {
  const w = 12 + random(`${seed}w`) * 14;
  const lean = (random(`${seed}n`) - 0.5) * 40;
  return (
    <g>
      <path d={`M${x - w / 2},${y + 10} L${x - w / 3 + lean},${y - h} L${x + w / 3 + lean},${y - h} L${x + w / 2},${y + 10}Z`} fill="#0a0b10" />
      <path d={`M${x + lean},${y - h * 0.7} l${30 + random(`${seed}b1`) * 40},${-50}`} stroke="#0a0b10" strokeWidth={6} strokeLinecap="round" />
      <path d={`M${x + lean},${y - h * 0.55} l${-(30 + random(`${seed}b2`) * 40)},${-40}`} stroke="#0a0b10" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={x + lean} cy={y - h - 20} rx={90 + random(`${seed}c`) * 60} ry={60 + random(`${seed}d`) * 40} fill="#07080d" />
      <ellipse cx={x + lean + 50} cy={y - h + 30} rx={70 + random(`${seed}e`) * 40} ry={45 + random(`${seed}f`) * 30} fill="#07080d" />
      <ellipse cx={x + lean - 55} cy={y - h + 40} rx={60 + random(`${seed}g`) * 40} ry={40 + random(`${seed}h`) * 25} fill="#07080d" />
    </g>
  );
};

const Kubo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <circle cx={x + 150} cy={y - 150} r={320} fill="url(#bkWarm)" />
    {/* stilts, floor, walls */}
    {[x + 20, x + 150, x + 290].map((px) => <rect key={px} x={px - 8} y={y - 60} width={16} height={60} fill="#2a2119" {...ink} />)}
    <rect x={x} y={y - 76} width={320} height={16} fill="#3b2f23" {...ink} />
    <rect x={x + 16} y={y - 236} width={288} height={160} fill="#25201b" {...ink} />
    {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x + 16} y1={y - 236 + 26 * i + 20} x2={x + 304} y2={y - 236 + 26 * i + 20} stroke="#1a1612" strokeWidth={2} />)}
    <rect x={x + 190} y={y - 220} width={70} height={144} fill="#120f0c" {...ink} />
    <rect x={x + 50} y={y - 210} width={70} height={60} fill="#3a2e1c" {...ink} />
    {/* nipa roof */}
    <path d={`M${x - 40},${y - 236} L${x + 90},${y - 360} L${x + 230},${y - 360} L${x + 360},${y - 236}Z`} fill="#3a2f22" {...ink} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={x - 20 + i * 24} y1={y - 254 - i * 24} x2={x + 340 - i * 24} y2={y - 254 - i * 24} stroke="#2a2118" strokeWidth={2} />)}
    {/* bulb under the eave */}
    <line x1={x + 150} y1={y - 240} x2={x + 150} y2={y - 200} stroke="#1a1612" strokeWidth={3} />
    <circle cx={x + 150} cy={y - 190} r={11} fill="#ffe7a8" stroke={C.ink} strokeWidth={2.5} />
    <circle cx={x + 150} cy={y - 190} r={40} fill="url(#bkWarm)" />
    {/* bench */}
    <rect x={x + 360} y={y - 50} width={120} height={12} fill="#3b2f23" {...ink} />
    <rect x={x + 372} y={y - 38} width={10} height={38} fill="#2a2119" />
    <rect x={x + 458} y={y - 38} width={10} height={38} fill="#2a2119" />
  </g>
);

const Karatula: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 8} y={y - 170} width={16} height={170} fill="#3a3024" {...ink} />
    <g transform={`translate(${x},${y - 150}) rotate(-3)`}>
      <path d="M-120,-22 L80,-22 L80,22 L-120,22 L-146,0Z" fill="#4a3b2c" {...ink} />
      <text x={-20} y={9} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} letterSpacing={3} fill="#d9d2bd">JUMP-OFF</text>
    </g>
    <g transform={`translate(${x},${y - 96}) rotate(2)`}>
      <path d="M-80,-22 L120,-22 L146,0 L120,22 L-80,22Z" fill="#4a3b2c" {...ink} />
      <text x={20} y={9} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} letterSpacing={3} fill="#d9d2bd">TUKTOK</text>
    </g>
  </g>
);

/** The SHORTCUT sign: a plywood board on a crooked post, the arrow pointing up the side path. */
const Shortcut: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 7} y={y - 150} width={14} height={150} fill="#3a3024" {...ink} transform={`rotate(-6 ${x} ${y})`} />
    <g transform={`translate(${x - 6},${y - 150}) rotate(-28)`}>
      <path d="M-120,-26 L96,-26 L130,0 L96,26 L-120,26Z" fill="#4a3b2c" {...ink} />
      <text x={-6} y={11} textAnchor="middle" fontFamily={FONT.hand} fontSize={30} fill="#e2d9c3">SHORTCUT</text>
    </g>
  </g>
);

const Lubid: React.FC<{ g: BundokGeo; from: number; to: number }> = ({ g, from, to }) => {
  const xs: number[] = [];
  for (let x = from; x <= to; x += 110) xs.push(x);
  const top = (x: number) => g.ground(x) - 128;
  return (
    <g>
      {xs.map((x) => <rect key={x} x={x - 7} y={top(x)} width={14} height={128} fill="#3a3024" {...ink} />)}
      <path d={xs.slice(1).map((x, i) => `M${xs[i]},${top(xs[i]) + 8} Q${(xs[i] + x) / 2},${(top(xs[i]) + top(x)) / 2 + 26} ${x},${top(x) + 8}`).join(" ")} stroke="#8a7a5c" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Krus: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x} cy={y + 2} rx={60} ry={14} fill="#20222b" {...ink} />
    <rect x={x - 9} y={y - 270} width={18} height={270} fill="#d9d6c8" {...ink} />
    <rect x={x - 76} y={y - 212} width={152} height={18} fill="#d9d6c8" {...ink} />
  </g>
);

const Cairn: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="#2b2e38" {...ink}>
    <ellipse cx={x} cy={y - 14} rx={46} ry={16} />
    <ellipse cx={x - 4} cy={y - 40} rx={34} ry={14} />
    <ellipse cx={x + 3} cy={y - 62} rx={24} ry={11} />
    <ellipse cx={x} cy={y - 78} rx={14} ry={8} />
  </g>
);

/**
 * The mountain in world coordinates. Children (the figures and their labels) are drawn on the trail; the forest's
 * shade and the front talahib at the shortcut's end are drawn by <BundokFront> after them. `sun` places the sunrise.
 */
export const Bundok: React.FC<{ g: BundokGeo; gold?: number; sun?: [number, number]; children?: React.ReactNode }> = ({ g, gold = 0, sun, children }) => {
  const { m, ground } = g;
  const X0 = -1600;
  const X1 = m.summit + 3200;
  const prof = profile(ground, X0, X1);
  const body = `M${prof.join(" L")} L${X1},3200 L${X0},3200Z`;
  const band = `M${prof.join(" L")} L${[...prof].reverse().map((q) => { const [x, y] = q.split(","); return `${x},${Number(y) + 76}`; }).join(" L")}Z`;
  const trail = `M${profile(ground, -760, m.summit + 380, 16).map((q) => { const [x, y] = q.split(","); return `${x},${Number(y) + 3}`; }).join(" L")}`;
  const branch = `M${profile(g.branchGround, g.branchEnd, m.fork, 12).join(" L")}`;
  const sunAt = sun ?? [m.summit + 560, ground(m.summit) - 120];
  const sunY = sunAt[1] + (1 - gold) * 260;
  return (
    <g>
      <BundokDefs />
      {/* the sun, rising from behind the far shoulder of the mountain */}
      {gold > 0 ? (
        <g opacity={gold}>
          <circle cx={sunAt[0]} cy={sunY} r={900} fill="url(#bkSun)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <polygon key={i} points={`${sunAt[0]},${sunY} ${sunAt[0] + 1800},${sunY - 170} ${sunAt[0] + 1800},${sunY + 170}`} fill="url(#bkRay)" opacity={0.35} transform={`rotate(${-150 + i * 22} ${sunAt[0]} ${sunY})`} />
          ))}
          <circle cx={sunAt[0]} cy={sunY} r={110} fill="#ffd98a" />
        </g>
      ) : null}
      {/* the mountain */}
      <path d={body} fill="#141720" />
      <path d={band} fill="#1d202a" />
      <path d={body} fill="#ffb347" opacity={0.1 * gold} />
      {/* rim light on the profile at dawn */}
      <path d={`M${prof.join(" L")}`} stroke={C.capYellow} strokeWidth={5} fill="none" opacity={0.7 * gold} strokeLinejoin="round" />
      {/* grass and rocks on the slope, behind the trail */}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = -700 + random(`tg${i}`) * (m.summit + 900);
        const y = ground(x) - 4 - random(`th${i}`) * 50;
        return <Talahib key={`t${i}`} x={x} y={y} h={30 + random(`tl${i}`) * 50} seed={`t${i}`} />;
      })}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = -600 + random(`rg${i}`) * (m.summit + 700);
        if (Math.abs(x - m.rock) < 120 || Math.abs(x - m.fork) < 80) return null;
        const r = 10 + random(`rr${i}`) * 24;
        return <ellipse key={`r${i}`} cx={x} cy={ground(x) - r * 0.4 - random(`rd${i}`) * 60} rx={r} ry={r * 0.62} fill={random(`rc${i}`) > 0.5 ? "#272a33" : "#2f333d"} {...ink} />;
      })}
      {/* the trail: a worn dirt ribbon */}
      <path d={trail} stroke="#2b2d36" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={trail} stroke="#3c3e49" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={trail} stroke="#555866" strokeWidth={3} fill="none" strokeLinejoin="round" strokeDasharray="40 70" opacity={0.6} />
      {/* the shortcut: fainter, steeper, into the trees */}
      <path d={branch} stroke="#30323c" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="22 14" />
      {/* jump-off */}
      <Kubo x={-900} y={0} />
      <Karatula x={-430} y={0} />
      {/* the boulder on the first ascent */}
      <ellipse cx={m.rock} cy={ground(m.rock) - BOULDER.top + BOULDER.ry} rx={BOULDER.rx} ry={BOULDER.ry} fill="#2f323c" {...ink} />
      <path d={`M${m.rock - 40},${ground(m.rock) - BOULDER.top + 14} q30,-14 70,-4`} stroke="#4a4e5a" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* forest */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = m.forestFrom - 60 + ((m.forestTo - m.forestFrom + 120) * (i + random(`px${i}`) * 0.8)) / 16;
        return <Puno key={`p${i}`} x={x} y={ground(x) - 16 - random(`py${i}`) * 90} h={380 + random(`ph${i}`) * 260} seed={`p${i}`} />;
      })}
      {/* the thicket where the shortcut dies */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = g.branchEnd - 70 + random(`bx${i}`) * 200;
        return <Talahib key={`b${i}`} x={x} y={g.branchGround(x) - 6} h={110 + random(`bh${i}`) * 90} seed={`b${i}`} w={4} />;
      })}
      <path d={`M${g.branchEnd - 140},${g.branchGround(g.branchEnd) + 60} L${g.branchEnd - 90},${g.branchGround(g.branchEnd) - 300} L${g.branchEnd - 10},${g.branchGround(g.branchEnd) - 330} L${g.branchEnd + 30},${g.branchGround(g.branchEnd) - 120} L${g.branchEnd + 20},${g.branchGround(g.branchEnd) + 40}Z`} fill="#0f1119" {...ink} />
      <Shortcut x={m.fork + 36} y={ground(m.fork + 36) - 10} />
      <Lubid g={g} from={m.fork + 110} to={Math.min(m.fork + 440, m.summit - 60)} />
      {/* summit */}
      <Cairn x={m.summit + 120} y={ground(m.summit + 120)} />
      <Krus x={m.summit + 320} y={ground(m.summit + 320)} />
      {children}
    </g>
  );
};

/** Drawn after the figures: the forest's shade and the front grass that half hides whoever stands in the thicket. */
export const BundokFront: React.FC<{ g: BundokGeo; gold?: number }> = ({ g, gold = 0 }) => {
  const { m, ground } = g;
  const y0 = ground(m.forestTo) - 900;
  const y1 = ground(m.forestFrom) + 300;
  return (
    <g>
      <defs>
        <linearGradient id="bkShade" gradientUnits="userSpaceOnUse" x1={m.forestFrom - 160} x2={m.forestTo + 160} y1={0} y2={0}>
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="0.18" stopColor="#000" stopOpacity={0.5} />
          <stop offset="0.82" stopColor="#000" stopOpacity={0.5} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={m.forestFrom - 160} y={y0} width={m.forestTo - m.forestFrom + 320} height={y1 - y0} fill="url(#bkShade)" opacity={1 - 0.8 * gold} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = g.branchEnd - 50 + random(`fx${i}`) * 150;
        return <Talahib key={`f${i}`} x={x} y={g.branchGround(x) + 4} h={70 + random(`fh${i}`) * 60} seed={`f${i}`} color="#07080c" w={4} />;
      })}
    </g>
  );
};

/** A flashlight in a hand at `h`, lighting along `angle` (radians, 0 = right, + = down). `on` 0..1. */
export const Ilaw: React.FC<{ id: string; h: [number, number]; angle: number; on?: number; len?: number; k?: number }> = ({ id, h, angle, on = 1, len = 420, k = 1 }) => {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const L = len * k;
  const w = 130 * k;
  const far: [number, number] = [h[0] + dx * L, h[1] + dy * L];
  return (
    <g>
      <g transform={`translate(${h[0]},${h[1]}) rotate(${(angle * 180) / Math.PI})`}>
        <rect x={-10 * k} y={-7 * k} width={34 * k} height={14 * k} rx={4 * k} fill="#2b2c34" stroke={C.ink} strokeWidth={2.5} />
        <rect x={20 * k} y={-9 * k} width={8 * k} height={18 * k} rx={2 * k} fill={on > 0 ? "#fff6dc" : "#3a3b44"} stroke={C.ink} strokeWidth={2} />
      </g>
      {on > 0 ? (
        <g opacity={clamp01(on)} style={{ mixBlendMode: "screen" }}>
          <defs>
            <radialGradient id={`cone-${id}`} gradientUnits="userSpaceOnUse" cx={h[0]} cy={h[1]} r={L}>
              <stop offset="0" stopColor="#fff6dc" stopOpacity={0.55} />
              <stop offset="0.5" stopColor="#fff6dc" stopOpacity={0.16} />
              <stop offset="1" stopColor="#fff6dc" stopOpacity={0} />
            </radialGradient>
          </defs>
          <polygon points={`${h[0] + dx * 24 * k},${h[1] + dy * 24 * k} ${far[0] - dy * w},${far[1] + dx * w} ${far[0] + dy * w},${far[1] - dx * w}`} fill={`url(#cone-${id})`} />
        </g>
      ) : null}
    </g>
  );
};
