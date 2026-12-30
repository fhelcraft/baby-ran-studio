import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Dust, Layer } from "../kit/Cine";
import { FONT } from "../kit/style";
import { FLOOR } from "./Cinematic";

/**
 * Layered 2.5D pop sets made for the "Dencio, walang bisyo" kwento (use inside <Cine>, like the sets in
 * Cinematic.tsx): a bright gym, an office at night, a barangay health center, and a lamay (wake) at night.
 * Plus the hand props the story needs. Reusable for any gym / office / clinic / wake story.
 */
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };
const P = { sky1: "#3fb9f5", sky2: "#bdf0ff", red: "#ff5d5d", yellow: "#ffd23f", teal: "#27c9b8", violet: "#9b5de5", pink: "#ff8ad0", orange: "#ff9f1c", white: "#fffaf0", green: "#1f9d55", navy: "#2a2540" };

const Halftone: React.FC<{ x: number; y: number; w: number; h: number; color?: string; gap?: number; opacity?: number }> = ({ x, y, w, h, color = "#ffffff", gap = 64, opacity = 0.35 }) => (
  <g opacity={opacity}>
    {Array.from({ length: Math.ceil(h / gap) }).map((_, r) => Array.from({ length: Math.ceil(w / gap) }).map((__, c) => {
      const t = r / Math.ceil(h / gap);
      return <circle key={`${r}-${c}`} cx={x + c * gap + (r % 2) * (gap / 2)} cy={y + r * gap} r={3 + 11 * t} fill={color} />;
    }))}
  </g>
);

interface SetProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
}

// ======================================================================================= PROPS
/** Dumbbell held at the origin (hand at the middle of the bar). */
export const Dumbbell: React.FC<{ color?: string }> = ({ color = P.red }) => (
  <g>
    <rect x={-70} y={-9} width={140} height={18} rx={6} fill="#8d8a80" {...ink} strokeWidth={4} />
    {[-78, 50].map((x) => <rect key={x} x={x} y={-44} width={28} height={88} rx={8} fill={color} {...ink} strokeWidth={4} />)}
    {[-104, 76].map((x) => <rect key={x} x={x} y={-34} width={28} height={68} rx={8} fill={color} {...ink} strokeWidth={4} />)}
  </g>
);

/** Bowl of gulay standing on the origin (bowl bottom). */
export const SaladBowl: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-90,-70 q0,70 90,70 q90,0 90,-70Z" fill={P.white} {...ink} />
    <ellipse cy={-70} rx={90} ry={22} fill="#e9e4d4" {...ink} strokeWidth={4} />
    {[[-50, -92, "#2fd37a"], [-10, -104, "#1f9d55"], [34, -94, "#7fbf4a"], [8, -84, "#2fd37a"], [52, -80, "#1f9d55"], [-34, -78, "#7fbf4a"]].map(([x, y, c], i) => (
      <ellipse key={i} cx={x as number} cy={y as number} rx={26} ry={16} fill={c as string} {...ink} strokeWidth={3.5} transform={`rotate(${i * 30} ${x} ${y})`} />
    ))}
    <circle cx={-6} cy={-96} r={10} fill={P.red} {...ink} strokeWidth={3} />
    <circle cx={40} cy={-104} r={9} fill={P.orange} {...ink} strokeWidth={3} />
  </g>
);

/** Gin bottle held at the origin (hand around the neck). */
export const Bote: React.FC = () => (
  <g transform="rotate(14)">
    <rect x={-14} y={-50} width={28} height={60} rx={6} fill="#2a6a44" {...ink} strokeWidth={4} />
    <rect x={-40} y={0} width={80} height={170} rx={16} fill="#2a6a44" {...ink} strokeWidth={4} />
    <rect x={-30} y={50} width={60} height={70} rx={6} fill={P.white} {...ink} strokeWidth={3} />
    <text y={96} textAnchor="middle" fontFamily={FONT.title} fontSize={28} fill={INK}>GIN</text>
    <rect x={-14} y={-60} width={28} height={14} rx={4} fill={P.red} {...ink} strokeWidth={3} />
  </g>
);

/** Clipboard held at the origin. */
export const Clipboard: React.FC<{ tilt?: number }> = ({ tilt = -8 }) => (
  <g transform={`rotate(${tilt})`}>
    <rect x={-34} y={-10} width={68} height={92} rx={6} fill="#c9a66a" {...ink} strokeWidth={4} />
    <rect x={-26} y={0} width={52} height={74} fill={P.white} />
    <rect x={-14} y={-18} width={28} height={16} rx={4} fill="#4a4a5a" />
    {[14, 30, 46, 62].map((y) => <line key={y} x1={-18} y1={y} x2={18} y2={y} stroke="#8d8a80" strokeWidth={3} />)}
    <path d="M-16,44 l10,10 l20,-24" stroke={P.green} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** Phone held at the origin, screen toward the camera. */
export const Phone: React.FC = () => (
  <g transform="rotate(-10)">
    <rect x={-30} y={-60} width={60} height={120} rx={10} fill={INK} />
    <rect x={-24} y={-50} width={48} height={100} rx={6} fill="#bdf0ff" />
    <circle cy={-40} r={5} fill={INK} />
  </g>
);

/** Scythe held at the origin (hand on the shaft); the blade is up and to the front. */
export const Scythe: React.FC = () => (
  <g>
    <rect x={-8} y={-320} width={16} height={460} rx={6} fill="#5a3a26" {...ink} strokeWidth={4} />
    <path d="M0,-320 q-110,-50 -180,10 q80,-20 180,40Z" fill="#dcd7c8" {...ink} strokeWidth={4} />
  </g>
);

/** Lechon on a tray, standing on the origin (tray bottom centre). */
export const Lechon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={190} ry={30} fill="#c9ced3" {...ink} strokeWidth={4} />
    <path d="M-110,-20 q-20,-120 60,-130 q90,-12 150,40 q30,40 10,80Z" fill="#c4682a" {...ink} />
    <path d="M-110,-20 q-20,-120 60,-130 q40,-6 70,10 q-60,10 -90,80Z" fill="#e0893a" stroke="none" />
    {[[-60, -40], [40, -40]].map(([x, y]) => <rect key={x} x={x} y={y} width={24} height={40} rx={8} fill="#c4682a" {...ink} strokeWidth={4} />)}
    <ellipse cx={-130} cy={-70} rx={46} ry={34} fill="#c4682a" {...ink} />
    <circle cx={-150} cy={-78} r={5} fill={INK} />
    <circle cx={-168} cy={-56} r={18} fill={P.red} {...ink} strokeWidth={3} />
    <path d="M-120,-100 l-10,-22 l20,6Z" fill="#c4682a" {...ink} strokeWidth={3} />
    <path d="M50,-110 q8,-16 0,-32 M90,-100 q8,-16 0,-32" stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Office desk with a glowing monitor; the desktop is at floor - 250. Draw it AFTER the person sitting behind it. */
export const Desk: React.FC<{ x: number; floor: number; w?: number; screen?: boolean }> = ({ x, floor, w = 420, screen = true }) => (
  <g>
    <rect x={x - w / 2 + 20} y={floor - 240} width={26} height={240} fill="#5a3a26" {...ink} strokeWidth={4} />
    <rect x={x + w / 2 - 46} y={floor - 240} width={26} height={240} fill="#5a3a26" {...ink} strokeWidth={4} />
    <rect x={x + w / 2 - 190} y={floor - 230} width={150} height={200} rx={8} fill="#8a5a36" {...ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => <rect key={i} x={x + w / 2 - 170} y={floor - 212 + i * 62} width={110} height={44} rx={6} fill="#a86c44" {...ink} strokeWidth={3} />)}
    <rect x={x - w / 2} y={floor - 262} width={w} height={26} rx={6} fill="#c9a66a" {...ink} strokeWidth={5} />
    {/* monitor */}
    <rect x={x - 40} y={floor - 300} width={80} height={40} fill="#4a4a5a" {...ink} strokeWidth={4} />
    <rect x={x - 150} y={floor - 500} width={300} height={210} rx={12} fill="#2a2540" {...ink} strokeWidth={6} />
    <rect x={x - 136} y={floor - 486} width={272} height={182} rx={6} fill={screen ? "#bdf0ff" : "#1b1b2f"} />
    {screen ? [0, 1, 2, 3].map((i) => <rect key={i} x={x - 116} y={floor - 462 + i * 34} width={120 + (i % 2) * 90} height={14} rx={4} fill="#3fb9f5" opacity={0.8} />) : null}
    {/* keyboard and mug */}
    <rect x={x - 110} y={floor - 282} width={200} height={20} rx={6} fill="#dcd7c8" {...ink} strokeWidth={3} />
    <rect x={x + 130} y={floor - 320} width={56} height={60} rx={8} fill={P.red} {...ink} strokeWidth={4} />
    <path d={`M${x + 186},${floor - 306} q30,0 30,22 q0,22 -30,22`} stroke={INK} strokeWidth={4} fill="none" />
  </g>
);

/** Folding table with a checkered cloth; tabletop at floor - 250. */
export const Mesa: React.FC<{ x: number; floor: number; w?: number; cloth?: string }> = ({ x, floor, w = 560, cloth = P.yellow }) => (
  <g>
    {[x - w / 2 + 40, x + w / 2 - 60].map((lx) => <rect key={lx} x={lx} y={floor - 240} width={20} height={240} fill="#8d8a80" {...ink} strokeWidth={4} />)}
    <rect x={x - w / 2 - 20} y={floor - 262} width={w + 40} height={30} rx={6} fill={cloth} {...ink} strokeWidth={5} />
    <path d={`M${x - w / 2 - 20},${floor - 232} h${w + 40} l-30,80 h-${w - 20}Z`} fill={P.white} {...ink} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 62) }).map((_, i) => <rect key={i} x={x - w / 2 + 10 + i * 62} y={floor - 232} width={30} height={80} fill={cloth} opacity={0.4} />)}
  </g>
);

// ======================================================================================= GYM
/** Bright gym by day: yellow wall with halftone, a big mirror, a "NO PAIN NO GAIN" poster, dumbbell rack, treadmill, rubber floor. */
export const PopGym: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={P.yellow} />
        <Halftone x={-400} y={160} w={1900} h={900} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill={P.orange} />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
      </Layer>
      <Layer depth={0.4}>
        {/* mirror */}
        <rect x={560} y={440} width={480} height={720} rx={18} fill="#bdf0ff" {...ink} strokeWidth={8} />
        <path d="M600,1120 L980,480 M660,1120 L1000,540" stroke="#ffffff" strokeWidth={14} opacity={0.6} strokeLinecap="round" />
        <path d="M580,900 L820,470" stroke="#ffffff" strokeWidth={28} opacity={0.35} strokeLinecap="round" />
        {/* poster */}
        <g transform="rotate(-3 1260 760)">
          <rect x={1090} y={540} width={340} height={440} rx={10} fill={P.red} {...ink} strokeWidth={7} />
          <text x={1260} y={680} textAnchor="middle" fontFamily={FONT.title} fontSize={74} fill={P.white}>NO PAIN</text>
          <text x={1260} y={790} textAnchor="middle" fontFamily={FONT.title} fontSize={74} fill={P.yellow}>NO GAIN</text>
          <path d="M1170,860 q40,-60 90,0 q50,60 90,0" stroke={P.white} strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {/* wall clock */}
        <circle cx={300} cy={620} r={70} fill={P.white} {...ink} strokeWidth={7} />
        <path d={`M300,620 l0,-44 M300,620 l${Math.sin(frame / 15) * 30},${-Math.cos(frame / 15) * 30}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </Layer>
      <Layer depth={0.72}>
        {/* dumbbell rack, left */}
        <rect x={-200} y={1120} width={22} height={440} fill={P.navy} {...ink} strokeWidth={4} />
        <rect x={230} y={1120} width={22} height={440} fill={P.navy} {...ink} strokeWidth={4} />
        {[1200, 1340, 1480].map((y, r) => (
          <g key={y}>
            <rect x={-210} y={y} width={470} height={18} rx={6} fill={P.navy} {...ink} strokeWidth={4} />
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-130 + i * 150},${y - 30})`}><Dumbbell color={[P.red, P.teal, P.violet][(i + r) % 3]} /></g>)}
          </g>
        ))}
        {/* treadmill, right */}
        <rect x={880} y={1500} width={520} height={60} rx={20} fill={P.navy} {...ink} strokeWidth={6} />
        <rect x={900} y={1510} width={480} height={30} rx={10} fill="#4a4866" />
        <rect x={1290} y={1060} width={26} height={460} fill="#8d8a80" {...ink} strokeWidth={4} />
        <rect x={1200} y={1000} width={220} height={110} rx={14} fill="#4a4a5a" {...ink} strokeWidth={5} />
        <rect x={1222} y={1020} width={176} height={60} rx={6} fill="#2fd37a" />
        <rect x={1040} y={1130} width={16} height={380} fill="#8d8a80" {...ink} strokeWidth={3} />
        <rect x={1030} y={1120} width={290} height={22} rx={8} fill="#8d8a80" {...ink} strokeWidth={4} />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#3c3a52" />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-460 + i * 190} y1={1560} x2={-720 + i * 240} y2={2400} stroke="#4a4866" strokeWidth={5} />)}
        {[1640, 1760, 1920, 2120].map((y) => <line key={y} x1={WIDE.x} y1={y} x2={WIDE.x + WIDE.w} y2={y} stroke="#4a4866" strokeWidth={5} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.15}>
        <g transform="translate(-20,1960)">
          <circle r={150} fill={P.navy} stroke={INK} strokeWidth={8} />
          <path d="M-90,-110 q90,-150 180,0" stroke={P.navy} strokeWidth={40} fill="none" strokeLinecap="round" />
        </g>
        {front}
      </Layer>
    </>
  );
};

// ======================================================================================= OFFICE
/** Office at night: violet wall, a window on a dark city, a clock at 9:47, the Employee of the Month frame, cubicles. */
export const PopOpisina: React.FC<SetProps & { clock?: [number, number]; frameName?: string; frameLook?: { body: string; glasses?: boolean } }> = ({ children, front, clock = [9, 47], frameName = "DENCIO", frameLook = { body: P.green, glasses: true } }) => {
  const frame = useCurrentFrame();
  const hourA = ((clock[0] % 12) + clock[1] / 60) * 30;
  const minA = clock[1] * 6;
  const hand = (a: number, len: number) => `l${Math.sin((a * Math.PI) / 180) * len},${-Math.cos((a * Math.PI) / 180) * len}`;
  return (
    <>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="#6b4fc9" />
        <Halftone x={-400} y={160} w={1900} h={900} opacity={0.18} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill={P.navy} />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
      </Layer>
      <Layer depth={0.4}>
        {/* window on the night city */}
        <rect x={560} y={420} width={480} height={600} rx={16} fill="#141432" {...ink} strokeWidth={8} />
        <circle cx={900} cy={540} r={54} fill="#fff6cf" />
        {[[590, 760, 90, 260], [700, 700, 110, 320], [830, 790, 80, 230], [930, 720, 100, 300]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill="#262650" />
            {Array.from({ length: Math.floor(h / 50) }).map((_, r) => <rect key={r} x={x + 14} y={y + 12 + r * 50} width={w - 28} height={22} fill={random(`ow${i}${r}`) > 0.4 ? "#ffd23f" : "#3a3a6a"} opacity={0.9} />)}
          </g>
        ))}
        <path d="M800,420 v600 M560,720 h480" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={566} y1={440 + i * 30} x2={1034} y2={440 + i * 30} stroke="#fffaf0" strokeWidth={5} opacity={0.35} />)}
        {/* wall clock */}
        <circle cx={300} cy={560} r={96} fill={P.white} {...ink} strokeWidth={8} />
        {[0, 90, 180, 270].map((a) => <circle key={a} cx={300 + Math.sin((a * Math.PI) / 180) * 74} cy={560 - Math.cos((a * Math.PI) / 180) * 74} r={6} fill={INK} />)}
        <path d={`M300,560 ${hand(hourA, 48)} M300,560 ${hand(minA, 72)}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle cx={300} cy={560} r={8} fill={P.red} />
        <text x={300} y={700} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={P.white}>{`${clock[0]}:${String(clock[1]).padStart(2, "0")} PM`}</text>
        {/* employee of the month */}
        <rect x={110} y={760} width={360} height={300} rx={10} fill="#5a3a26" {...ink} strokeWidth={8} />
        <rect x={132} y={782} width={316} height={256} fill={P.white} />
        <rect x={132} y={782} width={316} height={56} fill={P.red} />
        <text x={290} y={822} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={P.white} letterSpacing={2}>EMPLOYEE OF THE MONTH</text>
        <circle cx={290} cy={930} r={56} fill="#fbf8ee" {...ink} strokeWidth={5} />
        <circle cx={272} cy={924} r={6} fill={INK} />
        <circle cx={308} cy={924} r={6} fill={INK} />
        {frameLook.glasses ? <path d="M250,924 h26 M304,924 h26 M276,924 h28" stroke={INK} strokeWidth={4} fill="none" /> : null}
        <rect x={250} y={986} width={80} height={44} rx={10} fill={frameLook.body} {...ink} strokeWidth={4} />
        <text x={400} y={1010} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={INK}>{frameName}</text>
        <path d="M372,940 l10,-30 l10,30 l-26,-18 h32Z" fill={P.yellow} {...ink} strokeWidth={3} />
      </Layer>
      <Layer depth={0.72}>
        {/* cubicles behind, monitors off */}
        {[-420, -20, 1000, 1400].map((x) => (
          <g key={x}>
            <rect x={x} y={1200} width={380} height={360} rx={8} fill="#cfe0ea" {...ink} strokeWidth={5} />
            <rect x={x} y={1200} width={380} height={30} fill="#8fa9c2" {...ink} strokeWidth={4} />
            <rect x={x + 100} y={1060} width={180} height={130} rx={10} fill="#2a2540" {...ink} strokeWidth={5} />
            <rect x={x + 180} y={1190} width={20} height={40} fill="#4a4a5a" />
          </g>
        ))}
        {/* water dispenser */}
        <rect x={1240} y={1300} width={110} height={260} rx={10} fill={P.white} {...ink} strokeWidth={5} />
        <rect x={1252} y={1160} width={86} height={150} rx={30} fill="#8fd0ee" {...ink} strokeWidth={5} />
        <rect x={1270} y={1360} width={24} height={30} rx={4} fill={P.sky1} />
        <rect x={1306} y={1360} width={24} height={30} rx={4} fill={P.red} />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#3a3660" />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-460 + i * 190} y1={1560} x2={-720 + i * 240} y2={2400} stroke="#464180" strokeWidth={4} />)}
        {[1680, 1840, 2060].map((y) => <line key={y} x1={WIDE.x} y1={y} x2={WIDE.x + WIDE.w} y2={y} stroke="#464180" strokeWidth={4} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.2}>
        <path d="M1160,2000 q-120,-520 -40,-900" stroke={P.navy} strokeWidth={30} fill="none" />
        <path d="M1000,1100 q120,-190 300,-40 l-40,170 h-220Z" fill="#1f9d55" stroke={INK} strokeWidth={8} />
        {front}
      </Layer>
    </>
  );
};

// ======================================================================================= CLINIC
/** Barangay health center by day: light blue wall, eye chart, red cross, sign, weighing scale, BP stand, a cot, tiled floor. */
export const PopKlinika: React.FC<SetProps & { sign?: string }> = ({ children, front, sign = "BARANGAY HEALTH CENTER" }) => (
  <>
    <Layer depth={0.1}>
      <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="#bdf0ff" />
      <Halftone x={-400} y={160} w={1900} h={900} />
      <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill={P.teal} />
      <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
    </Layer>
    <Layer depth={0.4}>
      {/* sign */}
      <rect x={200} y={400} width={680} height={100} rx={16} fill={P.white} {...ink} strokeWidth={7} />
      <text x={540} y={468} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={INK} letterSpacing={3}>{sign}</text>
      {/* red cross */}
      <rect x={920} y={400} width={110} height={110} rx={14} fill={P.white} {...ink} strokeWidth={6} />
      <path d="M975,420 v70 M940,455 h70" stroke={P.red} strokeWidth={24} strokeLinecap="round" />
      {/* eye chart */}
      <rect x={120} y={560} width={280} height={520} rx={8} fill={P.white} {...ink} strokeWidth={7} />
      {["E", "F P", "T O Z", "L P E D", "P E C F D"].map((row, i) => (
        <text key={row} x={260} y={660 + i * 90} textAnchor="middle" fontFamily={FONT.title} fontSize={92 - i * 16} fill={INK} letterSpacing={6}>{row}</text>
      ))}
      {/* diploma */}
      <rect x={720} y={580} width={320} height={240} rx={8} fill="#5a3a26" {...ink} strokeWidth={7} />
      <rect x={742} y={602} width={276} height={196} fill="#fff3d6" />
      {[0, 1, 2].map((i) => <line key={i} x1={780} y1={650 + i * 40} x2={980 - i * 40} y2={650 + i * 40} stroke="#8d8a80" strokeWidth={5} />)}
      <circle cx={960} cy={760} r={22} fill={P.red} {...ink} strokeWidth={3} />
    </Layer>
    <Layer depth={0.72}>
      {/* weighing scale, left */}
      <rect x={-120} y={1520} width={260} height={40} rx={10} fill={P.white} {...ink} strokeWidth={5} />
      <rect x={-30} y={1260} width={80} height={260} fill="#8d8a80" {...ink} strokeWidth={4} />
      <rect x={-110} y={1180} width={240} height={110} rx={14} fill={P.white} {...ink} strokeWidth={5} />
      <rect x={-90} y={1200} width={200} height={60} rx={6} fill="#2a2540" />
      <text x={10} y={1246} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="#2fd37a">68.0</text>
      {/* cot, right */}
      <rect x={760} y={1380} width={620} height={60} rx={14} fill={P.white} {...ink} strokeWidth={5} />
      <rect x={760} y={1440} width={620} height={30} fill={P.sky1} {...ink} strokeWidth={4} />
      {[790, 1330].map((x) => <rect key={x} x={x} y={1470} width={22} height={90} fill="#8d8a80" {...ink} strokeWidth={4} />)}
      <rect x={1180} y={1340} width={180} height={50} rx={20} fill="#fff3d6" {...ink} strokeWidth={4} />
      {/* BP stand */}
      <rect x={680} y={1240} width={14} height={320} fill="#8d8a80" {...ink} strokeWidth={3} />
      <rect x={620} y={1140} width={134} height={120} rx={10} fill={P.white} {...ink} strokeWidth={5} />
      <circle cx={687} cy={1200} r={34} fill="#fff3d6" {...ink} strokeWidth={4} />
      <path d="M687,1200 l16,-22" stroke={P.red} strokeWidth={4} strokeLinecap="round" />
      <path d="M700,1260 q60,80 20,160 q-20,40 10,120" stroke="#2a2540" strokeWidth={8} fill="none" />
      <ellipse cx={640} cy={1560} rx={80} ry={16} fill="#8d8a80" {...ink} strokeWidth={3} />
    </Layer>
    <Layer depth={1}>
      <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#f4f4f8" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-460 + i * 190} y1={1560} x2={-720 + i * 240} y2={2400} stroke="#c9d6e0" strokeWidth={5} />)}
      {[1640, 1760, 1920, 2120].map((y) => <line key={y} x1={WIDE.x} y1={y} x2={WIDE.x + WIDE.w} y2={y} stroke="#c9d6e0" strokeWidth={5} />)}
      {children}
    </Layer>
    <Layer depth={1.55} blur={8} dim={0.12}>
      <path d="M-60,2000 q-40,-520 60,-900" stroke={P.navy} strokeWidth={30} fill="none" />
      <path d="M-160,1100 q120,-190 300,-40 l-40,170 h-220Z" fill={P.yellow} stroke={INK} strokeWidth={8} />
      {front}
    </Layer>
  </>
);

// ======================================================================================= LAMAY
/** Candle flame at the origin, flickering. */
const Kandila: React.FC<{ h?: number; seed?: number }> = ({ h = 160, seed = 0 }) => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.18 * Math.sin(frame / 2.3 + seed) + 0.1 * Math.sin(frame / 1.3 + seed * 2);
  return (
    <g>
      <rect x={-16} y={-h} width={32} height={h} rx={6} fill={P.white} {...ink} strokeWidth={4} />
      <circle cy={-h - 16} r={60 * fl} fill="#ffd23f" opacity={0.18} />
      <path d={`M0,${-h - 6} q${-16 * fl},${-30 * fl} 0,${-62 * fl} q${16 * fl},${32 * fl} 0,${62 * fl}Z`} fill={P.orange} stroke={P.red} strokeWidth={3} />
      <path d={`M0,${-h - 10} q${-7 * fl},${-16 * fl} 0,${-30 * fl} q${7 * fl},${16 * fl} 0,${30 * fl}Z`} fill="#fff6cf" />
    </g>
  );
};

/** Flower wreath on a tripod stand; the stand's feet are on the origin. */
const Korona: React.FC<{ colors?: string[]; ribbon?: string }> = ({ colors = [P.pink, P.white, P.yellow], ribbon = "CONDOLENCE" }) => (
  <g>
    <path d="M-80,0 L0,-280 L80,0 M0,-280 L0,-20" stroke="#5a3a26" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cy={-440} r={130} fill="#1f9d55" {...ink} strokeWidth={5} />
    <circle cy={-440} r={64} fill="#3a2f6b" />
    {Array.from({ length: 14 }).map((_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 100} cy={-440 + Math.sin(a) * 100} r={26} fill={colors[i % colors.length]} {...ink} strokeWidth={3} />;
    })}
    <path d="M-90,-360 h180 l-20,70 h-140Z" fill={P.violet} {...ink} strokeWidth={4} />
    <text y={-312} textAnchor="middle" fontFamily={FONT.title} fontSize={22} fill={P.white} letterSpacing={2}>{ribbon}</text>
  </g>
);

/** Closed casket on two trestles; the bottom of the trestles is at `floor`, the casket spans x - 240 .. x + 240. */
export const Kabaong: React.FC<{ x: number; floor: number }> = ({ x, floor }) => (
  <g>
    {[-170, 170].map((dx) => <path key={dx} d={`M${x + dx - 60},${floor} L${x + dx},${floor - 200} L${x + dx + 60},${floor}`} stroke="#5a3a26" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    <path d={`M${x - 240},${floor - 200} L${x - 200},${floor - 330} L${x + 220},${floor - 330} L${x + 240},${floor - 200}Z`} fill="#8a5a36" {...ink} strokeWidth={6} />
    <path d={`M${x - 200},${floor - 330} L${x - 170},${floor - 390} L${x + 190},${floor - 390} L${x + 220},${floor - 330}Z`} fill="#a86c44" {...ink} strokeWidth={6} />
    <rect x={x - 230} y={floor - 270} width={460} height={14} fill={P.yellow} />
    {[-150, 150].map((dx) => <rect key={dx} x={x + dx - 30} y={floor - 300} width={60} height={14} rx={6} fill={P.yellow} {...ink} strokeWidth={3} />)}
    {/* flowers on the lid */}
    {[[-60, P.white], [-10, P.pink], [40, P.white], [90, P.yellow]].map(([dx, c], i) => <circle key={i} cx={x + (dx as number)} cy={floor - 400} r={22} fill={c as string} {...ink} strokeWidth={3} />)}
    <path d={`M${x - 90},${floor - 392} q60,-40 200,0`} stroke="#1f9d55" strokeWidth={8} fill="none" />
  </g>
);

/** Hanging tarpaulin for the wake: photo, name, years and one line. Its top centre is the origin. */
export const Tarp: React.FC<{ name: string; years: string; line: string; body?: string; glasses?: boolean; w?: number }> = ({ name, years, line, body = P.green, glasses = true, w = 560 }) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={420} rx={10} fill={P.white} {...ink} strokeWidth={7} />
    {[-w / 2 + 24, w / 2 - 24].map((gx) => <circle key={gx} cx={gx} cy={24} r={9} fill="#dcd7c8" {...ink} strokeWidth={3} />)}
    <rect x={-w / 2} y={0} width={w} height={70} rx={10} fill="#3a2f6b" />
    <text y={50} textAnchor="middle" fontFamily={FONT.title} fontSize={34} fill={P.white} letterSpacing={6}>IN LOVING MEMORY</text>
    <circle cx={-w / 2 + 120} cy={200} r={74} fill="#fbf8ee" {...ink} strokeWidth={5} />
    <circle cx={-w / 2 + 96} cy={192} r={7} fill={INK} />
    <circle cx={-w / 2 + 144} cy={192} r={7} fill={INK} />
    {glasses ? <path d={`M${-w / 2 + 70},192 h30 M${-w / 2 + 128},192 h32 M${-w / 2 + 100},192 h28`} stroke={INK} strokeWidth={4} fill="none" /> : null}
    <rect x={-w / 2 + 70} y={270} width={100} height={60} rx={14} fill={body} {...ink} strokeWidth={4} />
    <text x={70} y={190} textAnchor="middle" fontFamily={FONT.title} fontSize={84} fill={INK}>{name}</text>
    <text x={70} y={260} textAnchor="middle" fontFamily={FONT.title} fontSize={42} fill="#5a3a26">{years}</text>
    <rect x={-100} y={300} width={w / 2 + 60} height={70} rx={12} fill={P.red} {...ink} strokeWidth={4} />
    <text x={-100 + (w / 2 + 60) / 2} y={350} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={P.white} letterSpacing={2}>{line}</text>
  </g>
);

/**
 * Lamay at night: dark violet wall, a string of warm bulbs, the white pleated curtain, flower wreaths, candles, the
 * casket on the subject plane (drawn before `children`), monobloc chairs. `tarp` hangs over the casket.
 */
export const PopLamay: React.FC<SetProps & { casket?: boolean; tarp?: React.ReactNode; tarpX?: number }> = ({ children, front, casket = true, tarp, tarpX = 540 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="#3a2f6b" />
        <Halftone x={-400} y={160} w={1900} h={900} color="#6b4fc9" opacity={0.3} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill="#2a2250" />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
        {/* string of bulbs */}
        <path d="M-500,340 Q40,480 540,360 T1580,340" stroke={INK} strokeWidth={5} fill="none" />
        {Array.from({ length: 11 }).map((_, i) => {
          const t = i / 10;
          const x = -500 + t * 2080;
          const y = 350 + Math.sin(t * Math.PI * 2) * 48 + 10;
          const on = 0.75 + 0.25 * Math.sin(frame / 6 + i * 1.3);
          return (
            <g key={i}>
              <circle cx={x} cy={y + 30} r={64} fill="#ffd23f" opacity={0.14 * on} />
              <rect x={x - 8} y={y} width={16} height={18} fill={INK} />
              <circle cx={x} cy={y + 34} r={18} fill="#fff6cf" opacity={on} {...ink} strokeWidth={3} />
            </g>
          );
        })}
      </Layer>
      <Layer depth={0.4}>
        {/* white pleated curtain */}
        <rect x={120} y={600} width={840} height={960} fill={P.white} {...ink} strokeWidth={6} />
        {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={150 + i * 65} y1={660} x2={150 + i * 65} y2={1560} stroke="#dcd7c8" strokeWidth={6} />)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 210},600 q105,120 210,0`} fill="#fffaf0" {...ink} strokeWidth={5} />)}
        <rect x={100} y={580} width={880} height={30} rx={8} fill={P.violet} {...ink} strokeWidth={5} />
        {tarp ? <g transform={`translate(${tarpX},640)`}>{tarp}</g> : null}
      </Layer>
      <Layer depth={0.72}>
        <g transform="translate(150,1560)"><Korona /></g>
        <g transform="translate(930,1560)"><Korona colors={[P.yellow, P.white, P.violet]} ribbon="DEEPEST SYMPATHY" /></g>
        {/* candle table */}
        <rect x={360} y={1440} width={360} height={120} rx={8} fill="#5a3a26" {...ink} strokeWidth={5} />
        <rect x={380} y={1420} width={320} height={30} rx={6} fill="#8a5a36" {...ink} strokeWidth={4} />
        {[420, 540, 660].map((x, i) => <g key={x} transform={`translate(${x},1420)`}><Kandila h={i === 1 ? 200 : 150} seed={i * 2} /></g>)}
        {/* monobloc chairs, both sides */}
        {[-420, -260, 1140, 1300].map((x) => (
          <g key={x}>
            <rect x={x} y={1300} width={120} height={160} rx={16} fill={P.white} {...ink} strokeWidth={5} />
            <rect x={x - 10} y={1440} width={140} height={30} rx={8} fill={P.white} {...ink} strokeWidth={5} />
            {[x, x + 110].map((lx) => <rect key={lx} x={lx} y={1470} width={16} height={90} fill="#dcd7c8" {...ink} strokeWidth={3} />)}
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#6b6880" />
        {[1700, 1880, 2100].map((y) => <line key={y} x1={WIDE.x} y1={y} x2={WIDE.x + WIDE.w} y2={y} stroke="#7d7a94" strokeWidth={5} />)}
        <path d="M180,1570 L900,1570 L1060,1900 L20,1900Z" fill="#b3352b" {...ink} strokeWidth={4} />
        {casket ? <Kabaong x={540} floor={1650} /> : null}
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.25}>
        <rect x={-120} y={1700} width={260} height={320} rx={30} fill={P.white} />
        <rect x={940} y={1720} width={260} height={320} rx={30} fill={P.white} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={14} rise={0.3} color="#ffd9a0" seed="lm" /></Layer>
    </>
  );
};
