import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Clouds, Dust, Layer } from "../kit/Cine";
import { FONT } from "../kit/style";
import { FLOOR } from "./Cinematic";

/**
 * Layered 2.5D school sets for the pop style (use inside <Cine>, like the sets in Cinematic.tsx), made for the
 * "Naka-igit yarn?" kwento: a public-school classroom seen from the side, the front wall with the blackboard, and a
 * batch reunion at dusk. Reusable for any school, quiz or reunion story.
 */
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };
const P = { red: "#ff5d5d", yellow: "#ffd23f", teal: "#27c9b8", violet: "#9b5de5", pink: "#ff8ad0", orange: "#ff9f1c", white: "#fffaf0", sky: "#8ed8ff" };
const S = { wallTop: "#fff1b8", wallLow: "#bfe3c8", dado: "#2f8f5a", board: "#2f5d4a", boardDark: "#244a3b", frame: "#c9a66a", chalk: "#fbf8ee", tile: "#f6e7c9", tileLine: "#dcc49a", wood: "#c9a66a", woodDark: "#8a5a36", metal: "#8d8a80" };

interface SetProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
}

const Halftone: React.FC<{ x: number; y: number; w: number; h: number; color?: string; gap?: number }> = ({ x, y, w, h, color = "#ffffff", gap = 64 }) => (
  <g opacity={0.3}>
    {Array.from({ length: Math.ceil(h / gap) }).map((_, r) => Array.from({ length: Math.ceil(w / gap) }).map((__, c) => {
      const t = r / Math.ceil(h / gap);
      return <circle key={`${r}-${c}`} cx={x + c * gap + (r % 2) * (gap / 2)} cy={y + r * gap} r={3 + 9 * t} fill={color} />;
    }))}
  </g>
);

/** Floor tiles in perspective from y = top (far) down to the bottom of the frame. */
const Tiles: React.FC<{ top: number }> = ({ top }) => (
  <g>
    <rect x={WIDE.x} y={top} width={WIDE.w} height={1000} fill={S.tile} />
    {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={-460 + i * 160} y1={top} x2={-700 + i * 200} y2={top + 900} stroke={S.tileLine} strokeWidth={4} />)}
    {[70, 160, 270, 400, 560].map((dy) => <line key={dy} x1={WIDE.x} y1={top + dy} x2={WIDE.x + WIDE.w} y2={top + dy} stroke={S.tileLine} strokeWidth={4} />)}
  </g>
);

/** Classroom wall: cream upper wall with halftone, green lower wall and dado line, then the far floor band. */
const Wall: React.FC = () => (
  <g>
    <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={S.wallTop} />
    <Halftone x={-400} y={160} w={1900} h={700} />
    <rect x={WIDE.x} y={900} width={WIDE.w} height={290} fill={S.wallLow} />
    <rect x={WIDE.x} y={890} width={WIDE.w} height={22} fill={S.dado} />
    <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill="#e9d6b4" />
    <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
  </g>
);

/** Jalousie window (glass slats) with the sky behind it. */
const Jalousie: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={P.sky} {...ink} strokeWidth={7} />
    <circle cx={x + w * 0.72} cy={y + h * 0.3} r={34} fill="#fff7cf" />
    {Array.from({ length: Math.floor(h / 56) }).map((_, i) => <path key={i} d={`M${x + 8},${y + 28 + i * 56} h${w - 16} l-10,16 h-${w - 36}Z`} fill="#dff6ff" stroke={INK} strokeWidth={3} opacity={0.9} />)}
    <path d={`M${x + w / 2},${y} v${h}`} stroke={INK} strokeWidth={5} />
  </g>
);

/** Philippine flag on a short wall pole, origin at the top of the pole. */
const Bandila: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 8) * 6;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-7} y={0} width={14} height={300} fill={S.woodDark} {...ink} strokeWidth={3} />
      <circle r={14} fill={P.yellow} {...ink} strokeWidth={3} />
      <path d={`M7,16 h200 q${wave},36 0,72 h-200Z`} fill="#2f4f7f" {...ink} strokeWidth={3} />
      <path d={`M7,88 h200 q${-wave},36 0,72 h-200Z`} fill="#b3352b" {...ink} strokeWidth={3} />
      <path d="M7,16 L110,88 L7,160Z" fill="#fbf8ee" {...ink} strokeWidth={3} />
      <circle cx={42} cy={88} r={12} fill={P.yellow} />
    </g>
  );
};

/** Round wall clock, origin at its centre. */
const Orasan: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 64 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r} fill={P.white} {...ink} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={Math.sin((i / 12) * Math.PI * 2) * r * 0.78} cy={-Math.cos((i / 12) * Math.PI * 2) * r * 0.78} r={i % 3 === 0 ? 5 : 2.5} fill={INK} />)}
      <path d={`M0,0 L${r * 0.3},${-r * 0.3} M0,0 L${Math.sin(frame / 60) * r * 0.65},${-Math.cos(frame / 60) * r * 0.65}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d={`M0,0 L${Math.sin(frame / 10) * r * 0.7},${-Math.cos(frame / 10) * r * 0.7}`} stroke={P.red} strokeWidth={3} strokeLinecap="round" />
      <circle r={6} fill={P.red} />
    </g>
  );
};

/** Chalk text on a board. */
const ChalkText: React.FC<{ x: number; y: number; size?: number; children: string; anchor?: "start" | "middle"; color?: string }> = ({ x, y, size = 44, children, anchor = "start", color = S.chalk }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT.title} fontSize={size} fill={color} opacity={0.92} letterSpacing={2}>{children}</text>
);

/** The ten quiz items as chalk writing, in two columns inside a board whose top-left is the origin. */
const QuizItems: React.FC<{ w: number; big7?: boolean }> = ({ w, big7 }) => {
  const items = ["12 + 9 =", "30 - 14 =", "6 x 7 =", "45 ÷ 5 =", "8 x 8 =", "100 - 36 =", "36 ÷ 4 =", "9 x 6 =", "72 ÷ 8 =", "15 + 27 ="];
  return (
    <g>
      {items.map((t, i) => {
        const col = i < 5 ? 0 : 1;
        const row = i % 5;
        const x = 50 + col * (w / 2);
        const y = 200 + row * 86;
        const is7 = i === 6;
        return <ChalkText key={i} x={x} y={y} size={is7 && big7 ? 54 : 40} color={is7 && big7 ? P.yellow : S.chalk}>{`${i + 1}. ${t} ___`}</ChalkText>;
      })}
    </g>
  );
};

/** Blackboard with a wooden frame and chalk tray; origin at its top-left. `children` draw over the board. */
export const Pisara: React.FC<{ x: number; y: number; w: number; h: number; title?: string; big7?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, title = "MATH QUIZ", big7, children }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-22} y={-22} width={w + 44} height={h + 44} rx={8} fill={S.frame} {...ink} strokeWidth={6} />
    <rect x={0} y={0} width={w} height={h} fill={S.board} />
    <rect x={0} y={0} width={w} height={h} fill="url(#saBoardShade)" opacity={0.5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${60 + i * (w / 6)},${h - 40 - random(`sm${i}`) * 60} q60,-30 120,-10`} stroke="#5a8a74" strokeWidth={14} fill="none" opacity={0.4} strokeLinecap="round" />)}
    <ChalkText x={w / 2} y={110} size={72} anchor="middle">{title}</ChalkText>
    <path d={`M${w / 2 - 190},130 h380`} stroke={S.chalk} strokeWidth={5} opacity={0.8} strokeLinecap="round" />
    <QuizItems w={w} big7={big7} />
    <rect x={-10} y={h + 22} width={w + 20} height={26} rx={6} fill={S.woodDark} {...ink} strokeWidth={4} />
    <rect x={60} y={h + 10} width={60} height={14} rx={4} fill={S.chalk} {...ink} strokeWidth={3} />
    <rect x={w - 200} y={h - 2} width={130} height={30} rx={6} fill={P.red} {...ink} strokeWidth={4} />
    {children}
  </g>
);

/** School armchair facing right: writing arm on the right. Origin at (x, floor). Seat top at floor - 190; desk top at floor - 335. */
export const Armchair: React.FC<{ x: number; floor: number; color?: string; notebook?: boolean }> = ({ x, floor, color = S.wood, notebook = true }) => (
  <g transform={`translate(${x},${floor})`}>
    {[-52, 44].map((dx) => <rect key={dx} x={dx} y={-190} width={14} height={190} fill={S.metal} {...ink} strokeWidth={3} />)}
    <rect x={124} y={-335} width={14} height={335} fill={S.metal} {...ink} strokeWidth={3} />
    <rect x={-70} y={-204} width={150} height={22} rx={6} fill={color} {...ink} strokeWidth={4} />
    <rect x={-78} y={-430} width={22} height={240} rx={6} fill={S.metal} {...ink} strokeWidth={3} />
    <rect x={-96} y={-440} width={60} height={150} rx={10} fill={color} {...ink} strokeWidth={4} />
    <rect x={40} y={-348} width={160} height={20} rx={6} fill={color} {...ink} strokeWidth={4} />
    {notebook ? <rect x={70} y={-360} width={100} height={18} rx={3} fill={P.white} {...ink} strokeWidth={3} transform="rotate(-6 120 -351)" /> : null}
  </g>
);
export const SEAT = { hip: -196, desk: -340 };

/** Ceiling fan seen from below, spinning. */
const Bentilador: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${frame * 14})`}>
      {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-150} rx={46} ry={150} fill="#4a4a5a" transform={`rotate(${i * 120})`} />)}
      <circle r={46} fill="#2a2540" />
    </g>
  );
};

/**
 * Public-school classroom seen from the side: cream and green walls, jalousie windows, the flag and the clock, a
 * bulletin board, the blackboard at the right end of the room, a far row of armchairs, floor tiles on the subject
 * plane. `back` is drawn in the far row (seat kids there with `Armchair` at FAR_FLOOR, scale 0.6). Kids on the subject
 * plane sit in `Armchair`s on FLOOR at scale 0.72.
 */
export const FAR_FLOOR = 1500;
export const PopSilidAralan: React.FC<SetProps & { back?: React.ReactNode }> = ({ children, front, back }) => {
  return (
    <>
      <defs>
        <linearGradient id="saBoardShade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={S.boardDark} /><stop offset="0.5" stopColor={S.board} stopOpacity={0} /><stop offset="1" stopColor={S.boardDark} /></linearGradient>
      </defs>
      <Layer depth={0.1}><Wall /></Layer>
      <Layer depth={0.4}>
        <Jalousie x={-420} y={420} w={420} h={440} />
        <Jalousie x={60} y={420} w={420} h={440} />
        <Jalousie x={560} y={420} w={420} h={440} />
        {/* bulletin board with coloured papers */}
        <rect x={1040} y={300} width={420} height={290} rx={8} fill="#5a3a26" {...ink} strokeWidth={6} />
        <rect x={1058} y={318} width={384} height={254} fill="#c9a66a" />
        {[[1080, 340, P.pink], [1200, 360, P.yellow], [1320, 336, P.teal], [1100, 456, "#fbf8ee"], [1240, 462, P.orange]].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={90} height={96} fill={c as string} {...ink} strokeWidth={3} transform={`rotate(${(i % 2 ? 4 : -5)} ${(x as number) + 45} ${(y as number) + 48})`} />)}
        <text x={1250} y={280} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={INK} letterSpacing={3}>MATH CORNER</text>
        <Bandila x={-470} y={120} />
        <Orasan x={1020} y={250} r={60} />
      </Layer>
      <Layer depth={0.6}>
        <Pisara x={980} y={640} w={620} h={440} />
        {/* trash bin in the corner */}
        <path d="M1640,1560 h110 l-14,-170 h-82Z" fill={P.teal} {...ink} strokeWidth={5} />
      </Layer>
      <Layer depth={0.78}>
        {[-80, 220, 520, 820, 1120].map((x) => <Armchair key={x} x={x} floor={FAR_FLOOR} color="#d9b784" />)}
        {back}
      </Layer>
      <Layer depth={1}>
        <Tiles top={1560} />
        {children}
      </Layer>
      <Layer depth={1.5} blur={8} dim={0.18}>
        <Bentilador x={200} y={150} />
        {/* a backpack on the floor, bottom left */}
        <rect x={-80} y={1900} width={260} height={300} rx={50} fill={P.red} {...ink} strokeWidth={7} />
        <rect x={-20} y={1960} width={140} height={120} rx={24} fill={P.yellow} {...ink} strokeWidth={6} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.25} color="#fff6d8" seed="sad" /></Layer>
    </>
  );
};

/**
 * The front wall of the same classroom, close: the big blackboard with the quiz written out (item 7 in yellow
 * chalk when `big7`), the flag and the clock above it, the broom corner on the left, floor tiles on the subject
 * plane, the blurred back of a front-row armchair in the foreground. `board` draws over the board (board origin at
 * top-left, 960 x 540); use BOARD to place things on it from the subject plane.
 */
export const BOARD = { x: 60, y: 640, w: 960, h: 540 };
export const PopPisara: React.FC<SetProps & { board?: React.ReactNode; big7?: boolean }> = ({ children, front, board, big7 = true }) => {
  return (
    <>
      <defs>
        <linearGradient id="saBoardShade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={S.boardDark} /><stop offset="0.5" stopColor={S.board} stopOpacity={0} /><stop offset="1" stopColor={S.boardDark} /></linearGradient>
      </defs>
      <Layer depth={0.1}><Wall /></Layer>
      <Layer depth={0.5}>
        <Pisara x={BOARD.x} y={BOARD.y} w={BOARD.w} h={BOARD.h} big7={big7}>{board}</Pisara>
        <Bandila x={110} y={300} />
        <Orasan x={880} y={440} r={64} />
        <text x={540} y={470} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill={INK} letterSpacing={6} opacity={0.75}>GRADE 3 · MASIPAG</text>
        {/* broom and dustpan in the left corner, outside the board */}
        <path d="M-150,1180 l40,-560" stroke={S.woodDark} strokeWidth={12} strokeLinecap="round" />
        <path d="M-200,1180 l50,-100 l50,100Z" fill={P.yellow} {...ink} strokeWidth={4} />
        <path d="M-440,1180 h120 l-10,-70 h-100Z" fill={P.red} {...ink} strokeWidth={4} />
      </Layer>
      <Layer depth={1}>
        <Tiles top={1560} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={9} dim={0.2}>
        {/* the back of a front-row armchair, bottom left */}
        <rect x={-120} y={1700} width={70} height={500} rx={14} fill={S.metal} />
        <rect x={-170} y={1660} width={200} height={260} rx={30} fill={S.wood} {...ink} strokeWidth={8} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={10} rise={0.25} color="#fff6d8" seed="psd" /></Layer>
    </>
  );
};

// ======================================================================================= REUNION
const R = { sky1: "#ff9f1c", sky2: "#9b5de5", sky3: "#2a2550", roofs: "#3a2f6b", wall: "#f4a7c3", wallDark: "#d8829f", ground: "#8f87a8", groundDark: "#6f6888", cloth: "#fffaf0", bulb: "#fff6cf" };

/** Bunting of coloured bulbs on a sagging wire from (x0, y) to (x1, y). */
const StringLights: React.FC<{ x0: number; x1: number; y: number; sag?: number; n?: number; seed?: string }> = ({ x0, x1, y, sag = 120, n = 12, seed = "sl" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + sag * 2} ${x1},${y}`} stroke={INK} strokeWidth={5} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const x = x0 + (x1 - x0) * t;
        const yy = y + 4 * sag * t * (1 - t) + 22;
        const c = [P.red, P.yellow, P.teal, P.pink][i % 4];
        const glow = 0.6 + 0.4 * Math.sin(frame / 6 + i * 1.3 + random(`${seed}${i}`) * 3);
        return (
          <g key={i}>
            <circle cx={x} cy={yy} r={44} fill={c} opacity={0.22 * glow} />
            <rect x={x - 6} y={yy - 26} width={12} height={14} fill={INK} />
            <circle cx={x} cy={yy} r={16} fill={c} {...ink} strokeWidth={3} opacity={glow} />
          </g>
        );
      })}
    </g>
  );
};

/** A balloon on a string, origin at the knot. */
const Lobo: React.FC<{ x: number; y: number; color: string; k?: number }> = ({ x, y, color, k = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 20 + k) * 10;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0,0 q${sway},80 0,160`} stroke={INK} strokeWidth={3} fill="none" />
      <g transform={`translate(${sway * 0.4},0)`}>
        <ellipse cy={-96} rx={62} ry={80} fill={color} {...ink} strokeWidth={4} />
        <path d="M-8,-20 l8,20 l8,-20Z" fill={color} {...ink} strokeWidth={3} />
        <ellipse cx={-22} cy={-126} rx={12} ry={22} fill="#fff" opacity={0.5} transform="rotate(20 -22 -126)" />
      </g>
    </g>
  );
};

/** Monobloc chair facing right, origin at (x, floor). */
export const Monobloc: React.FC<{ x: number; floor: number; color?: string }> = ({ x, floor, color = P.white }) => (
  <g transform={`translate(${x},${floor})`}>
    {[-56, 46].map((dx) => <rect key={dx} x={dx} y={-200} width={16} height={200} rx={6} fill={color} {...ink} strokeWidth={3} />)}
    <rect x={-72} y={-214} width={150} height={24} rx={8} fill={color} {...ink} strokeWidth={4} />
    <rect x={-80} y={-430} width={28} height={230} rx={10} fill={color} {...ink} strokeWidth={3} />
    <rect x={-92} y={-440} width={54} height={180} rx={14} fill={color} {...ink} strokeWidth={4} />
  </g>
);

/**
 * Batch reunion in somebody's yard at dusk: orange-to-violet sky, rooftops, a pink wall with the reunion tarp and
 * balloons, string lights overhead, a buffet table with the food and a cooler in the mid-ground, monobloc chairs, a
 * concrete yard with a warm light pool on the subject plane, a videoke speaker blurred in the foreground.
 */
export const PopReunion: React.FC<SetProps & { tarp?: string; sub?: string }> = ({ children, front, tarp = "BATCH 2006", sub = "GRAND REUNION · 20 YEARS" }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="ruSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={R.sky3} /><stop offset="0.45" stopColor={R.sky2} /><stop offset="1" stopColor={R.sky1} /></linearGradient>
        <radialGradient id="ruPool"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.55} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#ruSky)" />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-480 + random(`rux${i}`) * 2040} cy={-200 + random(`ruy${i}`) * 700} r={2 + random(`rur${i}`) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(frame / 20 + i))} />)}
        <Halftone x={-400} y={500} w={1900} h={600} color="#ffd9a0" gap={52} />
      </Layer>
      <Layer depth={0.08}><Clouds y={700} n={4} speed={0.2} color="#ffc8a8" seed="ru" /></Layer>
      <Layer depth={0.3}>
        {([[-480, 300, 360], [-150, 260, 300], [140, 320, 400], [490, 280, 330], [800, 340, 380], [1170, 300, 320], [1500, 260, 350]] as [number, number, number][]).map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={1240 - h} width={w} height={h} fill={R.roofs} />
            <path d={`M${x - 20},${1240 - h} h${w + 40} l-26,-60 h-${w - 12}Z`} fill="#2d2552" />
            {Array.from({ length: Math.floor(w / 110) }).map((_, k) => <rect key={k} x={x + 30 + k * 110} y={1240 - h + 90} width={56} height={70} rx={6} fill={R.bulb} opacity={0.3 + 0.6 * random(`ruw${i}${k}`)} />)}
          </g>
        ))}
      </Layer>
      <Layer depth={0.5}>
        {/* the yard wall with the tarp */}
        <rect x={WIDE.x} y={1000} width={WIDE.w} height={600} fill={R.wall} {...ink} strokeWidth={6} />
        <rect x={WIDE.x} y={1000} width={WIDE.w} height={26} fill={R.wallDark} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-480 + i * 190} y={1420} width={120} height={120} fill={R.wallDark} opacity={0.35} />)}
        <rect x={190} y={1070} width={700} height={300} rx={10} fill={P.white} stroke={P.red} strokeWidth={12} />
        {[[212, 1092], [868, 1092], [212, 1348], [868, 1348]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={9} fill="#9aa3ab" {...ink} strokeWidth={3} />)}
        <text x={540} y={1215} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(120, 640 / (tarp.length * 0.52))} fill={INK}>{tarp}</text>
        <text x={540} y={1290} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(46, 640 / (sub.length * 0.5))} fill={P.red} letterSpacing={3}>{sub}</text>
        <Lobo x={120} y={1060} color={P.yellow} />
        <Lobo x={60} y={1120} color={P.teal} k={2} />
        <Lobo x={960} y={1060} color={P.red} k={1} />
        <Lobo x={1030} y={1120} color={P.pink} k={3} />
      </Layer>
      <Layer depth={0.55}>
        <StringLights x0={-520} x1={560} y={300} seed="sl1" />
        <StringLights x0={520} x1={1600} y={300} seed="sl2" n={12} />
      </Layer>
      <Layer depth={0.8}>
        {/* buffet table */}
        <rect x={-460} y={1420} width={760} height={30} rx={6} fill={S.woodDark} {...ink} strokeWidth={5} />
        <path d="M-470,1450 h780 l-24,120 h-732Z" fill={R.cloth} {...ink} strokeWidth={5} />
        {[-420, -300, -180, -60].map((x, i) => <rect key={x} x={x} y={1388} width={100} height={36} rx={10} fill={[P.red, P.teal, P.orange, P.violet][i]} {...ink} strokeWidth={4} />)}
        <ellipse cx={160} cy={1416} rx={110} ry={30} fill="#b5542b" {...ink} strokeWidth={5} />
        <ellipse cx={160} cy={1406} rx={70} ry={18} fill="#d9774a" />
        {/* cooler with bottles */}
        <rect x={1060} y={1420} width={240} height={160} rx={16} fill="#3fb9f5" {...ink} strokeWidth={6} />
        <rect x={1050} y={1400} width={260} height={36} rx={12} fill="#2f8fc8" {...ink} strokeWidth={5} />
        {[1100, 1150, 1200, 1250].map((x) => <rect key={x} x={x - 10} y={1340} width={20} height={70} rx={6} fill="#8a5a36" {...ink} strokeWidth={3} />)}
        <Monobloc x={1420} floor={1580} />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={1000} fill={R.ground} />
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={14} fill={R.groundDark} />
        {[1700, 1860, 2060].map((y) => <line key={y} x1={WIDE.x} y1={y} x2={WIDE.x + WIDE.w} y2={y} stroke={R.groundDark} strokeWidth={4} opacity={0.6} />)}
        <ellipse cx={540} cy={1700} rx={620} ry={110} fill="url(#ruPool)" />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.25}>
        {/* videoke speaker, bottom right */}
        <rect x={960} y={1760} width={300} height={420} rx={20} fill="#2a2540" />
        <circle cx={1110} cy={1880} r={70} fill="#4a4a5a" />
        <circle cx={1110} cy={2060} r={100} fill="#4a4a5a" />
        <Lobo x={-40} y={1820} color={P.violet} k={4} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={14} rise={0.3} color="#fff1c4" seed="rud" /></Layer>
    </>
  );
};

// ======================================================================================= PROPS
/** "HELLO MY NAME IS" sticker, origin at its centre. */
export const NameTag: React.FC<{ name: string; s?: number }> = ({ name, s = 1 }) => (
  <g transform={`scale(${s}) rotate(-4)`}>
    <rect x={-70} y={-46} width={140} height={92} rx={8} fill={P.white} {...ink} strokeWidth={4} />
    <rect x={-70} y={-46} width={140} height={30} rx={8} fill={P.red} />
    <text y={-24} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={16} fill="#fff" letterSpacing={1}>HELLO, AKO SI</text>
    <text y={28} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={INK}>{name}</text>
  </g>
);

/** Piece of chalk held at the origin. */
export const Chalk: React.FC = () => <rect x={-8} y={-40} width={16} height={56} rx={5} fill={S.chalk} {...ink} strokeWidth={3} transform="rotate(-30)" />;

/** Green stink lines rising from (x, y), from frame `at`. */
export const Amoy: React.FC<{ x: number; y: number; at?: number; n?: number; spread?: number; h?: number; color?: string }> = ({ x, y, at = 0, n = 3, spread = 60, h = 220, color = "#9bc53d" }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const f = frame - at;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 10) % 34) / 34;
        const dx = (i - (n - 1) / 2) * spread;
        const rise = t * h;
        return <path key={i} d={`M${x + dx},${y - rise + 60} q${22},${-30} 0,${-60} q${-22},${-30} 0,${-60}`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - t) * Math.min(1, f / 6)} />;
      })}
    </g>
  );
};

/** Tummy-rumble bubble: a jagged cloud with text, shaking. Origin at the belly. */
export const Kulo: React.FC<{ text?: string }> = ({ text = "GRRR..." }) => {
  const frame = useCurrentFrame();
  const sh = Math.sin(frame * 2.2) * 4;
  return (
    <g transform={`translate(${sh},${-sh})`}>
      <path d="M-120,-10 L-100,-60 L-60,-40 L-30,-90 L0,-50 L40,-96 L60,-44 L110,-70 L100,-16 L140,10 L96,34 L110,80 L60,62 L30,100 L0,64 L-40,96 L-60,56 L-110,74 L-96,28 L-140,10Z" fill={P.yellow} {...ink} strokeWidth={5} />
      <text y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={INK}>{text}</text>
    </g>
  );
};

export const FLOOR_SA = FLOOR;
