import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for "Say Less" (Law 4 of The 48 Laws of Power): a BPO interview room at night, BIDA's study, the open
 * book insert, the manager's notebook insert, a candle-lit throne hall for Louis XIV, and a lobby with two
 * phones. Same flat ink style as `Pinoy.tsx`. Anchors in `SL`.
 */
export const SL = {
  floor: PF.floor,
  /** interview room: applicant chairs (seat x, seat top), the manager's seat, the desk */
  chairA: [200, 1500] as [number, number],
  chairB: [480, 1500] as [number, number],
  manager: [850, 1500] as [number, number],
  desk: { x0: 620, x1: 1060, top: 1440 },
  clock: [730, 820] as [number, number],
  /** study desk */
  study: { x0: 280, x1: 860, top: 1420, lamp: [800, 1420] as [number, number] },
  /** throne hall */
  dais: 1510,
  throne: [860, 1430] as [number, number],
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const SayLessDefs: React.FC = () => (
  <defs>
    <radialGradient id="slCool">
      <stop offset="0" stopColor="#cfe3ff" stopOpacity={0.32} />
      <stop offset="1" stopColor="#cfe3ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="slGreen">
      <stop offset="0" stopColor="#d9f0c8" stopOpacity={0.35} />
      <stop offset="1" stopColor="#d9f0c8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="slMoon">
      <stop offset="0" stopColor="#e9e2c8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#e9e2c8" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="slGlass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0d1020" />
      <stop offset="1" stopColor="#2a1b2a" />
    </linearGradient>
    <linearGradient id="slGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e2c26a" />
      <stop offset="1" stopColor="#9a7a2e" />
    </linearGradient>
  </defs>
);

/** Speech bubble with its tail at the origin (bottom-left), text centred. `color` is the border. */
export const Bula: React.FC<{ text: string; size?: number; color?: string; fill?: string; tail?: 1 | -1 }> = ({ text, size = 40, color = C.ink, fill = "#fffbe8", tail = 1 }) => {
  const w = text.length * size * 0.56 + size * 1.2;
  const h = size * 1.7;
  return (
    <g>
      <path d={`M0,0 L${tail * 30},${-h * 0.45} L${tail * 70},${-h * 0.45}Z`} fill={fill} stroke={color} strokeWidth={5} strokeLinejoin="round" />
      <rect x={tail > 0 ? 10 : -w - 10} y={-h * 0.45 - h} width={w} height={h} rx={h / 2} fill={fill} stroke={color} strokeWidth={5} />
      <rect x={tail > 0 ? 16 : -w - 4} y={-h * 0.45 - h + 5} width={w - 12} height={h * 0.55} rx={h / 2} fill="#fff" opacity={0.0} />
      <text x={tail > 0 ? 10 + w / 2 : -10 - w / 2} y={-h * 0.45 - h / 2 + size * 0.36} textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={C.ink} letterSpacing={1}>{text}</text>
    </g>
  );
};

/** Wall clock, centre at the origin. `minute` may be fractional (spin it); `hour` 0-11. */
export const Orasan: React.FC<{ r?: number; hour?: number; minute?: number }> = ({ r = 70, hour = 9, minute = 40 }) => {
  const ma = (minute / 60) * Math.PI * 2;
  const ha = ((hour + minute / 60) / 12) * Math.PI * 2;
  return (
    <g>
      <circle r={r + 8} fill="#2a2a30" {...ink} strokeWidth={5} />
      <circle r={r} fill="#f3efe2" {...ink} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * 0.92} y2={-Math.cos(a) * r * 0.92} stroke={C.ink} strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={Math.sin(ha) * r * 0.5} y2={-Math.cos(ha) * r * 0.5} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(ma) * r * 0.78} y2={-Math.cos(ma) * r * 0.78} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <circle r={7} fill={C.alertRed} stroke={C.ink} strokeWidth={3} />
    </g>
  );
};

/** Office chair seen from the side, seat top at (x, y), facing `facing`. Drawn behind the sitter. */
const OfficeChair: React.FC<{ x: number; y: number; facing?: 1 | -1 }> = ({ x, y, facing = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${facing},1)`}>
    {/* back rest behind the sitter */}
    <rect x={-120} y={-250} width={44} height={270} rx={14} fill="#2b2d33" {...ink} />
    <rect x={-128} y={-250} width={60} height={120} rx={16} fill="#3a3d45" {...ink} strokeWidth={3.5} />
    {/* seat */}
    <rect x={-110} y={0} width={210} height={34} rx={12} fill="#3a3d45" {...ink} />
    {/* stem + base */}
    <rect x={-14} y={34} width={28} height={SL.floor - y - 60} fill="#55585f" {...ink} strokeWidth={3.5} />
    <path d={`M-90,${SL.floor - y} L0,${SL.floor - y - 36} L90,${SL.floor - y}`} fill="none" stroke="#55585f" strokeWidth={14} strokeLinecap="round" />
    <path d={`M-90,${SL.floor - y} L0,${SL.floor - y - 36} L90,${SL.floor - y}`} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    {[-90, 90].map((cx) => <circle key={cx} cx={cx} cy={SL.floor - y} r={11} fill="#1d1d22" {...ink} strokeWidth={3} />)}
  </g>
);

/**
 * BPO interview room at night: cool ceiling panel, a glass wall with the city behind, the wall clock, a company
 * sign, two applicant chairs at the left, the manager's chair and desk at the right. Children (the sitters) are
 * drawn before the desk front, so the manager's legs disappear behind it. `minute` drives the clock.
 */
export const SilidInterview: React.FC<{ minute?: number; children?: React.ReactNode }> = ({ minute = 40, children }) => {
  const frame = useCurrentFrame();
  const floor = SL.floor;
  const D = SL.desk;
  const flick = 0.94 + 0.06 * Math.abs(Math.sin(frame / 4 + random(`fl${Math.floor(frame / 3)}`)));
  return (
    <g>
      <PinoyDefs />
      <SayLessDefs />
      <rect width={1080} height={1920} fill="#23262e" />
      {/* wall panel seams */}
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={420 + i * 240} x2={1080} y2={420 + i * 240} stroke="#1c1f25" strokeWidth={4} />)}
      {/* ceiling light panel */}
      <rect x={300} y={270} width={480} height={34} rx={8} fill="#f1f6ff" {...ink} strokeWidth={3} opacity={flick} />
      <polygon points="300,304 780,304 1000,1660 80,1660" fill="url(#slCool)" opacity={flick} />
      {/* glass wall with the city behind */}
      <rect x={60} y={470} width={470} height={620} fill="url(#slGlass)" {...ink} strokeWidth={6} />
      {[[80, 240, 900], [230, 200, 980], [360, 160, 940]].map(([x, h, top], i) => (
        <g key={i}>
          <rect x={x} y={top} width={120} height={h} fill="#15121a" />
          {Array.from({ length: 10 }).map((_, k) => (
            <rect key={k} x={x + 14 + (k % 3) * 36} y={top + 18 + Math.floor(k / 3) * 44} width={18} height={22} fill={random(`cw${i}${k}`) > 0.45 ? C.amber : "#221c22"} opacity={0.9} />
          ))}
        </g>
      ))}
      <line x1={295} y1={470} x2={295} y2={1090} stroke={C.ink} strokeWidth={8} />
      <line x1={60} y1={780} x2={530} y2={780} stroke={C.ink} strokeWidth={8} />
      <rect x={60} y={470} width={470} height={620} fill="#cfe3ff" opacity={0.05} />
      {/* company sign */}
      <rect x={600} y={560} width={260} height={110} rx={12} fill="#1a1c22" {...ink} />
      <text x={730} y={620} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#7fd6ff" letterSpacing={3}>NIGHTOWL</text>
      <text x={730} y={652} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={18} fill="#9aa0a8" letterSpacing={5}>BPO · HR</text>
      {/* clock */}
      <g transform={`translate(${SL.clock[0]},${SL.clock[1]})`}><Orasan minute={minute} /></g>
      {/* framed poster */}
      <rect x={880} y={600} width={150} height={190} fill="#2e3140" {...ink} />
      <rect x={898} y={618} width={114} height={154} fill="#3f4a66" />
      <text x={955} y={700} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill="#f1f6ff">WE'RE</text>
      <text x={955} y={740} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={C.capYellow}>HIRING</text>
      {/* floor: carpet tiles */}
      <rect x={0} y={floor - 120} width={1080} height={1920 - floor + 120} fill="#1b1d23" />
      <path d={`M0,${floor - 120} L1080,${floor - 120}`} stroke={C.ink} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={floor - 60 + i * 60} x2={1080} y2={floor - 60 + i * 60} stroke="#15171c" strokeWidth={4} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 140 - 40} y1={floor - 120} x2={i * 140 + 40} y2={1920} stroke="#15171c" strokeWidth={4} />)}
      {/* chairs */}
      <OfficeChair x={SL.chairA[0]} y={SL.chairA[1]} />
      <OfficeChair x={SL.chairB[0]} y={SL.chairB[1]} />
      <OfficeChair x={SL.manager[0]} y={SL.manager[1]} facing={-1} />
      {children}
      {/* the manager's desk, in front */}
      <rect x={D.x0} y={D.top + 26} width={D.x1 - D.x0} height={floor - D.top - 26} fill="#2a2420" {...ink} />
      <rect x={D.x0 + 20} y={D.top + 60} width={D.x1 - D.x0 - 40} height={floor - D.top - 110} fill="#231e1a" />
      <rect x={D.x0 - 20} y={D.top} width={D.x1 - D.x0 + 40} height={30} rx={6} fill="#5a4a3a" {...ink} />
      <rect x={D.x0 - 20} y={D.top} width={D.x1 - D.x0 + 40} height={10} fill="#7a6650" opacity={0.6} />
      {/* laptop, nameplate, notebook */}
      <g transform={`translate(${D.x0 + 300},${D.top})`}>
        <path d="M-120,0 L120,0 L104,-150 L-104,-150Z" fill="#2a2d35" {...ink} />
        <rect x={-92} y={-138} width={184} height={118} fill="#9fc4e8" opacity={0.85} />
        <rect x={-150} y={-10} width={300} height={12} rx={4} fill="#3a3d45" {...ink} strokeWidth={3} />
        <circle cx={0} cy={-80} r={200} fill="url(#slCool)" opacity={0.6} />
      </g>
      <g transform={`translate(${D.x0 + 70},${D.top})`}>
        <path d="M-70,0 L70,0 L60,-44 L-60,-44Z" fill="#c9a24a" {...ink} strokeWidth={3.5} />
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={16} fill={C.ink} letterSpacing={2}>HR MANAGER</text>
      </g>
      <rect x={D.x0 + 130} y={D.top - 8} width={150} height={10} rx={3} fill="#f3efe2" {...ink} strokeWidth={3} />
      {/* potted plant at the right edge */}
      <path d={`M960,${floor} L1050,${floor} L1040,${floor - 110} L970,${floor - 110}Z`} fill="#7a4a2e" {...ink} />
      {[-1, 0, 1].map((k) => (
        <path key={k} d={`M1005,${floor - 110} q${k * 70 + Math.sin(frame / 30 + k) * 4},-120 ${k * 90},-200`} fill="none" stroke="#2f5a3a" strokeWidth={14} strokeLinecap="round" />
      ))}
      {[-1, 0, 1].map((k) => <ellipse key={k} cx={1005 + k * 90} cy={floor - 310} rx={30} ry={52} fill="#3b7a4a" {...ink} strokeWidth={3.5} transform={`rotate(${k * 25} ${1005 + k * 90} ${floor - 310})`} />)}
    </g>
  );
};

/** The closed book held in a hand (hand at 0,0): black cover, red band, gold title. */
export const Libro: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(-8)`}>
    <rect x={-80} y={-250} width={170} height={236} rx={6} fill="#f3efe2" {...ink} strokeWidth={5} />
    <rect x={-90} y={-258} width={170} height={236} rx={6} fill="#15120f" {...ink} strokeWidth={5} />
    <rect x={-90} y={-200} width={170} height={54} fill={C.alertRed} />
    <text x={-5} y={-162} textAnchor="middle" fontFamily={FONT.title} fontSize={26} fill="#fffbe8" letterSpacing={1}>THE 48 LAWS</text>
    <text x={-5} y={-124} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill="#e2c26a" letterSpacing={2}>OF POWER</text>
    <text x={-5} y={-50} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={14} fill="#c9c4b4" letterSpacing={2}>ROBERT GREENE</text>
  </g>
);

/**
 * BIDA's study at night: wood panelling, a bookshelf at the left, a window with the moon at the right, a desk
 * with a green banker's lamp. Children are drawn before the desk front (a figure behind the desk is hidden from
 * the waist down). `lamp` 0..1 dims the lamp pool.
 */
export const SilidAralan: React.FC<{ lamp?: number; desk?: boolean; children?: React.ReactNode }> = ({ lamp = 1, desk = true, children }) => {
  const frame = useCurrentFrame();
  const floor = SL.floor;
  const S = SL.study;
  const [LX, LY] = S.lamp;
  const books = ["#7a2e2a", "#2f4f7f", "#5a7a3a", "#c9a24a", "#4a3a6a", "#8a5a2e", "#2a6a6a", "#9a3a5a"];
  const fl = 0.9 + 0.1 * Math.sin(frame / 9);
  return (
    <g>
      <PinoyDefs />
      <SayLessDefs />
      <rect width={1080} height={1920} fill="#2a221c" />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 160 - 20} y={0} width={150} height={1920} fill={i % 2 ? "#2e261f" : "#28201a"} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 160 - 20} y1={0} x2={i * 160 - 20} y2={1920} stroke="#1e1812" strokeWidth={5} />)}
      <rect x={0} y={floor - 150} width={1080} height={26} fill="#1e1812" {...ink} />
      {/* bookshelf */}
      <rect x={50} y={400} width={380} height={1110} fill="#3b2a1c" {...ink} strokeWidth={6} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect x={60} y={660 + row * 260} width={360} height={18} fill="#2a1c12" {...ink} strokeWidth={3} />
          {Array.from({ length: 9 }).map((_, k) => {
            const h = 150 + random(`bh${row}${k}`) * 70;
            const w = 30 + random(`bw${row}${k}`) * 14;
            const x = 72 + k * 38;
            return <rect key={k} x={x} y={660 + row * 260 - h} width={w} height={h} rx={3} fill={books[(row * 3 + k) % books.length]} {...ink} strokeWidth={3} />;
          })}
        </g>
      ))}
      {/* window with the moon */}
      <rect x={700} y={470} width={300} height={400} fill="url(#phSky)" {...ink} strokeWidth={6} />
      <circle cx={900} cy={560} r={46} fill="#efe8cc" />
      <circle cx={900} cy={560} r={160} fill="url(#slMoon)" opacity={0.6} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={710 + random(`sx${i}`) * 280} cy={480 + random(`sy${i}`) * 300} r={2} fill="#fffbe8" opacity={0.6} />)}
      <line x1={850} y1={470} x2={850} y2={870} stroke={C.ink} strokeWidth={8} />
      <line x1={700} y1={670} x2={1000} y2={670} stroke={C.ink} strokeWidth={8} />
      <rect x={684} y={866} width={332} height={22} fill="#4a3324" {...ink} />
      {/* framed quote on the wall */}
      <rect x={520} y={560} width={130} height={90} fill="#15120f" {...ink} />
      <text x={585} y={616} textAnchor="middle" fontFamily={FONT.hand} fontSize={30} fill="#e2c26a">SHH.</text>
      {/* floor */}
      <rect x={0} y={floor - 124} width={1080} height={1920 - floor + 124} fill="#17110c" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={floor - 90 + i * 90} x2={1080} y2={floor - 90 + i * 90} stroke="#100b08" strokeWidth={5} />)}
      {/* rug */}
      <ellipse cx={560} cy={floor + 40} rx={420} ry={70} fill="#4a2a2a" {...ink} strokeWidth={4} />
      <ellipse cx={560} cy={floor + 40} rx={330} ry={46} fill="none" stroke="#6a3a3a" strokeWidth={6} />
      {children}
      {desk ? (
        <g>
          {/* desk front */}
          <rect x={S.x0 + 20} y={S.top + 26} width={S.x1 - S.x0 - 40} height={floor - S.top - 26} fill="#3b2a1c" {...ink} />
          {[0, 1].map((i) => <rect key={i} x={S.x0 + 60} y={S.top + 70 + i * 90} width={160} height={60} rx={6} fill="#2e2015" {...ink} strokeWidth={3} />)}
          {[0, 1].map((i) => <circle key={i} cx={S.x0 + 140} cy={S.top + 100 + i * 90} r={8} fill="#c9a24a" {...ink} strokeWidth={3} />)}
          <rect x={S.x0} y={S.top} width={S.x1 - S.x0} height={30} rx={6} fill="#6a4a30" {...ink} />
          <rect x={S.x0} y={S.top} width={S.x1 - S.x0} height={10} fill="#8a6a48" opacity={0.6} />
          {/* stack of books */}
          {[0, 1, 2].map((i) => <rect key={i} x={S.x0 + 40 + i * 6} y={S.top - 34 - i * 34} width={150 - i * 8} height={34} rx={4} fill={books[i + 2]} {...ink} strokeWidth={3.5} />)}
          {/* banker's lamp */}
          <g transform={`translate(${LX},${LY})`}>
            <ellipse cx={0} cy={0} rx={60} ry={14} fill="#c9a24a" {...ink} strokeWidth={4} />
            <rect x={-10} y={-150} width={20} height={150} fill="#c9a24a" {...ink} strokeWidth={3.5} />
            <path d="M-120,-150 L120,-150 L96,-220 L-96,-220Z" fill="#2f6a3a" {...ink} strokeWidth={5} />
            <rect x={-120} y={-156} width={240} height={12} rx={4} fill="#1f4a28" />
            <rect x={-96} y={-150} width={192} height={10} fill="#fff6c4" opacity={0.9 * lamp} />
            <circle cx={0} cy={-100} r={520} fill="url(#phWarm)" opacity={0.75 * lamp * fl} />
            <polygon points="-110,-146 110,-146 260,80 -260,80" fill="#fff6c4" opacity={0.08 * lamp} />
          </g>
          {/* coffee mug */}
          <g transform={`translate(${S.x1 - 110},${S.top})`}>
            <path d="M-30,-70 h60 l-6,70 h-48Z" fill="#fffbe8" {...ink} />
            <path d="M30,-56 q26,2 22,22 q-4,16 -26,14" fill="none" {...ink} strokeWidth={6} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

/**
 * Insert: the book open on the study desk, close. The right page shows the law. `law`, `l1`, `l2`, `l3` 0..1 reveal
 * the red label and the three lines of text (scale-pop each).
 */
export const LibroInsert: React.FC<{ law?: number; l1?: number; l2?: number; l3?: number }> = ({ law = 0, l1 = 0, l2 = 0, l3 = 0 }) => {
  const frame = useCurrentFrame();
  const fl = 0.9 + 0.1 * Math.sin(frame / 9);
  const pop = (t: number) => (t <= 0 ? 0 : 1 + 0.25 * (1 - t) * Math.sin(t * Math.PI));
  const line = (t: number, y: number, text: string, color: string = C.ink) =>
    t > 0 ? (
      <text x={690} y={y} textAnchor="middle" fontFamily={FONT.title} fontSize={92} fill={color} opacity={Math.min(1, t * 2)} transform={`translate(690,${y}) scale(${pop(t)}) translate(-690,${-y})`}>{text}</text>
    ) : null;
  return (
    <g>
      <PinoyDefs />
      <SayLessDefs />
      <rect width={1080} height={1920} fill="#3b2a1c" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={i * 260 + 40} x2={1080} y2={i * 260 + 20} stroke="#2e2015" strokeWidth={8} />)}
      <circle cx={820} cy={300} r={900} fill="url(#phWarm)" opacity={0.7 * fl} />
      {/* the open book: two pages and a spine */}
      <path d="M90,560 Q320,520 540,560 L540,1520 Q320,1480 90,1520Z" fill="#e9dfc4" {...ink} strokeWidth={7} />
      <path d="M540,560 Q760,520 990,560 L990,1520 Q760,1480 540,1520Z" fill="#f3ead2" {...ink} strokeWidth={7} />
      <path d="M540,560 L540,1520" stroke="#b9a884" strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${94 + i * 4},${1522 + i * 7} Q320,${1484 + i * 7} ${540},${1522 + i * 7} Q760,${1484 + i * 7} ${986 - i * 4},${1522 + i * 7}`} fill="none" stroke="#c9b894" strokeWidth={4} />)}
      {/* left page: faint lines of text */}
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={i} x1={150} y1={700 + i * 44} x2={150 + 300 * (0.6 + random(`lt${i}`) * 0.4)} y2={700 + i * 44} stroke="#8a7a60" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      ))}
      <text x={320} y={1470} textAnchor="middle" fontFamily={FONT.mono} fontSize={22} fill="#8a7a60">30</text>
      <text x={760} y={1470} textAnchor="middle" fontFamily={FONT.mono} fontSize={22} fill="#8a7a60">31</text>
      {/* right page: the law */}
      {law > 0 ? (
        <g opacity={Math.min(1, law * 2)} transform={`translate(690,760) scale(${pop(law)}) translate(-690,-760)`}>
          <rect x={560} y={700} width={260} height={74} rx={8} fill={C.alertRed} {...ink} strokeWidth={4} />
          <text x={690} y={754} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={44} fill="#fffbe8" letterSpacing={6}>LAW 4</text>
        </g>
      ) : null}
      {line(l1, 930, "ALWAYS SAY")}
      {line(l2, 1050, "LESS THAN")}
      {line(l3, 1170, "NECESSARY.", C.alertRed)}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={600} y1={1260 + i * 40} x2={600 + 240 * (0.5 + random(`rt${i}`) * 0.5)} y2={1260 + i * 40} stroke="#8a7a60" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      ))}
    </g>
  );
};

/** A hand holding a pen, pen tip at the origin, coming from the lower right. */
export const KamayPluma: React.FC<{ skin?: string }> = ({ skin = C.skin }) => (
  <g>
    <path d="M0,0 L560,300" stroke={C.ink} strokeWidth={74} strokeLinecap="round" />
    <path d="M0,0 L560,300" stroke={skin} strokeWidth={58} strokeLinecap="round" />
    <line x1={0} y1={0} x2={120} y2={-150} stroke={C.ink} strokeWidth={24} strokeLinecap="round" />
    <line x1={0} y1={0} x2={120} y2={-150} stroke="#2f3e5c" strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={0} x2={24} y2={-30} stroke="#c9a24a" strokeWidth={14} strokeLinecap="round" />
    <circle cx={70} cy={-40} r={52} fill={skin} {...ink} strokeWidth={7} />
    <path d="M30,-60 q-30,30 -6,60" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Where the notebook scribbles land (x, y, rotation), so the pen can follow them. */
export const NOTE_POS: [number, number, number][] = [[560, 820, -4], [520, 960, 3], [600, 1100, -2], [540, 1240, 4]];

/** Spiral notebook filling the frame; `notes` red marker scribbles appear in order; `ring` 0..1 draws the red circle around them. */
export const NotebookInsert: React.FC<{ notes: string[]; shown: number; ring?: number; pen?: [number, number] }> = ({ notes, shown, ring = 0, pen }) => {
  const frame = useCurrentFrame();
  const ringLen = 2 * Math.PI * 330;
  const positions = NOTE_POS;
  return (
    <g>
      <SayLessDefs />
      <rect width={1080} height={1920} fill="#1b1d23" />
      <circle cx={540} cy={700} r={800} fill="url(#slCool)" opacity={0.8} />
      <rect x={110} y={420} width={860} height={1180} rx={14} fill="#f3efe2" {...ink} strokeWidth={8} />
      <rect x={110} y={420} width={860} height={60} fill="#e8e2d0" {...ink} strokeWidth={0} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={150} y1={560 + i * 72} x2={930} y2={560 + i * 72} stroke="#9fc4e8" strokeWidth={3} opacity={0.7} />)}
      <line x1={230} y1={420} x2={230} y2={1600} stroke={C.alertRed} strokeWidth={4} opacity={0.6} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i}>
          <circle cx={150 + i * 70} cy={420} r={14} fill="#1b1d23" />
          <path d={`M${150 + i * 70},${400} q-20,-36 0,-50 q20,14 0,50`} fill="none" stroke="#9aa0a8" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
      <text x={540} y={530} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill="#55585f" letterSpacing={6}>APLIKANTE: BOYET</text>
      {notes.slice(0, Math.max(0, Math.min(notes.length, shown))).map((n, i) => {
        const [x, y, rot] = positions[i % positions.length];
        return (
          <text key={n} x={x} y={y} textAnchor="middle" fontFamily={FONT.hand} fontSize={78} fill={C.alertRed} transform={`rotate(${rot} ${x} ${y})`}>{n}</text>
        );
      })}
      {ring > 0 ? (
        <ellipse cx={560} cy={1010} rx={400} ry={290} fill="none" stroke={C.alertRed} strokeWidth={16} strokeLinecap="round" strokeDasharray={ringLen} strokeDashoffset={ringLen * (1 - ring)} transform="rotate(-8 560 1010)" />
      ) : null}
      {pen ? (
        <g transform={`translate(${pen[0] + Math.sin(frame / 2) * 2},${pen[1] + Math.cos(frame / 2.3) * 2})`}><KamayPluma /></g>
      ) : null}
    </g>
  );
};

/** Gold crown, base centre at the origin. */
export const Korona: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2},-${w * 0.55} L${-w * 0.25},-${w * 0.3} L0,-${w * 0.7} L${w * 0.25},-${w * 0.3} L${w / 2},-${w * 0.55} L${w / 2},0Z`} fill="url(#slGold)" {...ink} strokeWidth={5} />
    <rect x={-w / 2} y={-14} width={w} height={14} fill="#c9a24a" {...ink} strokeWidth={4} />
    {[-0.3, 0, 0.3].map((k) => <circle key={k} cx={k * w} cy={-7} r={7} fill={C.alertRed} stroke={C.ink} strokeWidth={3} />)}
    <circle cx={0} cy={-w * 0.7} r={8} fill="#fffbe8" stroke={C.ink} strokeWidth={3} />
  </g>
);

/** Candle on a tall stand, base at the origin. */
const Kandelero: React.FC<{ h?: number }> = ({ h = 320 }) => {
  const frame = useCurrentFrame();
  const fl = 0.8 + 0.2 * Math.abs(Math.sin(frame / 2.7 + h));
  return (
    <g>
      <path d={`M-50,0 L50,0 L20,-20 L-20,-20Z`} fill="#c9a24a" {...ink} strokeWidth={4} />
      <rect x={-10} y={-h} width={20} height={h - 20} fill="#c9a24a" {...ink} strokeWidth={3.5} />
      <rect x={-22} y={-h - 90} width={44} height={90} rx={6} fill="#f4efe0" {...ink} strokeWidth={4} />
      <path d={`M-12,-${h + 92} q12,-${44 * fl} 24,0Z`} fill="#ffd36a" />
      <circle cx={0} cy={-h - 110} r={240} fill="url(#phWarm)" opacity={0.5 * fl} />
    </g>
  );
};

/**
 * Candle-lit throne hall (Versailles): gilded wall panels, tall arched windows on the night, a chandelier, a red
 * carpet to the dais at the right with the throne on it, candle stands. Children stand on `SL.floor`; the king sits
 * with his hip at `SL.throne`.
 */
export const BulwaganNgHari: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const floor = SL.floor;
  const fl = 0.85 + 0.15 * Math.abs(Math.sin(frame / 3.1));
  const [TX] = SL.throne;
  return (
    <g>
      <PinoyDefs />
      <SayLessDefs />
      <rect width={1080} height={1920} fill="#3a2a1c" />
      {/* gilded panels */}
      {[40, 400, 760].map((x) => (
        <g key={x}>
          <rect x={x} y={300} width={280} height={1160} fill="#43301f" stroke="#c9a24a" strokeWidth={6} />
          <rect x={x + 24} y={330} width={232} height={1100} fill="none" stroke="#9a7a2e" strokeWidth={3} />
        </g>
      ))}
      {/* arched windows with the night */}
      {[80, 440].map((x) => (
        <g key={x}>
          <path d={`M${x},1100 L${x},620 A100,100 0 0 1 ${x + 200},620 L${x + 200},1100Z`} fill="url(#phSky)" stroke="#c9a24a" strokeWidth={8} />
          <line x1={x + 100} y1={520} x2={x + 100} y2={1100} stroke="#c9a24a" strokeWidth={6} />
          <line x1={x} y1={800} x2={x + 200} y2={800} stroke="#c9a24a" strokeWidth={6} />
          {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={x + 20 + random(`vs${x}${i}`) * 160} cy={560 + random(`vy${x}${i}`) * 300} r={2} fill="#fffbe8" opacity={0.6} />)}
        </g>
      ))}
      {/* chandelier */}
      <line x1={540} y1={0} x2={540} y2={330} stroke="#c9a24a" strokeWidth={6} />
      <path d="M340,380 Q540,300 740,380 Q540,470 340,380Z" fill="url(#slGold)" {...ink} strokeWidth={5} />
      {[-160, -80, 0, 80, 160].map((dx, i) => (
        <g key={dx} transform={`translate(${540 + dx},${376 - Math.abs(dx) * 0.2})`}>
          <rect x={-8} y={-50} width={16} height={50} fill="#f4efe0" {...ink} strokeWidth={3} />
          <path d={`M-7,-52 q7,-${30 * (0.8 + 0.2 * Math.abs(Math.sin(frame / 2.5 + i)))} 14,0Z`} fill="#ffd36a" />
        </g>
      ))}
      <circle cx={540} cy={420} r={620} fill="url(#phWarm)" opacity={0.55 * fl} />
      {/* floor: marble squares */}
      <rect x={0} y={floor - 160} width={1080} height={1920 - floor + 160} fill="#d9d1b4" />
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 10 }).map((_, c) =>
          (r + c) % 2 ? <rect key={`${r}${c}`} x={c * 120 - 60} y={floor - 160 + r * 70} width={120} height={70} fill="#2a2a2e" /> : null,
        ),
      )}
      <rect x={0} y={floor - 160} width={1080} height={1920 - floor + 160} fill="#1a1410" opacity={0.45} />
      <line x1={0} y1={floor - 160} x2={1080} y2={floor - 160} stroke={C.ink} strokeWidth={5} />
      {/* red carpet to the dais */}
      <path d={`M120,1920 L300,${floor - 150} L${TX - 160},${floor - 150} L${TX - 60},1920Z`} fill="#8a1c22" {...ink} strokeWidth={4} />
      <path d={`M150,1920 L318,${floor - 140} L${TX - 176},${floor - 140} L${TX - 84},1920Z`} fill="none" stroke="#c9a24a" strokeWidth={5} opacity={0.8} />
      {/* dais */}
      <rect x={TX - 240} y={SL.dais} width={600} height={floor - SL.dais + 300} fill="#5a1a20" {...ink} strokeWidth={6} />
      <rect x={TX - 240} y={SL.dais} width={600} height={14} fill="#c9a24a" />
      {/* throne */}
      <rect x={TX - 130} y={SL.dais - 560} width={200} height={560} rx={30} fill="#7a1c22" stroke="#c9a24a" strokeWidth={10} />
      <path d={`M${TX - 130},${SL.dais - 560} Q${TX - 30},${SL.dais - 660} ${TX + 70},${SL.dais - 560}`} fill="#7a1c22" stroke="#c9a24a" strokeWidth={10} />
      <circle cx={TX - 30} cy={SL.dais - 600} r={22} fill="url(#slGold)" {...ink} strokeWidth={4} />
      <rect x={TX - 150} y={SL.throne[1] - 10} width={240} height={40} rx={12} fill="#9a2a30" stroke="#c9a24a" strokeWidth={6} />
      {/* candle stands */}
      <g transform={`translate(80,${floor})`}><Kandelero h={340} /></g>
      <g transform={`translate(1020,${SL.dais})`}><Kandelero h={260} /></g>
      {children}
    </g>
  );
};

/** Office lobby at night (for a blurred backdrop): reception desk, elevator with an amber light, the sign. */
export const LobbyGabi: React.FC = () => (
  <g>
    <PinoyDefs />
    <SayLessDefs />
    <rect width={1080} height={1920} fill="#1d2028" />
    <rect x={120} y={400} width={300} height={700} fill="#2e3140" {...ink} />
    <rect x={140} y={420} width={125} height={660} fill="#3a3d4a" />
    <rect x={275} y={420} width={125} height={660} fill="#3a3d4a" />
    <rect x={230} y={340} width={80} height={30} rx={6} fill={C.amber} />
    <circle cx={270} cy={360} r={200} fill="url(#phWarm)" opacity={0.6} />
    <rect x={560} y={560} width={420} height={120} rx={12} fill="#1a1c22" {...ink} />
    <text x={770} y={640} textAnchor="middle" fontFamily={FONT.title} fontSize={56} fill="#7fd6ff" letterSpacing={4}>NIGHTOWL</text>
    <rect x={0} y={1300} width={1080} height={620} fill="#15171c" />
    <rect x={520} y={1100} width={560} height={240} fill="#2a2420" {...ink} />
    <circle cx={540} cy={1500} r={700} fill="url(#slCool)" opacity={0.5} />
  </g>
);

/**
 * A phone standing upright, top-left at (x, y), 380 x 740. Children are the screen content in a 340 x 700 box
 * at (0,0) (clip applied). `dark` dims the screen.
 */
export const Selpon: React.FC<{ x: number; y: number; id: string; dark?: boolean; children?: React.ReactNode }> = ({ x, y, id, dark, children }) => (
  <g transform={`translate(${x},${y})`}>
    <defs><clipPath id={`clip-${id}`}><rect x={0} y={0} width={340} height={700} rx={34} /></clipPath></defs>
    <rect x={-20} y={-20} width={380} height={740} rx={54} fill="#16181c" {...ink} strokeWidth={8} />
    <g clipPath={`url(#clip-${id})`}>
      <rect width={340} height={700} fill={dark ? "#0e0f12" : "#1f2a3a"} />
      {children}
    </g>
    <rect x={120} y={-8} width={100} height={22} rx={11} fill="#0b0b0d" />
    {!dark ? <rect x={0} y={0} width={340} height={700} rx={34} fill="url(#slCool)" opacity={0.5} /> : null}
  </g>
);
