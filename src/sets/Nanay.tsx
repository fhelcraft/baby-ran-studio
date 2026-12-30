import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { Fireworks, Kaldero, Parol, PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for "Para kay Nanay" (nb): the small house seen from the path outside, the one-burner kitchen, the altar
 * corner, the window the family watches the fireworks from, and the wallet insert. Same flat ink style as
 * `Pinoy.tsx`; anchors in `NB`. New file: nothing in the shared sets changes.
 */
export const NB = {
  floor: PF.floor,
  // outside
  window: { x: 420, y: 900, w: 240, h: 260 },
  door: { x: 170, y: 1130, w: 160 },
  // kitchen
  stove: [250, 1292] as [number, number],
  table: { x: 520, top: 1370, w: 480 },
  seats: [600, 760, 920],
  seatHip: 1432,
  // altar
  shelf: { x: 520, y: 1010, w: 400 },
  candle: [600, 1010] as [number, number],
  // window room
  bintana: { x: 190, y: 560, w: 700, h: 620 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const NanayDefs: React.FC = () => (
  <defs>
    <linearGradient id="nbDusk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3a2436" />
      <stop offset="0.55" stopColor="#8a4a3a" />
      <stop offset="1" stopColor="#e2a748" />
    </linearGradient>
    <radialGradient id="nbCandle">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.7} />
      <stop offset="0.5" stopColor="#ffb860" stopOpacity={0.25} />
      <stop offset="1" stopColor="#ffb860" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="nbCool">
      <stop offset="0" stopColor="#7fa6d6" stopOpacity={0.35} />
      <stop offset="1" stopColor="#7fa6d6" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Plywood wall with vertical seams, from y 0 to `to`. */
const Plywood: React.FC<{ to: number; tone?: string; seam?: string }> = ({ to, tone = "#4a3d30", seam = "#3b3026" }) => (
  <g>
    <rect width={1080} height={to} fill={tone} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={i * 150 + 40} y1={0} x2={i * 150 + 40} y2={to} stroke={seam} strokeWidth={6} />)}
    {Array.from({ length: 24 }).map((_, i) => (
      <line key={`k${i}`} x1={random(`nbk${i}`) * 1080} y1={random(`nbl${i}`) * to} x2={random(`nbk${i}`) * 1080 + 30} y2={random(`nbl${i}`) * to + 8} stroke={seam} strokeWidth={3} opacity={0.6} />
    ))}
  </g>
);

/** Cement floor from `from` down, with the floor line at NB.floor. */
const Semento: React.FC<{ from: number }> = ({ from }) => (
  <g>
    <rect x={0} y={from} width={1080} height={1920 - from} fill="#2a2622" />
    <line x1={0} y1={from} x2={1080} y2={from} {...ink} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={from + 60 + i * 90} x2={1080} y2={from + 60 + i * 90} stroke="#1e1b18" strokeWidth={4} />)}
  </g>
);

/** Hanging bulb with its warm pool (`on` 0..1). */
const Bombilya: React.FC<{ x: number; y: number; on?: number }> = ({ x, y, on = 1 }) => (
  <g>
    <line x1={x} y1={0} x2={x} y2={y - 24} stroke={C.ink} strokeWidth={5} />
    <circle cx={x} cy={y} r={24} fill={on > 0.5 ? "#fff1c4" : "#6a655a"} {...ink} />
    <circle cx={x} cy={y + 20} r={380} fill="url(#phWarm)" opacity={0.55 * on} />
  </g>
);

/** Small window-frame cross. */
const Krus: React.FC<{ x: number; y: number; w: number; h: number; color?: string }> = ({ x, y, w, h, color = "#4a3324" }) => (
  <g>
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={color} strokeWidth={14} />
    <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={color} strokeWidth={14} />
  </g>
);

// ---------- 1. the house from the path, at night ----------
/**
 * A small hollow-block house with a tin roof, one lit window (children of `inside` are drawn in it, in a
 * 240 x 260 box), a wooden door and a clothesline; the neighbour's bigger house to the right has Christmas lights.
 * `fireworks` 0..1 = how much is going on in the sky; `parol` hangs the one small lantern under the eave.
 */
export const TapatNgBahay: React.FC<{ fireworks?: number; inside?: React.ReactNode; parol?: boolean; children?: React.ReactNode }> = ({ fireworks = 0.3, inside, parol = true, children }) => {
  const frame = useCurrentFrame();
  const W = NB.window;
  const D = NB.door;
  const blink = (i: number) => (Math.floor(frame / 9 + i) % 3 === 0 ? 1 : 0.35);
  const lights = ["#ff4a3a", C.capYellow, C.optionGreen, "#7fd6ff", "#ff8ad0"];
  return (
    <g>
      <PinoyDefs />
      <NanayDefs />
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={random(`nbs${i}`) * 1080} cy={random(`nbt${i}`) * 700} r={1.5 + random(`nbu${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {fireworks > 0 ? <Fireworks count={Math.max(1, Math.round(4 * fireworks))} every={fireworks > 0.7 ? 46 : 80} x0={120} x1={1000} y0={220} y1={560} size={0.45 + 0.4 * fireworks} seed="nbfw" /> : null}
      {/* ground */}
      <rect x={0} y={1480} width={1080} height={440} fill="#2a2420" />
      <line x1={0} y1={1480} x2={1080} y2={1480} {...ink} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={random(`nbg${i}`) * 1080} cy={1520 + random(`nbh${i}`) * 380} rx={14 + random(`nbi${i}`) * 26} ry={5} fill="#1f1a17" />)}
      {/* neighbour's house, right */}
      <g>
        <rect x={850} y={700} width={300} height={780} fill="#3a3038" {...ink} />
        <path d="M820,700 L1000,560 L1180,700Z" fill="#2a2026" {...ink} />
        <rect x={900} y={820} width={110} height={130} fill={C.amber} {...ink} />
        <rect x={900} y={1060} width={110} height={130} fill={C.amber} {...ink} opacity={0.8} />
        <path d="M830,712 Q1000,790 1160,712" stroke="#0c0908" strokeWidth={4} fill="none" />
        {Array.from({ length: 9 }).map((_, i) => {
          const t = i / 8;
          const x = 830 + t * 330;
          const y = 712 + 4 * (1 - (2 * t - 1) ** 2) * 19;
          return <circle key={i} cx={x} cy={y + 10} r={7} fill={lights[i % 5]} opacity={blink(i)} />;
        })}
      </g>
      {/* the small house */}
      <g>
        <rect x={110} y={790} width={680} height={700} fill="#5a5248" {...ink} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <g key={r}>
            <line x1={110} y1={870 + r * 105} x2={790} y2={870 + r * 105} stroke="#4a433b" strokeWidth={4} />
            {[0, 1, 2, 3].map((c) => <line key={c} x1={110 + c * 170 + (r % 2) * 85} y1={870 + r * 105} x2={110 + c * 170 + (r % 2) * 85} y2={975 + r * 105} stroke="#4a433b" strokeWidth={4} />)}
          </g>
        ))}
        <rect x={110} y={1420} width={680} height={70} fill="#4a433b" />
        {/* tin roof */}
        <path d="M60,800 L300,700 L860,700 L840,800Z" fill="#3b3a3c" {...ink} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={320 + i * 66} y1={704} x2={300 + i * 66} y2={796} stroke="#2a292b" strokeWidth={5} />)}
        <rect x={60} y={796} width={790} height={18} fill="#2a292b" {...ink} strokeWidth={4} />
        {/* door */}
        <rect x={D.x} y={D.y} width={D.w} height={1490 - D.y} fill="#3a2718" {...ink} strokeWidth={6} />
        <rect x={D.x + 22} y={D.y + 30} width={D.w - 44} height={140} fill="none" {...ink} strokeWidth={4} />
        <rect x={D.x + 22} y={D.y + 200} width={D.w - 44} height={130} fill="none" {...ink} strokeWidth={4} />
        <circle cx={D.x + D.w - 34} cy={D.y + 190} r={9} fill={C.amber} {...ink} strokeWidth={3} />
        {/* window with the light on */}
        <rect x={W.x - 18} y={W.y - 18} width={W.w + 36} height={W.h + 36} fill="#4a3324" {...ink} strokeWidth={6} />
        <svg x={W.x} y={W.y} width={W.w} height={W.h} viewBox="0 0 240 260">
          <rect width={240} height={260} fill="#c98a3a" />
          <rect width={240} height={260} fill="url(#phWarm)" />
          <rect x={0} y={200} width={240} height={60} fill="#5a3a26" opacity={0.6} />
          {inside}
        </svg>
        <Krus x={W.x} y={W.y} w={W.w} h={W.h} />
        <rect x={W.x - 30} y={W.y + W.h + 18} width={W.w + 60} height={20} fill="#4a3324" {...ink} strokeWidth={4} />
        <ellipse cx={W.x + W.w / 2} cy={1500} rx={300} ry={60} fill="url(#phWarm)" opacity={0.5} />
        {parol ? <Parol x={720} y={880} r={34} /> : null}
      </g>
      {/* clothesline: house corner to a pole */}
      <rect x={1010} y={1180} width={16} height={300} fill="#241a16" {...ink} strokeWidth={3} />
      <path d="M790,1130 Q900,1180 1018,1190" stroke="#0c0908" strokeWidth={4} fill="none" />
      {[[820, "#7a8f9a", 70, 110], [890, "#b8503e", 56, 70], [950, "#e9e2c8", 80, 60]].map(([x, col, w, h], i) => {
        const sway = Math.sin(frame / 16 + i) * 8;
        const y = 1130 + ((Number(x) - 790) / 228) * 60;
        return <path key={i} d={`M${Number(x) - Number(w) / 2},${y} h${w} l${sway - 6},${h} h-${Number(w) - 12}Z`} fill={String(col)} {...ink} strokeWidth={3.5} />;
      })}
      {children}
    </g>
  );
};

// ---------- 2. the one-burner kitchen ----------
/** Plate with a mound of rice (`kanin` 0..1) and optionally a sardine on it; plate bottom at the origin. */
export const PlatoKanin: React.FC<{ kanin?: number; sardinas?: boolean; rx?: number }> = ({ kanin = 1, sardinas = false, rx = 96 }) => (
  <g>
    <ellipse cx={0} cy={0} rx={rx} ry={rx * 0.3} fill="#f2efe4" {...ink} />
    <ellipse cx={0} cy={-3} rx={rx * 0.72} ry={rx * 0.18} fill="none" stroke="#cfcab3" strokeWidth={3} />
    {kanin > 0 ? <path d={`M${-rx * 0.6},-6 q${rx * 0.6},${-rx * 0.7 * kanin} ${rx * 1.2},0Z`} fill="#fffbe8" {...ink} strokeWidth={3.5} /> : null}
    {sardinas ? <ellipse cx={rx * 0.1} cy={-rx * 0.42 * kanin - 6} rx={rx * 0.34} ry={rx * 0.1} fill="#b8503e" {...ink} strokeWidth={3} /> : null}
  </g>
);

/** Sardine can standing on the origin. `open` lifts the lid. */
export const LataSardinas: React.FC<{ open?: boolean; scale?: number }> = ({ open = false, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-44} y={-60} width={88} height={60} rx={6} fill="#c8241c" {...ink} />
    <rect x={-44} y={-40} width={88} height={18} fill={C.capYellow} />
    <text x={0} y={-26} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} fill={C.ink} letterSpacing={1}>SARDINAS</text>
    {open ? <path d="M-44,-60 L-30,-96 L44,-96 L44,-60Z" fill="#b4bbc0" {...ink} strokeWidth={3.5} /> : <ellipse cx={0} cy={-60} rx={44} ry={8} fill="#b4bbc0" {...ink} strokeWidth={3.5} />}
  </g>
);

/** Gas flame under the pot. */
const Apoy: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[-1, 0, 1].map((k) => {
        const h = 22 + 10 * Math.abs(Math.sin(frame / 2.3 + k));
        return <path key={k} d={`M${x + k * 28 - 10},${y} q10,-${h} 20,0Z`} fill={k ? "#4f9cff" : "#ffd36a"} opacity={0.9} />;
      })}
    </g>
  );
};

/**
 * The kitchen: plywood wall, a window (night sky, or the orange of a December dusk), the calendar with `day`, a
 * shelf with the sardines and the rice, the single-burner stove on a side table, and the dining table under a
 * plastic mantel. Children drawn with `behind` sit behind the table (hip at NB.seatHip, `hideLegs`); `children`
 * draw in front. `cooking` lights the burner.
 */
export const KusinangTipid: React.FC<{ day?: number; time?: "night" | "dusk"; pot?: boolean; cooking?: boolean; behind?: React.ReactNode; table?: React.ReactNode; children?: React.ReactNode }> = ({
  day = 31, time = "night", pot = true, cooking = false, behind, table, children,
}) => {
  const frame = useCurrentFrame();
  const night = time === "night";
  const [sx, sy] = NB.stove;
  const Tb = NB.table;
  return (
    <g>
      <PinoyDefs />
      <NanayDefs />
      <Plywood to={1520} tone={night ? "#4a3d30" : "#5a4636"} seam={night ? "#3b3026" : "#4a3828"} />
      {/* window */}
      <rect x={622} y={582} width={296} height={316} fill="#4a3324" {...ink} />
      <svg x={640} y={600} width={260} height={280} viewBox="640 600 260 280">
        <rect x={640} y={600} width={260} height={280} fill={night ? "url(#phSky)" : "url(#nbDusk)"} />
        {night
          ? Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={650 + random(`nkw${i}`) * 240} cy={610 + random(`nkz${i}`) * 180} r={2 + random(`nkr${i}`) * 2} fill="#fffbe8" opacity={0.4 + 0.4 * Math.abs(Math.sin(frame / 18 + i))} />)
          : <circle cx={700} cy={800} r={46} fill="#ffd98a" opacity={0.9} />}
        <path d="M640,860 L700,820 L740,840 L790,800 L840,830 L900,790 L900,880 L640,880Z" fill="#1d1418" />
      </svg>
      <Krus x={640} y={600} w={260} h={280} />
      {!night ? <rect x={640} y={600} width={260} height={280} fill="url(#phWarm)" opacity={0.5} /> : null}
      {!night ? <polygon points="640,880 900,880 1000,1520 400,1520" fill="url(#phWarm)" opacity={0.35} /> : null}
      {/* calendar */}
      <g>
        <rect x={160} y={620} width={170} height={210} rx={8} fill={C.paper} {...ink} strokeWidth={6} />
        <rect x={160} y={620} width={170} height={58} rx={8} fill={C.alertRed} {...ink} strokeWidth={6} />
        <text x={245} y={664} textAnchor="middle" fontFamily={FONT.title} fontSize={42} fill="#fff1c4">DIS</text>
        <text x={245} y={800} textAnchor="middle" fontFamily={FONT.title} fontSize={112} fill={C.ink}>{day}</text>
        <circle cx={245} cy={608} r={8} fill={C.steel} {...ink} strokeWidth={3} />
      </g>
      {/* shelf: sardines, rice, glasses, toyo */}
      <rect x={100} y={930} width={420} height={16} fill="#6b4a33" {...ink} strokeWidth={3.5} />
      {[140, 460].map((x) => <path key={x} d={`M${x},946 l0,40 l${x < 300 ? 36 : -36},-40Z`} fill="#5a3d2a" {...ink} strokeWidth={3} />)}
      <g transform="translate(160,930)"><LataSardinas scale={0.9} /></g>
      <g transform="translate(250,930)"><LataSardinas scale={0.9} /></g>
      <path d="M300,930 q0,-70 50,-80 q50,10 50,80Z" fill="#e9e2c8" {...ink} />
      <text x={350} y={905} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={16} fill="#5a3a26">BIGAS</text>
      {[412, 448].map((x) => <path key={x} d={`M${x - 14},930 l4,-50 h20 l4,50Z`} fill="#bfe3ff" opacity={0.7} {...ink} strokeWidth={3} />)}
      <rect x={478} y={860} width={26} height={70} rx={6} fill="#2a1c14" {...ink} strokeWidth={3} />
      {/* bulb */}
      <Bombilya x={760} y={330} on={night ? 1 : 0} />
      {/* floor */}
      <Semento from={1520} />
      {/* side table with the single burner */}
      <rect x={90} y={sy + 44} width={320} height={26} fill="#6b4a33" {...ink} />
      {[110, 370].map((x) => <rect key={x} x={x} y={sy + 70} width={22} height={NB.floor - sy - 70} fill="#4a3324" {...ink} strokeWidth={3.5} />)}
      <rect x={sx - 90} y={sy} width={180} height={44} rx={10} fill="#8a8f86" {...ink} />
      <ellipse cx={sx} cy={sy + 6} rx={62} ry={16} fill="#2a2a2a" {...ink} />
      <circle cx={sx - 70} cy={sy + 24} r={10} fill="#2a2a2a" {...ink} strokeWidth={3} />
      <rect x={sx + 100} y={sy - 90} width={70} height={134} rx={10} fill="#3f7a4a" {...ink} />
      <rect x={sx + 120} y={sy - 106} width={30} height={20} fill="#2a2a2a" {...ink} strokeWidth={3} />
      {pot ? (
        <g>
          {cooking ? <Apoy x={sx} y={sy + 2} /> : null}
          <g transform={`translate(${sx},${sy - 72})`}><Kaldero /></g>
        </g>
      ) : null}
      {/* the people behind the table */}
      {behind}
      {/* dining table under a plastic mantel */}
      <g>
        <path d={`M${Tb.x - 16},${Tb.top} h${Tb.w + 32} l10,190 h-${Tb.w + 52}Z`} fill="#8aa0b8" {...ink} />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={Tb.x + 10 + (i % 8) * 64} cy={Tb.top + 40 + Math.floor(i / 8) * 52} r={9} fill="#f2efe4" opacity={0.55} />
        ))}
        <path d={`M${Tb.x - 16},${Tb.top} h${Tb.w + 32} l3,40 h-${Tb.w + 38}Z`} fill="#9db3c9" />
        {[Tb.x + 30, Tb.x + Tb.w - 50].map((x) => <rect key={x} x={x} y={Tb.top + 190} width={22} height={NB.floor - Tb.top - 190} fill="#4a3324" {...ink} strokeWidth={3.5} />)}
        {table}
      </g>
      {children}
    </g>
  );
};

// ---------- 3. the altar corner ----------
/** Candle on the origin, `h` tall. `lit` 0..1 grows the flame and its pool. */
export const Kandila: React.FC<{ h?: number; lit?: number; w?: number }> = ({ h = 120, lit = 1, w = 30 }) => {
  const frame = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(frame / 1.7) * Math.cos(frame / 3.1);
  return (
    <g>
      {lit > 0 ? <circle cx={0} cy={-h - 30} r={520 * lit} fill="url(#nbCandle)" opacity={flick} /> : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill="#fff6dc" {...ink} strokeWidth={4} />
      <path d={`M${-w / 2},${-h} q${w / 2},14 ${w},0`} fill="#e9dcbb" stroke="none" />
      <line x1={0} y1={-h} x2={0} y2={-h - 14} stroke={C.ink} strokeWidth={3} />
      {lit > 0 ? (
        <g transform={`translate(0,${-h - 14}) scale(${lit * flick})`}>
          <path d={`M0,0 q-20,-26 ${-2 + Math.sin(frame / 2) * 4},-62 q22,36 2,62Z`} fill="#ffb347" stroke="#d9772a" strokeWidth={3} />
          <path d={`M0,-6 q-9,-16 0,-34 q9,18 0,34Z`} fill="#fff6dc" />
        </g>
      ) : null}
    </g>
  );
};

/**
 * The altar: a wall shelf with the Santo Niño, a framed Sacred Heart, plastic flowers and the candle (`lit`),
 * a rosary hanging from the shelf, a woven banig on the floor. Dim and bluish until the candle is lit.
 */
export const Altar: React.FC<{ lit?: number; children?: React.ReactNode }> = ({ lit = 0, children }) => {
  const S = NB.shelf;
  const [cx, cy] = NB.candle;
  return (
    <g>
      <PinoyDefs />
      <NanayDefs />
      <Plywood to={1520} tone="#3d3229" seam="#2f261f" />
      {/* a small high window at the right, night */}
      <rect x={880} y={420} width={150} height={150} fill="#4a3324" {...ink} />
      <rect x={894} y={434} width={122} height={122} fill="url(#phSky)" />
      <circle cx={955} cy={495} r={420} fill="url(#nbCool)" opacity={0.6} />
      {/* shelf */}
      <rect x={S.x - 24} y={S.y} width={S.w + 48} height={22} fill="#6b4a33" {...ink} />
      {[S.x + 20, S.x + S.w - 20].map((x) => <path key={x} d={`M${x},${S.y + 22} l0,56 l${x < 700 ? 50 : -50},-56Z`} fill="#5a3d2a" {...ink} strokeWidth={3.5} />)}
      {/* lace runner */}
      <path d={`M${S.x - 24},${S.y} h${S.w + 48} v12 ${Array.from({ length: 14 }).map(() => "q-16,22 -32,0").join(" ")} Z`} fill="#f2efe4" opacity={0.85} />
      {/* Santo Niño */}
      <g transform={`translate(${S.x + S.w / 2 + 70},${S.y})`}>
        <rect x={-50} y={-30} width={100} height={30} rx={6} fill="#6b4a33" {...ink} strokeWidth={3.5} />
        <path d="M-40,-30 L-34,-170 L34,-170 L40,-30Z" fill="#b8302a" {...ink} />
        <path d="M-24,-30 L-20,-150 L20,-150 L24,-30Z" fill="#f2efe4" {...ink} strokeWidth={3} />
        <circle cx={0} cy={-192} r={24} fill={C.skin} {...ink} strokeWidth={4} />
        <path d="M-22,-210 L-18,-236 L-8,-218 L0,-242 L8,-218 L18,-236 L22,-210Z" fill={C.capYellow} {...ink} strokeWidth={3} />
        <circle cx={-18} cy={-110} r={10} fill={C.capYellow} {...ink} strokeWidth={3} />
      </g>
      {/* framed Sacred Heart */}
      <g transform={`translate(${S.x + 70},${S.y})`}>
        <rect x={-60} y={-170} width={120} height={160} fill="#6b4a33" {...ink} />
        <rect x={-48} y={-158} width={96} height={136} fill="#e4d4a8" {...ink} strokeWidth={3} />
        <path d="M0,-70 C-34,-96 -20,-124 0,-106 C20,-124 34,-96 0,-70Z" fill="#c8241c" {...ink} strokeWidth={3} />
        <path d="M-12,-128 q12,-12 24,0" fill="none" stroke={C.amber} strokeWidth={4} />
        <polygon points="-6,-170 6,-170 0,-184" fill={C.amber} />
      </g>
      {/* plastic flowers */}
      <g transform={`translate(${S.x + S.w - 50},${S.y})`}>
        <path d="M-22,0 l-6,-64 h56 l-6,64Z" fill="#7fa6d6" {...ink} strokeWidth={3.5} />
        {[[-26, -96, "#e86a9a"], [0, -112, "#ffd23f"], [26, -92, "#e86a9a"], [10, -84, "#c8241c"]].map(([x, y, col], i) => (
          <g key={i}>
            <line x1={0} y1={-60} x2={Number(x)} y2={Number(y) + 10} stroke="#3f7a4a" strokeWidth={4} />
            <circle cx={Number(x)} cy={Number(y)} r={14} fill={String(col)} {...ink} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* rosary hanging from the shelf edge */}
      <path d={`M${S.x + 190},${S.y + 22} q-40,120 0,170 q40,-50 0,-170`} fill="none" stroke="#6b4a33" strokeWidth={5} strokeDasharray="6 8" />
      <path d={`M${S.x + 184},${S.y + 192} h12 M${S.x + 190},${S.y + 184} v22`} stroke="#c9a24a" strokeWidth={5} />
      {/* candle */}
      <g transform={`translate(${cx},${cy})`}><Kandila h={110} lit={lit} /></g>
      {/* floor and banig */}
      <Semento from={1520} />
      <g>
        <path d="M160,1600 h760 l40,110 h-840Z" fill="#8a6a3a" {...ink} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={176 + i * 64} y1={1600} x2={186 + i * 64 + 30} y2={1710} stroke="#6b4e28" strokeWidth={3} />)}
        {[0, 1, 2].map((i) => <line key={i} x1={166 + i * 10} y1={1628 + i * 28} x2={930 + i * 12} y2={1628 + i * 28} stroke="#6b4e28" strokeWidth={3} />)}
      </g>
      {children}
    </g>
  );
};

// ---------- 4. the window the family watches from ----------
/**
 * Inside the house: a wide wooden window with curtains, the night outside with fireworks (`count` shells,
 * `size`), coloured light falling onto the sill and floor when they burst. Children stand at NB.floor.
 */
export const BintanaLoob: React.FC<{ count?: number; size?: number; every?: number; children?: React.ReactNode }> = ({ count = 3, size = 0.7, every = 60, children }) => {
  const frame = useCurrentFrame();
  const B = NB.bintana;
  const glow = 0.25 + 0.2 * Math.abs(Math.sin(frame / 9)) + 0.1 * Math.abs(Math.sin(frame / 4.3));
  return (
    <g>
      <PinoyDefs />
      <NanayDefs />
      <Plywood to={1520} tone="#3a3129" seam="#2d2620" />
      <rect x={B.x - 26} y={B.y - 26} width={B.w + 52} height={B.h + 52} fill="#4a3324" {...ink} strokeWidth={6} />
      <svg x={B.x} y={B.y} width={B.w} height={B.h} viewBox={`${B.x} ${B.y} ${B.w} ${B.h}`}>
        <rect x={B.x} y={B.y} width={B.w} height={B.h} fill="url(#phSky)" />
        {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={B.x + random(`nbw${i}`) * B.w} cy={B.y + random(`nbx${i}`) * 300} r={1.5 + random(`nby${i}`) * 2} fill="#fffbe8" opacity={0.3 + 0.4 * Math.abs(Math.sin(frame / 18 + i))} />)}
        {count > 0 ? <Fireworks count={count} every={every} x0={B.x + 80} x1={B.x + B.w - 80} y0={B.y + 90} y1={B.y + 330} size={size} seed="nbwin" /> : null}
        {/* rooftops of the neighbours */}
        <path d={`M${B.x},${B.y + 470} L${B.x + 120},${B.y + 400} L${B.x + 220},${B.y + 440} L${B.x + 330},${B.y + 360} L${B.x + 450},${B.y + 420} L${B.x + 560},${B.y + 380} L${B.x + B.w},${B.y + 430} L${B.x + B.w},${B.y + B.h} L${B.x},${B.y + B.h}Z`} fill="#1d1418" />
        {[[B.x + 150, B.y + 470], [B.x + 380, B.y + 440], [B.x + 600, B.y + 460]].map(([x, y], i) => <rect key={i} x={x} y={y} width={26} height={30} fill={C.amber} opacity={0.8} />)}
      </svg>
      <line x1={B.x + B.w / 2} y1={B.y} x2={B.x + B.w / 2} y2={B.y + B.h} stroke="#4a3324" strokeWidth={16} />
      <line x1={B.x} y1={B.y + B.h / 2} x2={B.x + B.w} y2={B.y + B.h / 2} stroke="#4a3324" strokeWidth={16} />
      {/* curtains */}
      <path d={`M${B.x - 40},${B.y - 40} h150 q-60,${B.h * 0.5} -30,${B.h + 80} h-120Z`} fill="#7a3b47" {...ink} />
      <path d={`M${B.x + B.w + 40},${B.y - 40} h-150 q60,${B.h * 0.5} 30,${B.h + 80} h120Z`} fill="#7a3b47" {...ink} />
      <rect x={B.x - 60} y={B.y - 56} width={B.w + 120} height={22} rx={8} fill="#5a3b26" {...ink} />
      {/* sill */}
      <rect x={B.x - 40} y={B.y + B.h + 26} width={B.w + 80} height={26} fill="#5a3b26" {...ink} />
      {/* light from the sky onto the room */}
      {count > 0 ? <polygon points={`${B.x},${B.y + B.h} ${B.x + B.w},${B.y + B.h} ${B.x + B.w + 200},1700 ${B.x - 200},1700`} fill="#9fb8ff" opacity={0.12 * glow * 4} /> : null}
      <Semento from={1520} />
      {children}
    </g>
  );
};

// ---------- 5. the wallet insert ----------
/** Two hands from the bottom of the frame holding something at (540, 1100): the viewer's own point of view. */
export const PovKamay: React.FC<{ color?: string }> = ({ color = C.skin }) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${540 + s * 150},1920 L${540 + s * 180},1300 q0,-70 ${-s * 60},-80 L${540 + s * 60},1180 q${-s * 30},60 0,120 L${540 + s * 40},1920Z`} fill={color} {...ink} strokeWidth={7} />
        <path d={`M${540 + s * 80},1240 q${s * 30},40 ${s * 10},100`} fill="none" stroke={C.skinShade} strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
