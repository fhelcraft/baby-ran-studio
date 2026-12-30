import React from "react";
import { random, useCurrentFrame } from "remotion";
import type { Look } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { Coin, Fireworks, PF, PinoyDefs } from "./Pinoy";

/**
 * Sets and props for "Bigas sa bowl" (ep bb): the New Year swerte bowl, the family dining room at midnight and
 * the munisipyo facade with a thank-you tarp. Same flat ink style as Pinoy.tsx.
 * Anchors: `BB.table` (dining table box), `BB.bowl` (where the bowl sits on the table, bottom centre).
 */
export const BB = {
  floor: PF.floor,
  table: { x: 110, top: 1330, w: 860 },
  bowl: [560, 1330] as [number, number],
  clock: [250, 640] as [number, number],
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

// ---------- the bowl (bottom centre at 0,0; about 300 px wide at scale 1) ----------
/** Where the 12 eggs sit on the rice (local). Three rows, a pyramid. */
export const EGG_SPOTS: [number, number][] = [
  [-100, -150], [-50, -150], [0, -150], [50, -150], [100, -150],
  [-75, -200], [-25, -200], [25, -200], [75, -200],
  [-50, -250], [0, -250], [50, -250],
];
/** Where the coins land (local). */
export const COIN_SPOTS: [number, number][] = [
  [-124, -138], [-62, -130], [8, -128], [78, -132], [132, -142], [-30, -178], [44, -186], [-92, -192], [92, -218], [2, -232],
];

/** One egg, centre at the origin. */
export const Itlog: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={26} ry={34} fill="#f1e4c8" {...ink} strokeWidth={4} />
    <ellipse cx={-8} cy={-12} rx={8} ry={12} fill="#fff8e8" opacity={0.7} />
  </g>
);

/** Red envelope, centre at the origin. */
export const Ampao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-34} y={-50} width={68} height={100} rx={6} fill="#c8352b" {...ink} strokeWidth={4} />
    <path d="M-34,-50 L0,-18 L34,-50" fill="#a8261f" {...ink} strokeWidth={3.5} />
    <circle cy={14} r={16} fill="#e9c05a" stroke="#8a6a1e" strokeWidth={3} />
    <circle cy={14} r={7} fill="none" stroke="#8a6a1e" strokeWidth={3} />
  </g>
);

/** Two laurel leaves on a short stem, centre at the origin. */
export const Laurel: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M0,22 L0,-18" stroke="#3f5a2e" strokeWidth={5} strokeLinecap="round" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d},1)`}>
        <path d="M2,-4 q34,-40 70,-22 q-18,44 -70,30Z" fill="#5f8a44" {...ink} strokeWidth={3.5} />
        <path d="M6,-2 q30,-14 58,-14" stroke="#3f5a2e" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/**
 * The swerte bowl. `rice` 0..1 fill, `eggs` 0..12 (a fraction pops the latest egg in), `coinT` per-coin drop
 * progress 0..1 (`coins` = all resting), `ampao` / `laurel` 0..1 pop scale, `glow` 0..1 warm halo.
 */
export const Bowl: React.FC<{ rice?: number; eggs?: number; coins?: boolean; coinT?: number[]; ampao?: number; laurel?: number; glow?: number }> = ({
  rice = 1, eggs = 0, coins = false, coinT, ampao = 0, laurel = 0, glow = 0,
}) => {
  const nEggs = Math.floor(eggs);
  const frac = eggs - nEggs;
  const popS = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1.25 * Math.sin((Math.PI / 2) * Math.min(1, t * 1.2)) - 0.25 * t);
  return (
    <g>
      {glow > 0 ? <circle cy={-170} r={330} fill="url(#warmPool)" opacity={glow} /> : null}
      <ellipse cy={-2} rx={78} ry={12} fill="#0c0908" opacity={0.5} />
      <path d="M-150,-120 C-150,-40 -110,0 -60,0 L60,0 C110,0 150,-40 150,-120Z" fill="#3b5a78" {...ink} strokeWidth={6} />
      <path d="M-150,-120 C-150,-40 -110,0 -60,0 L-20,0 C-70,-10 -112,-50 -118,-120Z" fill="#4b6f90" opacity={0.6} />
      <path d="M-128,-96 q128,40 256,0" fill="none" stroke="#e9c05a" strokeWidth={6} opacity={0.8} />
      <ellipse cy={-120} rx={150} ry={40} fill="#5a7d9c" {...ink} strokeWidth={6} />
      <ellipse cy={-120} rx={134} ry={31} fill="#1b2a3a" />
      {rice > 0 ? (
        <g>
          <ellipse cy={-122} rx={134 * Math.min(1, 0.4 + 0.6 * rice)} ry={31 * Math.min(1, 0.4 + 0.6 * rice)} fill="#efe8d6" />
          {rice > 0.55 ? <ellipse cy={-124 - 14 * (rice - 0.55) / 0.45} rx={126} ry={30} fill="#f6f0df" {...ink} strokeWidth={3.5} /> : null}
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx={(random(`rg${i}`) - 0.5) * 220} cy={-126 - random(`rh${i}`) * 22 * rice} r={2.6} fill="#d9d1bb" opacity={rice} />
          ))}
        </g>
      ) : null}
      {EGG_SPOTS.map(([x, y], i) => {
        const s = i < nEggs ? 1 : i === nEggs ? popS(frac) : 0;
        return s > 0 ? <g key={i} transform={`translate(${x},${y})`}><Itlog s={s} /></g> : null;
      })}
      {ampao > 0 ? <g transform={`translate(150,-180) rotate(14) scale(${popS(ampao)})`}><Ampao /></g> : null}
      {laurel > 0 ? <g transform={`translate(0,-292) scale(${popS(laurel)})`}><Laurel /></g> : null}
      {COIN_SPOTS.map(([x, y], i) => {
        const t = coinT ? coinT[i] ?? 1 : coins ? 1 : 0;
        if (t <= 0) return null;
        const dy = -440 * (1 - t * t);
        const squash = t >= 1 ? 1 : 0.7;
        return <g key={i} transform={`translate(${x},${y + dy}) rotate(${t < 1 ? (1 - t) * 160 : -10 + i * 4})`}><Coin r={17} squash={squash} /></g>;
      })}
    </g>
  );
};

// ---------- hand props (hand at 0,0) ----------
/** Small rice sack, gripped at the tied end; the open mouth hangs down-left and pours. */
export const SakoBigas: React.FC = () => (
  <g transform="rotate(40)">
    <path d="M-42,14 L-48,130 Q0,150 48,130 L42,14Z" fill="#cdbf9c" {...ink} strokeWidth={4.5} />
    <path d="M-42,14 q42,22 84,0 q-6,-22 -42,-22 q-36,0 -42,22Z" fill="#b8a983" {...ink} strokeWidth={4} />
    <ellipse cx={0} cy={132} rx={47} ry={13} fill="#2a2118" {...ink} strokeWidth={4} />
    <text x={0} y={92} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill="#8a3a2a" transform="rotate(-6 0 80)">BIGAS</text>
    <path d="M-14,2 L0,-18 L14,2" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Falling rice: a tapered stream from `from` to `to` with loose grains, in world coords. */
export const RiceStream: React.FC<{ from: [number, number]; to: [number, number]; on: number }> = ({ from, to, on }) => {
  const frame = useCurrentFrame();
  if (on <= 0) return null;
  const [x0, y0] = from;
  const [x1, y1] = to;
  return (
    <g opacity={on}>
      <path d={`M${x0 - 10},${y0} L${x0 + 10},${y0} L${x1 + 22},${y1} L${x1 - 22},${y1}Z`} fill="#efe8d6" opacity={0.9} />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = ((frame * 0.09 + random(`rs${i}`)) % 1);
        const x = x0 + (x1 - x0) * t + (random(`rx${i}`) - 0.5) * 60 * t;
        const y = y0 + (y1 - y0) * t;
        return <circle key={i} cx={x} cy={y} r={3} fill="#f6f0df" />;
      })}
    </g>
  );
};

/** A ballot: white paper held at its bottom centre, one box ticked. */
export const Balota: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-210} width={160} height={210} rx={6} fill="#f6f2e6" {...ink} strokeWidth={5} />
    <rect x={-80} y={-210} width={160} height={38} rx={6} fill={C.signBlue} {...ink} strokeWidth={5} />
    <text x={0} y={-183} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill="#fff1c4" letterSpacing={3}>BALOTA</text>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(0,${-140 + i * 44})`}>
        <rect x={-62} y={-14} width={28} height={28} rx={4} fill="#fff" {...ink} strokeWidth={3.5} />
        <line x1={-20} y1={0} x2={60} y2={0} stroke="#9a9484" strokeWidth={5} strokeLinecap="round" />
        {i === 1 ? <path d="M-58,-2 L-50,10 L-36,-12" fill="none" stroke={C.alertRed} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </g>
    ))}
  </g>
);

/** Briefcase with bills sticking out, handle at the hand (0,0). */
export const Maleta: React.FC = () => (
  <g>
    <path d="M-22,0 q0,-26 22,-26 q22,0 22,26" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    <rect x={-74} y={6} width={148} height={104} rx={10} fill="#5a3b26" {...ink} strokeWidth={5} />
    <line x1={-74} y1={40} x2={74} y2={40} stroke={C.ink} strokeWidth={4} />
    <rect x={-14} y={30} width={28} height={20} rx={4} fill="#c9a24a" {...ink} strokeWidth={3} />
    {[-40, -10, 22].map((x, i) => (
      <rect key={i} x={x} y={-6 + (i % 2) * 6} width={34} height={22} rx={3} fill="#6fae5a" {...ink} strokeWidth={3} transform={`rotate(${-12 + i * 10} ${x + 17} ${4})`} />
    ))}
  </g>
);

// ---------- sets ----------
const WallClock: React.FC<{ cx: number; cy: number; minute: number }> = ({ cx, cy, minute }) => {
  const minA = (minute / 60) * Math.PI * 2;
  const hourA = ((11 + minute / 60) / 12) * Math.PI * 2;
  return (
    <g>
      <circle cx={cx} cy={cy} r={104} fill={C.stairCream} {...ink} strokeWidth={9} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={cx + Math.sin(a) * 82} y1={cy - Math.cos(a) * 82} x2={cx + Math.sin(a) * 94} y2={cy - Math.cos(a) * 94} stroke={C.ink} strokeWidth={i % 3 ? 4 : 8} />;
      })}
      <line x1={cx} y1={cy} x2={cx + Math.sin(hourA) * 50} y2={cy - Math.cos(hourA) * 50} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + Math.sin(minA) * 78} y2={cy - Math.cos(minA) * 78} stroke={C.alertRed} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={9} fill={C.ink} />
    </g>
  );
};

/**
 * The family dining room on New Year's Eve: striped wallpaper with a chair rail, a paper banner, wall clock
 * (`minute` past 11 PM; 60 = midnight), a curtained window with fireworks, a hanging lamp, two chairs and the
 * long table with a lace cloth. `dim` 0..1 is a brownout: the lamp dies and only the window keeps a cold glow.
 * Children are drawn before the dim overlay so they go dark with the room.
 */
export const HapagKainan: React.FC<{ minute?: number; dim?: number; fireworks?: boolean; children?: React.ReactNode }> = ({ minute = 58, dim = 0, fireworks = true, children }) => {
  const frame = useCurrentFrame();
  const Tb = BB.table;
  const [cx, cy] = BB.clock;
  const Wn = { x: 690, y: 540, w: 300, h: 380 };
  const lit = 1 - dim;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#2e2628" />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={i * 80} y={0} width={34} height={PF.floor - 150} fill="#342b2e" />
      ))}
      {/* chair rail and lower wall */}
      <rect x={0} y={1180} width={1080} height={PF.floor - 150 - 1180} fill="#241d1f" />
      <rect x={0} y={1168} width={1080} height={22} fill="#4a3324" {...ink} />
      {/* banner */}
      <path d="M40,420 Q540,500 1040,420" stroke="#0c0908" strokeWidth={4} fill="none" />
      <g transform="translate(540,470) rotate(-1.5)">
        <rect x={-330} y={-40} width={660} height={80} rx={6} fill="#f2ead2" {...ink} strokeWidth={5} />
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT.title} fontSize={48} fill={C.tvRed} letterSpacing={3}>MANIGONG BAGONG TAON</text>
      </g>
      {/* window with curtains */}
      <rect x={Wn.x - 18} y={Wn.y - 18} width={Wn.w + 36} height={Wn.h + 36} fill="#4a3324" {...ink} />
      <svg x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} viewBox={`${Wn.x} ${Wn.y} ${Wn.w} ${Wn.h}`}>
        <rect x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} fill="url(#phSky)" />
        {Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={Wn.x + random(`hw${i}`) * Wn.w} cy={Wn.y + random(`hz${i}`) * 200} r={2 + random(`hr${i}`) * 2} fill="#fffbe8" opacity={0.4 + 0.4 * Math.abs(Math.sin(frame / 18 + i))} />
        ))}
        {fireworks ? <Fireworks x0={Wn.x + 50} x1={Wn.x + Wn.w - 50} y0={Wn.y + 80} y1={Wn.y + 220} count={3} every={54} size={0.5} seed="hk" /> : null}
      </svg>
      <line x1={Wn.x + Wn.w / 2} y1={Wn.y} x2={Wn.x + Wn.w / 2} y2={Wn.y + Wn.h} stroke="#4a3324" strokeWidth={14} />
      <line x1={Wn.x} y1={Wn.y + Wn.h / 2} x2={Wn.x + Wn.w} y2={Wn.y + Wn.h / 2} stroke="#4a3324" strokeWidth={14} />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${Wn.x + Wn.w / 2 + d * (Wn.w / 2 + 30)},${Wn.y - 40} q${-d * 10},${Wn.h / 2} ${d * 40},${Wn.h + 60} L${Wn.x + Wn.w / 2 + d * (Wn.w / 2 + 70)},${Wn.y + Wn.h + 20} L${Wn.x + Wn.w / 2 + d * (Wn.w / 2 + 70)},${Wn.y - 40}Z`} fill="#8a4a30" {...ink} />
      ))}
      <WallClock cx={cx} cy={cy} minute={minute} />
      {/* hanging lamp */}
      <line x1={540} y1={0} x2={540} y2={250} stroke={C.ink} strokeWidth={5} />
      <path d="M470,320 L540,250 L610,320Z" fill="#8a4a30" {...ink} />
      <path d="M470,320 L610,320 L640,340 L440,340Z" fill="#6b3a26" {...ink} />
      <circle cx={540} cy={346} r={16} fill={lit > 0.3 ? "#fff1c4" : "#4a4238"} {...ink} strokeWidth={3.5} />
      {lit > 0 ? <path d="M470,336 L610,336 L920,1330 L160,1330Z" fill="url(#bulbCone)" opacity={0.6 * lit} /> : null}
      {lit > 0 ? <circle cx={540} cy={360} r={380} fill="url(#phWarm)" opacity={0.5 * lit} /> : null}
      {/* floor */}
      <rect x={0} y={PF.floor - 150} width={1080} height={1920 - PF.floor + 150} fill="#1c1812" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={PF.floor - 110 + i * 90} x2={1080} y2={PF.floor - 110 + i * 90} stroke="#130f0b" strokeWidth={5} />
      ))}
      {/* chairs behind the table */}
      {[300, 820].map((x) => (
        <g key={x}>
          <rect x={x - 70} y={1150} width={140} height={190} rx={10} fill="#4a3324" {...ink} />
          {[0, 1, 2].map((k) => <line key={k} x1={x - 40 + k * 40} y1={1170} x2={x - 40 + k * 40} y2={1320} stroke={C.ink} strokeWidth={4} />)}
        </g>
      ))}
      {/* table */}
      <rect x={Tb.x + 50} y={Tb.top + 40} width={28} height={PF.floor - Tb.top - 80} fill="#4a3324" {...ink} />
      <rect x={Tb.x + Tb.w - 78} y={Tb.top + 40} width={28} height={PF.floor - Tb.top - 80} fill="#4a3324" {...ink} />
      <path d={`M${Tb.x - 20},${Tb.top} h${Tb.w + 40} l-14,118 h-${Tb.w + 12}Z`} fill="#efe9d6" {...ink} />
      {Array.from({ length: Math.floor((Tb.w + 40) / 44) }).map((_, i) => (
        <circle key={i} cx={Tb.x - 20 + 22 + i * 44} cy={Tb.top + 118} r={13} fill="#efe9d6" {...ink} strokeWidth={3.5} />
      ))}
      <path d={`M${Tb.x + 20},${Tb.top + 60} h${Tb.w - 40}`} stroke="#d9d1bb" strokeWidth={4} strokeDasharray="14 10" />
      {/* plates and glasses left and right, leaving the centre for the bowl */}
      {[Tb.x + 150, Tb.x + Tb.w - 150].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={Tb.top + 2} rx={92} ry={26} fill="#f2efe4" {...ink} />
          <ellipse cx={x} cy={Tb.top} rx={62} ry={16} fill="none" stroke="#cfcab3" strokeWidth={4} />
          <rect x={x + 100} y={Tb.top - 70} width={34} height={72} rx={5} fill="#bfe3ef" opacity={0.85} {...ink} strokeWidth={3.5} />
        </g>
      ))}
      {children}
      {dim > 0 ? (
        <g>
          <rect width={1080} height={1920} fill="#05070f" opacity={0.86 * dim} />
          <rect x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} fill="#8fb4d9" opacity={0.18 * dim} />
          <ellipse cx={Wn.x + Wn.w / 2} cy={Tb.top} rx={420} ry={260} fill="#8fb4d9" opacity={0.08 * dim} />
        </g>
      ) : null}
    </g>
  );
};

/** A thank-you tarpaulin hung between two columns; top centre at the origin. The portrait is a stick head. */
export const TarpSalamat: React.FC<{ w?: number; h?: number; politiko: Look }> = ({ w = 520, h = 330, politiko }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 16) * 4;
  const x0 = -w / 2;
  return (
    <g>
      <g stroke="#0c0908" strokeWidth={6} strokeLinecap="round">
        <line x1={x0 + 14} y1={12} x2={x0 - 70} y2={-60} />
        <line x1={-x0 - 14} y1={12} x2={-x0 + 70} y2={-60} />
        <line x1={x0 + 14} y1={h - 12} x2={x0 - 70} y2={h + 50} />
        <line x1={-x0 - 14} y1={h - 12} x2={-x0 + 70} y2={h + 50} />
      </g>
      <path d={`M${x0},0 L${-x0},0 L${-x0},${h} Q${-x0 / 2},${h + 10 + sway} 0,${h} Q${x0 / 2},${h - 10 - sway} ${x0},${h}Z`} fill="#f2ead2" {...ink} strokeWidth={8} />
      <rect x={x0 + 12} y={12} width={w - 24} height={h - 26} fill="none" stroke={C.tvRed} strokeWidth={6} />
      {[[x0 + 14, 12], [-x0 - 14, 12], [x0 + 14, h - 12], [-x0 - 14, h - 12]].map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r={9} fill="#8f969b" stroke={C.ink} strokeWidth={3.5} />
      ))}
      {/* portrait */}
      <circle cx={x0 + 110} cy={h / 2} r={78} fill="#aeb9be" {...ink} strokeWidth={6} />
      <path d={`M${x0 + 110 - 70},${h / 2 + 76} q70,-70 140,0Z`} fill={politiko.body} />
      <circle cx={x0 + 110} cy={h / 2 - 12} r={48} fill={politiko.skin ?? C.skin} {...ink} strokeWidth={5} />
      {[-1, 1].map((s) => <circle key={s} cx={x0 + 110 + s * 12} cy={h / 2 - 10} r={5} fill={C.ink} />)}
      <path d={`M${x0 + 96},${h / 2 + 8} q14,12 28,0`} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      {politiko.tie ? <path d={`M${x0 + 110},${h / 2 + 40} l-8,18 l8,22 l8,-22Z`} fill={politiko.tie} {...ink} strokeWidth={3} /> : null}
      <circle cx={x0 + 110} cy={h / 2} r={78} fill="none" {...ink} strokeWidth={6} />
      <text x={x0 + 210} y={h / 2 - 40} fontFamily={FONT.title} fontSize={62} fill={C.tvRed} letterSpacing={2}>MARAMING</text>
      <text x={x0 + 210} y={h / 2 + 26} fontFamily={FONT.title} fontSize={62} fill={C.tvRed} letterSpacing={2}>SALAMAT PO!</text>
      <text x={x0 + 212} y={h / 2 + 72} fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill={C.ink} letterSpacing={4}>PARA SA BAYAN</text>
    </g>
  );
};

/**
 * The munisipyo at night: a floodlit facade with a pediment, five columns, a double door and wide steps down to
 * the plaza. The thank-you tarp hangs between the columns. Children stand on the plaza (floor PF.floor).
 */
export const Munisipyo: React.FC<{ politiko: Look; children?: React.ReactNode }> = ({ politiko, children }) => {
  const frame = useCurrentFrame();
  const base = 1440;
  const cols = [120, 330, 540, 750, 960];
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={random(`ms${i}`) * 1080} cy={random(`mt${i}`) * 520} r={1.5 + random(`mr${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {/* facade */}
      <rect x={40} y={700} width={1000} height={base - 700} fill="#4f4a3e" {...ink} />
      <path d="M20,700 L540,560 L1060,700Z" fill="#5c5648" {...ink} />
      <path d="M60,700 L540,580 L1020,700Z" fill="none" stroke={C.ink} strokeWidth={4} opacity={0.6} />
      <rect x={20} y={696} width={1040} height={44} fill="#6a6353" {...ink} />
      <text x={540} y={668} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="#d9d1bb" letterSpacing={6}>MUNISIPYO</text>
      {/* door */}
      <rect x={470} y={1140} width={140} height={base - 1140} fill="#2a1f18" {...ink} />
      <line x1={540} y1={1140} x2={540} y2={base} stroke={C.ink} strokeWidth={4} />
      <rect x={470} y={1140} width={140} height={base - 1140} fill="url(#phWarm)" opacity={0.5} />
      {/* columns with light and shadow sides */}
      {cols.map((x) => (
        <g key={x}>
          <rect x={x - 36} y={740} width={72} height={base - 740} fill="#8d8a7b" {...ink} />
          <rect x={x - 36} y={740} width={26} height={base - 740} fill="#605d52" opacity={0.7} />
          <rect x={x - 46} y={736} width={92} height={30} rx={4} fill="#a19d8c" {...ink} />
          <rect x={x - 46} y={base - 30} width={92} height={30} rx={4} fill="#a19d8c" {...ink} />
          <ellipse cx={x} cy={base + 110} rx={120} ry={60} fill="url(#phWarm)" opacity={0.35} />
        </g>
      ))}
      <g transform="translate(540,706)">
        <TarpSalamat politiko={politiko} />
      </g>
      {/* steps */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 - i * 14} y={base + i * 50} width={1000 + i * 28} height={50} fill={i % 2 ? "#5a5648" : "#6a6557"} {...ink} />
      ))}
      <rect x={0} y={PF.floor - 20} width={1080} height={1920 - PF.floor + 20} fill="#2a2520" {...ink} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={0} y1={PF.floor + 60 + i * 80} x2={1080} y2={PF.floor + 60 + i * 80} stroke="#1c1814" strokeWidth={5} />
      ))}
      <ellipse cx={540} cy={PF.floor + 10} rx={520} ry={90} fill="url(#phWarm)" opacity={0.3} />
      {children}
    </g>
  );
};
