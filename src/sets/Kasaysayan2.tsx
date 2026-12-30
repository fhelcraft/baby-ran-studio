import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C } from "../kit/style";
import { KasaysayanDefs } from "./Kasaysayan";
import { PF } from "./Pinoy";

/**
 * More 1890s pieces for the Oryang series (Part 2 onward). Same flat ink style as Kasaysayan.tsx.
 * Set: `BukidGabi` (night field outside Caloocan with torches, bamboo and a nipa hut).
 * Pieces: `Guho` (burnt-down house with smoke), `Duyan` (cradle), `Sedula` (tax certificate that tears).
 * Hand props: `Sanggol` (swaddled baby), `Sulo` (torch), `Bolo`, `Riple`.
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

/** Charred ruin of a bahay na bato: black broken walls, fallen beams, embers and rising smoke. Covers x0..x0+w down to `base`. */
export const Guho: React.FC<{ x?: number; w?: number; base?: number; smoke?: number }> = ({ x = 290, w = 500, base = 1500, smoke = 1 }) => {
  const frame = useCurrentFrame();
  const top = base - 560;
  const jag = [0, 0.1, 0.18, 0.3, 0.42, 0.55, 0.63, 0.75, 0.88, 1].map((t, i) => [x + t * w, top + 180 + random(`gj${i}`) * 260 - (i === 2 || i === 7 ? 180 : 0)] as [number, number]);
  return (
    <g>
      {/* charred walls */}
      <path d={`M${x},${base} L${x},${jag[0][1]} ${jag.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${x + w},${base}Z`} fill="#15110f" {...ink} strokeWidth={6} />
      {/* two standing posts and fallen beams */}
      <rect x={x + 60} y={top + 10} width={26} height={base - top - 10} fill="#0e0b09" {...ink} />
      <rect x={x + w - 110} y={top + 60} width={26} height={base - top - 60} fill="#0e0b09" {...ink} />
      <line x1={x + 70} y1={top + 120} x2={x + w * 0.55} y2={base - 40} stroke="#0e0b09" strokeWidth={22} strokeLinecap="round" />
      <line x1={x + w * 0.5} y1={top + 400} x2={x + w - 60} y2={base - 10} stroke="#0e0b09" strokeWidth={18} strokeLinecap="round" />
      <line x1={x + w * 0.15} y1={base - 120} x2={x + w * 0.8} y2={base - 150} stroke="#0e0b09" strokeWidth={16} strokeLinecap="round" />
      {/* embers */}
      {Array.from({ length: 14 }).map((_, i) => {
        const fl = 0.4 + 0.6 * Math.abs(Math.sin(frame / 5 + i * 1.7));
        return <circle key={i} cx={x + 40 + random(`ge${i}`) * (w - 80)} cy={base - 20 - random(`gy${i}`) * 220} r={4 + random(`gr${i}`) * 6} fill="#ff7a2a" opacity={fl} />;
      })}
      <ellipse cx={x + w / 2} cy={base - 60} rx={w * 0.45} ry={90} fill="#ff6a20" opacity={0.08 + 0.04 * Math.sin(frame / 6)} />
      {/* smoke */}
      {smoke > 0
        ? Array.from({ length: 9 }).map((_, i) => {
            const t = ((frame / 90 + random(`gs${i}`)) % 1);
            const sx = x + 120 + random(`gsx${i}`) * (w - 240) + Math.sin(t * 5 + i) * 40;
            const sy = top + 160 - t * 650;
            return <circle key={i} cx={sx} cy={sy} r={40 + t * 90} fill="#6b6460" opacity={(1 - t) * 0.35 * smoke} />;
          })
        : null}
    </g>
  );
};

/** Hand prop: a swaddled baby lying across the arm (hand at 0,0). */
export const Sanggol: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(-18)`}>
    <ellipse cx={0} cy={14} rx={78} ry={42} fill="#d9cfb3" {...ink} strokeWidth={5} />
    <path d="M-40,-10 q20,30 0,54 M-10,-20 q24,36 0,66" stroke={C.ink} strokeWidth={3} fill="none" opacity={0.6} />
    <circle cx={58} cy={6} r={30} fill={C.skin} {...ink} strokeWidth={5} />
    <circle cx={51} cy={6} r={3.5} fill={C.ink} />
    <circle cx={66} cy={6} r={3.5} fill={C.ink} />
  </g>
);

/** Wooden cradle with rockers, base at (x, floor). `baby` 0..1 shows the bundle inside. `rock` in degrees. */
export const Duyan: React.FC<{ x: number; floor: number; baby?: number; rock?: number }> = ({ x, floor, baby = 1, rock = 0 }) => (
  <g transform={`translate(${x},${floor}) rotate(${rock})`}>
    <path d="M-170,-30 Q0,30 170,-30" stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-150,-200 L-130,-40 L130,-40 L150,-200Z" fill="#6b4a33" {...ink} strokeWidth={6} />
    <rect x={-150} y={-215} width={300} height={22} rx={6} fill="#5a3a2a" {...ink} />
    <rect x={-160} y={-290} width={18} height={95} fill="#5a3a2a" {...ink} />
    <rect x={142} y={-290} width={18} height={95} fill="#5a3a2a" {...ink} />
    <g opacity={baby} transform="translate(0,-232)">
      <ellipse cx={0} cy={0} rx={96} ry={38} fill="#d9cfb3" {...ink} strokeWidth={5} />
      <circle cx={66} cy={-6} r={28} fill={C.skin} {...ink} strokeWidth={5} />
      <path d="M58,-6 q4,4 8,0 M70,-6 q4,4 8,0" stroke={C.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

/** Cedula personal (tax certificate). `tear` 0..1 rips it into two halves. Centre at 0,0; about 160 x 210. */
export const Sedula: React.FC<{ tear?: number; scale?: number }> = ({ tear = 0, scale = 1 }) => {
  const Half: React.FC<{ side: -1 | 1 }> = ({ side }) => (
    <g transform={`translate(${side * tear * 70},${tear * 40}) rotate(${side * tear * 28})`}>
      <clipPath id={`sedClip${side}`}>
        <path d={side < 0 ? "M-80,-105 L0,-105 L-8,-70 L6,-30 L-10,10 L4,50 L-6,105 L-80,105Z" : "M80,-105 L0,-105 L-8,-70 L6,-30 L-10,10 L4,50 L-6,105 L80,105Z"} />
      </clipPath>
      <g clipPath={`url(#sedClip${side})`}>
        <rect x={-80} y={-105} width={160} height={210} fill={C.paper} {...ink} strokeWidth={5} />
        <text x={0} y={-62} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={22} fill={C.ink} letterSpacing={2}>CEDULA</text>
        <text x={0} y={-38} textAnchor="middle" fontFamily="serif" fontSize={14} fill={C.ink} letterSpacing={1}>PERSONAL</text>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-56} y1={-10 + i * 22} x2={i === 4 ? 10 : 56} y2={-10 + i * 22} stroke={C.ink} strokeWidth={4} />)}
        <circle cx={44} cy={70} r={18} fill="#b3221a" opacity={0.9} />
        <rect x={-80} y={-105} width={160} height={210} fill="none" {...ink} strokeWidth={5} />
      </g>
      {tear > 0 ? <path d={side < 0 ? "M0,-105 L-8,-70 L6,-30 L-10,10 L4,50 L-6,105" : "M0,-105 L-8,-70 L6,-30 L-10,10 L4,50 L-6,105"} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
  return (
    <g transform={`scale(${scale})`}>
      <Half side={-1} />
      <Half side={1} />
    </g>
  );
};

/** Hand prop: a bamboo torch held upright (hand at 0,0, flame above). */
export const Sulo: React.FC<{ seed?: string }> = ({ seed = "s" }) => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.25 * Math.sin(frame / 2.1 + random(seed) * 6) + 0.1 * random(`${seed}${Math.floor(frame / 3)}`);
  return (
    <g>
      <circle cx={0} cy={-150} r={190} fill="url(#ksWarm)" opacity={0.5 * fl} />
      <rect x={-9} y={-120} width={18} height={160} rx={4} fill="#8a6a3a" {...ink} strokeWidth={4} />
      <rect x={-16} y={-150} width={32} height={40} rx={4} fill="#3a2a1a" {...ink} strokeWidth={4} />
      <path d={`M-22,-150 q22,${-60 * fl} 22,${-96 * fl} q0,${36 * fl} 22,${96 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
      <circle cx={0} cy={-150 - 40 * fl} r={9} fill="#fff6e3" />
    </g>
  );
};

/** Hand prop: a bolo (hand at the grip, blade forward-up). */
export const Bolo: React.FC<{ dir?: number }> = ({ dir = 1 }) => (
  <g transform={`scale(${dir},1) rotate(-50)`}>
    <rect x={-10} y={-10} width={20} height={60} rx={6} fill="#3a2418" {...ink} strokeWidth={4} />
    <path d="M-12,-10 L-8,-150 Q0,-185 26,-150 L14,-10Z" fill="#c9ccd0" {...ink} strokeWidth={4} />
  </g>
);

/** Hand prop: a Mauser-style rifle held at the grip, barrel forward-up. */
export const Riple: React.FC<{ dir?: number }> = ({ dir = 1 }) => (
  <g transform={`scale(${dir},1) rotate(-70)`}>
    <rect x={-10} y={-20} width={20} height={70} rx={4} fill="#3a2418" {...ink} strokeWidth={4} />
    <rect x={-7} y={-230} width={14} height={215} fill="#2a2a2a" {...ink} strokeWidth={4} />
    <rect x={-12} y={-120} width={24} height={60} rx={3} fill="#5a3a2a" {...ink} strokeWidth={4} />
  </g>
);

/**
 * Night field outside Caloocan: moon, far hills, bamboo clumps, a nipa hut on the right, torches on poles.
 * `torches`: x positions of torch poles. `hut`: draw the hut. `moon`: show the moon.
 */
export const BukidGabi: React.FC<{ torches?: number[]; hut?: boolean; moon?: boolean }> = ({ torches = [], hut = true, moon = true }) => {
  const frame = useCurrentFrame();
  const bamboo = (bx: number, s: number) => (
    <g key={`bb${bx}`} transform={`translate(${bx},${FLOOR}) scale(${s})`}>
      {[-50, -10, 30, 70].map((dx, i) => (
        <g key={i}>
          <path d={`M${dx},0 Q${dx + (i % 2 ? 40 : -30)},-500 ${dx + (i % 2 ? 90 : -60)},-900`} stroke="#4f6a3a" strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d={`M${dx},0 Q${dx + (i % 2 ? 40 : -30)},-500 ${dx + (i % 2 ? 90 : -60)},-900`} stroke={C.ink} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.0} />
          {[0.3, 0.5, 0.7, 0.85].map((t, k) => {
            const px = dx + (i % 2 ? 40 : -30) * 2 * t * (1 - t) + (i % 2 ? 90 : -60) * t * t;
            const py = -900 * t;
            return <path key={k} d={`M${px},${py} q${i % 2 ? -70 : 70},-40 ${i % 2 ? -120 : 120},-10 q${i % 2 ? 60 : -60},30 ${i % 2 ? 120 : -120},10Z`} fill="#3d5a2e" stroke={C.ink} strokeWidth={3} transform={`rotate(${Math.sin(frame / 25 + k) * 3} ${px} ${py})`} />;
          })}
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={random(`bkx${i}`) * 1080} cy={random(`bky${i}`) * 900} r={1.5 + random(`bkr${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
      {moon ? (
        <g>
          <circle cx={240} cy={420} r={200} fill="#fff1c4" opacity={0.06} />
          <circle cx={240} cy={420} r={72} fill="#f3e9c8" stroke={C.ink} strokeWidth={5} />
          <circle cx={215} cy={400} r={12} fill="#dcd2b1" />
          <circle cx={262} cy={446} r={8} fill="#dcd2b1" />
        </g>
      ) : null}
      {/* far hills */}
      <path d="M-50,1250 Q200,1080 460,1200 Q700,1060 1130,1230 L1130,1500 L-50,1500Z" fill="#141418" stroke={C.ink} strokeWidth={5} />
      <path d="M-50,1360 Q300,1250 600,1340 Q850,1260 1130,1370 L1130,1700 L-50,1700Z" fill="#1b1a20" stroke={C.ink} strokeWidth={5} />
      {/* nipa hut */}
      {hut ? (
        <g transform="translate(840,0)">
          <rect x={-10} y={FLOOR - 250} width={16} height={250} fill="#4a3324" {...ink} />
          <rect x={210} y={FLOOR - 250} width={16} height={250} fill="#4a3324" {...ink} />
          <rect x={-30} y={FLOOR - 420} width={280} height={180} fill="#6b5a3a" {...ink} strokeWidth={6} />
          <rect x={60} y={FLOOR - 380} width={70} height={90} fill="#2a1d12" {...ink} />
          <rect x={64} y={FLOOR - 376} width={62} height={82} fill="#ffe3a0" opacity={0.55 + 0.1 * Math.sin(frame / 7)} />
          <path d={`M-80,${FLOOR - 420} L110,${FLOOR - 600} L300,${FLOOR - 420}Z`} fill="#4a3a22" {...ink} strokeWidth={6} />
          {[0, 1, 2].map((i) => <line key={i} x1={-50 + i * 20} y1={FLOOR - 450 - i * 40} x2={270 - i * 20} y2={FLOOR - 450 - i * 40} stroke="#3a2d1a" strokeWidth={5} />)}
        </g>
      ) : null}
      {/* ground */}
      <rect x={0} y={FLOOR - 14} width={1080} height={1920 - FLOOR + 14} fill="#17140e" {...ink} />
      {Array.from({ length: 36 }).map((_, i) => {
        const gx = random(`bg${i}`) * 1080;
        const gy = FLOOR - 10 + random(`bgy${i}`) * 200;
        return <path key={i} d={`M${gx},${gy} q6,-30 12,0 M${gx + 10},${gy} q8,-36 16,0`} stroke="#3d5a2e" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {bamboo(70, 1)}
      {bamboo(1010, 0.85)}
      {/* torches on poles */}
      {torches.map((tx, i) => {
        const fl = 1 + 0.25 * Math.sin(frame / 2.3 + i * 2) + 0.1 * random(`tf${i}${Math.floor(frame / 3)}`);
        return (
          <g key={i} transform={`translate(${tx},${FLOOR})`}>
            <circle cx={0} cy={-420} r={300} fill="url(#ksWarm)" opacity={0.42 * fl} />
            <rect x={-10} y={-400} width={20} height={400} rx={4} fill="#5a3a2a" {...ink} />
            <rect x={-20} y={-430} width={40} height={44} rx={4} fill="#3a2a1a" {...ink} />
            <path d={`M-26,-430 q26,${-70 * fl} 26,${-110 * fl} q0,${40 * fl} 26,${110 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
            <circle cx={0} cy={-430 - 44 * fl} r={10} fill="#fff6e3" />
          </g>
        );
      })}
    </g>
  );
};
