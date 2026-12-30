import React from "react";
import { random } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Set for the mindset race "Karera sa Hagdan": a zigzag concrete barangay staircase cut into a hillside at night.
 * Six flights of eight steps climb between x 290 and 790, a landing with a cool lamp post at every turn, house and
 * coconut silhouettes on both sides, the street at the bottom and a lone unlit lamp on the top platform that turns
 * gold when the winner arrives. Everything is drawn in one tall world space (y from about -1000 at the top to 2600
 * below the street); the episode moves a camera over it. `pathAt(p)` turns a 1-D path position (horizontal px
 * walked, 0 at the first riser) into a world point, and `stairGait` walks a stick figure along it with planted feet.
 */
export const HG = {
  y0: 1700, // street level
  rise: 54,
  run: 62.5,
  steps: 8,
  flights: 6,
  flightW: 500,
  flightH: 432,
  land: 110,
  seg: 610, // path px per flight + landing
  xl: 330,
  xr: 830,
  total: 3660, // path position of the top platform stop
  top: 1700 - 6 * 432,
  lamp: { x: 150, h: 320 },
};
const ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
type P = [number, number];
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

export interface PathPt {
  x: number;
  y: number; // smooth ramp through the tread centres (for the hip)
  ground: number; // the tread top under this x (for a foot)
  d: 1 | -1; // facing along the path
  k: number; // flight index, -1 on the street
  u: number; // treads into the flight (>= steps on the landing)
  flat: boolean;
}

/** Path position -> world point. p < 0 is the street left of the first riser; p >= total is the top platform. */
export const pathAt = (p: number): PathPt => {
  const { y0, rise, run, steps, flights, flightW, seg, flightH, xl, xr } = HG;
  if (p < 0) return { x: xl + p, y: y0, ground: y0, d: 1, k: -1, u: -1, flat: true };
  const k = Math.min(flights - 1, Math.floor(p / seg));
  const q = Math.min(p - k * seg, seg);
  const d: 1 | -1 = k % 2 === 0 ? 1 : -1;
  const xs = d > 0 ? xl : xr;
  const yk = y0 - k * flightH;
  if (q < flightW) {
    const u = q / run;
    const s = Math.min(1, u / 0.5, (steps - u) / 0.5);
    return { x: xs + d * q, y: yk - rise * (u + 0.5 * s), ground: yk - rise * (Math.min(steps - 1, Math.floor(u)) + 1), d, k, u, flat: false };
  }
  const ql = q - flightW;
  const xe = xs + d * flightW;
  const yl = yk - flightH;
  if (k === flights - 1) return { x: xe + d * ql, y: yl, ground: yl, d, k, u: steps + ql / run, flat: true };
  const out = 55 - Math.abs(ql - 55);
  return { x: xe + d * out, y: yl, ground: yl, d: ql < 55 ? d : ((-d) as 1 | -1), k, u: steps + ql / run, flat: true };
};

/** Tread `i` (0-based) of flight `k`: its centre and the path position of that centre. */
export const treadAt = (k: number, i: number) => {
  const d: 1 | -1 = k % 2 === 0 ? 1 : -1;
  const xs = d > 0 ? HG.xl : HG.xr;
  return { k, i, d, x: xs + d * (i + 0.5) * HG.run, y: HG.y0 - k * HG.flightH - HG.rise * (i + 1), p: k * HG.seg + (i + 0.5) * HG.run };
};

/** The nearest tread at or after `p` that has at least `below` treads under it in the same flight (to sit on). */
export const snapSit = (p: number, below = 2) => {
  const pt = pathAt(Math.max(0, p));
  const k = Math.max(0, pt.k);
  const i = Math.max(below, Math.min(HG.steps - 1, Math.round(pt.u - 0.5)));
  return treadAt(k, i);
};

/**
 * Planted-foot gait along the stair path. `p0` is where the figure started, `p` where its hips are now. Each foot
 * plants every `stride` px (one tread at 62.5), swings with `lift`, and the hip rides a smooth ramp with a small bob.
 */
export const stairGait = (p0: number, p: number, { stride = 62.5, lift = 24, scale = 1, hipH = 236 } = {}) => {
  const S = stride * 2;
  const dd = Math.max(0, p - p0) / S;
  const foot = (phi: number): P => {
    const dp = dd + phi;
    const k = Math.floor(dp);
    const c = dp - k;
    const swing = c < 0.5 ? 0 : (c - 0.5) * 2;
    const e = swing * swing * (3 - 2 * swing);
    const a = pathAt(p0 + (k - phi + 0.25) * S);
    const b = pathAt(p0 + (k - phi + 1.25) * S);
    return [a.x + (b.x - a.x) * e, a.ground + (b.ground - a.ground) * e - Math.sin(Math.PI * swing) * lift * scale];
  };
  const here = pathAt(p);
  const bob = Math.abs(Math.sin(dd * Math.PI * 2)) * 7 * scale;
  return { hip: [here.x, here.y - hipH * scale + bob] as P, footF: foot(0), footB: foot(0.5), phase: dd, d: here.d, pt: here };
};

export const HagdanDefs: React.FC = () => (
  <defs>
    <linearGradient id="hgSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#04050a" />
      <stop offset="0.55" stopColor="#090b12" />
      <stop offset="1" stopColor="#141722" />
    </linearGradient>
    <radialGradient id="hgCool">
      <stop offset="0" stopColor="#c9d6e6" stopOpacity={0.42} />
      <stop offset="0.5" stopColor="#c9d6e6" stopOpacity={0.12} />
      <stop offset="1" stopColor="#c9d6e6" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="hgGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.6} />
      <stop offset="0.45" stopColor={C.capYellow} stopOpacity={0.18} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="hgGoldRay" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.35} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </linearGradient>
    <linearGradient id="hgGlow" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3a2a1a" stopOpacity={0} />
      <stop offset="1" stopColor="#3a2a1a" stopOpacity={0.5} />
    </linearGradient>
  </defs>
);

const Stars: React.FC = () => (
  <g>
    {Array.from({ length: 70 }).map((_, i) => (
      <circle key={i} cx={-200 + random(`hs${i}`) * 1480} cy={-1900 + random(`hy${i}`) * 2600} r={1.2 + random(`hr${i}`) * 1.5} fill="#e9e4d4" opacity={0.2 + 0.35 * random(`ho${i}`)} />
    ))}
  </g>
);

/** A coconut palm silhouette, trunk base at (x, y), `h` tall, leaning `lean` px at the top. */
const Niyog: React.FC<{ x: number; y: number; h: number; lean?: number; s?: number }> = ({ x, y, h, lean = 30, s = 1 }) => {
  const tx = x + lean;
  const ty = y - h;
  return (
    <g fill="#07080c">
      <path d={`M${x - 9 * s},${y} Q${x + lean * 0.4},${y - h * 0.55} ${tx - 5 * s},${ty} L${tx + 5 * s},${ty} Q${x + lean * 0.4 + 12 * s},${y - h * 0.55} ${x + 9 * s},${y}Z`} />
      {[-2.6, -1.9, -1.1, -0.4, 0.4, 1.1, 1.9, 2.6].map((a, i) => (
        <path key={i} d={`M${tx},${ty} q${Math.cos(a) * 60 * s},${-20 * s + Math.sin(a) * 40 * s} ${Math.cos(a) * 130 * s},${30 * s + Math.abs(Math.sin(a)) * 50 * s} q${-Math.cos(a) * 60 * s},${-30 * s} ${-Math.cos(a) * 130 * s},${-10 * s}Z`} />
      ))}
      <circle cx={tx - 8 * s} cy={ty + 10 * s} r={7 * s} />
      <circle cx={tx + 9 * s} cy={ty + 12 * s} r={7 * s} />
    </g>
  );
};

/** A small hillside house silhouette with one or two dim windows; `x` is the left edge, `y` the ground line. */
const Bahay: React.FC<{ x: number; y: number; w: number; h: number; lit?: boolean; seed: string }> = ({ x, y, w, h, lit, seed }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill="#0f1016" {...ink} strokeWidth={2.5} />
    <path d={`M${x - 10},${y - h} L${x + w * 0.55},${y - h - 40 - random(`${seed}r`) * 20} L${x + w + 10},${y - h}Z`} fill="#15161d" {...ink} strokeWidth={2.5} />
    <rect x={x + w * 0.2} y={y - h * 0.68} width={w * 0.2} height={h * 0.26} fill={lit ? "#6a5530" : "#232530"} />
    {w > 120 ? <rect x={x + w * 0.6} y={y - h * 0.68} width={w * 0.2} height={h * 0.26} fill="#232530" /> : null}
  </g>
);

/** One lamp post: base at (x, y), light `on` 0..1 cool, `gold` 0..1 turns it the brand yellow with a wide pool. */
const Poste: React.FC<{ x: number; y: number; h?: number; on?: number; gold?: number; arm?: 1 | -1 }> = ({ x, y, h = 300, on = 1, gold = 0, arm = 1 }) => {
  const hx = x + arm * 46;
  const hy = y - h + 10;
  const head = gold > 0 ? C.capYellow : on > 0 ? "#dfe6ee" : "#2a2c33";
  return (
    <g>
      {on > 0 && gold <= 0 ? <ellipse cx={hx} cy={hy + 300} rx={330} ry={520} fill="url(#hgCool)" opacity={on} /> : null}
      {gold > 0 ? (
        <g opacity={gold}>
          <ellipse cx={hx} cy={hy + 320} rx={560} ry={760} fill="url(#hgGold)" />
          <polygon points={`${hx - 20},${hy} ${hx + 20},${hy} ${hx + 520},${hy + 900} ${hx - 560},${hy + 900}`} fill="url(#hgGoldRay)" />
        </g>
      ) : null}
      <rect x={x - 7} y={y - h} width={14} height={h} fill="#2b2c34" {...ink} strokeWidth={2.5} />
      <rect x={x - 18} y={y - 22} width={36} height={22} rx={3} fill="#33343d" {...ink} strokeWidth={2.5} />
      <path d={`M${x},${y - h + 6} Q${x + arm * 30},${y - h - 14} ${hx},${hy - 6}`} stroke="#2b2c34" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M${hx - 26},${hy - 6} L${hx + 26},${hy - 6} L${hx + 18},${hy + 14} L${hx - 18},${hy + 14}Z`} fill="#3b3d47" {...ink} strokeWidth={2.5} />
      <ellipse cx={hx} cy={hy + 14} rx={16} ry={6} fill={head} />
      {on > 0 || gold > 0 ? <circle cx={hx} cy={hy + 14} r={44} fill={gold > 0 ? "url(#hgGold)" : "url(#hgCool)"} /> : null}
    </g>
  );
};

/** One flight of steps with its stringer wall and railing. */
const Flight: React.FC<{ k: number }> = ({ k }) => {
  const { rise, run, steps, flightH, xl, xr, y0 } = HG;
  const d: 1 | -1 = k % 2 === 0 ? 1 : -1;
  const xs = d > 0 ? xl : xr;
  const yk = y0 - k * flightH;
  const pts: string[] = [`${xs},${yk}`];
  for (let i = 0; i < steps; i++) {
    const x0 = xs + d * i * run;
    pts.push(`${x0},${yk - rise * (i + 1)}`, `${x0 + d * run},${yk - rise * (i + 1)}`);
  }
  const xe = xs + d * steps * run;
  void xe;
  // the stringer: a band 56 px thick that follows the steps (the hill shows through under it)
  const body = `M${pts.join(" L")} L${[...pts].reverse().map((q) => { const [x, y] = q.split(","); return `${x},${Number(y) + 56}`; }).join(" L")}Z`;
  return (
    <g>
      {/* the solid mass under the steps */}
      <path d={body} fill="#20212a" {...ink} />
      {/* risers and treads */}
      {Array.from({ length: steps }).map((_, i) => {
        const x0 = xs + d * i * run;
        const yt = yk - rise * (i + 1);
        return (
          <g key={i}>
            <rect x={Math.min(x0, x0 + d * run)} y={yt} width={run} height={rise} fill="#1e1f26" />
            <rect x={Math.min(x0, x0 + d * run)} y={yt} width={run} height={12} fill="#4a4c57" />
            <line x1={x0} y1={yt} x2={x0 + d * run} y2={yt} stroke="#7b7e8c" strokeWidth={2.5} />
            <line x1={x0} y1={yt} x2={x0} y2={yt + rise} stroke="#0d0d11" strokeWidth={2} />
          </g>
        );
      })}
      {/* railing on the downhill side */}
      {Array.from({ length: steps / 2 + 1 }).map((_, j) => {
        const x = xs + d * (j * 2 * run + 10);
        const yt = yk - rise * Math.min(steps, j * 2) - (j === 0 ? 0 : 0);
        return <line key={j} x1={x} y1={yt} x2={x} y2={yt - 92} stroke="#3c3d46" strokeWidth={5} strokeLinecap="round" />;
      })}
      <line x1={xs + d * 10} y1={yk - 92} x2={xs + d * (steps * run + 10)} y2={yk - flightH - 92} stroke="#4a4b55" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** A landing platform after flight k (or the top platform when k is the last flight). */
const Landing: React.FC<{ k: number }> = ({ k }) => {
  const { flightH, flightW, land, xl, xr, y0, flights } = HG;
  const d: 1 | -1 = k % 2 === 0 ? 1 : -1;
  const xs = d > 0 ? xl : xr;
  const xe = xs + d * flightW;
  const y = y0 - (k + 1) * flightH;
  const w = k === flights - 1 ? 240 : land;
  const x0 = d > 0 ? xe : xe - w;
  return (
    <g>
      <rect x={x0} y={y} width={w} height={70} fill="#20212a" {...ink} />
      <rect x={x0} y={y} width={w} height={12} fill="#4a4c57" />
      <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke="#7b7e8c" strokeWidth={2.5} />
      {/* low parapet on the outer edge */}
      <rect x={d > 0 ? x0 + w - 12 : x0} y={y - 40} width={12} height={40} fill="#2a2b33" {...ink} strokeWidth={2.5} />
    </g>
  );
};

/**
 * The whole hillside in world coordinates. `gold` 0..1 lights the top lamp in brand yellow (everything else stays
 * cool). Children (the figures, labels) are drawn on top of the stairs and under nothing.
 */
export const Hagdan: React.FC<{ gold?: number; children?: React.ReactNode }> = ({ gold = 0, children }) => {
  const { y0, flights, flightH, xl, xr, top, lamp } = HG;
  return (
    <g>
      <HagdanDefs />
      <rect x={-600} y={-2800} width={2280} height={5600} fill="url(#hgSky)" />
      <Stars />
      {/* far ridge and the hill the stairs are cut into */}
      <polygon points={`-600,2000 -600,-300 200,-1150 760,-1400 1500,-900 1700,2000`} fill="#0b0c12" />
      <polygon points={`-600,2600 -600,300 60,-500 580,-1250 1040,-700 1700,100 1700,2600`} fill="#111219" />
      <rect x={-600} y={y0} width={2280} height={1400} fill="#15161b" />
      <line x1={-600} y1={y0} x2={1700} y2={y0} stroke="#4e505a" strokeWidth={2} />
      <rect x={-600} y={y0 + 60} width={2280} height={14} fill="#0c0c10" />
      {/* a faint town glow at the bottom right */}
      <rect x={300} y={y0 - 600} width={1400} height={600} fill="url(#hgGlow)" opacity={0.6} />
      {/* trees and houses on both slopes */}
      <Niyog x={60} y={y0 - 20} h={420} lean={-40} s={1.1} />
      <Niyog x={1030} y={y0 - 140} h={380} lean={50} />
      <Niyog x={-10} y={y0 - 1000} h={360} lean={-30} s={0.9} />
      <Niyog x={1050} y={y0 - 1700} h={340} lean={40} s={0.9} />
      <Niyog x={1000} y={y0 - 2550} h={300} lean={30} s={0.8} />
      <Bahay x={-80} y={y0 - 432} w={170} h={120} lit seed="b1" />
      <Bahay x={965} y={y0 - 864} w={150} h={110} seed="b2" />
      <Bahay x={-30} y={y0 - 1296} w={130} h={100} lit seed="b3" />
      <Bahay x={975} y={y0 - 1728 - 20} w={160} h={120} seed="b4" />
      <Bahay x={-70} y={y0 - 2160} w={150} h={110} seed="b5" />
      <Bahay x={970} y={y0 - 2592 + 60} w={120} h={90} lit seed="b6" />
      <Bahay x={430} y={top + 2} w={120} h={110} seed="b7" />
      <Bahay x={610} y={top - 30} w={150} h={120} lit seed="b8" />
      {/* the staircase */}
      {Array.from({ length: flights }).map((_, k) => (
        <g key={k}>
          <Flight k={k} />
          <Landing k={k} />
        </g>
      ))}
      {/* lamp posts at the turns: cool; the top one is dark until the winner arrives */}
      {Array.from({ length: flights - 1 }).map((_, k) => {
        const d = k % 2 === 0 ? 1 : -1;
        return <Poste key={k} x={d > 0 ? xr + 92 : xl - 92} y={y0 - (k + 1) * flightH} arm={d > 0 ? -1 : 1} on={0.85} />;
      })}
      <Poste x={lamp.x} y={top} h={lamp.h} on={0} gold={gold} arm={1} />
      {/* the street lamp at the bottom */}
      <Poste x={xl - 230} y={y0} h={320} on={0.8} arm={1} />
      {children}
    </g>
  );
};

/** The obstacle that stopped a runner, in the same small mono type as the name labels, centred above the head. */
export const Hadlang: React.FC<{ x: number; y: number; text: string; on?: number }> = ({ x, y, text, on = 1 }) => (
  <g opacity={clamp01(on)} transform={`translate(0,${(1 - clamp01(on)) * 14})`}>
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} letterSpacing={6} fill="#b9b4a6">{text}</text>
    <line x1={x} y1={y + 16} x2={x} y2={y + 42} stroke="#8d887a" strokeWidth={3} strokeLinecap="round" />
  </g>
);
