import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Stick, STAND, type Look, type Pose, type Reach } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for "Aswang na Puyat" (ep asw): the yero roof at night, the kitchen sink at 3 AM, the dining corner (lit and
 * in a brownout), the back yard with the bike on hollow blocks and the neighbour's aircon, the side yard with the
 * ten-foot hamster wheel, the whole barangay seen from above, and the electric post with its meter. Plus the
 * aswang himself (grey-green, stringy hair, red eyes with puyat eye bags, fur that grows) and his props.
 * Same flat ink style as Pagpag.tsx and Punso.tsx.
 */
export const AS = {
  floor: PF.floor,
  ridge: 1290, // roof ridge (characters stand on it)
  counter: 1350, // kitchen counter top
  table: 1330, // dining table top
  seatHip: 1426, // hip of a figure seated on a monobloc
  wheel: { cx: 540, cy: PF.floor - 515, r: 500 },
  bike: 470, // crank x of the bike in the yard
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
type P = [number, number];

export const ASDefs: React.FC = () => (
  <defs>
    <radialGradient id="asMoon">
      <stop offset="0" stopColor="#dfe9f2" stopOpacity={0.5} />
      <stop offset="1" stopColor="#dfe9f2" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="asCool">
      <stop offset="0" stopColor="#9fc0e0" stopOpacity={0.35} />
      <stop offset="1" stopColor="#9fc0e0" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="asEye">
      <stop offset="0" stopColor="#ff3b2f" stopOpacity={0.85} />
      <stop offset="1" stopColor="#ff3b2f" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="asBulb">
      <stop offset="0" stopColor="#fff1b8" stopOpacity={0.75} />
      <stop offset="0.4" stopColor="#ffd98a" stopOpacity={0.3} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="asYero" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5a6168" />
      <stop offset="1" stopColor="#262a2f" />
    </linearGradient>
  </defs>
);

const Sky: React.FC<{ seed: string; moon?: P; moonR?: number }> = ({ seed, moon, moonR = 90 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 34 }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * 900} r={1.4 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.35 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
      {moon ? (
        <g>
          <circle cx={moon[0]} cy={moon[1]} r={moonR * 4} fill="url(#asMoon)" />
          <circle cx={moon[0]} cy={moon[1]} r={moonR} fill="#efe9d2" {...ink} strokeWidth={3} />
          <circle cx={moon[0] - moonR * 0.3} cy={moon[1] - moonR * 0.2} r={moonR * 0.18} fill="#d9d1b4" />
          <circle cx={moon[0] + moonR * 0.35} cy={moon[1] + moonR * 0.25} r={moonR * 0.12} fill="#d9d1b4" />
          <path d={`M${moon[0] - moonR * 2.2},${moon[1] + moonR * 0.5} q${moonR * 1.2},${-moonR * 0.4} ${moonR * 2.4},0 q${moonR},${-moonR * 0.3} ${moonR * 2},0`} fill="none" stroke="#3a3346" strokeWidth={moonR * 0.28} strokeLinecap="round" opacity={0.8} />
        </g>
      ) : null}
    </g>
  );
};

/** Hollow block, base-left (x, y = bottom). */
const Block: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 130, h = 80 }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill="#7d7a72" {...ink} strokeWidth={4} />
    <rect x={x + w * 0.14} y={y - h * 0.72} width={w * 0.28} height={h * 0.44} fill="#3a3834" />
    <rect x={x + w * 0.58} y={y - h * 0.72} width={w * 0.28} height={h * 0.44} fill="#3a3834" />
  </g>
);

/** A bare bulb hanging from a wire at (x, y); `on` 0..1. */
export const Bumbilya: React.FC<{ x: number; y: number; on: number; wire?: number; r?: number }> = ({ x, y, on, wire = 120, r = 1 }) => (
  <g>
    <line x1={x} y1={y - wire} x2={x} y2={y - 22 * r} stroke={C.ink} strokeWidth={5} />
    {on > 0 ? <circle cx={x} cy={y + 20} r={520 * r} fill="url(#asBulb)" opacity={on} /> : null}
    <rect x={x - 12 * r} y={y - 30 * r} width={24 * r} height={20 * r} fill="#6a6a6a" {...ink} strokeWidth={3} />
    <ellipse cx={x} cy={y + 8 * r} rx={24 * r} ry={28 * r} fill={on > 0.5 ? "#fff6cf" : "#5e5a50"} {...ink} strokeWidth={3.5} />
    {on > 0.5 ? <path d={`M${x - 8 * r},${y + 12 * r} q8,-14 16,0`} stroke="#e2a748" strokeWidth={3} fill="none" /> : null}
  </g>
);

// ---------------------------------------------------------------------------------------------- the aswang
/** The aswang's look: tattered dark clothes, grey-green skin. Drawn through `Aswang`, which adds the rest. */
export const ASWANG: Look = { body: "#3b3442", skin: "#a3ad97" };

/**
 * The aswang: a stick figure with stringy black hair, red glowing eyes with dark puyat bags under them, two fangs,
 * and fur that grows (`fur` 0..1: spikes along the back and pointed ears). `yawn` 0..1 opens a huge mouth.
 * Pass `hip` whenever the legs are bent or seated; the overlays are placed from the hip and the pose.
 */
export const Aswang: React.FC<{
  x: number; floor: number; hip?: P; scale?: number; facing?: 1 | -1; pose?: Pose; reach?: Reach; holdF?: React.ReactNode; holdB?: React.ReactNode;
  lookAt?: number; brows?: number; eyesClosed?: boolean; fur?: number; yawn?: number; glow?: number; hideLegs?: boolean; bags?: number;
}> = ({ x, floor, hip, scale = 1, facing = 1, pose = STAND, reach, holdF, holdB, lookAt = 0.5, brows, eyesClosed, fur = 0, yawn = 0, glow = 0.6, hideLegs, bags = 1 }) => {
  const frame = useCurrentFrame();
  const s = scale;
  const f = facing;
  const hipW: P = hip ?? [x, floor - 253 * s];
  const lean = pose.lean;
  const tilt = pose.headTilt ?? 0;
  const neck: P = [hipW[0] + Math.sin(lean) * 190 * f * s, hipW[1] - Math.cos(lean) * 190 * s];
  const head: P = [neck[0] + Math.sin(lean + tilt) * 86 * f * s, neck[1] - Math.cos(lean + tilt) * 86 * s];
  const r = 68 * s;
  const eyeDX = lookAt * 0.22 * r * f;
  const ang = ((lean + tilt) * 180) / Math.PI * f;
  // stringy hair hanging behind the head
  const strands = 9;
  const hairBack = (
    <g transform={`rotate(${ang} ${head[0]} ${head[1]})`}>
      <path
        d={`M${head[0] - r * 1.05},${head[1] - r * 0.2} Q${head[0] - r * 1.25},${head[1] + r * 1.1} ${head[0] - r * 1.1},${head[1] + r * 1.9} ${Array.from({ length: strands }).map((_, i) => {
          const t = (i + 1) / strands;
          const xx = head[0] - r * 1.1 + t * r * 2.2;
          const yy = head[1] + r * (1.9 - 0.5 * Math.abs(Math.sin(i * 1.7))) + 6 * Math.sin(frame / 9 + i);
          return `L${xx - r * 0.12},${yy - r * 0.35} L${xx},${yy}`;
        }).join(" ")} Q${head[0] + r * 1.25},${head[1] + r * 1.1} ${head[0] + r * 1.05},${head[1] - r * 0.2}Z`}
        fill="#16121a" stroke={C.ink} strokeWidth={4 * s} strokeLinejoin="round"
      />
    </g>
  );
  // fur spikes along the back of the torso, from hip to neck
  const furSpikes = fur > 0.02 ? (() => {
    const n = 7;
    const dx = neck[0] - hipW[0];
    const dy = neck[1] - hipW[1];
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // back side = perpendicular pointing away from the facing
    const px = -uy * -f;
    const py = ux * -f;
    const pts: string[] = [];
    for (let i = 0; i <= n * 2; i++) {
      const t = i / (n * 2);
      const out = i % 2 === 1 ? (16 + 34 * fur) * s : 8 * s;
      pts.push(`${hipW[0] + ux * len * t * 1.02 + px * out},${hipW[1] + uy * len * t * 1.02 + py * out}`);
    }
    return <polygon points={`${hipW[0]},${hipW[1]} ${pts.join(" ")} ${neck[0]},${neck[1]}`} fill="#2a2230" stroke={C.ink} strokeWidth={4 * s} strokeLinejoin="round" opacity={Math.min(1, fur * 1.5)} />;
  })() : null;
  return (
    <g>
      {glow > 0 && !eyesClosed ? <circle cx={head[0] + eyeDX} cy={head[1]} r={r * 2.4} fill="url(#asEye)" opacity={glow * 0.5} /> : null}
      {hairBack}
      {furSpikes}
      <Stick x={x} floor={floor} hip={hip} scale={s} facing={f} look={ASWANG} pose={pose} reach={reach} holdF={holdF} holdB={holdB} lookAt={lookAt} brows={brows} eyesClosed={eyesClosed} hideLegs={hideLegs} />
      <g transform={`rotate(${ang} ${head[0]} ${head[1]})`}>
        {/* pointed ears as the fur grows */}
        {fur > 0.02 ? [-1, 1].map((k) => (
          <path key={k} d={`M${head[0] + k * r * 0.45},${head[1] - r * 0.78} L${head[0] + k * r * (0.62 + 0.15 * fur)},${head[1] - r * (0.95 + 0.75 * fur)} L${head[0] + k * r * 0.88},${head[1] - r * 0.5}Z`} fill="#2a2230" stroke={C.ink} strokeWidth={4.5 * s} strokeLinejoin="round" />
        )) : null}
        {/* messy fringe */}
        <path
          d={`M${head[0] - r * 1.02},${head[1] - r * 0.05} A${r * 1.03},${r * 1.03} 0 0 1 ${head[0] + r * 1.02},${head[1] - r * 0.05} L${head[0] + r * 0.8},${head[1] - r * 0.3} L${head[0] + r * 0.62},${head[1] - r * 0.05} L${head[0] + r * 0.42},${head[1] - r * 0.42} L${head[0] + r * 0.15},${head[1] - r * 0.22} L${head[0] - r * 0.1},${head[1] - r * 0.48} L${head[0] - r * 0.38},${head[1] - r * 0.2} L${head[0] - r * 0.62},${head[1] - r * 0.44} L${head[0] - r * 0.8},${head[1] - r * 0.1}Z`}
          fill="#16121a" stroke={C.ink} strokeWidth={4 * s} strokeLinejoin="round"
        />
        {/* puyat eye bags */}
        {bags > 0 ? [-1, 1].map((k) => (
          <path key={`bg${k}`} d={`M${head[0] + eyeDX + k * r * 0.24 - r * 0.17},${head[1] + r * 0.2} q${r * 0.17},${r * 0.16} ${r * 0.34},0`} stroke="#4a2f52" strokeWidth={5 * s} fill="none" strokeLinecap="round" opacity={bags} />
        )) : null}
        {/* red eyes */}
        {!eyesClosed ? [-1, 1].map((k) => (
          <g key={`e${k}`}>
            <circle cx={head[0] + eyeDX + k * r * 0.24} cy={head[1] + r * 0.02} r={r * 0.16} fill="#f4e9d8" stroke={C.ink} strokeWidth={3.5 * s} />
            <circle cx={head[0] + eyeDX * 1.3 + k * r * 0.24} cy={head[1] + r * 0.02} r={r * 0.09} fill="#e0261b" />
          </g>
        )) : null}
        {/* mouth: fangs, or the yawn */}
        {yawn > 0.05 ? (
          <g>
            <ellipse cx={head[0] + eyeDX * 0.6} cy={head[1] + r * 0.5} rx={r * (0.16 + 0.2 * yawn)} ry={r * (0.08 + 0.36 * yawn)} fill="#3a0f14" stroke={C.ink} strokeWidth={4 * s} />
            {[-1, 1].map((k) => <path key={`y${k}`} d={`M${head[0] + eyeDX * 0.6 + k * r * 0.14 * (0.6 + yawn) - 5 * s},${head[1] + r * (0.5 - 0.3 * yawn)} l${5 * s},${14 * s} l${5 * s},${-14 * s}Z`} fill="#f4f1e6" />)}
          </g>
        ) : (
          <g>
            <path d={`M${head[0] + eyeDX * 0.6 - r * 0.2},${head[1] + r * 0.44} q${r * 0.2},${r * 0.08} ${r * 0.4},0`} stroke={C.ink} strokeWidth={4 * s} fill="none" strokeLinecap="round" />
            {[-1, 1].map((k) => <path key={`f${k}`} d={`M${head[0] + eyeDX * 0.6 + k * r * 0.12 - 5 * s},${head[1] + r * 0.46} l${5 * s},${15 * s} l${5 * s},${-15 * s}Z`} fill="#f4f1e6" stroke={C.ink} strokeWidth={2 * s} />)}
          </g>
        )}
      </g>
    </g>
  );
};

/** Head centre of the aswang for a given hip and pose (for props that touch the face). */
export const aswangHead = (hip: P, pose: Pose, facing: 1 | -1, s = 1): P => {
  const lean = pose.lean;
  const tilt = pose.headTilt ?? 0;
  const nx = hip[0] + Math.sin(lean) * 190 * facing * s;
  const ny = hip[1] - Math.cos(lean) * 190 * s;
  return [nx + Math.sin(lean + tilt) * 86 * facing * s, ny - Math.cos(lean + tilt) * 86 * s];
};

// ---------------------------------------------------------------------------------------------- props
/** A white plate seen from the side, centre at (0,0). `rice` 0..1 is the mound; `shine` 0..1 a glint. */
export const PlatoKanin: React.FC<{ rice?: number; shine?: number; s?: number }> = ({ rice = 0, shine = 0, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={6} rx={78} ry={16} fill="#00000055" />
    <path d="M-80,-6 Q0,22 80,-6 L66,6 Q0,26 -66,6Z" fill="#e8e4d8" {...ink} strokeWidth={3.5} />
    <ellipse cx={0} cy={-6} rx={80} ry={14} fill="#f6f3ea" {...ink} strokeWidth={3.5} />
    {rice > 0.02 ? (
      <path d={`M-52,-8 Q-50,${-8 - 60 * rice} 0,${-10 - 66 * rice} Q50,${-8 - 60 * rice} 52,-8Z`} fill="#fbfaf4" {...ink} strokeWidth={3.5} />
    ) : null}
    {rice > 0.02 ? [[-20, -30], [8, -48], [26, -24], [-6, -20]].map(([a, b], i) => <ellipse key={i} cx={a} cy={-8 + (b + 8) * rice} rx={5} ry={3} fill="#e2ddcf" />) : null}
    {shine > 0 ? (
      <g opacity={shine}>
        <path d="M30,-12 l6,-22 l6,22 l22,6 l-22,6 l-6,22 l-6,-22 l-22,-6Z" fill="#fffbe8" transform="translate(4,-14) scale(0.8)" />
      </g>
    ) : null}
  </g>
);

/** A rice cooker held in the arms, centre at (0,0). */
export const RiceCooker: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-30} width={92} height={62} rx={18} fill="#f1ede2" {...ink} strokeWidth={3.5} />
    <path d="M-44,-28 Q0,-62 44,-28Z" fill="#d9d4c4" {...ink} strokeWidth={3.5} />
    <rect x={-14} y={-56} width={28} height={10} rx={4} fill="#6b6b6b" {...ink} strokeWidth={2.5} />
    <rect x={-20} y={2} width={40} height={14} rx={4} fill="#3a3a3a" />
    <circle cx={10} cy={9} r={4} fill="#ff5a3a" />
    <path d="M46,0 q30,10 26,40" stroke="#222" strokeWidth={5} fill="none" />
  </g>
);

/** A sheet of paper that says RESUME, centre (0,0). */
export const Resume: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-8)`}>
    <rect x={-44} y={-58} width={88} height={116} fill="#f4f1e6" {...ink} strokeWidth={3.5} />
    <text x={0} y={-30} textAnchor="middle" fontFamily={FONT.title} fontSize={22} fill={C.ink}>RESUME</text>
    <circle cx={-22} cy={-2} r={12} fill="#c9c3b0" />
    {[8, 22, 36].map((y) => <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke="#9a9484" strokeWidth={4} />)}
  </g>
);

/** A 3-in-1 coffee sachet, centre (0,0). */
export const Sachet: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <path d="M-30,-44 L30,-44 L30,44 L-30,44Z" fill="#8a3b22" {...ink} strokeWidth={3.5} />
    <path d="M-30,-44 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none" stroke={C.ink} strokeWidth={3} />
    <text x={0} y={-8} textAnchor="middle" fontFamily={FONT.title} fontSize={22} fill="#f2d9a0">3in1</text>
    <ellipse cx={0} cy={20} rx={16} ry={10} fill="#5a2a18" />
  </g>
);

/** A kaldero seen from the side with a scrub sponge state, centre (0,0). `clean` 0..1 adds the shine. */
export const KalderoMakintab: React.FC<{ clean?: number; s?: number }> = ({ clean = 1, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-62} y={-40} width={124} height={74} rx={12} fill={clean > 0.5 ? "#c3cace" : "#6e6a60"} {...ink} strokeWidth={3.5} />
    <rect x={-70} y={-50} width={140} height={16} rx={7} fill={clean > 0.5 ? "#dde3e6" : "#8a857a"} {...ink} strokeWidth={3.5} />
    <rect x={-88} y={-24} width={26} height={13} rx={5} fill="#2a2a2a" {...ink} strokeWidth={2.5} />
    <rect x={62} y={-24} width={26} height={13} rx={5} fill="#2a2a2a" {...ink} strokeWidth={2.5} />
    {clean > 0.5 ? <path d="M-40,-30 L-30,24" stroke="#ffffff" strokeWidth={8} opacity={0.6} strokeLinecap="round" /> : null}
  </g>
);

// ---------------------------------------------------------------------------------------------- the bike
/** Anchors of the bike on hollow blocks with its crank at (x, floor - 215). */
export const bikeAt = (x: number, floor = AS.floor) => ({
  seat: [x - 82, floor - 452] as P,
  bar: [x + 182, floor - 506] as P,
  crank: [x, floor - 215] as P,
  rear: [x - 232, floor - 200] as P,
  front: [x + 250, floor - 200] as P,
  pedal: (a: number, side: 1 | -1 = 1): P => [x + 64 * Math.cos(a + (side === 1 ? 0 : Math.PI)), floor - 215 + 64 * Math.sin(a + (side === 1 ? 0 : Math.PI))],
});

/**
 * An old bicycle with no wheels, its forks resting on hollow blocks. `crank` is the pedal angle; `broken` 0..1 snaps
 * the frame in the middle (the back half sags back, the front half drops forward). `alternator` draws the jeep
 * alternator on the back fork, belt-driven from the rear sprocket.
 */
export const Bisikleta: React.FC<{ x: number; floor?: number; crank?: number; broken?: number; alternator?: boolean; behindRider?: boolean }> = ({ x, floor = AS.floor, crank = 0, broken = 0, alternator = false }) => {
  const b = bikeAt(x, floor);
  const frameC = "#3f6f8a";
  const tube = (a: P, c: P, w = 16, col = frameC) => (
    <g>
      <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke={C.ink} strokeWidth={w + 8} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke={col} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  const seatTop: P = [x - 70, floor - 420];
  const headTop: P = [x + 196, floor - 440];
  const headBot: P = [x + 212, floor - 372];
  const mid: P = [x + 100, floor - 330];
  const rot = (deg: number, o: P) => `rotate(${deg} ${o[0]} ${o[1]})`;
  return (
    <g>
      {/* hollow blocks under the forks */}
      <Block x={b.rear[0] - 65} y={floor} />
      <Block x={b.rear[0] - 58} y={floor - 80} w={116} h={70} />
      <Block x={b.front[0] - 65} y={floor} />
      <Block x={b.front[0] - 58} y={floor - 80} w={116} h={70} />
      {/* rear half */}
      <g transform={rot(-14 * broken, b.rear)}>
        {tube(b.crank, b.rear, 12)}
        {tube(seatTop, b.rear, 12)}
        {tube(b.crank, seatTop)}
        {tube(b.crank, broken > 0.05 ? [mid[0] - 30, mid[1] + 40] : mid)}
        {tube(seatTop, broken > 0.05 ? [x + 70, floor - 425] : headTop)}
        {/* chain: chainring to rear sprocket */}
        <path d={`M${b.crank[0]},${b.crank[1] - 42} L${b.rear[0]},${b.rear[1] - 16} M${b.crank[0]},${b.crank[1] + 42} L${b.rear[0]},${b.rear[1] + 16}`} stroke="#2a2a2a" strokeWidth={6} strokeDasharray="8 5" strokeDashoffset={-crank * 40} />
        <circle cx={b.rear[0]} cy={b.rear[1]} r={18} fill="#7a7f84" {...ink} strokeWidth={3.5} />
        <circle cx={b.crank[0]} cy={b.crank[1]} r={44} fill="none" stroke={C.ink} strokeWidth={14} />
        <circle cx={b.crank[0]} cy={b.crank[1]} r={44} fill="none" stroke="#9aa0a6" strokeWidth={8} strokeDasharray="10 6" strokeDashoffset={-crank * 40} />
        {/* saddle and post */}
        <line x1={seatTop[0]} y1={seatTop[1]} x2={b.seat[0] + 12} y2={b.seat[1] + 14} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${b.seat[0] - 56},${b.seat[1] + 6} Q${b.seat[0]},${b.seat[1] - 18} ${b.seat[0] + 50},${b.seat[1] + 2} L${b.seat[0] + 40},${b.seat[1] + 18} Q${b.seat[0]},${b.seat[1] + 22} ${b.seat[0] - 50},${b.seat[1] + 22}Z`} fill="#2a2522" {...ink} strokeWidth={4} />
        {alternator ? (
          <g>
            <line x1={b.rear[0]} y1={b.rear[1] - 18} x2={b.rear[0] - 58} y2={b.rear[1] - 118} stroke="#1a1a1a" strokeWidth={6} />
            <line x1={b.rear[0]} y1={b.rear[1] + 18} x2={b.rear[0] - 74} y2={b.rear[1] - 86} stroke="#1a1a1a" strokeWidth={6} />
            <circle cx={b.rear[0] - 66} cy={b.rear[1] - 104} r={52} fill="#8a8f93" {...ink} strokeWidth={4} />
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2 + crank * 2.2;
              return <line key={i} x1={b.rear[0] - 66 + Math.cos(a) * 18} y1={b.rear[1] - 104 + Math.sin(a) * 18} x2={b.rear[0] - 66 + Math.cos(a) * 44} y2={b.rear[1] - 104 + Math.sin(a) * 44} stroke="#4a4e52" strokeWidth={5} />;
            })}
            <circle cx={b.rear[0] - 66} cy={b.rear[1] - 104} r={14} fill="#c9a24a" {...ink} strokeWidth={3} />
          </g>
        ) : null}
      </g>
      {/* front half */}
      <g transform={rot(18 * broken, b.front)}>
        {broken > 0.05 ? tube([mid[0] + 20, mid[1] - 20], headBot) : null}
        {broken > 0.05 ? tube([x + 110, floor - 430], headTop) : null}
        {tube(headTop, headBot, 18, "#35607a")}
        {tube(headBot, b.front, 12)}
        <line x1={headTop[0]} y1={headTop[1]} x2={b.bar[0] - 10} y2={b.bar[1] + 14} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${b.bar[0] - 40},${b.bar[1] + 6} Q${b.bar[0]},${b.bar[1] - 14} ${b.bar[0] + 30},${b.bar[1] + 10}`} stroke={C.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={`M${b.bar[0] - 40},${b.bar[1] + 6} Q${b.bar[0]},${b.bar[1] - 14} ${b.bar[0] + 30},${b.bar[1] + 10}`} stroke="#b4bbc0" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={b.front[0]} cy={b.front[1]} r={10} fill="#7a7f84" {...ink} strokeWidth={3} />
        {/* old basket */}
        <path d={`M${headTop[0] + 14},${headTop[1] + 8} l70,-6 l-10,62 l-54,4Z`} fill="#8a6a3a" {...ink} strokeWidth={3.5} />
      </g>
      {/* pedals and crank arms */}
      {([1, -1] as const).map((side) => {
        const p = b.pedal(crank, side);
        return (
          <g key={side} opacity={side === -1 ? 0.75 : 1}>
            <line x1={b.crank[0]} y1={b.crank[1]} x2={p[0]} y2={p[1]} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
            <rect x={p[0] - 24} y={p[1] - 7} width={48} height={14} rx={4} fill="#3a3a3a" {...ink} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/** The ten-foot hamster wheel: double steel rim with rungs, spokes, hub, A-frame stand. `build` 0..1 draws it in. */
export const HamsterWheel: React.FC<{ angle?: number; build?: number; glow?: number }> = ({ angle = 0, build = 1, glow = 0 }) => {
  const { cx, cy, r } = AS.wheel;
  const floor = AS.floor;
  const circ = 2 * Math.PI * r;
  const rungs = 36;
  return (
    <g>
      {glow > 0 ? <circle cx={cx} cy={cy} r={r * 1.25} fill="url(#asBulb)" opacity={glow * 0.6} /> : null}
      {/* A-frame stand */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <line x1={cx} y1={cy} x2={cx + k * 330} y2={floor} stroke={C.ink} strokeWidth={30} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + k * 330} y2={floor} stroke="#6d5a3a" strokeWidth={20} strokeLinecap="round" />
        </g>
      ))}
      <line x1={cx - 220} y1={floor - 340} x2={cx + 220} y2={floor - 340} stroke={C.ink} strokeWidth={22} />
      <line x1={cx - 220} y1={floor - 340} x2={cx + 220} y2={floor - 340} stroke="#6d5a3a" strokeWidth={13} />
      <g transform={`rotate(${(angle * 180) / Math.PI} ${cx} ${cy})`}>
        {/* spokes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          const vis = build > i / 8 ? 1 : 0;
          return vis ? (
            <g key={i}>
              <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (r - 20)} y2={cy + Math.sin(a) * (r - 20)} stroke={C.ink} strokeWidth={18} />
              <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (r - 20)} y2={cy + Math.sin(a) * (r - 20)} stroke="#8f969b" strokeWidth={10} />
            </g>
          ) : null;
        })}
        {/* rungs between the rims */}
        {Array.from({ length: rungs }).map((_, i) => {
          const a = (i / rungs) * Math.PI * 2;
          if (build < i / rungs) return null;
          return <line key={i} x1={cx + Math.cos(a) * (r - 34)} y1={cy + Math.sin(a) * (r - 34)} x2={cx + Math.cos(a) * (r + 6)} y2={cy + Math.sin(a) * (r + 6)} stroke="#6f767b" strokeWidth={9} />;
        })}
        {/* rims */}
        {[r + 8, r - 36].map((rr, i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={rr} fill="none" stroke={C.ink} strokeWidth={24} strokeDasharray={`${circ * build} ${circ}`} />
            <circle cx={cx} cy={cy} r={rr} fill="none" stroke={i ? "#9aa1a6" : "#b9c0c4"} strokeWidth={14} strokeDasharray={`${circ * build} ${circ}`} />
          </g>
        ))}
        {/* weld beads */}
        {Array.from({ length: 4 }).map((_, i) => {
          const a = (i / 4) * Math.PI * 2 + 0.3;
          return build > (i + 0.5) / 4 ? <circle key={i} cx={cx + Math.cos(a) * (r - 14)} cy={cy + Math.sin(a) * (r - 14)} r={12} fill="#c9a24a" {...ink} strokeWidth={3} /> : null;
        })}
      </g>
      <circle cx={cx} cy={cy} r={44} fill="#5a6066" {...ink} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={16} fill="#c9a24a" {...ink} strokeWidth={3} />
    </g>
  );
};

/** Welding sparks spraying from (x, y) while `on`. */
export const WeldSparks: React.FC<{ x: number; y: number; on: boolean; seed?: string }> = ({ x, y, on, seed = "ws" }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <g>
      <circle cx={x} cy={y} r={90 + 20 * random(`${seed}g${frame}`)} fill="url(#asBulb)" opacity={0.9} />
      <circle cx={x} cy={y} r={14} fill="#ffffff" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = -Math.PI / 2 + (random(`${seed}a${i}${frame}`) - 0.5) * 2.6;
        const l = 40 + 120 * random(`${seed}l${i}${frame}`);
        const x2 = x + Math.cos(a) * l;
        const y2 = y + Math.sin(a) * l + l * 0.5;
        return <line key={i} x1={x + Math.cos(a) * l * 0.4} y1={y + Math.sin(a) * l * 0.4} x2={x2} y2={y2} stroke={i % 3 ? "#ffd27a" : "#fff6cf"} strokeWidth={4} strokeLinecap="round" />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------- sets
/**
 * The yero roof at night, seen from the ridge: neighbours' roofs and a water tank behind, a big moon, a TV antenna
 * and a lost tsinelas on the corrugated sheet. Characters stand on the ridge at AS.ridge. `scratch` 0..1 draws the
 * fresh claw marks on the yero to the right of `scratchX`.
 */
export const BubongYero: React.FC<{ children?: React.ReactNode; scratch?: number; scratchX?: number; moon?: boolean }> = ({ children, scratch = 0, scratchX = 640, moon = true }) => {
  const frame = useCurrentFrame();
  const R = AS.ridge;
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <Sky seed="by" moon={moon ? [790, 760] : undefined} moonR={100} />
      {/* neighbours' roofs */}
      {[[-40, 1080, 360, 1180], [300, 1010, 560, 1120], [600, 1060, 1120, 1150]].map(([x0, y0, x1, y1], i) => (
        <g key={i}>
          <path d={`M${x0},${R} L${x0},${y1} L${(x0 + x1) / 2},${y0} L${x1},${y1} L${x1},${R}Z`} fill={i % 2 ? "#1d1a24" : "#221e2a"} {...ink} strokeWidth={3.5} />
          <rect x={x0 + 60} y={y1 + 30} width={70} height={60} fill={i === 1 ? "#ffcf7a" : "#141118"} opacity={i === 1 ? 0.5 : 1} {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* water tank on stilts */}
      <g>
        <path d="M150,1080 L130,1200 M250,1080 L270,1200 M140,1140 L260,1140" stroke="#2c2a30" strokeWidth={10} />
        <rect x={130} y={960} width={140} height={130} rx={20} fill="#2f3f52" {...ink} />
        <ellipse cx={200} cy={962} rx={70} ry={16} fill="#3a4c62" {...ink} strokeWidth={3} />
      </g>
      {/* antenna on our ridge */}
      <g>
        <line x1={110} y1={R} x2={110} y2={R - 420} stroke={C.ink} strokeWidth={10} />
        <line x1={110} y1={R} x2={110} y2={R - 420} stroke="#9aa0a6" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={110 - 90 + i * 12} y1={R - 400 + i * 34} x2={110 + 90 - i * 12} y2={R - 400 + i * 34} stroke="#9aa0a6" strokeWidth={5} />)}
      </g>
      {/* our roof: corrugated yero falling away from the ridge */}
      <path d={`M-20,${R} L1100,${R} L1100,1920 L-20,1920Z`} fill="url(#asYero)" />
      {Array.from({ length: 24 }).map((_, i) => {
        const xt = -20 + i * 50;
        const xb = 540 + (xt - 540) * 1.6;
        return <line key={i} x1={xt} y1={R} x2={xb} y2={1920} stroke={i % 2 ? "#3a3f45" : "#6f777e"} strokeWidth={i % 2 ? 7 : 4} opacity={0.9} />;
      })}
      {/* moonlight sheen and rust */}
      <path d={`M560,${R + 10} L900,${R + 10} L1100,1920 L640,1920Z`} fill="#c9d8e6" opacity={0.07} />
      <ellipse cx={260} cy={1560} rx={90} ry={40} fill="#7a4a2a" opacity={0.45} />
      <ellipse cx={880} cy={1720} rx={120} ry={46} fill="#7a4a2a" opacity={0.35} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={40 + i * 110} cy={R + 70} r={5} fill="#c3cace" />)}
      {/* lost tsinelas */}
      <g transform={`translate(860,1520) rotate(24)`}>
        <ellipse cx={0} cy={0} rx={52} ry={20} fill="#2f6fb0" {...ink} strokeWidth={3.5} />
        <path d="M-10,-14 L14,0 L-10,14" stroke="#f4f1e6" strokeWidth={5} fill="none" />
      </g>
      {/* ridge cap */}
      <rect x={-20} y={R - 22} width={1120} height={32} fill="#6b737a" {...ink} />
      <line x1={-20} y1={R - 12} x2={1100} y2={R - 12} stroke="#8f989f" strokeWidth={4} />
      {/* claw marks */}
      {scratch > 0 ? [0, 1, 2].map((k) => {
        const len = 220 * scratch;
        return <path key={k} d={`M${scratchX + k * 26},${R + 30} l${len * 0.25},${len}`} stroke="#e8eef2" strokeWidth={5} strokeLinecap="round" opacity={0.85} />;
      }) : null}
      <rect x={0} y={0} width={1080} height={1920} fill="#0a0a14" opacity={0.04 * Math.sin(frame / 20)} />
      {children}
    </g>
  );
};

/**
 * The kitchen at 3 AM: tiled wall, a barred window above the sink with moonlight, a bare bulb, the wall clock at
 * three, the dish rack, and a counter with a stack of pots on the right. The doorway at the left opens on the dark
 * hall. `clean` = how many pots are already shining on the stack (0..5).
 */
export const Lababo: React.FC<{ children?: React.ReactNode; clean?: number; bulb?: number }> = ({ children, clean = 0, bulb = 1 }) => {
  const floor = AS.floor;
  const K = AS.counter;
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <rect width={1080} height={1920} fill="#23202a" />
      {/* tiles behind the counter */}
      <rect x={250} y={900} width={830} height={K - 900} fill="#55615c" />
      {Array.from({ length: 6 }).map((_, r) => <line key={`r${r}`} x1={250} y1={900 + r * 75} x2={1080} y2={900 + r * 75} stroke="#3f4a46" strokeWidth={4} />)}
      {Array.from({ length: 12 }).map((_, c) => <line key={`c${c}`} x1={250 + c * 75} y1={900} x2={250 + c * 75} y2={K} stroke="#3f4a46" strokeWidth={4} />)}
      {/* window over the sink, moonlight through the bars */}
      <rect x={580} y={520} width={320} height={330} fill="#1b2a3e" {...ink} strokeWidth={6} />
      <circle cx={820} cy={600} r={40} fill="#efe9d2" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={580 + 64 * (i + 0.5)} y1={520} x2={580 + 64 * (i + 0.5)} y2={850} stroke="#4a4e52" strokeWidth={8} />)}
      <rect x={566} y={846} width={348} height={22} fill="#6a5a48" {...ink} strokeWidth={3.5} />
      <path d={`M580,850 L900,850 L1000,${K} L520,${K}Z`} fill="#9fc0e0" opacity={0.1} />
      {/* doorway at the left */}
      <rect x={20} y={760} width={230} height={floor - 760} fill="#0b0a0e" {...ink} strokeWidth={6} />
      <rect x={6} y={744} width={258} height={24} fill="#4a3526" {...ink} strokeWidth={3.5} />
      {/* wall clock at three */}
      <g transform="translate(400,560)">
        <circle r={74} fill="#efe9d6" {...ink} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={Math.sin(a) * 58} y1={-Math.cos(a) * 58} x2={Math.sin(a) * 66} y2={-Math.cos(a) * 66} stroke={C.ink} strokeWidth={4} />;
        })}
        <line x1={0} y1={0} x2={38} y2={0} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-54} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        <circle r={6} fill={C.alertRed} />
      </g>
      {/* counter and cabinets */}
      <rect x={250} y={K} width={830} height={34} fill="#8a7a60" {...ink} />
      <rect x={250} y={K + 34} width={830} height={floor - K - 34} fill="#3a2a20" {...ink} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={270 + i * 200} y={K + 52} width={180} height={floor - K - 70} fill="#45322a" {...ink} strokeWidth={3.5} />
          <rect x={270 + i * 200 + (i % 2 ? 20 : 140)} y={K + 120} width={16} height={40} rx={6} fill="#b4bbc0" {...ink} strokeWidth={2.5} />
        </g>
      ))}
      {/* sink and faucet */}
      <path d={`M600,${K} L880,${K} L860,${K + 22} L620,${K + 22}Z`} fill="#4a5054" {...ink} strokeWidth={3.5} />
      <path d={`M740,${K} L740,${K - 120} Q740,${K - 150} 700,${K - 150} L680,${K - 150} L680,${K - 128}`} fill="none" stroke={C.ink} strokeWidth={20} strokeLinecap="round" />
      <path d={`M740,${K} L740,${K - 120} Q740,${K - 150} 700,${K - 150} L680,${K - 150} L680,${K - 128}`} fill="none" stroke="#b4bbc0" strokeWidth={11} strokeLinecap="round" />
      {/* dish rack with plates */}
      <rect x={300} y={K - 70} width={220} height={70} fill="none" stroke="#9aa0a6" strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={322 + i * 34} cy={K - 70} rx={12} ry={58} fill="#e9e5d8" {...ink} strokeWidth={3} />)}
      {/* stack of pots on the right: the clean ones shine */}
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(980,${K - 40 - i * 86})`}>
          <KalderoMakintab clean={i < clean ? 1 : 0} s={0.8} />
        </g>
      ))}
      {/* bulb */}
      <Bumbilya x={430} y={760} on={bulb} wire={760} r={1} />
      {/* floor */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#1e1a1a" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={floor} x2={i * 150 - 120} y2={1920} stroke="#2c2626" strokeWidth={4} />)}
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke={C.ink} strokeWidth={5} />
      {children}
    </g>
  );
};

/**
 * The dining corner: wainscot wall, a framed Last Supper over the table, a red-checked plastic tablecloth, a rice
 * cooker on the side cabinet, a window with a curtain on the right. `lit` 1 = the bulb over the table is on;
 * 0 = brownout, moonlight only through the window.
 */
export const HapagGabi: React.FC<{ children?: React.ReactNode; lit?: number }> = ({ children, lit = 1 }) => {
  const frame = useCurrentFrame();
  const floor = AS.floor;
  const T = AS.table;
  const dark = 1 - lit;
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <rect width={1080} height={1920} fill="#3a2b28" />
      <rect x={0} y={1180} width={1080} height={floor - 1180} fill="#4a3226" />
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="#2a1d18" strokeWidth={10} />
      {/* framed Last Supper */}
      <g transform="translate(540,760)">
        <rect x={-230} y={-90} width={460} height={180} fill="#6a4a22" {...ink} strokeWidth={6} />
        <rect x={-206} y={-68} width={412} height={136} fill="#5a4630" />
        <rect x={-190} y={14} width={380} height={30} fill="#3a2a1c" />
        {Array.from({ length: 13 }).map((_, i) => (
          <circle key={i} cx={-180 + i * 30} cy={-4 - (i === 6 ? 8 : 0)} r={11} fill="#c9a77a" opacity={0.9} />
        ))}
        <circle cx={0} cy={-12} r={20} fill="#f2d27a" opacity={0.5} />
      </g>
      {/* window with curtain, right */}
      <rect x={830} y={600} width={220} height={420} fill="#1b2a3e" {...ink} strokeWidth={6} />
      <circle cx={960} cy={700} r={34} fill="#efe9d2" />
      <path d="M830,600 Q880,800 850,1020 L830,1020Z" fill="#7a3b3b" {...ink} strokeWidth={3.5} />
      <path d="M1050,600 Q1000,800 1030,1020 L1050,1020Z" fill="#7a3b3b" {...ink} strokeWidth={3.5} />
      <path d={`M830,1020 L1050,1020 L760,${floor} L380,${floor}Z`} fill="#9fc0e0" opacity={0.06 + 0.1 * dark} />
      {/* side cabinet with rice cooker, left */}
      <rect x={40} y={1180} width={220} height={floor - 1180} fill="#5a3a26" {...ink} />
      <rect x={60} y={1210} width={180} height={150} fill="#4a2f20" {...ink} strokeWidth={3} />
      <g transform="translate(150,1132)"><RiceCooker s={1.2} /></g>
      {/* table with checked cloth */}
      <rect x={340} y={T + 30} width={20} height={floor - T - 30} fill="#5a3a26" {...ink} strokeWidth={3.5} />
      <rect x={720} y={T + 30} width={20} height={floor - T - 30} fill="#5a3a26" {...ink} strokeWidth={3.5} />
      <path d={`M300,${T} L780,${T} L790,${T + 70} L290,${T + 70}Z`} fill="#f2ece0" {...ink} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={300 + i * 40} y={T + 2} width={20} height={66} fill="#c23b30" opacity={0.75} />)}
      <line x1={295} y1={T + 35} x2={785} y2={T + 35} stroke="#c23b30" strokeWidth={14} opacity={0.5} />
      {/* bulb over the table */}
      <Bumbilya x={540} y={1000} on={lit * (0.95 + 0.05 * Math.sin(frame / 7))} wire={1000} />
      {/* floor */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#241a16" />
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke={C.ink} strokeWidth={5} />
      {/* brownout: the room goes dark except the window */}
      {dark > 0 ? <rect width={1080} height={1920} fill="#05060c" opacity={0.55 * dark} /> : null}
      {dark > 0 ? <ellipse cx={720} cy={floor - 200} rx={420} ry={520} fill="url(#asCool)" opacity={dark} /> : null}
      {children}
    </g>
  );
};

/**
 * The back yard at night: a hollow-block wall, an old jeep with its hood up (the alternator gone), two bike wheels
 * leaning on the wall, a clothesline, a bulb on a wire, and the neighbour's house on the right with a window aircon.
 * `bulb` 0..1, `ac` 0..1 (the aircon running), `cord` draws the orange extension cord from the bike to the aircon.
 */
export const Bakuran: React.FC<{ children?: React.ReactNode; bulb?: number; ac?: number; cord?: number }> = ({ children, bulb = 0, ac = 0, cord = 0 }) => {
  const frame = useCurrentFrame();
  const floor = AS.floor;
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <Sky seed="bk" moon={[200, 330]} moonR={60} />
      {/* back wall */}
      <rect x={0} y={1120} width={760} height={floor - 1120} fill="#5c5952" {...ink} />
      {Array.from({ length: 7 }).map((_, r) => <line key={r} x1={0} y1={1120 + r * 77} x2={760} y2={1120 + r * 77} stroke="#4a4740" strokeWidth={4} />)}
      {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => <line key={`${r}-${c}`} x1={(c + (r % 2) * 0.5) * 140} y1={1120 + r * 77} x2={(c + (r % 2) * 0.5) * 140} y2={1197 + r * 77} stroke="#4a4740" strokeWidth={3} />))}
      <rect x={0} y={1104} width={760} height={22} fill="#6d6a62" {...ink} strokeWidth={3.5} />
      {/* old jeep behind the wall, hood up */}
      <g>
        <rect x={20} y={930} width={330} height={190} fill="#7a2f2a" {...ink} />
        <path d="M30,930 L120,770 L340,800 L340,930Z" fill="#8a3a33" {...ink} />
        <rect x={60} y={980} width={250} height={110} fill="#2a2a2a" {...ink} strokeWidth={3.5} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={80 + i * 26} y1={985} x2={80 + i * 26} y2={1085} stroke="#c3cace" strokeWidth={5} />)}
        <circle cx={60} cy={1035} r={30} fill="#c9c3a0" {...ink} strokeWidth={4} />
        <path d="M200,930 q20,40 0,80 M240,930 q-20,50 10,90" stroke="#d3261f" strokeWidth={5} fill="none" />
        <rect x={140} y={760} width={70} height={30} fill="#c3cace" {...ink} strokeWidth={3} transform="rotate(8 175 775)" />
      </g>
      {/* the wheels that came off, leaning on the wall */}
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${120 + k * 60},${floor - 150}) rotate(${-10 + k * 6})`}>
          <circle r={150} fill="none" stroke={C.ink} strokeWidth={22} />
          <circle r={150} fill="none" stroke="#2a2a2a" strokeWidth={14} />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 12) * 6.283) * 140} y2={Math.sin((i / 12) * 6.283) * 140} stroke="#8f969b" strokeWidth={3} />)}
          <circle r={14} fill="#7a7f84" {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* clothesline */}
      <path d="M0,760 Q380,820 760,770" fill="none" stroke="#c9c3b0" strokeWidth={3} />
      <path d="M210,790 l70,0 l10,40 l-20,0 l0,90 l-50,0 l0,-90 l-20,0Z" fill="#e9e5d8" {...ink} strokeWidth={3} />
      <path d="M520,792 l90,-2 l-6,60 l-30,-26 l-28,28Z" fill="#4f6b8a" {...ink} strokeWidth={3} />
      {/* neighbour's house */}
      <rect x={760} y={820} width={360} height={floor - 820} fill="#3a3034" {...ink} />
      <path d="M730,830 L940,690 L1120,800 L1120,830Z" fill="#2c2228" {...ink} />
      <rect x={800} y={900} width={200} height={170} fill={ac > 0 ? "#ffd98a" : "#ffcf7a"} opacity={0.55} {...ink} strokeWidth={4} />
      <circle cx={900} cy={985} r={230} fill="url(#phWarm)" opacity={0.4} />
      {/* window aircon under the window */}
      <g transform={`translate(${ac > 0 ? Math.sin(frame * 2.5) * 1.6 : 0},0)`}>
        <rect x={820} y={1090} width={160} height={110} fill="#d9d4c4" {...ink} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={836} y1={1104 + i * 15} x2={944} y2={1104 + i * 15} stroke="#8a857a" strokeWidth={4} />)}
        <circle cx={962} cy={1110} r={7} fill={ac > 0 ? "#3ecf6e" : "#555"} />
        {ac > 0 ? [0, 1, 2].map((k) => <path key={k} d={`M${850 + k * 40},${1210} q${8 * Math.sin(frame / 3 + k)},20 0,40`} stroke="#bfe2ff" strokeWidth={4} fill="none" opacity={0.7} />) : null}
      </g>
      <rect x={1010} y={1300} width={70} height={floor - 1300} fill="#241c20" {...ink} strokeWidth={3.5} />
      {/* bulb on the wire */}
      <path d="M340,800 Q420,690 760,700" fill="none" stroke={C.ink} strokeWidth={4} />
      <Bumbilya x={480} y={790} on={bulb} wire={70} />
      {/* ground */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#2a2420" />
      <path d={`M120,${floor + 60} l80,30 l60,-10 M640,${floor + 120} l90,-20`} stroke="#1a1512" strokeWidth={5} fill="none" />
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke={C.ink} strokeWidth={5} />
      {/* extension cord over to the aircon */}
      {cord > 0 ? (
        <path d={`M${AS.bike - 300},${floor - 300} Q${AS.bike - 60},${floor + 40} 760,${floor - 40} Q860,${floor - 200} 900,1200`} fill="none" stroke="#e2742a" strokeWidth={8} strokeDasharray={`${1600 * cord} 2000`} />
      ) : null}
      {children}
    </g>
  );
};

/** Windows of the far barangay over the wall, nearest first, so a lit fraction lights from the house outward. */
const FAR_WINDOWS: P[] = (() => {
  const out: P[] = [];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) out.push([40 + i * 125 + row * 40 + random(`fw${row}${i}`) * 30, 1000 - row * 90 + random(`fy${row}${i}`) * 30]);
  return out.sort((a, b) => b[1] - a[1]);
})();

/**
 * The side yard with the giant wheel: the far barangay rooftops over a low wall (its windows light from near to far
 * with `brgy` 0..1), a string of bulbs from the house to the pole, the generator box and cable on the right.
 * The wheel itself is drawn by the shot (HamsterWheel), between the background and the children.
 */
export const Gulungan: React.FC<{ children?: React.ReactNode; brgy?: number; bulbs?: number; wheel?: React.ReactNode }> = ({ children, brgy = 0, bulbs = 0, wheel }) => {
  const floor = AS.floor;
  const nLit = Math.round(brgy * FAR_WINDOWS.length);
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <Sky seed="gl" moon={[930, 300]} moonR={50} />
      {/* far rooftops */}
      {Array.from({ length: 3 }).map((_, row) => (
        <path key={row} d={`M-20,${1080 - row * 90} ${Array.from({ length: 10 }).map((__, i) => `L${i * 125 + row * 40},${1040 - row * 90 - 40 * random(`rf${row}${i}`)} L${i * 125 + 60 + row * 40},${1000 - row * 90 - 30 * random(`rg${row}${i}`)}`).join(" ")} L1100,${1080 - row * 90} L1100,1300 L-20,1300Z`} fill={["#1a1720", "#16131c", "#121018"][row]} {...ink} strokeWidth={3} />
      ))}
      {FAR_WINDOWS.map(([x, y], i) => (
        <g key={i}>
          {i < nLit ? <circle cx={x + 14} cy={y + 12} r={40} fill="url(#phWarm)" opacity={0.6} /> : null}
          <rect x={x} y={y} width={28} height={24} fill={i < nLit ? "#ffd98a" : "#0f0d12"} />
        </g>
      ))}
      {/* low wall */}
      <rect x={0} y={1180} width={1080} height={floor - 1180} fill="#4a4740" {...ink} />
      {Array.from({ length: 6 }).map((_, r) => <line key={r} x1={0} y1={1180 + r * 80} x2={1080} y2={1180 + r * 80} stroke="#3c3a34" strokeWidth={4} />)}
      {/* pole and bulb string */}
      <rect x={1000} y={560} width={26} height={floor - 560} fill="#4a4e52" {...ink} strokeWidth={3.5} />
      <path d="M-20,640 Q500,760 1010,600" fill="none" stroke={C.ink} strokeWidth={4} />
      {Array.from({ length: 7 }).map((_, i) => {
        const t = (i + 0.5) / 7;
        const x = -20 + t * 1030;
        const y = (1 - t) * (1 - t) * 640 + 2 * (1 - t) * t * 760 + t * t * 600 + 26;
        const on = bulbs * 7 > 6 - i ? 1 : 0;
        return (
          <g key={i}>
            {on ? <circle cx={x} cy={y} r={70} fill="url(#asBulb)" /> : null}
            <ellipse cx={x} cy={y} rx={13} ry={16} fill={on ? "#fff6cf" : "#4e4a42"} {...ink} strokeWidth={3} />
          </g>
        );
      })}
      {wheel}
      {/* generator box and cable */}
      <rect x={900} y={1470} width={160} height={floor - 1470} fill="#3f5a3a" {...ink} />
      <rect x={920} y={1490} width={60} height={34} fill="#141812" {...ink} strokeWidth={3} />
      <circle cx={1020} cy={1507} r={10} fill={bulbs > 0 ? "#3ecf6e" : "#444"} />
      <path d={`M${AS.wheel.cx + 40},${AS.wheel.cy} Q900,${AS.wheel.cy + 100} 950,1470`} fill="none" stroke="#1a1a1a" strokeWidth={9} />
      <path d="M1040,1470 L1013,700" fill="none" stroke="#1a1a1a" strokeWidth={7} />
      {/* ground */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#262220" />
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke={C.ink} strokeWidth={5} />
      {children}
    </g>
  );
};

/** Windows of the barangay seen from above, ranked by distance from our house (bottom centre). */
const TANAW: { x: number; y: number; w: number; h: number; row: number }[] = (() => {
  const out: { x: number; y: number; w: number; h: number; row: number; d: number }[] = [];
  const rows = [
    { y: 1040, n: 14, w: 16, h: 13 },
    { y: 1140, n: 11, w: 22, h: 18 },
    { y: 1270, n: 9, w: 30, h: 24 },
    { y: 1430, n: 7, w: 40, h: 32 },
    { y: 1640, n: 5, w: 56, h: 44 },
  ];
  rows.forEach((r, ri) => {
    for (let i = 0; i < r.n; i++) {
      for (let k = 0; k < 2; k++) {
        const x = (i + 0.5) * (1080 / r.n) - r.w + k * r.w * 1.6 + (random(`tx${ri}${i}`) - 0.5) * 20;
        const y = r.y + (random(`ty${ri}${i}`) - 0.5) * 20;
        out.push({ x, y, w: r.w, h: r.h, row: ri, d: Math.hypot(x - 540, (1920 - y) * 1.6) });
      }
    }
  });
  return out.sort((a, b) => a.d - b.d);
})();

/**
 * The whole barangay from above at night: rows of rooftops to the horizon, a chapel tower and a court, every window
 * dark until `lit` 0..1 lights them from our house outward. Our roof with the glowing wheel at the bottom centre.
 */
export const TanawBarangay: React.FC<{ children?: React.ReactNode; lit?: number; wheelAngle?: number }> = ({ children, lit = 0, wheelAngle = 0 }) => {
  const frame = useCurrentFrame();
  const nLit = Math.round(lit * TANAW.length);
  const rows = [
    { y: 1040, n: 14, h: 40 },
    { y: 1140, n: 11, h: 55 },
    { y: 1270, n: 9, h: 75 },
    { y: 1430, n: 7, h: 100 },
    { y: 1640, n: 5, h: 140 },
  ];
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <Sky seed="tn" moon={[860, 700]} moonR={70} />
      {/* mountains on the horizon */}
      <path d="M-20,1000 L160,900 L300,960 L470,870 L640,950 L820,880 L1100,980 L1100,1060 L-20,1060Z" fill="#191624" />
      {/* chapel tower and court lights */}
      <g>
        <rect x={180} y={900} width={50} height={150} fill="#24202c" {...ink} strokeWidth={3} />
        <path d="M170,900 L205,840 L240,900Z" fill="#24202c" {...ink} strokeWidth={3} />
        <path d="M205,830 v-24 M195,818 h20" stroke="#8a857a" strokeWidth={4} />
      </g>
      {rows.map((r, ri) => (
        <path key={ri} d={`M-20,${r.y + r.h} ${Array.from({ length: r.n }).map((_, i) => {
          const w = 1080 / r.n;
          return `L${i * w},${r.y + 6} L${i * w + w / 2},${r.y - r.h * 0.5} L${(i + 1) * w},${r.y + 6}`;
        }).join(" ")} L1100,${r.y + r.h} L1100,1920 L-20,1920Z`} fill={["#17141e", "#1b1822", "#1f1b26", "#231e2a", "#28222e"][ri]} {...ink} strokeWidth={3} />
      ))}
      {TANAW.map((w, i) => (
        <g key={i}>
          {i < nLit ? <circle cx={w.x + w.w / 2} cy={w.y + w.h / 2} r={w.w * 2.4} fill="url(#phWarm)" opacity={0.7} /> : null}
          <rect x={w.x} y={w.y} width={w.w} height={w.h} fill={i < nLit ? "#ffd98a" : "#0d0b10"} stroke={C.ink} strokeWidth={2} />
        </g>
      ))}
      {/* street lamps along the rows */}
      {[[300, 1230], [760, 1220], [130, 1390], [900, 1400]].map(([x, y], i) => (
        <g key={i}>
          {lit > i / 4 ? <circle cx={x} cy={y} r={60} fill="url(#asBulb)" /> : null}
          <circle cx={x} cy={y} r={6} fill={lit > i / 4 ? "#fff6cf" : "#3a3640"} />
        </g>
      ))}
      {/* our roof and the wheel, glowing, at the bottom */}
      <g>
        <circle cx={540} cy={1800} r={260} fill="url(#asBulb)" opacity={0.5 + 0.5 * lit} />
        <path d="M330,1920 L540,1770 L750,1920Z" fill="#3a3f45" {...ink} />
        <g transform={`rotate(${(wheelAngle * 180) / Math.PI} 760 1760)`}>
          <circle cx={760} cy={1760} r={110} fill="none" stroke={C.ink} strokeWidth={16} />
          <circle cx={760} cy={1760} r={110} fill="none" stroke="#b9c0c4" strokeWidth={9} />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={760 - Math.cos(k * 0.785) * 105} y1={1760 - Math.sin(k * 0.785) * 105} x2={760 + Math.cos(k * 0.785) * 105} y2={1760 + Math.sin(k * 0.785) * 105} stroke="#8f969b" strokeWidth={6} />)}
        </g>
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.03 * Math.sin(frame / 15)} />
      {children}
    </g>
  );
};

/**
 * The electric post outside our gate: concrete pole with crossarm and wires, the kWh meter (digits on a small LCD),
 * a ladder against the pole, our gate on the right with the karton sign, and the queue of neighbours along the wall.
 */
export const PosteMetro: React.FC<{ children?: React.ReactNode; digits?: string; meterGlow?: number }> = ({ children, digits = "00000", meterGlow = 0 }) => {
  const floor = AS.floor;
  return (
    <g>
      <PinoyDefs />
      <ASDefs />
      <Sky seed="pm" />
      {/* our house wall and gate, right */}
      <rect x={560} y={1060} width={540} height={floor - 1060} fill="#5c5952" {...ink} />
      {Array.from({ length: 7 }).map((_, r) => <line key={r} x1={560} y1={1060 + r * 85} x2={1080} y2={1060 + r * 85} stroke="#4a4740" strokeWidth={4} />)}
      <rect x={560} y={1044} width={540} height={22} fill="#6d6a62" {...ink} strokeWidth={3.5} />
      <path d="M600,1060 L600,820 L1100,820 L1100,1060" fill="#2c2326" {...ink} />
      <path d="M570,830 L840,650 L1110,830Z" fill="#3a2a2c" {...ink} />
      <rect x={660} y={880} width={150} height={130} fill="#ffcf7a" opacity={0.7} {...ink} strokeWidth={4} />
      <circle cx={735} cy={945} r={220} fill="url(#phWarm)" opacity={0.5} />
      {/* the karton sign on the wall */}
      <g transform="translate(900,1150) rotate(4)">
        <rect x={-110} y={-60} width={220} height={120} fill="#c9a777" {...ink} strokeWidth={4} />
        <text x={0} y={-8} textAnchor="middle" fontFamily={FONT.hand} fontSize={40} fill={C.ink}>SAKSAK</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={FONT.hand} fontSize={48} fill={C.alertRed}>₱50</text>
      </g>
      {/* the pole, crossarm, wires */}
      <rect x={250} y={300} width={60} height={floor - 300} fill="#8a877e" {...ink} />
      <line x1={262} y1={300} x2={262} y2={floor} stroke="#a3a097" strokeWidth={8} />
      <rect x={120} y={420} width={320} height={26} fill="#6a5a48" {...ink} strokeWidth={4} />
      {[150, 280, 410].map((x) => <circle key={x} cx={x} cy={410} r={12} fill="#cfd4cc" {...ink} strokeWidth={3} />)}
      <path d="M-20,450 Q140,520 150,410 M150,410 Q600,520 1100,430 M280,410 Q700,560 1100,520 M410,410 Q800,470 1100,380" fill="none" stroke={C.ink} strokeWidth={4} />
      {/* the meter */}
      <g transform="translate(280,900)">
        {meterGlow > 0 ? <circle r={120} fill="url(#asCool)" opacity={meterGlow} /> : null}
        <rect x={-62} y={-80} width={124} height={160} rx={14} fill="#c9cdc6" {...ink} strokeWidth={5} />
        <circle cx={0} cy={-6} r={50} fill="#e9ede6" {...ink} strokeWidth={4} />
        <rect x={-40} y={-24} width={80} height={30} fill="#9fbf8a" {...ink} strokeWidth={3} />
        <text x={0} y={-1} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill={C.ink}>{digits}</text>
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT.mono} fontSize={12} fill="#555">kWh</text>
      </g>
      {/* ground */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#211b19" />
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke={C.ink} strokeWidth={5} />
      {/* power strip on the ground with cords */}
      <rect x={600} y={floor - 30} width={200} height={34} rx={8} fill="#e9e5d8" {...ink} strokeWidth={3.5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${624 + i * 48},${floor - 30} q10,-60 ${40 + i * 30},-120`} fill="none" stroke="#222" strokeWidth={5} />)}
      {children}
    </g>
  );
};

/** Ladder leaning from (x0, floor) to (x1, y1). Returns the rung positions too. */
export const Hagdan: React.FC<{ x0: number; x1: number; y1: number; floor?: number }> = ({ x0, x1, y1, floor = AS.floor }) => {
  const rungs = 10;
  return (
    <g>
      {[-28, 28].map((o) => (
        <g key={o}>
          <line x1={x0 + o} y1={floor} x2={x1 + o} y2={y1} stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
          <line x1={x0 + o} y1={floor} x2={x1 + o} y2={y1} stroke="#9a7a4a" strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
      {Array.from({ length: rungs }).map((_, i) => {
        const t = (i + 0.5) / rungs;
        const x = x0 + (x1 - x0) * t;
        const y = floor + (y1 - floor) * t;
        return <line key={i} x1={x - 28} y1={y} x2={x + 28} y2={y} stroke="#7a5a32" strokeWidth={8} />;
      })}
    </g>
  );
};
