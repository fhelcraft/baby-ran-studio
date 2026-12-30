import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { TBDefs } from "./BalaSaTubo";

/**
 * Sets for "Multong Kamay" (mk): a hospital ward at night, the x-ray lightbox, the doctor's clinic, the mirror box,
 * his bedroom at 2:47 AM, a small bathroom, a perya (the memory), and a footbridge at dawn. Plus the hand pieces
 * (gauze stump, the glowing phantom hand) and a chat screen for `Selpon`. Same flat ink style as `BalaSaTubo.tsx`.
 * New file: nothing shared changes.
 */
export const MK = {
  floor: 1660,
  // ward bed
  mattress: 1330,
  // bedroom bed
  bed: 1350,
  // bathroom counter
  counter: 1300,
  mirror: { x: 560, y: 690, w: 400, h: 500 },
  // footbridge deck
  deck: 1560,
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
export const GHOST = "#7fe3ff";

export const MKDefs: React.FC = () => (
  <defs>
    <radialGradient id="mkGhost">
      <stop offset="0" stopColor={GHOST} stopOpacity={0.55} />
      <stop offset="1" stopColor={GHOST} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mkGreen">
      <stop offset="0" stopColor="#7dffb0" stopOpacity={0.35} />
      <stop offset="1" stopColor="#7dffb0" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mkWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mkMoon">
      <stop offset="0" stopColor="#b9d2ff" stopOpacity={0.35} />
      <stop offset="1" stopColor="#b9d2ff" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="mkFilm" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9ecff" />
      <stop offset="1" stopColor="#a9c6e6" />
    </linearGradient>
    <linearGradient id="mkMirror" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#c9d6de" />
      <stop offset="0.5" stopColor="#8fa3b0" />
      <stop offset="1" stopColor="#b7c6cf" />
    </linearGradient>
    <linearGradient id="mkDawn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1a2033" />
      <stop offset="0.45" stopColor="#3b3a55" />
      <stop offset="0.72" stopColor="#8a5a62" />
      <stop offset="0.9" stopColor="#d08a5e" />
    </linearGradient>
    <linearGradient id="mkPerya" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1b1020" />
      <stop offset="1" stopColor="#3a2224" />
    </linearGradient>
  </defs>
);

/** Window blinds with the moon behind: x, y, w, h. */
const Blinds: React.FC<{ x: number; y: number; w: number; h: number; moon?: boolean }> = ({ x, y, w, h, moon = true }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#141a2a" {...ink} strokeWidth={8} />
    {moon ? <><circle cx={x + w * 0.68} cy={y + h * 0.32} r={44} fill="#e9ecf2" /><circle cx={x + w * 0.68} cy={y + h * 0.32} r={200} fill="url(#mkMoon)" /></> : null}
    {Array.from({ length: Math.floor(h / 34) }).map((_, i) => (
      <rect key={i} x={x + 6} y={y + 10 + i * 34} width={w - 12} height={16} fill="#3a4152" opacity={0.85} />
    ))}
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={C.ink} strokeWidth={6} />
  </g>
);

// ---------- 1. the ward ----------
/** A hospital ward at night: green-grey walls, moonlit blinds, the heart monitor, an IV stand, a curtain, and the bed.
 *  `children` sit on the bed (between the mattress and the blanket); `front` is drawn last. */
export const Ward: React.FC<{ children?: React.ReactNode; front?: React.ReactNode; blanket?: boolean }> = ({ children, front, blanket = true }) => {
  const frame = useCurrentFrame();
  const M = MK.mattress;
  // ECG trace scrolling across the monitor
  const ecg = Array.from({ length: 40 }).map((_, i) => {
    const p = (i * 6 + frame * 4) % 120;
    const y = p > 50 && p < 56 ? -38 : p >= 56 && p < 62 ? 26 : p >= 62 && p < 66 ? -8 : 0;
    return `${i * 6},${y}`;
  }).join(" ");
  return (
    <g>
      <MKDefs />
      <rect width={1080} height={1920} fill="#253030" />
      <rect y={1120} width={1080} height={540} fill="#2d3a38" />
      <line x1={0} y1={1120} x2={1080} y2={1120} stroke={C.ink} strokeWidth={6} />
      <Blinds x={80} y={580} w={330} h={360} />
      {/* curtain rail and curtain */}
      <line x1={600} y1={300} x2={1080} y2={300} stroke="#8f969b" strokeWidth={10} />
      <path d={`M960,300 q30,400 0,800 L1080,1100 L1080,300Z`} fill="#5d7f86" {...ink} strokeWidth={5} />
      {[990, 1030].map((x) => <path key={x} d={`M${x},310 q12,380 0,780`} stroke="#4a6a70" strokeWidth={6} fill="none" />)}
      {/* heart monitor on a bracket */}
      <g transform="translate(720,700)">
        <rect x={-10} y={140} width={20} height={80} fill="#4a4f55" />
        <rect x={-120} y={-80} width={240} height={220} rx={16} fill="#1c2024" {...ink} strokeWidth={6} />
        <rect x={-102} y={-62} width={204} height={150} rx={6} fill="#0a1410" />
        <circle cx={0} cy={10} r={220} fill="url(#mkGreen)" />
        <polyline points={ecg} transform="translate(-100,10) scale(0.85,1)" fill="none" stroke="#7dffb0" strokeWidth={5} strokeLinejoin="round" />
        <text x={80} y={-30} textAnchor="end" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill="#7dffb0">72</text>
        <circle cx={-80} cy={115} r={8} fill={frame % 30 < 4 ? "#ff6a5a" : "#5a2a2a"} />
      </g>
      {/* IV stand */}
      <g transform="translate(900,0)">
        <line x1={0} y1={560} x2={0} y2={MK.floor - 10} stroke="#8f969b" strokeWidth={10} />
        <line x1={-60} y1={MK.floor - 6} x2={60} y2={MK.floor - 6} stroke="#6a7075" strokeWidth={12} strokeLinecap="round" />
        <line x1={-50} y1={570} x2={50} y2={570} stroke="#8f969b" strokeWidth={8} />
        <rect x={-74} y={590} width={52} height={110} rx={14} fill="#cfe6ee" opacity={0.85} {...ink} strokeWidth={4} />
        <circle cx={-48} cy={640} r={90} fill="url(#mkMoon)" opacity={0.6} />
        <path d="M-48,700 q-20,200 -260,520" stroke="#cfe6ee" strokeWidth={4} fill="none" opacity={0.6} />
      </g>
      {/* bed */}
      <rect x={210} y={1040} width={36} height={MK.floor - 1040} fill="#7d858b" {...ink} />
      <rect x={210} y={1040} width={200} height={40} rx={10} fill="#9aa2a8" {...ink} />
      <rect x={210} y={M + 70} width={720} height={36} fill="#7d858b" {...ink} />
      {[260, 880].map((x) => <g key={x}><line x1={x} y1={M + 100} x2={x} y2={MK.floor - 30} stroke="#5d6368" strokeWidth={14} /><circle cx={x} cy={MK.floor - 20} r={20} fill="#2a2d30" {...ink} /></g>)}
      <rect x={240} y={M - 10} width={690} height={84} rx={20} fill="#dfe6ea" {...ink} />
      <rect x={250} y={M - 140} width={170} height={130} rx={40} fill="#eef2f4" {...ink} transform={`rotate(-14 335 ${M - 75})`} />
      {children}
      {blanket ? (
        <g>
          <path d={`M380,${M - 30} Q600,${M - 70} 940,${M - 26} L950,${M + 76} L370,${M + 80}Z`} fill="#8fb0c0" {...ink} />
          <path d={`M380,${M - 30} Q600,${M - 70} 940,${M - 26} L940,${M - 4} Q600,${M - 44} 380,${M - 6}Z`} fill="#eef2f4" {...ink} strokeWidth={3} />
          {[520, 680, 820].map((x) => <path key={x} d={`M${x},${M + 2} q-10,34 6,70`} stroke="#6f90a0" strokeWidth={4} fill="none" />)}
        </g>
      ) : null}
      {/* bed rail */}
      <rect x={560} y={M - 60} width={300} height={16} rx={8} fill="#b7bec3" {...ink} strokeWidth={3} />
      {[600, 700, 800].map((x) => <line key={x} x1={x} y1={M - 50} x2={x} y2={M + 40} stroke="#b7bec3" strokeWidth={8} />)}
      <circle cx={660} cy={1100} r={560} fill="url(#mkMoon)" opacity={0.18} />
      {front}
    </g>
  );
};

// ---------- hand pieces ----------
/** Gauze wrap on the end of a stump, drawn at (0,0) with the arm coming from angle `ang` (radians, 0 = from the right). */
export const Gauze: React.FC<{ r?: number; ang?: number }> = ({ r = 30, ang = 0 }) => (
  <g transform={`rotate(${(ang * 180) / Math.PI})`}>
    <rect x={-r * 0.9} y={-r * 0.95} width={r * 2.4} height={r * 1.9} rx={r * 0.9} fill="#f4f1e6" {...ink} strokeWidth={r / 7} />
    {[0.1, 0.6, 1.1].map((k) => <path key={k} d={`M${-r * 0.4 + k * r},${-r * 0.9} q${r * 0.3},${r * 0.9} 0,${r * 1.8}`} stroke="#c9c3ae" strokeWidth={r / 9} fill="none" />)}
    <rect x={r * 0.9} y={-r * 0.3} width={r * 0.5} height={r * 0.6} fill="#e8d9a8" opacity={0.9} />
  </g>
);

/** The phantom hand: a glowing, dashed cyan hand. Drawn at the wrist (0,0), pointing along -x (to the left) unless
 *  rotated by `ang` degrees. `o` = opacity, `wiggle` = finger movement 0..1 (animated by `t`), `pain` tints red. */
export const GhostHand: React.FC<{ s?: number; ang?: number; o?: number; wiggle?: number; t?: number; pain?: number }> = ({ s = 1, ang = 0, o = 1, wiggle = 0, t = 0, pain = 0 }) => {
  if (o <= 0) return null;
  const col = pain > 0.05 ? `rgb(${127 + 128 * pain},${227 - 150 * pain},${255 - 175 * pain})` : GHOST;
  const fingers = [-36, -14, 8, 28].map((y, i) => {
    const bend = wiggle * Math.sin(t / 2.2 + i * 1.3) * 0.5;
    const len = [74, 86, 80, 64][i];
    const x2 = -96 - Math.cos(bend) * len;
    const y2 = y - Math.sin(bend) * len * 0.8;
    return `M-96,${y} L${x2},${y2}`;
  });
  const thumbBend = wiggle * Math.sin(t / 2.6) * 0.4;
  return (
    <g transform={`rotate(${ang}) scale(${s})`} opacity={o}>
      <circle cx={-90} cy={0} r={170} fill="url(#mkGhost)" opacity={0.8} />
      <path d="M0,-30 L-100,-46 Q-112,0 -100,44 L0,30Z" fill={col} fillOpacity={0.18} stroke={col} strokeWidth={7} strokeDasharray="16 10" strokeLinejoin="round" />
      {fingers.map((d, i) => <path key={i} d={d} stroke={col} strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.35} />)}
      {fingers.map((d, i) => <path key={`c${i}`} d={d} stroke={col} strokeWidth={7} strokeDasharray="14 9" strokeLinecap="round" fill="none" />)}
      <path d={`M-40,36 L${-60 - Math.cos(thumbBend) * 40},${80 + Math.sin(thumbBend) * 20}`} stroke={col} strokeWidth={7} strokeDasharray="14 9" strokeLinecap="round" fill="none" />
    </g>
  );
};

// ---------- 2. the lightbox (brain + arm x-ray) ----------
/** The clinic's x-ray lightbox, filling the frame: a brain film (left, the hand area glowing with `glow`) and an arm
 *  film (right) that ends at the wrist; `missing` 0..1 draws the red dashed outline of the hand that is not there. */
export const Lightbox: React.FC<{ glow?: number; missing?: number; children?: React.ReactNode }> = ({ glow = 0.5, missing = 0, children }) => {
  const frame = useCurrentFrame();
  const flick = 0.94 + 0.06 * random(`lbx${Math.floor(frame / 4)}`);
  return (
    <g>
      <MKDefs />
      <rect width={1080} height={1920} fill="#1a2224" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={300 + i * 260} x2={1080} y2={300 + i * 260} stroke="#151c1e" strokeWidth={3} />)}
      <circle cx={540} cy={930} r={760} fill="#cfe6ff" opacity={0.1 * flick} />
      <rect x={70} y={560} width={940} height={780} rx={22} fill="#2a3134" {...ink} strokeWidth={8} />
      <rect x={96} y={586} width={888} height={728} rx={10} fill="#eef6ff" opacity={flick} />
      {/* brain film */}
      <g transform="translate(110,600)">
        <rect width={430} height={700} fill="#0d1418" />
        <g transform="translate(215,330)">
          <path d="M-170,30 C-190,-110 -90,-190 10,-180 C120,-175 190,-100 180,10 C175,90 120,120 60,110 C40,160 -20,170 -40,130 C-120,140 -165,100 -170,30Z" fill="#9fb4c2" opacity={0.85} stroke="#dbe8f0" strokeWidth={6} />
          {["M-130,-40 q30,-40 70,-10", "M-60,-120 q20,40 60,20", "M40,-140 q-10,50 40,70", "M100,-60 q-40,20 -20,70", "M-120,60 q40,-20 80,10", "M-20,0 q40,-30 80,0", "M10,60 q30,20 60,-10"].map((d) => (
            <path key={d} d={d} stroke="#5f7686" strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
          {/* the motor strip, hand area glowing */}
          <path d="M-10,-178 Q-30,-60 -60,60" stroke="#dbe8f0" strokeWidth={5} strokeDasharray="10 8" fill="none" />
          <circle cx={-34} cy={-60} r={60 + 20 * glow} fill={C.capYellow} opacity={0.25 + 0.5 * glow} />
          <circle cx={-34} cy={-60} r={22} fill="#fff3c4" opacity={0.5 + 0.5 * glow} />
          <path d="M60,110 q10,60 -20,110" stroke="#9fb4c2" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
        <text x={18} y={44} fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill="#dbe8f0">MRI · UTAK</text>
      </g>
      {/* arm film */}
      <g transform="translate(560,600)">
        <rect width={410} height={700} fill="#0d1418" />
        <path d="M150,700 L170,260 L240,260 L260,700Z" fill="#7d93a2" opacity={0.5} />
        <line x1={190} y1={690} x2={196} y2={280} stroke="#e8f2f8" strokeWidth={18} strokeLinecap="round" />
        <line x1={224} y1={690} x2={218} y2={280} stroke="#e8f2f8" strokeWidth={14} strokeLinecap="round" />
        <path d="M160,262 Q205,230 250,262" stroke="#dbe8f0" strokeWidth={6} fill="none" />
        {missing > 0 ? (
          <g opacity={missing}>
            <path d="M160,262 L150,150 L160,60 M182,250 L182,40 M206,250 L210,30 M230,252 L236,50 M250,262 L300,190" stroke={C.alertRed} strokeWidth={8} strokeDasharray="16 12" strokeLinecap="round" fill="none" />
          </g>
        ) : null}
        <text x={18} y={44} fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill="#dbe8f0">X-RAY · KANANG BRASO</text>
      </g>
      {children}
    </g>
  );
};

// ---------- 3. the doctor's clinic ----------
/** A small clinic at night: desk lamp pool, the lightbox on the wall, binders, a diploma, blinds. */
export const Klinika: React.FC<{ children?: React.ReactNode; front?: React.ReactNode; behind?: React.ReactNode }> = ({ children, front, behind }) => (
  <g>
    <MKDefs />
    <rect width={1080} height={1920} fill="#22302f" />
    <rect y={1200} width={1080} height={460} fill="#2a3837" />
    <rect y={MK.floor} width={1080} height={260} fill="#1a1512" />
    <Blinds x={680} y={380} w={300} h={380} />
    {/* lightbox, small */}
    <g transform="translate(90,450)">
      <rect width={420} height={300} rx={12} fill="#2a3134" {...ink} strokeWidth={6} />
      <rect x={14} y={14} width={392} height={272} fill="#dcebf8" />
      <rect x={30} y={26} width={170} height={248} fill="#0d1418" />
      <path d="M60,160 C50,90 100,60 140,66 C180,72 190,120 180,160 C170,200 80,210 60,160Z" fill="#9fb4c2" opacity={0.85} />
      <rect x={220} y={26} width={170} height={248} fill="#0d1418" />
      <line x1={296} y1={270} x2={300} y2={110} stroke="#e8f2f8" strokeWidth={10} />
      <line x1={314} y1={270} x2={312} y2={110} stroke="#e8f2f8" strokeWidth={8} />
      <circle cx={210} cy={150} r={300} fill="#cfe6ff" opacity={0.08} />
    </g>
    {/* diploma and shelf */}
    <rect x={560} y={840} width={150} height={110} fill="#e4d4a8" {...ink} strokeWidth={6} />
    <rect x={580} y={860} width={110} height={10} fill="#8a6a3a" />
    <circle cx={635} cy={915} r={16} fill={C.alertRed} />
    <rect x={760} y={900} width={260} height={18} fill="#5a4632" {...ink} />
    {["#3d6f8f", "#7a4a5a", "#5a6a4a", "#8a6a3a", "#4a4a6a"].map((c, i) => <rect key={i} x={770 + i * 46} y={800} width={38} height={100} fill={c} {...ink} strokeWidth={3} />)}
    {behind}
    {/* desk */}
    <rect x={0} y={1300} width={1080} height={40} fill="#6b4f36" {...ink} strokeWidth={6} />
    <rect x={40} y={1340} width={1000} height={320} fill="#4f3a28" {...ink} strokeWidth={6} />
    <line x1={540} y1={1340} x2={540} y2={1660} stroke={C.ink} strokeWidth={5} />
    {/* desk lamp */}
    <g transform="translate(900,1300)">
      <ellipse cx={0} cy={-8} rx={60} ry={14} fill="#2a2d30" {...ink} />
      <line x1={0} y1={-10} x2={-40} y2={-150} stroke="#2a2d30" strokeWidth={10} />
      <line x1={-40} y1={-150} x2={-120} y2={-190} stroke="#2a2d30" strokeWidth={10} />
      <path d="M-170,-160 L-90,-220 L-70,-180 L-140,-130Z" fill="#3d6f8f" {...ink} />
      <circle cx={-150} cy={-60} r={360} fill="url(#mkWarm)" opacity={0.5} />
    </g>
    {children}
    {front}
  </g>
);

// ---------- 4. the mirror box ----------
/** The mirror box on a table, seen three-quarter: a cardboard box with a mirror standing in it. `reflect` 0..1 shows
 *  the reflected hand in the mirror at (rx, ry); `wiggle` and `t` move its fingers in step with the real hand. */
export const MirrorBox: React.FC<{ reflect?: number; children?: React.ReactNode; wiggle?: number; t?: number }> = ({ reflect = 1, children, wiggle = 0, t = 0 }) => (
  <g>
    <MKDefs />
    <rect width={1080} height={1920} fill="#1d2526" />
    <circle cx={540} cy={900} r={700} fill="url(#mkWarm)" opacity={0.22} />
    <rect y={1080} width={1080} height={840} fill="#5a4632" />
    <line x1={0} y1={1080} x2={1080} y2={1080} stroke={C.ink} strokeWidth={6} />
    {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1160 + i * 120} x2={1080} y2={1160 + i * 120} stroke="#4a3a2a" strokeWidth={4} />)}
    {/* the box (right half, where the stump goes) */}
    <path d="M560,940 L1000,900 L1040,1320 L560,1380Z" fill="#b08a5a" {...ink} strokeWidth={6} />
    <path d="M560,940 L1000,900 L960,860 L540,900Z" fill="#c9a06a" {...ink} strokeWidth={5} />
    <text x={800} y={1200} textAnchor="middle" fontFamily={FONT.hand} fontSize={44} fill="#6b4f36" transform="rotate(-5 800 1200)">FRAGILE</text>
    {/* the mirror, facing left */}
    <path d="M540,640 L600,620 L600,1390 L540,1400Z" fill="#8f969b" {...ink} strokeWidth={6} />
    <path d="M330,690 L540,640 L540,1400 L330,1340Z" fill="url(#mkMirror)" {...ink} strokeWidth={7} />
    <path d="M360,720 L420,706 L380,1000 L352,1006Z" fill="#fff" opacity={0.25} />
    {/* reflection: the real hand, mirrored, appearing where the missing one would be */}
    {reflect > 0 ? (
      <g opacity={0.85 * reflect}>
        <path d="M540,1300 Q500,1230 470,1180" stroke="#d6d2bd" strokeWidth={70} strokeLinecap="round" fill="none" />
        <g transform="translate(470,1176) rotate(-118) scale(0.8)">
          <HandShape wiggle={wiggle} t={t} col="#d6d2bd" />
        </g>
      </g>
    ) : null}
    {children}
  </g>
);

/** A real skin hand pointing along -x from the wrist at (0,0) (for inserts). */
export const HandShape: React.FC<{ wiggle?: number; t?: number; col?: string }> = ({ wiggle = 0, t = 0, col = C.skin }) => (
  <g>
    {[-36, -14, 8, 28].map((y, i) => {
      const bend = wiggle * Math.sin(t / 2.2 + i * 1.3) * 0.5;
      const len = [74, 86, 80, 64][i];
      const d = `M-96,${y} L${-96 - Math.cos(bend) * len},${y - Math.sin(bend) * len * 0.8}`;
      return <g key={i}><path d={d} stroke={C.ink} strokeWidth={30} strokeLinecap="round" fill="none" /><path d={d} stroke={col} strokeWidth={21} strokeLinecap="round" fill="none" /></g>;
    })}
    <path d="M0,-34 L-102,-50 Q-118,0 -102,46 L0,34Z" fill={col} {...ink} strokeWidth={6} />
    <path d="M-40,34 L-74,84" stroke={C.ink} strokeWidth={30} strokeLinecap="round" />
    <path d="M-40,34 L-74,84" stroke={col} strokeWidth={21} strokeLinecap="round" />
  </g>
);

// ---------- 5. his bedroom ----------
/** His bedroom at 2:47 AM: a deep blue room, the window with the city, the bed, a nightstand with a framed photo
 *  turned face-down, a wall clock. `children` go on the bed (before the blanket), `front` last. */
export const Kwarto: React.FC<{ children?: React.ReactNode; front?: React.ReactNode; time?: string; blanket?: boolean }> = ({ children, front, time = "2:47", blanket = true }) => {
  const frame = useCurrentFrame();
  const B = MK.bed;
  return (
    <g>
      <TBDefs />
      <MKDefs />
      <rect width={1080} height={1920} fill="#1b1d2b" />
      <rect y={1200} width={1080} height={460} fill="#20222f" />
      <rect y={MK.floor} width={1080} height={260} fill="#141015" />
      {/* window with the city */}
      <g>
        <rect x={640} y={380} width={360} height={520} fill="#0c1020" {...ink} strokeWidth={8} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={650 + i * 44} y={640 - random(`kwb${i}`) * 180} width={40} height={300} fill="#151a2c" />)}
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={`w${i}`} x={656 + random(`kwx${i}`) * 330} y={520 + random(`kwy${i}`) * 300} width={10} height={14} fill={random(`kwc${i}`) > 0.5 ? C.amber : "#8fa0c8"} opacity={Math.floor(frame / 50 + i) % 7 === 0 ? 0.15 : 0.6} />
        ))}
        <line x1={820} y1={380} x2={820} y2={900} stroke={C.ink} strokeWidth={8} />
        <path d="M610,360 q30,300 10,600 L660,960 Q690,600 660,360Z" fill="#3a2f4a" {...ink} strokeWidth={4} />
        <path d="M1030,360 q-30,300 -10,600 L980,960 Q950,600 980,360Z" fill="#3a2f4a" {...ink} strokeWidth={4} />
      </g>
      {/* wall clock */}
      <g transform="translate(330,520)">
        <circle r={78} fill="#e9e4d2" {...ink} strokeWidth={7} />
        <text y={20} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={44} fill={C.ink}>{time}</text>
        <text y={52} textAnchor="middle" fontFamily={FONT.mono} fontSize={18} fill="#7a7466">AM</text>
      </g>
      {/* string lights, unlit, sagging */}
      <path d="M60,300 Q300,380 560,300" fill="none" stroke={C.ink} strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 80 + i * 56;
        const y = 300 + 80 * Math.sin((Math.PI * (x - 60)) / 500) * 0.95;
        return <circle key={i} cx={x} cy={y + 12} r={9} fill="#5a5640" />;
      })}
      {/* nightstand with the face-down frame */}
      <rect x={30} y={1180} width={210} height={480} fill="#3d2f26" {...ink} strokeWidth={6} />
      <rect x={30} y={1180} width={210} height={30} fill="#4f3d30" {...ink} strokeWidth={5} />
      <rect x={50} y={1300} width={170} height={110} fill="#33271f" {...ink} strokeWidth={4} />
      <circle cx={135} cy={1355} r={8} fill="#c9a06a" />
      <rect x={60} y={1156} width={130} height={24} rx={3} fill="#6b4f36" {...ink} strokeWidth={4} />
      {/* bed */}
      <rect x={230} y={920} width={40} height={MK.floor - 920} fill="#4a3628" {...ink} strokeWidth={6} />
      <rect x={230} y={920} width={330} height={60} rx={14} fill="#5a4230" {...ink} strokeWidth={6} />
      <rect x={250} y={B} width={830} height={110} fill="#3c4a6a" {...ink} strokeWidth={6} />
      <rect x={250} y={B + 110} width={830} height={MK.floor - B - 110} fill="#2a3048" {...ink} strokeWidth={6} />
      <rect x={270} y={B - 120} width={190} height={130} rx={44} fill="#cfd3dc" {...ink} transform={`rotate(-10 365 ${B - 55})`} />
      {children}
      {blanket ? (
        <g>
          <path d={`M410,${B - 20} Q700,${B - 120} 1080,${B - 60} L1080,${B + 110} L400,${B + 110}Z`} fill="#4f5f8a" {...ink} strokeWidth={6} />
          {[560, 740, 920].map((x) => <path key={x} d={`M${x},${B - 50} q-20,60 10,150`} stroke="#3c4a6a" strokeWidth={5} fill="none" />)}
        </g>
      ) : null}
      {front}
    </g>
  );
};

// ---------- 6. the bathroom ----------
/** A small bathroom at night: white tiles gone grey, a bare bulb, the sink, and the mirror. `inMirror` is drawn
 *  clipped inside the mirror glass (at MK.mirror). */
export const Banyo: React.FC<{ children?: React.ReactNode; inMirror?: React.ReactNode }> = ({ children, inMirror }) => {
  const m = MK.mirror;
  return (
    <g>
      <TBDefs />
      <MKDefs />
      <rect width={1080} height={1920} fill="#5c6466" />
      {Array.from({ length: 16 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 110} x2={1080} y2={i * 110} stroke="#4c5456" strokeWidth={4} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={`v${i}`} x1={i * 110 + 20} y1={0} x2={i * 110 + 20} y2={1920} stroke="#4c5456" strokeWidth={4} />)}
      <rect y={MK.floor} width={1080} height={260} fill="#2e3436" />
      {/* bulb */}
      <line x1={760} y1={190} x2={760} y2={330} stroke={C.ink} strokeWidth={5} />
      <circle cx={760} cy={350} r={26} fill="#fff3c4" {...ink} strokeWidth={4} />
      <circle cx={760} cy={350} r={620} fill="url(#mkWarm)" opacity={0.45} />
      {/* mirror */}
      <defs><clipPath id="mkMirrorClip"><rect x={m.x} y={m.y} width={m.w} height={m.h} rx={12} /></clipPath></defs>
      <rect x={m.x - 16} y={m.y - 16} width={m.w + 32} height={m.h + 32} rx={20} fill="#2a2d30" {...ink} strokeWidth={6} />
      <rect x={m.x} y={m.y} width={m.w} height={m.h} rx={12} fill="url(#mkMirror)" />
      <g clipPath="url(#mkMirrorClip)">
        <rect x={m.x} y={m.y} width={m.w} height={m.h} fill="#6e7f8a" opacity={0.5} />
        {inMirror}
        <path d={`M${m.x + 30},${m.y + 40} L${m.x + 110},${m.y + 20} L${m.x + 50},${m.y + 300} L${m.x + 20},${m.y + 310}Z`} fill="#fff" opacity={0.14} />
      </g>
      {/* sink counter */}
      <rect x={420} y={MK.counter} width={660} height={44} fill="#d9d6c8" {...ink} strokeWidth={6} />
      <rect x={460} y={MK.counter + 44} width={580} height={MK.floor - MK.counter - 44} fill="#3e4a4c" {...ink} strokeWidth={6} />
      <ellipse cx={760} cy={MK.counter + 6} rx={130} ry={20} fill="#b7c0c3" {...ink} strokeWidth={4} />
      <path d="M760,1300 L760,1240 Q760,1220 790,1220 L810,1220" stroke="#9aa2a8" strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={940} y={MK.counter - 90} width={50} height={90} rx={8} fill="#3d6fb0" {...ink} strokeWidth={4} />
      <line x1={955} y1={MK.counter - 90} x2={950} y2={MK.counter - 150} stroke="#e9e2c8" strokeWidth={8} />
      <line x1={975} y1={MK.counter - 90} x2={984} y2={MK.counter - 140} stroke="#c9566b" strokeWidth={8} />
      {children}
    </g>
  );
};

// ---------- 7. the perya (memory) ----------
/** A night perya, warm and soft (a memory): the ferris wheel turning, string bulbs, a game booth, a bench. */
export const Perya: React.FC<{ children?: React.ReactNode; spin?: number }> = ({ children, spin }) => {
  const frame = useCurrentFrame();
  const a = spin ?? frame * 0.4;
  return (
    <g>
      <MKDefs />
      <rect width={1080} height={1920} fill="url(#mkPerya)" />
      {/* ferris wheel */}
      <g transform="translate(700,760)">
        <line x1={-160} y1={560} x2={0} y2={0} stroke="#3a2a30" strokeWidth={18} />
        <line x1={160} y1={560} x2={0} y2={0} stroke="#3a2a30" strokeWidth={18} />
        <g transform={`rotate(${a})`}>
          <circle r={360} fill="none" stroke="#5a3a40" strokeWidth={12} />
          <circle r={300} fill="none" stroke="#4a2f36" strokeWidth={6} />
          {Array.from({ length: 12 }).map((_, i) => {
            const t = (i / 12) * Math.PI * 2;
            return (
              <g key={i}>
                <line x1={0} y1={0} x2={Math.cos(t) * 360} y2={Math.sin(t) * 360} stroke="#4a2f36" strokeWidth={5} />
                <circle cx={Math.cos(t) * 360} cy={Math.sin(t) * 360} r={9} fill={i % 2 ? "#ffd98a" : "#ff9a7a"} opacity={0.5 + 0.5 * (Math.floor(frame / 8 + i) % 3 === 0 ? 1 : 0.3)} />
              </g>
            );
          })}
        </g>
        {Array.from({ length: 8 }).map((_, i) => {
          const t = ((i / 8) * 360 + a) * (Math.PI / 180);
          const x = Math.cos(t) * 360;
          const y = Math.sin(t) * 360;
          return <rect key={`g${i}`} x={x - 30} y={y + 6} width={60} height={46} rx={10} fill={["#c9566b", "#3d6fb0", "#e2a748", "#5f8a5a"][i % 4]} {...ink} strokeWidth={4} />;
        })}
        <circle r={24} fill="#5a3a40" {...ink} />
        <circle r={520} fill="url(#mkWarm)" opacity={0.3} />
      </g>
      {/* string bulbs */}
      <path d="M0,330 Q300,430 600,340 Q840,280 1080,380" fill="none" stroke={C.ink} strokeWidth={3} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 20 + i * 78;
        const y = x < 600 ? 330 + 100 * Math.sin((Math.PI * x) / 600) * 0.95 : 340 + 40 * Math.sin((Math.PI * (x - 600)) / 480) * -0.6 + (x - 600) * 0.08;
        return <g key={i}><circle cx={x} cy={y + 14} r={11} fill={["#ffd98a", "#ff8a7a", "#9fd0ff"][i % 3]} /><circle cx={x} cy={y + 14} r={36} fill="url(#mkWarm)" opacity={0.6} /></g>;
      })}
      {/* game booth */}
      <g transform="translate(40,900)">
        <rect width={300} height={420} fill="#5a2f3a" {...ink} strokeWidth={6} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * 50},0 l25,-60 l25,60Z`} fill={i % 2 ? "#e9e2c8" : C.alertRed} {...ink} strokeWidth={3} />)}
        <rect x={20} y={60} width={260} height={200} fill="#2a1a20" />
        {[0, 1, 2].map((i) => <circle key={i} cx={70 + i * 80} cy={140} r={26} fill={["#ff9a7a", "#9fd0ff", "#ffd98a"][i]} {...ink} strokeWidth={3} />)}
        <text x={150} y={330} textAnchor="middle" fontFamily={FONT.hand} fontSize={44} fill="#ffd98a">TIRA-TIRA</text>
      </g>
      <rect y={1400} width={1080} height={520} fill="#2a1c1a" />
      <line x1={0} y1={1400} x2={1080} y2={1400} stroke={C.ink} strokeWidth={6} />
      {/* bench */}
      <rect x={260} y={1430} width={560} height={30} rx={8} fill="#7a5a3a" {...ink} strokeWidth={5} />
      {[300, 780].map((x) => <rect key={x} x={x - 12} y={1460} width={24} height={200} fill="#4a3628" {...ink} strokeWidth={4} />)}
      <rect x={260} y={1340} width={560} height={24} rx={8} fill="#7a5a3a" {...ink} strokeWidth={4} />
      {children}
      <rect width={1080} height={1920} fill="#ffb070" opacity={0.08} />
    </g>
  );
};

// ---------- 8. the footbridge at dawn ----------
/** A footbridge over the highway at dawn: muted pink sky, the city in silhouette, the first jeeps below with their
 *  lights on, the bridge railing. `walk` scrolls the railing posts (his walk). */
export const Overpass: React.FC<{ children?: React.ReactNode; scroll?: number }> = ({ children, scroll = 0 }) => {
  const frame = useCurrentFrame();
  const D = MK.deck;
  return (
    <g>
      <MKDefs />
      <rect width={1080} height={1920} fill="url(#mkDawn)" />
      <circle cx={760} cy={1140} r={70} fill="#f2b37a" opacity={0.85} />
      <circle cx={760} cy={1140} r={420} fill="url(#mkWarm)" opacity={0.4} />
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x={i * 88 - 20} y={1160 - random(`ovh${i}`) * 380} width={84} height={500} fill={i % 2 ? "#2c2a3e" : "#33304a"} {...ink} strokeWidth={3} />
      ))}
      {Array.from({ length: 40 }).map((_, i) => (
        <rect key={`w${i}`} x={random(`ovx${i}`) * 1060} y={820 + random(`ovy${i}`) * 300} width={12} height={16} fill={C.amber} opacity={random(`ovo${i}`) > 0.6 ? 0.55 : 0.12} />
      ))}
      {/* highway below */}
      <rect y={1200} width={1080} height={200} fill="#2a2a34" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 220 + frame * 6) % 1300) - 140} y={1296} width={90} height={8} fill="#c9c3ae" opacity={0.6} />)}
      {[0, 1].map((i) => {
        const x = ((i * 640 + frame * (i ? 5 : -4)) % 1400 + 1400) % 1400 - 200;
        return (
          <g key={`j${i}`} transform={`translate(${x},${1250 + i * 70})`}>
            <rect x={-90} y={-46} width={180} height={50} rx={10} fill={i ? "#c9566b" : "#3d6fb0"} {...ink} strokeWidth={3} />
            <rect x={-70} y={-38} width={140} height={18} fill="#1a1a22" />
            <circle cx={i ? 92 : -92} cy={-14} r={30} fill="url(#mkWarm)" />
          </g>
        );
      })}
      {/* bridge deck and railing */}
      <rect y={D - 40} width={1080} height={50} fill="#5a5f66" {...ink} strokeWidth={6} />
      <rect y={D + 10} width={1080} height={1920 - D} fill="#3a3d44" />
      <line x1={0} y1={D - 300} x2={1080} y2={D - 300} stroke="#7a8088" strokeWidth={16} />
      <line x1={0} y1={D - 300} x2={1080} y2={D - 300} stroke={C.ink} strokeWidth={4} opacity={0.6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = ((i * 120 - scroll) % 1440 + 1440) % 1440 - 120;
        return <line key={i} x1={x} y1={D - 300} x2={x} y2={D - 40} stroke="#6a7078" strokeWidth={10} />;
      })}
      <rect y={D - 170} width={1080} height={10} fill="#6a7078" />
      {children}
    </g>
  );
};

// ---------- phone screens (340 x 700 boxes for `Selpon`) ----------
/** A Messenger-style thread with her: header, date chip, bubbles; `scroll` moves the thread down (older on top). */
export const ChatScreen: React.FC<{ scroll?: number; name?: string; hi?: number }> = ({ scroll = 0, name = "Bea", hi = 0 }) => {
  const msgs: { me?: boolean; text: string; y: number; heart?: boolean }[] = [
    { text: "uwi ka na?", y: 140 },
    { me: true, text: "pauwi na", y: 210 },
    { text: "Ingat ka", y: 290, heart: true },
    { me: true, text: "ikaw din", y: 370 },
    { text: "goodnight :)", y: 440 },
    { me: true, text: "night", y: 510 },
  ];
  return (
    <g>
      <rect width={340} height={700} fill="#101216" />
      <g transform={`translate(0,${scroll})`}>
        <rect x={100} y={80} width={140} height={30} rx={15} fill="#2a2e36" />
        <text x={170} y={102} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={17} fill="#9aa3b0">MAR 14, 2025</text>
        {msgs.map((m, i) => {
          const w = m.text.length * 15 + 44 + (m.heart ? 34 : 0);
          const x = m.me ? 320 - w : 20;
          const glow = m.heart ? hi : 0;
          return (
            <g key={i}>
              {glow > 0 ? <rect x={x - 10} y={m.y - 34} width={w + 20} height={68} rx={30} fill={C.capYellow} opacity={0.35 * glow} /> : null}
              <rect x={x} y={m.y - 24} width={w} height={48} rx={22} fill={m.me ? "#2f7fd8" : "#3a3f4a"} />
              <text x={x + 22} y={m.y + 8} fontFamily={FONT.caption} fontWeight={900} fontSize={22} fill="#fff">{m.text}</text>
              {m.heart ? <path transform={`translate(${x + w - 30},${m.y - 2})`} d="M0,8 c-14,-10 -10,-22 0,-14 c10,-8 14,4 0,14Z" fill="#ff6a8a" /> : null}
            </g>
          );
        })}
      </g>
      {/* header */}
      <rect width={340} height={66} fill="#181b21" />
      <circle cx={46} cy={36} r={20} fill="#2f6f6a" />
      <circle cx={46} cy={30} r={9} fill={C.skin} />
      <circle cx={46} cy={20} r={6} fill="#2a1c14" />
      <text x={78} y={34} fontFamily={FONT.caption} fontWeight={900} fontSize={22} fill="#f3efe2">{name}</text>
      <text x={78} y={54} fontFamily={FONT.mono} fontSize={14} fill="#6f7886">aktibo 1 taon na ang nakalipas</text>
      {/* composer */}
      <rect x={0} y={640} width={340} height={60} fill="#181b21" />
      <rect x={20} y={652} width={300} height={36} rx={18} fill="#2a2e36" />
    </g>
  );
};

/** A search screen: the bar with typed text (`typed` chars of `query`) and her result card under it. */
export const SearchScreen: React.FC<{ query?: string; typed?: number; result?: number }> = ({ query = "Bea", typed = 3, result = 1 }) => (
  <g>
    <rect width={340} height={700} fill="#101216" />
    <rect x={20} y={70} width={300} height={56} rx={28} fill="#2a2e36" />
    <circle cx={52} cy={98} r={12} fill="none" stroke="#9aa3b0" strokeWidth={4} />
    <line x1={60} y1={106} x2={68} y2={114} stroke="#9aa3b0" strokeWidth={4} />
    <text x={84} y={108} fontFamily={FONT.caption} fontWeight={900} fontSize={26} fill="#f3efe2">{query.slice(0, typed)}<tspan fill={C.capYellow}>|</tspan></text>
    <g opacity={result}>
      <text x={24} y={170} fontFamily={FONT.mono} fontSize={16} fill="#6f7886">MADALAS HANAPIN</text>
      <rect x={20} y={186} width={300} height={90} rx={16} fill="#1e222a" />
      <circle cx={66} cy={231} r={30} fill="#2f6f6a" />
      <circle cx={66} cy={224} r={13} fill={C.skin} />
      <circle cx={66} cy={208} r={9} fill="#2a1c14" />
      <text x={110} y={226} fontFamily={FONT.caption} fontWeight={900} fontSize={26} fill="#f3efe2">{query}</text>
      <text x={110} y={254} fontFamily={FONT.mono} fontSize={15} fill="#6f7886">ika-48 na beses ngayong buwan</text>
    </g>
  </g>
);

// ---------- 4b. the mirror box, from above (Studio edit: easier to read) ----------
/** Mirror therapy seen from above: BIDA's head and shoulders at the bottom, his real left hand on the table, the
 *  mirror standing on the midline, and the box on the right hiding the stump. `reflect` 0..1 draws the reflection
 *  where the missing hand would be (mirrored), `glow` lights it cyan (the brain believes it), `pain` tints it red.
 *  `labels` 0..1 = the "TOTOO" / "SA SALAMIN" tags; `mirror` 0..1 slides the mirror up. */
export const MirrorTop: React.FC<{ reflect?: number; wiggle?: number; t?: number; glow?: number; pain?: number; labels?: [number, number]; mirror?: number; look: { body: string; bandana?: string } }> = ({
  reflect = 1, wiggle = 0, t = 0, glow = 0, pain = 0, labels = [0, 0], mirror = 1, look,
}) => {
  const WR: [number, number] = [290, 960]; // real wrist
  const WV: [number, number] = [1080 - WR[0], WR[1]]; // mirrored wrist (mirror on x = 540)
  const arm = (a: [number, number], b: [number, number], col: string, o = 1) => (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.ink} strokeWidth={84} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={col} strokeWidth={70} strokeLinecap="round" />
    </g>
  );
  const tag = (x: number, text: string, o: number, color: string) => o > 0 ? (
    <g transform={`translate(${x},660) scale(${0.6 + 0.4 * o})`} opacity={o}>
      <rect x={-(text.length * 30 + 60) / 2} y={-40} width={text.length * 30 + 60} height={70} rx={14} fill={C.ink} stroke={color} strokeWidth={6} />
      <text y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill="#fff" letterSpacing={2}>{text}</text>
    </g>
  ) : null;
  const hy = 1250 + 0 * mirror;
  return (
    <g>
      <MKDefs />
      <rect width={1080} height={1920} fill="#5a4632" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={520 + i * 140} x2={1080} y2={520 + i * 140} stroke="#4a3a2a" strokeWidth={5} />)}
      <circle cx={540} cy={900} r={640} fill="url(#mkWarm)" opacity={0.25} />
      {/* stump arm into the box (drawn first, the box hides its end) */}
      {arm([650, hy + 40], [760, 1120], look.body)}
      {/* the box */}
      <rect x={600} y={640} width={400} height={540} rx={10} fill="#b08a5a" stroke={C.ink} strokeWidth={7} />
      <rect x={630} y={670} width={340} height={480} fill="#6e5232" stroke={C.ink} strokeWidth={4} />
      {/* the reflection, on the box: where the missing hand would be */}
      {reflect > 0 ? (
        <g>
          {glow > 0 || pain > 0 ? <circle cx={WV[0]} cy={WV[1] - 120} r={230} fill={pain > 0.05 ? C.alertRed : "url(#mkGhost)"} opacity={pain > 0.05 ? 0.3 * pain : glow} /> : null}
          <g opacity={0.75 * reflect}>
            <line x1={WV[0]} y1={WV[1]} x2={720} y2={1150} stroke="#d6d2bd" strokeWidth={70} strokeLinecap="round" />
            <g transform={`translate(${WV[0]},${WV[1]}) scale(-1,1) rotate(90) scale(0.95)`}><HandShape wiggle={wiggle} t={t} col="#d6d2bd" /></g>
          </g>
          <g transform={`translate(${WV[0]},${WV[1]}) scale(-1,1) rotate(90) scale(0.95)`} opacity={reflect}>
            <path d="M0,-34 L-102,-50 Q-118,0 -102,46 L0,34Z" fill="none" stroke={GHOST} strokeWidth={5} strokeDasharray="12 9" />
          </g>
        </g>
      ) : null}
      {/* real left arm and hand */}
      {arm([430, hy + 40], WR, look.body)}
      <g transform={`translate(${WR[0]},${WR[1]}) rotate(90) scale(0.95)`}><HandShape wiggle={wiggle} t={t} /></g>
      {/* the mirror on the midline, its glass facing the real hand */}
      <g transform={`translate(0,${(1 - mirror) * 300})`} opacity={mirror}>
        <rect x={520} y={560} width={40} height={680} rx={8} fill="#8f969b" stroke={C.ink} strokeWidth={6} />
        <rect x={520} y={560} width={14} height={680} fill="url(#mkMirror)" />
        <rect x={510} y={600} width={10} height={600} fill="#fff" opacity={0.35} />
      </g>
      {/* him, from above: shoulders, head, the red bandana round it */}
      <ellipse cx={540} cy={hy + 60} rx={190} ry={70} fill={look.body} stroke={C.ink} strokeWidth={7} />
      <circle cx={540} cy={hy} r={76} fill={C.skin} stroke={C.ink} strokeWidth={7} />
      {look.bandana ? <><circle cx={540} cy={hy} r={66} fill="none" stroke={look.bandana} strokeWidth={18} /><circle cx={540} cy={hy + 70} r={14} fill={look.bandana} stroke={C.ink} strokeWidth={4} /></> : null}
      {tag(WR[0], "TOTOO", labels[0], C.capYellow)}
      {tag(WV[0], "SA SALAMIN", labels[1], GHOST)}
    </g>
  );
};
