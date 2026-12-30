import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";
import { Manok } from "./Punso";
import { Monobloc } from "./Videoke";

/**
 * Sets for "Macoy" (Law 1 of The 48 Laws of Power: never outshine your master): Ramil's Barbershop inside and out,
 * the mirror wall and a haircut close-up, and the back lot with the mango tree where "Branch 2" ends up.
 * Same flat ink style as `Pinoy.tsx`. Anchors in `BB`.
 */
export const BB = {
  floor: PF.floor,
  /** barber chairs: seat top */
  chairA: [330, 1440] as [number, number],
  chairB: [800, 1440] as [number, number],
  /** where a sitter's feet go on the footrest, relative to the seat */
  footrest: { dx: 140, dy: 150 },
  mirror: { x0: 110, x1: 1050, top: 560, bottom: 1190 },
  /** outside: the bench seat top, the door, the barber pole */
  bench: { x0: 790, x1: 1050, seat: 1500 },
  door: { x0: 470, x1: 690, top: 760 },
  pole: [770, 830] as [number, number],
  /** back lot: the trunk, the monobloc chair, the back door */
  tree: 330,
  chair: 560,
  backDoor: { x0: 840, x1: 1000, top: 1140 },
};
const FLOOR = BB.floor;
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const CHROME = "#8f969b";
const CHROME_DARK = "#5f666b";
const LEATHER = "#8a2a2a";
const LEATHER_LIT = "#b04040";
const CAPE = "#3b5a7a";
const HAIR = "#1a1410";

export const BarberoDefs: React.FC = () => (
  <defs>
    <radialGradient id="bbCool">
      <stop offset="0" stopColor="#dff3ff" stopOpacity={0.34} />
      <stop offset="1" stopColor="#dff3ff" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="bbGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#2a3a42" />
      <stop offset="0.5" stopColor="#1c262c" />
      <stop offset="1" stopColor="#2a3a42" />
    </linearGradient>
    <linearGradient id="bbDusk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1a1626" />
      <stop offset="0.6" stopColor="#4a2a3a" />
      <stop offset="1" stopColor="#b0603a" />
    </linearGradient>
    <linearGradient id="bbNight" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0b0a12" />
      <stop offset="1" stopColor="#241a26" />
    </linearGradient>
    <linearGradient id="bbMorning" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4e6372" />
      <stop offset="0.7" stopColor="#9aa08a" />
      <stop offset="1" stopColor="#d2b67a" />
    </linearGradient>
    <linearGradient id="bbFade" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.skin} stopOpacity={0} />
      <stop offset="1" stopColor={C.skin} stopOpacity={1} />
    </linearGradient>
    <linearGradient id="bbPoleShine" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#000" stopOpacity={0.35} />
      <stop offset="0.35" stopColor="#fff" stopOpacity={0.25} />
      <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.45} />
    </linearGradient>
    <radialGradient id="bbSun">
      <stop offset="0" stopColor="#ffe9b0" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffe9b0" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Hair clippers held in a hand (hand at 0,0). `rot` turns the blade; `on` adds buzz lines. */
export const Clippers: React.FC<{ rot?: number; on?: boolean }> = ({ rot = -40, on }) => {
  const frame = useCurrentFrame();
  const j = on ? Math.sin(frame * 2.1) * 2 : 0;
  return (
    <g transform={`rotate(${rot}) translate(${j},0)`}>
      {/* cord */}
      <path d="M0,22 q-30,90 -90,140" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <rect x={-18} y={-72} width={36} height={96} rx={10} fill="#2b2d33" {...ink} />
      <rect x={-12} y={-30} width={10} height={30} rx={4} fill={C.alertRed} />
      <rect x={-24} y={-90} width={48} height={22} rx={3} fill={CHROME} {...ink} strokeWidth={3.5} />
      {[-18, -10, -2, 6, 14].map((x) => <line key={x} x1={x} y1={-90} x2={x} y2={-80} stroke={C.ink} strokeWidth={2.5} />)}
      {on ? [-1, 1].map((s) => <path key={s} d={`M${s * 34},-96 q${s * 10},-10 ${s * 6},-22`} fill="none" stroke="#fffbe8" strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 2))} />) : null}
    </g>
  );
};

/** Barber cape over a seated customer: hangs from the neck point (x, y) down over the knees. */
export const Kapa: React.FC<{ x: number; y: number; facing?: 1 | -1; color?: string }> = ({ x, y, facing = 1, color = CAPE }) => (
  <g transform={`translate(${x},${y}) scale(${facing},1)`}>
    <path d="M-34,0 Q-150,110 -160,330 L220,330 Q210,120 44,0Z" fill={color} {...ink} strokeWidth={5} />
    <path d="M-20,40 Q-70,160 -80,320" fill="none" stroke="#2c4660" strokeWidth={5} strokeLinecap="round" />
    <path d="M70,60 Q130,180 150,320" fill="none" stroke="#2c4660" strokeWidth={5} strokeLinecap="round" />
    <path d="M-34,0 Q5,26 44,0" fill="none" stroke={C.ink} strokeWidth={4} />
  </g>
);

/** Hydraulic barber chair, seat top at (x, y), opening toward `facing`. Draw it behind the sitter. */
export const UpuangBarbero: React.FC<{ x: number; y: number; facing?: 1 | -1 }> = ({ x, y, facing = 1 }) => {
  const h = FLOOR - y;
  return (
    <g transform={`translate(${x},${y}) scale(${facing},1)`}>
      <ellipse cx={0} cy={h} rx={130} ry={24} fill={CHROME} {...ink} strokeWidth={5} />
      <ellipse cx={0} cy={h - 6} rx={100} ry={14} fill={CHROME_DARK} />
      <rect x={-26} y={60} width={52} height={h - 70} fill={CHROME} {...ink} />
      <rect x={-18} y={60} width={10} height={h - 70} fill="#c9ced2" opacity={0.6} />
      {/* back rest + head rest, behind the sitter */}
      <rect x={-160} y={-330} width={64} height={360} rx={20} fill={LEATHER} {...ink} strokeWidth={5} />
      <rect x={-154} y={-430} width={56} height={104} rx={18} fill={LEATHER} {...ink} strokeWidth={5} />
      <rect x={-152} y={-320} width={14} height={300} rx={6} fill={LEATHER_LIT} opacity={0.5} />
      {/* seat */}
      <rect x={-160} y={0} width={310} height={50} rx={16} fill={LEATHER} {...ink} strokeWidth={5} />
      <rect x={-150} y={4} width={290} height={14} rx={6} fill={LEATHER_LIT} opacity={0.6} />
      {/* foot rest */}
      <path d={`M80,50 L${BB.footrest.dx - 10},${BB.footrest.dy - 10}`} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
      <path d={`M80,50 L${BB.footrest.dx - 10},${BB.footrest.dy - 10}`} stroke={CHROME} strokeWidth={12} strokeLinecap="round" />
      <rect x={BB.footrest.dx - 80} y={BB.footrest.dy} width={150} height={24} rx={8} fill={CHROME} {...ink} />
    </g>
  );
};

const Bote: React.FC<{ x: number; y: number; w: number; h: number; color: string; cap?: string }> = ({ x, y, w, h, color, cap = "#dcd7c8" }) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w / 5} fill={color} {...ink} strokeWidth={3.5} />
    <rect x={x - w / 4} y={y - h - 18} width={w / 2} height={20} rx={4} fill={cap} {...ink} strokeWidth={3} />
    <rect x={x - w / 2 + 6} y={y - h * 0.7} width={w - 12} height={h * 0.3} fill="#fffbe8" opacity={0.75} />
  </g>
);

/**
 * The mirror wall: painted upper wall, a wide mirror with a fluorescent tube above, the shelf under it with the
 * barber's bottles, talc, a comb jar and towels. Full frame, no floor; used behind the inserts and close-ups.
 * `lit` 0..1 dims the tube (lights off at night).
 */
export const SalaminWall: React.FC<{ lit?: number }> = ({ lit = 1 }) => {
  const frame = useCurrentFrame();
  const M = BB.mirror;
  const flick = 0.92 + 0.08 * Math.abs(Math.sin(frame / 3 + random(`bbf${Math.floor(frame / 4)}`)));
  const L = lit * flick;
  return (
    <g>
      <PinoyDefs />
      <BarberoDefs />
      <rect width={1080} height={1920} fill="#2a3538" />
      {/* tiled lower wall */}
      <rect x={0} y={M.bottom + 90} width={1080} height={1920 - M.bottom - 90} fill="#5a6a66" />
      {Array.from({ length: 7 }).map((_, r) => <line key={`r${r}`} x1={0} y1={M.bottom + 90 + r * 90} x2={1080} y2={M.bottom + 90 + r * 90} stroke="#3e4b48" strokeWidth={4} />)}
      {Array.from({ length: 8 }).map((_, c) => <line key={`c${c}`} x1={c * 150 + 30} y1={M.bottom + 90} x2={c * 150 + 30} y2={1920} stroke="#3e4b48" strokeWidth={4} />)}
      {/* fluorescent tube */}
      <rect x={M.x0 + 60} y={M.top - 110} width={M.x1 - M.x0 - 120} height={26} rx={10} fill="#eef9ff" {...ink} strokeWidth={3} opacity={0.3 + 0.7 * L} />
      <polygon points={`${M.x0 + 60},${M.top - 84} ${M.x1 - 60},${M.top - 84} ${M.x1 + 40},1400 ${M.x0 - 40},1400`} fill="url(#bbCool)" opacity={L} />
      {/* mirror */}
      <rect x={M.x0 - 14} y={M.top - 14} width={M.x1 - M.x0 + 28} height={M.bottom - M.top + 28} rx={8} fill="#4a3a2a" {...ink} strokeWidth={6} />
      <rect x={M.x0} y={M.top} width={M.x1 - M.x0} height={M.bottom - M.top} fill="url(#bbGlass)" {...ink} strokeWidth={4} />
      <path d={`M${M.x0 + 80},${M.bottom} L${M.x0 + 380},${M.top} L${M.x0 + 470},${M.top} L${M.x0 + 170},${M.bottom}Z`} fill="#fffbe8" opacity={0.06 + 0.05 * L} />
      <path d={`M${M.x1 - 300},${M.bottom} L${M.x1 - 60},${M.top} L${M.x1 - 20},${M.top} L${M.x1 - 260},${M.bottom}Z`} fill="#fffbe8" opacity={0.04 + 0.04 * L} />
      {/* sticker on the glass */}
      <rect x={M.x1 - 250} y={M.top + 40} width={190} height={70} rx={10} fill="#e4d4a8" {...ink} strokeWidth={3.5} transform={`rotate(-3 ${M.x1 - 155} ${M.top + 75})`} />
      <text x={M.x1 - 155} y={M.top + 88} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill={C.ink} letterSpacing={3} transform={`rotate(-3 ${M.x1 - 155} ${M.top + 75})`}>BAWAL UTANG</text>
      {/* shelf */}
      <rect x={M.x0 - 30} y={M.bottom + 30} width={M.x1 - M.x0 + 60} height={30} rx={6} fill="#6a4a30" {...ink} />
      <rect x={M.x0 - 30} y={M.bottom + 30} width={M.x1 - M.x0 + 60} height={10} fill="#8a6a48" opacity={0.6} />
      {/* bottles and tools on the shelf */}
      <Bote x={M.x0 + 70} y={M.bottom + 30} w={54} h={120} color="#f3efe2" cap="#7fd6ff" />
      <Bote x={M.x0 + 150} y={M.bottom + 30} w={44} h={150} color="#3fa36b" />
      <Bote x={M.x0 + 220} y={M.bottom + 30} w={40} h={96} color="#c9382f" />
      {/* comb jar */}
      <rect x={M.x0 + 290} y={M.bottom - 90} width={90} height={120} rx={12} fill="#7fd6ff" opacity={0.6} {...ink} strokeWidth={3.5} />
      {[0, 1, 2].map((k) => <rect key={k} x={M.x0 + 306 + k * 22} y={M.bottom - 150 + k * 10} width={10} height={140} rx={3} fill={k % 2 ? "#1f1f24" : "#e4d4a8"} {...ink} strokeWidth={2.5} />)}
      {/* spray bottle */}
      <g transform={`translate(${M.x0 + 450},${M.bottom + 30})`}>
        <rect x={-26} y={-110} width={52} height={110} rx={10} fill="#9fc4e8" {...ink} strokeWidth={3.5} />
        <path d="M-10,-110 L-10,-150 L30,-150 L36,-132 L10,-132 L10,-110Z" fill="#2b2d33" {...ink} strokeWidth={3} />
      </g>
      {/* towel stack */}
      {[0, 1, 2].map((k) => <rect key={k} x={M.x1 - 330} y={M.bottom + 30 - 34 - k * 34} width={200} height={34} rx={8} fill={k % 2 ? "#fffbe8" : "#dcd7c8"} {...ink} strokeWidth={3.5} />)}
      {/* talc */}
      <Bote x={M.x1 - 80} y={M.bottom + 30} w={64} h={140} color="#fffbe8" cap="#e2a748" />
      {/* wall calendar at the far left */}
      <rect x={14} y={M.top + 80} width={80} height={120} fill="#fffbe8" {...ink} strokeWidth={3} />
      <rect x={14} y={M.top + 80} width={80} height={28} fill={C.alertRed} />
      <text x={54} y={M.top + 160} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={C.ink}>26</text>
    </g>
  );
};

/**
 * Ramil's Barbershop, inside, at night: the mirror wall, a price board at the left, two barber chairs, a waiting
 * bench at the right, a tiled floor with hair clippings. Children (the sitters and barbers) are drawn after the
 * chairs. `night` turns the lights off (for the ending backdrop).
 */
export const Barberya: React.FC<{ night?: boolean; behind?: React.ReactNode; children?: React.ReactNode }> = ({ night, behind, children }) => {
  const frame = useCurrentFrame();
  const lit = night ? 0.12 : 1;
  return (
    <g>
      <SalaminWall lit={lit} />
      {/* floor: cream tiles with a dark border, hair clippings */}
      <rect x={0} y={FLOOR - 100} width={1080} height={1920 - FLOOR + 100} fill="#bdb79f" />
      <rect x={0} y={FLOOR - 100} width={1080} height={1920 - FLOOR + 100} fill="#1a1410" opacity={night ? 0.7 : 0.45} />
      <line x1={0} y1={FLOOR - 100} x2={1080} y2={FLOOR - 100} stroke={C.ink} strokeWidth={5} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 40 + i * 70} x2={1080} y2={FLOOR - 40 + i * 70} stroke="#2a241c" strokeWidth={4} opacity={0.7} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 160 - 60} y1={FLOOR - 100} x2={i * 160 + 40} y2={1920} stroke="#2a241c" strokeWidth={4} opacity={0.7} />)}
      {Array.from({ length: 18 }).map((_, i) => (
        <path key={i} d={`M${120 + random(`hx${i}`) * 520},${FLOOR + 10 + random(`hy${i}`) * 120} q6,-8 14,0`} fill="none" stroke={HAIR} strokeWidth={3} opacity={0.8} />
      ))}
      {/* price board on the left wall, over the tiles */}
      <g transform="translate(20,1290)">
        <rect x={0} y={0} width={230} height={200} rx={8} fill="#1b1d23" {...ink} strokeWidth={4} />
        <text x={115} y={44} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={C.capYellow} letterSpacing={3}>PRESYO</text>
        {[["GUPIT", "80"], ["FADE", "120"], ["DESIGN", "+50"]].map(([a, b], i) => (
          <g key={a}>
            <text x={18} y={92 + i * 44} fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill="#dcd7c8">{a}</text>
            <text x={212} y={92 + i * 44} textAnchor="end" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill="#fffbe8">{b}</text>
          </g>
        ))}
      </g>
      {behind}
      {/* chairs */}
      <UpuangBarbero x={BB.chairA[0]} y={BB.chairA[1]} />
      <UpuangBarbero x={BB.chairB[0]} y={BB.chairB[1]} />
      {/* standing fan in the back right corner */}
      <g transform={`translate(1010,${FLOOR})`}>
        <ellipse cx={0} cy={0} rx={60} ry={14} fill="#3a3d45" {...ink} />
        <rect x={-8} y={-300} width={16} height={300} fill="#3a3d45" {...ink} strokeWidth={3} />
        <circle cx={0} cy={-340} r={70} fill="#2b2d33" {...ink} />
        <circle cx={0} cy={-340} r={56} fill="none" stroke="#8f969b" strokeWidth={4} strokeDasharray="6 10" transform={`rotate(${frame * 14} 0 -340)`} />
      </g>
      {children}
      {night ? <rect width={1080} height={1920} fill="#0b0a12" opacity={0.45} /> : null}
    </g>
  );
};

/** A hand holding clippers, hand at the origin, the arm coming from the lower right. */
export const KamayClippers: React.FC<{ skin?: string; sleeve?: string; rot?: number; on?: boolean }> = ({ skin = C.skin, sleeve = "#2e2e34", rot = -40, on = true }) => (
  <g>
    <path d="M0,0 L520,300" stroke={C.ink} strokeWidth={76} strokeLinecap="round" />
    <path d="M0,0 L520,300" stroke={skin} strokeWidth={60} strokeLinecap="round" />
    <path d="M250,144 L520,300" stroke={C.ink} strokeWidth={80} strokeLinecap="round" />
    <path d="M250,144 L520,300" stroke={sleeve} strokeWidth={64} strokeLinecap="round" />
    <circle cx={20} cy={-10} r={54} fill={skin} {...ink} strokeWidth={7} />
    <path d="M-16,-40 q-26,30 -4,60" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    <g transform="translate(-4,-26)"><Clippers rot={rot} on={on} /></g>
  </g>
);

/**
 * Insert: the back of a customer's head, close, in front of the mirror wall. `fade` 0..1 blends the sides to
 * skin, `lineup` 0..1 draws the crisp edge, `design` 0..1 carves the lightning bolt. `hand` places the hand with
 * the clippers (world px).
 */
export const GupitInsert: React.FC<{ fade?: number; lineup?: number; design?: number; hand?: [number, number]; buzz?: boolean }> = ({ fade = 0, lineup = 0, design = 0, hand, buzz = true }) => {
  const HX = 540;
  const HY = 980;
  const R = 240;
  const lineLen = 900;
  const boltLen = 420;
  return (
    <g>
      <defs>
        <clipPath id="bbHead"><circle cx={HX} cy={HY} r={R - 3} /></clipPath>
      </defs>
      {/* shoulders and neck under the cape */}
      <rect x={HX - 60} y={HY + R - 60} width={120} height={200} fill={C.skin} {...ink} strokeWidth={7} />
      <path d={`M${HX - 420},1560 Q${HX - 400},1300 ${HX - 120},1270 L${HX + 120},1270 Q${HX + 400},1300 ${HX + 420},1560Z`} fill={CAPE} {...ink} strokeWidth={7} />
      <path d={`M${HX - 120},1270 Q${HX},1310 ${HX + 120},1270`} fill="none" stroke={C.ink} strokeWidth={5} />
      {/* head */}
      <circle cx={HX} cy={HY} r={R} fill={C.skin} stroke={C.ink} strokeWidth={8} />
      <g clipPath="url(#bbHead)">
        {/* full hair, down to the nape */}
        <rect x={HX - R} y={HY - R} width={R * 2} height={R + 130} fill={HAIR} />
        {/* skin fade on the sides and the back */}
        <rect x={HX - R} y={HY - 60} width={R * 2} height={200} fill="url(#bbFade)" opacity={fade} />
        <rect x={HX - R} y={HY + 100} width={R * 2} height={60} fill={C.skin} opacity={fade} />
        {/* the crisp line-up: a clean edge across the back and up both temples */}
        <path d={`M${HX - R + 30},${HY - 40} L${HX - R + 70},${HY + 40} Q${HX},${HY + 90} ${HX + R - 70},${HY + 40} L${HX + R - 30},${HY - 40}`} fill="none" stroke={HAIR} strokeWidth={14} strokeLinecap="round" strokeDasharray={lineLen} strokeDashoffset={lineLen * (1 - lineup)} opacity={lineup > 0 ? 1 : 0} />
        <path d={`M${HX - R + 30},${HY - 40} L${HX - R + 70},${HY + 40} Q${HX},${HY + 90} ${HX + R - 70},${HY + 40} L${HX + R - 30},${HY - 40}`} fill="none" stroke={C.skin} strokeWidth={5} strokeLinecap="round" strokeDasharray={lineLen} strokeDashoffset={lineLen * (1 - lineup)} opacity={lineup > 0 ? 1 : 0} transform="translate(0,9)" />
        {/* lightning bolt carved on the right side */}
        <path d={`M${HX + 150},${HY - 150} L${HX + 100},${HY - 40} L${HX + 150},${HY - 50} L${HX + 90},${HY + 80}`} fill="none" stroke={C.skin} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={boltLen} strokeDashoffset={boltLen * (1 - design)} opacity={design > 0 ? 1 : 0} />
      </g>
      {/* ears */}
      {[-1, 1].map((s) => <ellipse key={s} cx={HX + s * (R - 6)} cy={HY + 20} rx={26} ry={44} fill={C.skin} stroke={C.ink} strokeWidth={6} />)}
      {/* loose hair falling */}
      {hand ? Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${hand[0] - 60 + random(`fh${i}`) * 60},${hand[1] + 40 + random(`fy${i}`) * 180} q5,-7 12,0`} fill="none" stroke={HAIR} strokeWidth={3} opacity={0.6} />) : null}
      {hand ? <g transform={`translate(${hand[0]},${hand[1]})`}><KamayClippers on={buzz} rot={hand[0] > HX ? -40 : -140} /></g> : null}
    </g>
  );
};

/** Spinning barber pole, bottom centre of the cylinder at the origin, `h` tall. */
export const BarberPole: React.FC<{ h?: number; w?: number; lit?: number }> = ({ h = 320, w = 70, lit = 1 }) => {
  const frame = useCurrentFrame();
  const period = 60;
  const off = ((frame % period) / period) * 60;
  const id = `bbPole${h}`;
  return (
    <g>
      <defs><clipPath id={id}><rect x={-w / 2} y={-h} width={w} height={h} rx={0} /></clipPath></defs>
      <rect x={-w / 2 - 10} y={-h - 40} width={w + 20} height={40} rx={10} fill={CHROME} {...ink} />
      <rect x={-w / 2 - 10} y={0} width={w + 20} height={40} rx={10} fill={CHROME} {...ink} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#fffbe8" {...ink} strokeWidth={4} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: Math.ceil(h / 60) + 3 }).map((_, i) => {
          const y = -h - 120 + i * 60 + off;
          return (
            <g key={i}>
              <polygon points={`${-w / 2},${y + 30} ${w / 2},${y} ${w / 2},${y + 20} ${-w / 2},${y + 50}`} fill={C.alertRed} />
              <polygon points={`${-w / 2},${y + 60} ${w / 2},${y + 30} ${w / 2},${y + 50} ${-w / 2},${y + 80}`} fill="#28518b" />
            </g>
          );
        })}
      </g>
      <rect x={-w / 2} y={-h} width={w} height={h} fill="url(#bbPoleShine)" />
      <circle cx={0} cy={-h / 2} r={h * 0.7} fill="url(#phWarm)" opacity={0.35 * lit} />
    </g>
  );
};

/** The fly that circles a bored man: a dot on a loop around (x, y). */
export const Langaw: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => {
  const frame = useCurrentFrame();
  const a = frame / 5;
  const b = frame / 3.3;
  const fx = x + Math.cos(a) * r + Math.sin(b) * 20;
  const fy = y + Math.sin(a) * r * 0.5 + Math.cos(b * 1.3) * 14;
  return (
    <g>
      <path d={`M${fx - 40},${fy + 10} q20,-20 40,-10`} fill="none" stroke="#2a2a2e" strokeWidth={2} opacity={0.5} />
      <circle cx={fx} cy={fy} r={6} fill={C.ink} />
      <ellipse cx={fx} cy={fy - 5} rx={9} ry={4} fill="#dcd7c8" opacity={0.8} transform={`rotate(${Math.sin(frame * 3) * 40} ${fx} ${fy - 5})`} />
    </g>
  );
};

/**
 * The shop front from the street: signboard, a glass door with the warm shop light, a window, the barber pole,
 * a wooden bench by the wall, the tarp with the prices, a streetlamp from the right. `time` is dusk or night;
 * `closed` pulls the roll-up shutters down and switches the sign off. Children stand on `BB.floor`.
 */
export const BarberyaLabas: React.FC<{ time?: "dusk" | "night"; closed?: boolean; children?: React.ReactNode }> = ({ time = "dusk", closed, children }) => {
  const frame = useCurrentFrame();
  const D = BB.door;
  const Bn = BB.bench;
  const night = time === "night";
  const lit = closed ? 0 : 1;
  const flick = 0.9 + 0.1 * Math.abs(Math.sin(frame / 2.6 + random(`sg${Math.floor(frame / 5)}`)));
  const shutter = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#6b6f72" {...ink} strokeWidth={5} />
      {Array.from({ length: Math.floor(h / 34) }).map((_, i) => <line key={i} x1={x} y1={y + 17 + i * 34} x2={x + w} y2={y + 17 + i * 34} stroke="#4e5255" strokeWidth={6} />)}
      <rect x={x + w / 2 - 40} y={y + h - 60} width={80} height={30} rx={6} fill="#3a3d45" {...ink} strokeWidth={3} />
    </g>
  );
  return (
    <g>
      <PinoyDefs />
      <BarberoDefs />
      <rect width={1080} height={1920} fill={night ? "url(#bbNight)" : "url(#bbDusk)"} />
      {Array.from({ length: night ? 40 : 12 }).map((_, i) => <circle key={i} cx={random(`lx${i}`) * 1080} cy={random(`ly${i}`) * 380} r={1.5 + random(`lr${i}`) * 2} fill="#fffbe8" opacity={0.3 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />)}
      {/* far roofs */}
      <path d="M0,420 L120,420 L160,370 L300,370 L300,420 L520,420 L560,380 L760,380 L760,420 L1080,420 L1080,460 L0,460Z" fill={night ? "#120e14" : "#2a1a26"} />
      {/* facade */}
      <rect x={0} y={440} width={1080} height={FLOOR - 440} fill="#3a4a4a" />
      <rect x={0} y={440} width={1080} height={FLOOR - 440} fill="#000" opacity={night ? 0.35 : 0} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={520 + i * 190} x2={1080} y2={520 + i * 190} stroke="#2f3d3d" strokeWidth={3} />)}
      {/* signboard */}
      <rect x={60} y={470} width={960} height={190} rx={10} fill={lit ? "#1a2a2e" : "#141c1e"} {...ink} strokeWidth={6} />
      <rect x={72} y={482} width={936} height={166} rx={6} fill="none" stroke={lit ? C.alertRed : "#4a2a2a"} strokeWidth={5} />
      <text x={540} y={568} textAnchor="middle" fontFamily={FONT.title} fontSize={78} fill={lit ? "#fffbe8" : "#6b6f72"} letterSpacing={4} opacity={lit ? 0.75 + 0.25 * flick : 1}>RAMIL&apos;S BARBERSHOP</text>
      <text x={540} y={622} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill={lit ? C.capYellow : "#5a5a52"} letterSpacing={8}>EST. 1994 · GUPIT · FADE · AHIT</text>
      {lit ? <rect x={60} y={470} width={960} height={190} fill="url(#bbCool)" opacity={0.5 * flick} /> : null}
      {/* window */}
      <rect x={110} y={790} width={300} height={400} fill={lit ? "#3a2a1c" : "#0f1012"} {...ink} strokeWidth={6} />
      {lit ? (
        <g>
          <rect x={120} y={800} width={280} height={380} fill="#e2a748" opacity={0.35} />
          <rect x={150} y={900} width={70} height={220} rx={10} fill="#5a1a1a" opacity={0.8} />
          <rect x={300} y={900} width={70} height={220} rx={10} fill="#5a1a1a" opacity={0.8} />
          <circle cx={260} cy={1000} r={320} fill="url(#phWarm)" opacity={0.5} />
        </g>
      ) : null}
      <line x1={260} y1={790} x2={260} y2={1190} stroke={C.ink} strokeWidth={8} />
      <line x1={110} y1={990} x2={410} y2={990} stroke={C.ink} strokeWidth={8} />
      {/* tarp under the window */}
      <g transform="translate(110,1240)">
        <rect x={0} y={0} width={300} height={140} fill="#f0e6c8" {...ink} strokeWidth={4} />
        <text x={150} y={56} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={C.alertRed} letterSpacing={2}>GUPIT ₱80</text>
        <text x={150} y={112} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={C.ink} letterSpacing={2}>FADE ₱120</text>
        {[12, 288].map((x) => <circle key={x} cx={x} cy={12} r={6} fill="none" stroke={C.ink} strokeWidth={3} />)}
      </g>
      {/* door */}
      <rect x={D.x0 - 16} y={D.top - 16} width={D.x1 - D.x0 + 32} height={FLOOR - D.top + 16} fill="#2a2420" {...ink} strokeWidth={6} />
      <rect x={D.x0} y={D.top} width={D.x1 - D.x0} height={FLOOR - D.top} fill={lit ? "#e2a748" : "#101214"} opacity={lit ? 0.5 : 1} />
      {lit ? <rect x={D.x0} y={D.top} width={D.x1 - D.x0} height={FLOOR - D.top} fill="#fff1c4" opacity={0.18 * flick} /> : null}
      <line x1={(D.x0 + D.x1) / 2} y1={D.top} x2={(D.x0 + D.x1) / 2} y2={FLOOR} stroke={C.ink} strokeWidth={8} />
      <line x1={D.x0} y1={D.top + 380} x2={D.x1} y2={D.top + 380} stroke={C.ink} strokeWidth={8} />
      <rect x={D.x0 + 40} y={D.top + 60} width={D.x1 - D.x0 - 80} height={60} rx={8} fill="#1a1c22" {...ink} strokeWidth={3} />
      <text x={(D.x0 + D.x1) / 2} y={D.top + 102} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill={lit ? C.optionGreen : "#5a5a52"} letterSpacing={6}>{lit ? "OPEN" : "CLOSED"}</text>
      <circle cx={D.x1 - 40} cy={D.top + 500} r={9} fill={CHROME} {...ink} strokeWidth={3} />
      {lit ? <polygon points={`${D.x0},${FLOOR} ${D.x1},${FLOOR} ${D.x1 + 160},1920 ${D.x0 - 160},1920`} fill="#ffd98a" opacity={0.16} /> : null}
      {closed ? (
        <g>
          {shutter(D.x0 - 16, D.top - 16, D.x1 - D.x0 + 32, FLOOR - D.top + 16)}
          {shutter(110, 790, 300, 400)}
        </g>
      ) : null}
      {/* barber pole, right of the door */}
      <g transform={`translate(${BB.pole[0]},${BB.pole[1] + 320})`}><BarberPole h={320} /></g>
      {/* bench by the wall */}
      <g>
        {[Bn.x0 + 30, Bn.x1 - 30].map((x) => (
          <g key={x}>
            <rect x={x - 14} y={Bn.seat} width={28} height={FLOOR - Bn.seat} fill="#4a3324" {...ink} />
          </g>
        ))}
        <rect x={Bn.x0} y={Bn.seat} width={Bn.x1 - Bn.x0} height={28} rx={6} fill="#7a5a3a" {...ink} />
        <rect x={Bn.x0} y={Bn.seat + 34} width={Bn.x1 - Bn.x0} height={22} rx={6} fill="#6a4a30" {...ink} />
        <rect x={Bn.x0 + 10} y={Bn.seat - 230} width={Bn.x1 - Bn.x0 - 20} height={26} rx={6} fill="#7a5a3a" {...ink} />
        <rect x={Bn.x0 + 10} y={Bn.seat - 170} width={Bn.x1 - Bn.x0 - 20} height={26} rx={6} fill="#6a4a30" {...ink} />
        {[Bn.x0 + 30, Bn.x1 - 30].map((x) => <rect key={x} x={x - 14} y={Bn.seat - 240} width={28} height={240} fill="#4a3324" {...ink} />)}
      </g>
      {/* streetlamp from the right */}
      <rect x={1040} y={300} width={26} height={FLOOR - 300} fill="#241a16" {...ink} />
      <path d="M1053,330 q-120,-10 -160,60" fill="none" stroke="#241a16" strokeWidth={16} strokeLinecap="round" />
      <path d="M1053,330 q-120,-10 -160,60" fill="none" stroke={C.ink} strokeWidth={4} />
      <ellipse cx={893} cy={400} rx={46} ry={16} fill="#fff1c4" {...ink} strokeWidth={3} />
      <circle cx={893} cy={420} r={520} fill="url(#phWarm)" opacity={night ? 0.55 : 0.4} />
      <polygon points="850,410 936,410 1080,1660 620,1660" fill="#fff1c4" opacity={0.06} />
      {/* sidewalk and road */}
      <rect x={0} y={FLOOR} width={1080} height={120} fill="#55564e" />
      <line x1={0} y1={FLOOR} x2={1080} y2={FLOOR} stroke={C.ink} strokeWidth={5} />
      <rect x={0} y={FLOOR + 120} width={1080} height={1920 - FLOOR - 120} fill="#2a2a2e" />
      <line x1={0} y1={FLOOR + 120} x2={1080} y2={FLOOR + 120} stroke={C.ink} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 200 + 40} y1={FLOOR} x2={i * 200 + 60} y2={FLOOR + 120} stroke="#3e3f39" strokeWidth={4} />)}
      {children}
    </g>
  );
};

/** Cardboard sign hung by a nail, nail at the origin: "BRANCH 2" in marker, with an arrow. */
export const KartonSign: React.FC<{ scale?: number; arrow?: 1 | -1 }> = ({ scale = 1, arrow = 1 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 23) * 2.5;
  return (
    <g transform={`scale(${scale}) rotate(${-6 + sway})`}>
      <circle cx={0} cy={0} r={7} fill={CHROME_DARK} {...ink} strokeWidth={3} />
      <path d="M0,0 L-150,40 M0,0 L150,40" stroke="#c9b894" strokeWidth={5} />
      <rect x={-160} y={40} width={320} height={190} fill="#b48a5a" {...ink} strokeWidth={5} />
      <rect x={-148} y={52} width={296} height={166} fill="none" stroke="#8a6a3a" strokeWidth={3} strokeDasharray="8 8" />
      <path d="M-160,40 L-140,30 L170,30 L160,40Z" fill="#8a6a3a" {...ink} strokeWidth={3} />
      <text x={0} y={128} textAnchor="middle" fontFamily={FONT.hand} fontSize={72} fill={C.alertRed} transform="rotate(-2)">BRANCH 2</text>
      <path d={`M${-60 * arrow},200 L${60 * arrow},200 L${40 * arrow},182 M${60 * arrow},200 L${40 * arrow},218`} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/**
 * The back lot behind the shop, early morning: a big mango tree at the left with a monobloc chair under it and the
 * cardboard sign on the trunk, dirt and grass, the shop's back wall with its door at the right, a chicken.
 * `chicken` 0 hides it; `chickenAt` places it (feet, world px). `drop` 0..1 drops a mango onto the chair.
 */
export const Mangga: React.FC<{ chickenAt?: [number, number]; chickenUp?: number; drop?: number; sign?: boolean; children?: React.ReactNode }> = ({ chickenAt = [720, FLOOR], chickenUp = 0, drop = 0, sign = true, children }) => {
  const frame = useCurrentFrame();
  const TX = BB.tree;
  const BD = BB.backDoor;
  const sway = Math.sin(frame / 40) * 6;
  const leaves = ["#3e5a34", "#4a6a3a", "#35502e", "#55753f"];
  return (
    <g>
      <PinoyDefs />
      <BarberoDefs />
      <rect width={1080} height={1920} fill="url(#bbMorning)" />
      <circle cx={160} cy={560} r={520} fill="url(#bbSun)" />
      {/* far fence */}
      <rect x={0} y={1180} width={1080} height={16} fill="#5a4a3a" {...ink} strokeWidth={3} />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 80 - 10} y={1080} width={26} height={580 - 460} fill="#6a5a48" {...ink} strokeWidth={3} />)}
      {/* ground */}
      <rect x={0} y={1200} width={1080} height={1920 - 1200} fill="#5c5a3a" />
      <rect x={0} y={1200} width={1080} height={460} fill="#6a6a44" opacity={0.6} />
      <line x1={0} y1={1200} x2={1080} y2={1200} stroke={C.ink} strokeWidth={4} />
      <ellipse cx={420} cy={FLOOR + 30} rx={520} ry={70} fill="#4a4a2c" opacity={0.7} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${random(`gx${i}`) * 1080},${1300 + random(`gy${i}`) * 500} l6,-22 l6,22 l6,-18 l6,18`} fill="none" stroke="#7a8a44" strokeWidth={3} strokeLinecap="round" />)}
      {/* shop back wall with the door */}
      <rect x={700} y={560} width={380} height={FLOOR - 560} fill="#5a5a52" {...ink} strokeWidth={5} />
      <rect x={700} y={560} width={380} height={FLOOR - 560} fill="#2a2a24" opacity={0.3} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={700} y1={700 + i * 170} x2={1080} y2={700 + i * 170} stroke="#4a4a42" strokeWidth={3} />)}
      <rect x={760} y={700} width={140} height={120} fill="#1a1c22" {...ink} strokeWidth={5} />
      <line x1={830} y1={700} x2={830} y2={820} stroke={C.ink} strokeWidth={6} />
      <rect x={BD.x0 - 14} y={BD.top - 14} width={BD.x1 - BD.x0 + 28} height={FLOOR - BD.top + 14} fill="#2a2420" {...ink} strokeWidth={5} />
      <rect x={BD.x0} y={BD.top} width={BD.x1 - BD.x0} height={FLOOR - BD.top} fill="#161820" />
      <text x={(BD.x0 + BD.x1) / 2} y={BD.top - 40} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill="#dcd7c8" letterSpacing={5}>STAFF ONLY</text>
      {/* the tree */}
      <path d={`M${TX - 70},${FLOOR + 10} Q${TX - 40},${1200} ${TX - 40},${900} L${TX + 40},${900} Q${TX + 50},1200 ${TX + 80},${FLOOR + 10}Z`} fill="#5a3a24" {...ink} strokeWidth={6} />
      <path d={`M${TX - 30},${FLOOR} Q${TX - 10},1250 ${TX - 12},960`} fill="none" stroke="#3e2816" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${TX + 10},${900} Q${TX + 120},820 ${TX + 240},700`} fill="none" stroke="#5a3a24" strokeWidth={34} strokeLinecap="round" />
      <path d={`M${TX - 10},${900} Q${TX - 120},800 ${TX - 240},660`} fill="none" stroke="#5a3a24" strokeWidth={34} strokeLinecap="round" />
      <path d={`M${TX + 10},${900} Q${TX + 120},820 ${TX + 240},700 M${TX - 10},${900} Q${TX - 120},800 ${TX - 240},660`} fill="none" stroke={C.ink} strokeWidth={5} />
      <g transform={`translate(${sway},0)`}>
        {[[TX - 220, 640, 300, 190], [TX + 220, 660, 320, 200], [TX, 540, 380, 230], [TX - 60, 700, 360, 170], [TX + 120, 760, 280, 150]].map(([cx, cy, rx, ry], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={leaves[i % leaves.length]} {...ink} strokeWidth={5} />
        ))}
        {[[TX - 300, 760], [TX - 120, 840], [TX + 60, 860], [TX + 260, 800], [TX + 400, 740], [TX - 20, 620]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y}) rotate(${-10 + i * 6})`}>
            <path d="M0,-20 L0,-50" stroke="#3e2816" strokeWidth={4} />
            <ellipse cx={0} cy={0} rx={22} ry={30} fill={i % 2 ? "#c9a93a" : "#8fa83a"} {...ink} strokeWidth={3.5} />
          </g>
        ))}
      </g>
      {/* dappled light on the ground */}
      {[[200, 1420], [480, 1520], [640, 1440], [360, 1600]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={90} ry={26} fill="#ffe9b0" opacity={0.12 + 0.03 * Math.sin(frame / 30 + i)} />)}
      {/* the chair under the tree, and the sign on the trunk */}
      <g transform={`translate(${BB.chair},${FLOOR})`}><Monobloc facing={1} /></g>
      {sign ? <g transform={`translate(${TX + 10},${1000})`}><KartonSign /></g> : null}
      {/* a mango falling onto the chair */}
      {drop > 0 ? (
        <g transform={`translate(${BB.chair + 10},${880 + 560 * Math.min(1, drop) ** 2 - (drop > 1 ? 40 * Math.sin(Math.min(1, (drop - 1) * 2) * Math.PI) : 0)}) rotate(${drop * 300})`}>
          <ellipse cx={0} cy={0} rx={24} ry={32} fill="#c9a93a" {...ink} strokeWidth={3.5} />
        </g>
      ) : null}
      {children}
      {/* the chicken, in front */}
      <g transform={`translate(${chickenAt[0]},${chickenAt[1] - chickenUp})`}><Manok scale={0.7} facing={-1} /></g>
    </g>
  );
};
