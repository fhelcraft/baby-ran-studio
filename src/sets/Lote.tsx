import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF } from "./Pinoy";

/**
 * Sets for the mindset comparison "Starter o Finisher": a vacant lot at night, two plots side by side, each with a
 * pile of hollow blocks, in the mindset look (near-black, one soft light pool per figure, a thin floor line, greys
 * and off-white). The only accent colour is the brand yellow, and it belongs to the light inside the finished door
 * in the last beat. Anchors in `LT`.
 */
export const LT = {
  floor: PF.floor,
  horizon: 1230,
  /** wide: the two plots, where each figure stands, where his wall starts (left x of the wall) */
  left: { x0: 60, x1: 490, stand: 300, wall: 110 },
  right: { x0: 590, x1: 1020, stand: 780, wall: 650 },
  stake: 540,
  /** wide block size */
  bw: 72,
  bh: 36,
  /** the medium set: one plot fills the frame */
  near: { floor: 1700, bw: 97, bh: 49 },
};

const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const };

export const LoteDefs: React.FC = () => (
  <defs>
    <linearGradient id="ltSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#05060a" />
      <stop offset="0.7" stopColor="#0d0f15" />
      <stop offset="1" stopColor="#171a1f" />
    </linearGradient>
    <radialGradient id="ltPool">
      <stop offset="0" stopColor="#cfd3d8" stopOpacity={0.2} />
      <stop offset="1" stopColor="#cfd3d8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="ltDoorPool">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.45} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ltDoorGlow" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a8" />
      <stop offset="1" stopColor={C.capYellow} />
    </linearGradient>
  </defs>
);

/**
 * One hollow block, top-left at (x, y). `holes` shows the two cores on the top face (the block at the top of a wall,
 * or one lying in a pile). `shade` 0..1 darkens it (depth).
 */
export const Bloke: React.FC<{ x: number; y: number; w: number; h: number; holes?: boolean; shade?: number }> = ({ x, y, w, h, holes, shade = 0 }) => {
  const face = shade > 0 ? "#5f625c" : "#7d8079";
  const side = shade > 0 ? "#4a4d48" : "#5f625c";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={face} {...ink} strokeWidth={3} />
      <rect x={x + w * 0.72} y={y} width={w * 0.28} height={h} fill={side} />
      {holes ? (
        <g>
          <rect x={x + w * 0.12} y={y + h * 0.22} width={w * 0.3} height={h * 0.56} rx={h * 0.1} fill="#1b1c1a" />
          <rect x={x + w * 0.56} y={y + h * 0.22} width={w * 0.3} height={h * 0.56} rx={h * 0.1} fill="#1b1c1a" />
        </g>
      ) : null}
    </g>
  );
};

/** Where block number i (0-based, laid course by course, left to right) sits: course index and left x offset. */
export const blokePos = (i: number, cols: number, bw: number, bh: number) => {
  const course = Math.floor(i / cols);
  const j = i % cols;
  const odd = course % 2 === 1;
  const left = odd ? (j === 0 ? 0 : (j - 0.5) * bw) : j * bw;
  const width = odd ? (j === 0 ? bw / 2 : bw) : bw;
  return { course, j, left, width, top: -(course + 1) * bh };
};

/**
 * A wall of hollow blocks, `n` blocks laid course by course (left to right, staggered courses with half blocks at
 * the ends), bottom-left at (x, base). `door` cuts an opening `cols` wide and `courses` high starting at column
 * `col`; `glow` 0..1 lights the inside of the opening (the only yellow in the video). Top blocks show their cores.
 */
export const Pader: React.FC<{
  x: number; base: number; n: number; cols: number; bw?: number; bh?: number; shade?: number; scale?: number;
  door?: { col: number; cols: number; courses: number }; glow?: number;
}> = ({ x, base, n, cols, bw = LT.bw, bh = LT.bh, shade = 0, scale = 1, door, glow = 0 }) => {
  const total = Math.max(0, Math.floor(n));
  const courses = Math.ceil(total / cols);
  const inCourse = (c: number) => Math.max(0, Math.min(cols, total - c * cols));
  const blocks: React.ReactNode[] = [];
  for (let i = 0; i < total; i++) {
    const p = blokePos(i, cols, bw, bh);
    const odd = p.course % 2 === 1;
    const covered = inCourse(p.course + 1) > p.j;
    const pieces: Array<[number, number]> = [[p.left, p.width]];
    if (odd && p.j === cols - 1) pieces.push([(cols - 0.5) * bw, bw / 2]);
    pieces.forEach(([l, w], k) => {
      const bx = x + l;
      const by = base + p.top;
      if (door) {
        const dx0 = x + door.col * bw;
        const dx1 = dx0 + door.cols * bw;
        if (p.course < door.courses && bx + w > dx0 + 1 && bx < dx1 - 1) {
          // a block cut by the door opening: keep only the part outside it
          if (bx < dx0 && dx0 - bx > 4) blocks.push(<Bloke key={`${i}-${k}a`} x={bx} y={by} w={dx0 - bx} h={bh} shade={shade} />);
          if (bx + w > dx1 && bx + w - dx1 > 4) blocks.push(<Bloke key={`${i}-${k}b`} x={dx1} y={by} w={bx + w - dx1} h={bh} shade={shade} />);
          return;
        }
      }
      blocks.push(<Bloke key={`${i}-${k}`} x={bx} y={by} w={w} h={bh} holes={!covered} shade={shade} />);
    });
  }
  const doorX = door ? x + door.col * bw : 0;
  const doorW = door ? door.cols * bw : 0;
  const doorH = door ? door.courses * bh : 0;
  return (
    <g transform={`translate(${x},${base}) scale(${scale}) translate(${-x},${-base})`}>
      {/* mortar bed under the wall */}
      {total > 0 ? <rect x={x - 6} y={base - 6} width={cols * bw + 12} height={8} fill="#3a3c38" /> : null}
      {door && courses >= door.courses ? (
        <g>
          <rect x={doorX} y={base - doorH} width={doorW} height={doorH} fill="#0a0a0c" />
          {glow > 0 ? <rect x={doorX} y={base - doorH} width={doorW} height={doorH} fill="url(#ltDoorGlow)" opacity={0.85 * glow} /> : null}
          {glow > 0 ? <ellipse cx={doorX + doorW / 2} cy={base + 10} rx={doorW * 1.9} ry={70} fill="url(#ltDoorPool)" opacity={glow} /> : null}
          {/* jambs and lintel */}
          <rect x={doorX - 8} y={base - doorH - 10} width={doorW + 16} height={12} fill="#9a9d96" {...ink} strokeWidth={3} />
          <line x1={doorX} y1={base - doorH} x2={doorX} y2={base} stroke={C.ink} strokeWidth={5} />
          <line x1={doorX + doorW} y1={base - doorH} x2={doorX + doorW} y2={base} stroke={C.ink} strokeWidth={5} />
        </g>
      ) : null}
      {blocks}
    </g>
  );
};

/** A pile of hollow blocks lying with their cores to the camera, bottom centre at the origin. `n` 2..6. */
export const TumpokBloke: React.FC<{ n?: number; scale?: number; shade?: number }> = ({ n = 6, scale = 1, shade = 0 }) => {
  const w = 72;
  const h = 36;
  const rows = [3, 2, 1];
  const items: React.ReactNode[] = [];
  let left = n;
  rows.forEach((count, r) => {
    for (let j = 0; j < count && left > 0; j++, left--) {
      const x = (j - (count - 1) / 2) * (w + 4) - w / 2;
      items.push(<Bloke key={`${r}${j}`} x={x} y={-(r + 1) * (h + 2)} w={w} h={h} holes shade={shade} />);
    }
  });
  return <g transform={`scale(${scale})`}>{items}</g>;
};

/** A paper sack of cement leaning on its side, bottom centre at the origin. */
export const SakoSemento: React.FC<{ scale?: number; open?: boolean }> = ({ scale = 1, open }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-62,0 L62,0 L56,-118 Q0,-134 -56,-118Z" fill="#9a9284" {...ink} strokeWidth={4} />
    <path d="M-56,-118 Q0,-134 56,-118 L44,-136 L-44,-136Z" fill="#847c6e" {...ink} strokeWidth={3} />
    <rect x={-44} y={-78} width={88} height={30} fill="#6d665a" />
    <text x={0} y={-56} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={17} letterSpacing={2} fill="#dcd7c8">SEMENTO</text>
    {open ? <path d="M-30,-136 Q0,-150 30,-136 L26,-124 L-26,-124Z" fill="#b9b2a3" {...ink} strokeWidth={2.5} /> : null}
  </g>
);

/** Mason's trowel hanging from the hand at the origin. `angle` in degrees. */
export const Kutsara: React.FC<{ angle?: number; scale?: number }> = ({ angle = 20, scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(${angle})`}>
    <rect x={-9} y={-6} width={18} height={70} rx={8} fill="#4a3a2a" {...ink} strokeWidth={3} />
    <line x1={0} y1={64} x2={0} y2={92} stroke="#8a8f96" strokeWidth={7} strokeLinecap="round" />
    <path d="M-40,88 L40,88 L0,170Z" fill="#9aa0a6" {...ink} strokeWidth={3.5} />
    <path d="M0,88 L40,88 L0,170Z" fill="#7d838a" />
  </g>
);

/** Plumb line held at the origin: a string down `len` to a small bob. */
export const Hulog: React.FC<{ len?: number; sway?: number }> = ({ len = 380, sway = 0 }) => (
  <g>
    <line x1={0} y1={0} x2={sway} y2={len} stroke="#e9e4d4" strokeWidth={2.5} />
    <path d={`M${sway - 12},${len} L${sway + 12},${len} L${sway + 10},${len + 20} L${sway},${len + 40} L${sway - 10},${len + 20}Z`} fill="#8a8f96" {...ink} strokeWidth={3} />
  </g>
);

/** Wooden boundary stake with a short twist of string, bottom centre at the origin. */
export const Istaka: React.FC<{ h?: number; scale?: number }> = ({ h = 210, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d={`M-9,0 L9,0 L9,${-h} L0,${-h - 18} L-9,${-h}Z`} fill="#4a4336" {...ink} strokeWidth={3} />
    <path d={`M-14,${-h + 26} L14,${-h + 20} M-14,${-h + 36} L14,${-h + 30}`} stroke="#e9e4d4" strokeWidth={3} strokeLinecap="round" />
    <path d={`M14,${-h + 24} q30,10 40,60`} stroke="#e9e4d4" strokeWidth={2} fill="none" />
  </g>
);

/** Name and trait label above a figure, centred at (x, y); `on` 0..1 fades it. */
export const Pangalan: React.FC<{ x: number; y: number; name: string; trait: string; on?: number }> = ({ x, y, name, trait, on = 1 }) => (
  <g opacity={Math.max(0, Math.min(1, on))}>
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} letterSpacing={8} fill="#e9e4d4">{name}</text>
    <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={22} letterSpacing={6} fill="#8d887a">{trait}</text>
    <line x1={x} y1={y + 58} x2={x} y2={y + 88} stroke="#8d887a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

const Stars: React.FC<{ n?: number; seed?: string }> = ({ n = 24, seed = "lt" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={40 + random(`${seed}x${i}`) * 1000} cy={120 + random(`${seed}y${i}`) * 800} r={1.4 + random(`${seed}r${i}`) * 1.6} fill="#e9e4d4" opacity={0.22 + 0.3 * Math.abs(Math.sin(frame / 40 + i))} />
      ))}
    </g>
  );
};

/** Distant barangay rooftops along `y`: boxes, a few sloped roofs, one water tank, dim grey windows. */
const Bubungan: React.FC<{ y: number; seed?: string }> = ({ y, seed = "bb" }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const x = -40 + i * 130 + random(`${seed}x${i}`) * 40;
      const w = 110 + random(`${seed}w${i}`) * 70;
      const h = 70 + random(`${seed}h${i}`) * 120;
      const sloped = random(`${seed}s${i}`) > 0.5;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h + 40} fill="#0a0b0e" />
          {sloped ? <path d={`M${x - 10},${y - h} L${x + w / 2},${y - h - 44} L${x + w + 10},${y - h}Z`} fill="#0a0b0e" /> : null}
          {random(`${seed}v${i}`) > 0.4 ? <rect x={x + w * 0.3} y={y - h + 26} width={16} height={20} fill="#3a3c40" /> : null}
        </g>
      );
    })}
    <rect x={820} y={y - 230} width={10} height={120} fill="#0a0b0e" />
    <rect x={796} y={y - 262} width={58} height={40} rx={6} fill="#0a0b0e" />
    <rect x={720} y={y - 190} width={8} height={100} fill="#0a0b0e" />
  </g>
);

/** Gravel and weeds on the lot's ground, between y0 and y1. */
const Graba: React.FC<{ y0: number; y1: number; n?: number; seed?: string; scale?: number }> = ({ y0, y1, n = 22, seed = "gr", scale = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => (
      <ellipse key={i} cx={random(`${seed}x${i}`) * 1080} cy={y0 + random(`${seed}y${i}`) * (y1 - y0)} rx={(6 + random(`${seed}r${i}`) * 10) * scale} ry={(3 + random(`${seed}q${i}`) * 4) * scale} fill="#24221d" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => {
      const x = 30 + random(`${seed}wx${i}`) * 1020;
      const y = y0 + random(`${seed}wy${i}`) * (y1 - y0);
      return <path key={`w${i}`} d={`M${x},${y} q-8,-22 -14,-34 M${x},${y} q2,-26 6,-38 M${x},${y} q12,-18 20,-26`} stroke="#2d3028" strokeWidth={3 * scale} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

/**
 * Wide: the vacant lot at night, two plots with a boundary stake between them, a pile of blocks at the back of each,
 * a light pool over each. `glow` 0..1 warms the right plot (the light inside the finished door). Children stand on
 * `LT.floor`; walls are drawn by the shot (they are the story).
 */
export const LoteGabi: React.FC<{ glow?: number; pileL?: number; pileR?: number; children?: React.ReactNode }> = ({ glow = 0, pileL = 6, pileR = 6, children }) => {
  const floor = LT.floor;
  return (
    <g>
      <LoteDefs />
      <rect width={1080} height={1920} fill="url(#ltSky)" />
      <Stars />
      <Bubungan y={LT.horizon} />
      {/* the lot */}
      <rect x={0} y={LT.horizon + 30} width={1080} height={1920 - LT.horizon - 30} fill="#15130f" />
      <rect x={0} y={LT.horizon + 30} width={1080} height={10} fill="#201c16" />
      <Graba y0={LT.horizon + 60} y1={floor - 20} />
      {/* light pools */}
      <ellipse cx={(LT.left.x0 + LT.left.x1) / 2} cy={floor - 140} rx={390} ry={430} fill="url(#ltPool)" />
      <ellipse cx={(LT.right.x0 + LT.right.x1) / 2} cy={floor - 140} rx={390} ry={430} fill="url(#ltPool)" />
      {glow > 0 ? <ellipse cx={(LT.right.x0 + LT.right.x1) / 2} cy={floor - 200} rx={430} ry={480} fill="url(#ltDoorPool)" opacity={0.7 * glow} /> : null}
      {/* piles of blocks at the back of each plot */}
      {pileL > 0 ? <g transform={`translate(${LT.left.x1 - 60},${floor - 110})`}><TumpokBloke n={pileL} scale={0.82} shade={1} /></g> : null}
      {pileR > 0 ? <g transform={`translate(${LT.right.x0 + 60},${floor - 110})`}><TumpokBloke n={pileR} scale={0.82} shade={1} /></g> : null}
      {/* the stake between the plots */}
      <g transform={`translate(${LT.stake},${floor})`}><Istaka /></g>
      {/* the thin floor line */}
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke="#8d887a" strokeWidth={2} opacity={0.4} />
      {children}
    </g>
  );
};

/**
 * Medium: one plot fills the frame (side -1 = the left plot, 1 = the right plot). The boundary stake stands at the
 * inner edge; a pile of blocks, the cement sack and a pail at the back. Children stand on `LT.near.floor`.
 */
export const LoteMalapit: React.FC<{ side: -1 | 1; pile?: number; children?: React.ReactNode }> = ({ side, pile = 6, children }) => {
  const floor = LT.near.floor;
  const stakeX = side < 0 ? 1010 : 70;
  const backX = side < 0 ? 300 : 780;
  return (
    <g>
      <LoteDefs />
      <rect width={1080} height={1920} fill="url(#ltSky)" />
      <Stars n={16} seed="ltn" />
      <Bubungan y={1160} seed="bbn" />
      <rect x={0} y={1190} width={1080} height={730} fill="#15130f" />
      <rect x={0} y={1190} width={1080} height={10} fill="#201c16" />
      <Graba y0={1230} y1={floor - 10} seed="grn" scale={1.4} n={18} />
      <ellipse cx={540} cy={floor - 180} rx={540} ry={500} fill="url(#ltPool)" />
      {/* the back of the plot: pile, sack, pail */}
      {pile > 0 ? <g transform={`translate(${backX},${floor - 150})`}><TumpokBloke n={pile} scale={0.9} shade={1} /></g> : null}
      <g transform={`translate(${backX + (side < 0 ? 200 : -200)},${floor - 150})`}><SakoSemento scale={0.9} open /></g>
      {/* boundary stake */}
      <g transform={`translate(${stakeX},${floor})`}><Istaka h={260} scale={1.2} /></g>
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke="#8d887a" strokeWidth={2} opacity={0.4} />
      {children}
    </g>
  );
};

/**
 * Insert: a green arm from off frame (Tonton's) holding a trowel over the newest block of a big wall section.
 * `hand` is where the hand is; the arm comes from the upper right.
 */
export const BrasoKutsara: React.FC<{ hand: [number, number]; body: string; tap?: number }> = ({ hand, body, tap = 0 }) => (
  <g transform={`translate(0,${6 * tap})`}>
    <path d={`M1180,420 L${hand[0]},${hand[1]}`} stroke={C.ink} strokeWidth={80} strokeLinecap="round" />
    <path d={`M1180,420 L${hand[0]},${hand[1]}`} stroke={body} strokeWidth={62} strokeLinecap="round" />
    <g transform={`translate(${hand[0]},${hand[1]})`}><Kutsara angle={-40} scale={1.6} /></g>
  </g>
);
