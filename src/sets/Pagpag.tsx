import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Stick, STAND, type Look, type Pose } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for the "pagpag" short: the lamay outside a house (tolda, monobloc chairs, the coffin glowing through the
 * door), the gate of the host's own house after midnight, a narrow eskinita, a crossroads with a signpost, a
 * 24-hour convenience store outside and inside (aisle view and window-bar view), and a mall entrance with a
 * guard. Plus the comic ghost (`Kaluluwa`), a siopao, and dust puffs. Same flat ink style as `Punso.tsx`.
 */
export const PG = {
  floor: PF.floor,
  gate: { x: 560, w: 380, top: 1150 },
  latch: [600, 1400] as [number, number],
  door: { x: 600, w: 300 }, // store sliding door (outside view)
  glassTop: 560, // store window (inside view)
  glassBottom: 1290,
  bar: 1330, // window-bar counter top (inside view)
  mallDoor: { x: 330, w: 420 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const STORE_NAME = "PUYAT MART";

export const PGDefs: React.FC = () => (
  <defs>
    <radialGradient id="pgTube">
      <stop offset="0" stopColor="#e8f4ff" stopOpacity={0.5} />
      <stop offset="1" stopColor="#e8f4ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="pgGhost">
      <stop offset="0" stopColor="#cfe6f2" stopOpacity={0.55} />
      <stop offset="1" stopColor="#cfe6f2" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="pgStoreIn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f1f5f0" />
      <stop offset="1" stopColor="#cdd6cf" />
    </linearGradient>
    <linearGradient id="pgGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity={0.16} />
      <stop offset="0.45" stopColor="#ffffff" stopOpacity={0.02} />
      <stop offset="0.55" stopColor="#ffffff" stopOpacity={0.1} />
      <stop offset="1" stopColor="#ffffff" stopOpacity={0.01} />
    </linearGradient>
    <linearGradient id="pgMallIn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6ecd2" />
      <stop offset="1" stopColor="#d9c9a0" />
    </linearGradient>
  </defs>
);

/** Night sky with a few stars, shared by the outdoor sets. */
const NightSky: React.FC<{ seed: string; h?: number }> = ({ seed, h = 1400 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * h * 0.6} r={1.4 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.35 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
    </g>
  );
};

/** Fluorescent tube with its cold light pool. Centre (x, y). `flick` 0..1 dims it. */
export const Tube: React.FC<{ x: number; y: number; w?: number; flick?: number; glow?: number }> = ({ x, y, w = 240, flick = 0, glow = 1 }) => (
  <g>
    <ellipse cx={x} cy={y + 160} rx={w * 1.9} ry={420} fill="url(#pgTube)" opacity={glow * (1 - 0.6 * flick)} />
    <rect x={x - w / 2 - 10} y={y - 14} width={w + 20} height={20} rx={4} fill="#9aa0a3" {...ink} strokeWidth={3.5} />
    <rect x={x - w / 2} y={y + 4} width={w} height={16} rx={8} fill={flick > 0.5 ? "#9fb0b8" : "#f4fbff"} {...ink} strokeWidth={3} />
  </g>
);

/** Monobloc chair, side view, seat front edge at (x, seatY), facing +x or -x. */
export const Monobloc: React.FC<{ x: number; floor: number; facing?: 1 | -1; color?: string }> = ({ x, floor, facing = 1, color = "#e9e6dc" }) => (
  <g transform={`translate(${x},${floor}) scale(${facing},1)`}>
    <path d="M-110,-210 L-96,-420 L-74,-420 L-80,-210Z" fill={color} {...ink} />
    <path d="M-120,-230 L20,-230 L20,-200 L-120,-200Z" fill={color} {...ink} />
    <path d="M-110,-200 L-130,0 M10,-200 L26,0" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
    <path d="M-110,-200 L-130,0 M10,-200 L26,0" stroke={color} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** Flower wreath on an easel stand with a ribbon (no name on it). Base centre (x, floor). */
export const Korona: React.FC<{ x: number; floor: number; s?: number }> = ({ x, floor, s = 1 }) => (
  <g transform={`translate(${x},${floor}) scale(${s})`}>
    <path d="M-60,0 L0,-380 L60,0 M0,-380 L0,0" fill="none" stroke="#5a3b26" strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={-440} r={120} fill="#3f5a36" {...ink} strokeWidth={5} />
    <circle cx={0} cy={-440} r={62} fill="#1a1512" {...ink} strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 92} cy={-440 + Math.sin(a) * 92} r={20} fill={i % 3 ? "#f4f1e6" : "#e9d26a"} {...ink} strokeWidth={3} />;
    })}
    <path d="M-30,-330 L-60,-200 L-36,-210 M30,-330 L60,-200 L36,-210" fill="none" stroke="#c9b6e8" strokeWidth={14} strokeLinecap="round" />
  </g>
);

/**
 * The lamay at night: a house front with its door open and the white coffin glowing between two tall candles,
 * a tarp tent (tolda) on bamboo poles over the yard, a fluorescent tube, monobloc chairs, a folding table with
 * cards, cups and a biscuit tin, a wreath. Children draw in front of everything.
 */
export const LamayLabas: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  const fl = 0.85 + 0.15 * Math.abs(Math.sin(frame / 2.7 + random(`lc${Math.floor(frame / 3)}`)));
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <NightSky seed="lm" />
      {/* neighbour house, right, dark */}
      <rect x={860} y={760} width={260} height={floor - 760} fill="#1f1719" {...ink} />
      <path d="M840,760 L990,640 L1120,760Z" fill="#2a1d21" {...ink} />
      <rect x={910} y={900} width={110} height={130} fill="#15100f" {...ink} />
      {/* the house of the wake */}
      <rect x={40} y={700} width={800} height={floor - 700} fill="#3a2c2a" {...ink} />
      <rect x={440} y={700} width={400} height={floor - 700} fill="#30241f" />
      <path d="M10,700 L440,500 L870,700Z" fill="#4a2f2a" {...ink} />
      <path d="M440,500 L870,700 L440,700Z" fill="#3b2521" />
      {/* open door with the coffin inside */}
      <rect x={280} y={980} width={300} height={floor - 980} fill="#e9d9a8" {...ink} />
      <rect x={280} y={980} width={300} height={floor - 980} fill="#ffd98a" opacity={0.3 * fl} />
      <rect x={300} y={1300} width={260} height={90} rx={30} fill="#f7f4ec" {...ink} />
      <rect x={330} y={1318} width={90} height={36} rx={10} fill="#9fb4c4" {...ink} strokeWidth={3} />
      <rect x={300} y={1390} width={260} height={130} fill="#8a6a4a" {...ink} />
      {[310, 550].map((cx) => (
        <g key={cx}>
          <rect x={cx - 8} y={1150} width={16} height={150} fill="#f4efe0" {...ink} strokeWidth={3} />
          <path d={`M${cx - 7},1150 q7,-${30 * fl} 14,0Z`} fill="#ffd36a" />
        </g>
      ))}
      <circle cx={430} cy={1200} r={340} fill="url(#phWarm)" opacity={0.55 * fl} />
      <path d="M270,980 L270,1660 M590,980 L590,1660" stroke="#5a3b26" strokeWidth={14} />
      {/* window, right */}
      <rect x={640} y={960} width={150} height={170} fill="#ffcf7a" opacity={0.65} {...ink} />
      <path d="M715,960 v170 M640,1045 h150" stroke="#5a3b26" strokeWidth={8} />
      {/* tolda: tarp on bamboo poles */}
      {[60, 520, 1000].map((px) => (
        <rect key={px} x={px - 9} y={620} width={18} height={floor - 620} rx={6} fill="#b59a62" {...ink} strokeWidth={3} />
      ))}
      <path d={`M-20,600 Q520,${650 + Math.sin(frame / 20) * 6} 1100,600 L1100,690 Q520,${740 + Math.sin(frame / 20) * 6} -20,690Z`} fill="#2f5c7a" {...ink} strokeWidth={5} />
      <path d={`M-20,690 Q520,${740 + Math.sin(frame / 20) * 6} 1100,690`} fill="none" stroke="#24485f" strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${i * 96 - 10},${696 + Math.sin(i * 0.55) * 40} l18,26 l18,-26`} fill="#d9c9a0" {...ink} strokeWidth={2.5} />
      ))}
      <line x1={300} y1={700} x2={300} y2={760} stroke={C.ink} strokeWidth={3} />
      <Tube x={300} y={770} w={220} />
      {/* ground */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#1c1612" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      {/* wreath at the left of the door */}
      <Korona x={160} floor={floor} s={0.85} />
      {/* folding table with cards, cups and a biscuit tin */}
      <rect x={640} y={1380} width={340} height={24} rx={4} fill="#d9d4c4" {...ink} />
      <path d="M660,1404 L700,1660 M960,1404 L920,1660" stroke={C.ink} strokeWidth={10} />
      <rect x={890} y={1320} width={70} height={60} rx={8} fill="#2f5c9a" {...ink} strokeWidth={3.5} />
      <rect x={890} y={1338} width={70} height={10} fill="#e9c43a" />
      {[680, 730].map((cx) => <path key={cx} d={`M${cx},1380 l6,-44 h32 l6,44Z`} fill="#f4f1e6" {...ink} strokeWidth={3} />)}
      {[[790, 0], [818, 8], [846, -6]].map(([cx, r], i) => (
        <rect key={i} x={cx} y={1366} width={30} height={14} rx={2} fill={i === 1 ? "#c9382f" : "#f4f1e6"} {...ink} strokeWidth={2.5} transform={`rotate(${r} ${cx} 1372)`} />
      ))}
      {children}
    </g>
  );
};

/**
 * The host's own gate after midnight: hollow-block fence, a steel gate with a latch at `PG.latch`, the house
 * behind with one lit window, a house number, a potted plant and a street-lamp pool from the left.
 */
export const Tarangkahan: React.FC<{ windowLit?: number; children?: React.ReactNode }> = ({ windowLit = 1, children }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  const G = PG.gate;
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <NightSky seed="tg" />
      {/* house behind the fence */}
      <rect x={300} y={720} width={720} height={500} fill="#2c2326" {...ink} />
      <path d="M270,720 L660,520 L1050,720Z" fill="#3a2a2c" {...ink} />
      <rect x={430} y={820} width={170} height={190} fill={windowLit > 0 ? "#ffcf7a" : "#15100f"} opacity={0.4 + 0.5 * windowLit} {...ink} />
      <path d="M515,820 v190 M430,915 h170" stroke="#4a3a2a" strokeWidth={8} />
      <circle cx={515} cy={915} r={260} fill="url(#phWarm)" opacity={0.45 * windowLit} />
      <rect x={760} y={850} width={150} height={150} fill="#15100f" {...ink} />
      {/* street lamp at the left */}
      <rect x={60} y={420} width={20} height={floor - 420} fill="#3a3f46" {...ink} strokeWidth={3} />
      <path d="M70,430 q60,-40 140,-10" fill="none" stroke="#3a3f46" strokeWidth={14} />
      <path d="M170,410 h80 l-14,30 h-52Z" fill="#555c66" {...ink} strokeWidth={3} />
      <ellipse cx={210} cy={446} rx={30} ry={8} fill="#fff1c4" />
      <circle cx={220} cy={760} r={560} fill="url(#phWarm)" opacity={0.5 + 0.04 * Math.sin(frame / 9)} />
      {/* hollow-block fence */}
      <rect x={0} y={1150} width={G.x} height={floor - 1150} fill="#6d6a62" {...ink} />
      <rect x={G.x + G.w} y={1150} width={1080 - G.x - G.w} height={floor - 1150} fill="#5c5952" {...ink} />
      {Array.from({ length: 6 }).map((_, r) => (
        <g key={r}>
          <line x1={0} y1={1150 + r * 85} x2={G.x} y2={1150 + r * 85} stroke="#55524b" strokeWidth={4} />
          <line x1={G.x + G.w} y1={1150 + r * 85} x2={1080} y2={1150 + r * 85} stroke="#4a4740" strokeWidth={4} />
        </g>
      ))}
      <rect x={0} y={1130} width={G.x} height={26} fill="#7d7a72" {...ink} />
      <rect x={G.x + G.w} y={1130} width={1080 - G.x - G.w} height={26} fill="#6b6860" {...ink} />
      {/* house number */}
      <rect x={120} y={1200} width={110} height={70} rx={6} fill="#1f3a5a" {...ink} strokeWidth={3.5} />
      <text x={175} y={1252} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill="#f4f1e6">27</text>
      {/* the gate */}
      <rect x={G.x - 20} y={G.top - 40} width={24} height={floor - G.top + 40} fill="#2a2d30" {...ink} />
      <rect x={G.x + G.w - 4} y={G.top - 40} width={24} height={floor - G.top + 40} fill="#2a2d30" {...ink} />
      <rect x={G.x} y={G.top} width={G.w} height={floor - G.top - 10} fill="#1d2023" opacity={0.55} />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={G.x + 14 + i * ((G.w - 28) / 9) - 5} y={G.top} width={10} height={floor - G.top - 10} fill="#4a5056" {...ink} strokeWidth={2.5} />
      ))}
      {[G.top, G.top + 240, floor - 30].map((y) => <rect key={y} x={G.x} y={y} width={G.w} height={18} fill="#555c66" {...ink} strokeWidth={3} />)}
      <rect x={PG.latch[0] - 22} y={PG.latch[1] - 12} width={44} height={24} rx={4} fill={C.steel} {...ink} strokeWidth={3} />
      {/* potted plant right of the gate */}
      <path d={`M970,${floor} l-20,-110 h120 l-20,110Z`} fill="#a0522d" {...ink} />
      {[-1, 0, 1].map((k) => <path key={k} d={`M1010,${floor - 110} q${k * 40},-80 ${k * 70},-150`} fill="none" stroke="#3f6a3a" strokeWidth={14} strokeLinecap="round" />)}
      {/* street */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#211b19" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={240} cy={floor + 60} rx={340} ry={40} fill="#fff1c4" opacity={0.06} />
      {children}
    </g>
  );
};

/**
 * A narrow eskinita: a wall of doors and windows across the back, laundry on a line, tangled wires and one
 * bare bulb, a puddle with the bulb's reflection. Characters walk across it.
 */
export const Eskinita: React.FC<{ children?: React.ReactNode; bulbFlick?: number }> = ({ children, bulbFlick = 0 }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  const on = 1 - bulbFlick;
  const cloth = ["#8a4a4a", "#4f6b8a", "#d9c9a0", "#5f7a4a", "#8a6b9a"];
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <rect width={1080} height={1920} fill="#0e0c12" />
      {/* sliver of sky between the roofs */}
      <path d="M0,0 H1080 V300 Q540,380 0,300Z" fill="url(#phSky)" />
      {/* the wall: three house fronts, two tones each */}
      {[[-20, 380, "#3a2f30"], [360, 360, "#2f3434"], [720, 380, "#3b3226"]].map(([x, w, col], i) => (
        <g key={i}>
          <rect x={x as number} y={340} width={w as number} height={floor - 340} fill={col as string} {...ink} />
          <rect x={(x as number) + (w as number) * 0.7} y={340} width={(w as number) * 0.3} height={floor - 340} fill="#000" opacity={0.18} />
          <rect x={(x as number) + 60} y={1180} width={140} height={floor - 1180} fill="#4a3324" {...ink} />
          <circle cx={(x as number) + 180} cy={1430} r={8} fill={C.steel} />
          <rect x={(x as number) + 80} y={640} width={160} height={180} fill={i === 1 ? "#d9b46a" : "#15100f"} opacity={i === 1 ? 0.5 : 1} {...ink} />
          <path d={`M${(x as number) + 80},${700} h160 M${(x as number) + 80},${760} h160`} stroke="#2a2220" strokeWidth={6} />
        </g>
      ))}
      {/* wires */}
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M-20,${430 + k * 30} Q540,${560 + k * 40} 1100,${420 + k * 26}`} fill="none" stroke="#0a0808" strokeWidth={5} />
      ))}
      {/* laundry line */}
      <path d="M-20,900 Q540,960 1100,900" fill="none" stroke="#9a9a9a" strokeWidth={3} />
      {cloth.map((col, i) => {
        const cx = 120 + i * 200;
        const cy = 910 + Math.sin((cx / 1080) * Math.PI) * 50;
        const sw = Math.sin(frame / 18 + i) * 4;
        return i % 2 ? (
          <path key={i} d={`M${cx - 50},${cy} h100 l${10 + sw},140 h-${120 + sw * 2}Z`} fill={col} {...ink} strokeWidth={3.5} />
        ) : (
          <path key={i} d={`M${cx - 60},${cy} h120 l-10,40 h-20 v110 h-60 v-110 h-20Z`} fill={col} {...ink} strokeWidth={3.5} transform={`rotate(${sw * 0.5} ${cx} ${cy})`} />
        );
      })}
      {/* bare bulb */}
      <line x1={600} y1={520} x2={600} y2={600} stroke="#0a0808" strokeWidth={4} />
      <circle cx={600} cy={620} r={22} fill={on > 0.5 ? "#fff1c4" : "#6a6250"} {...ink} strokeWidth={3} />
      <circle cx={600} cy={760} r={560} fill="url(#phWarm)" opacity={0.6 * on} />
      {/* ground: wet concrete */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#17151a" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={640} cy={floor + 90} rx={220} ry={34} fill="#2a2e3a" />
      <ellipse cx={610} cy={floor + 86} rx={26} ry={8} fill="#fff1c4" opacity={0.4 * on} />
      {/* drain + slippers by a door */}
      <rect x={0} y={floor + 6} width={1080} height={14} fill="#0e0c10" />
      <ellipse cx={170} cy={floor - 8} rx={34} ry={10} fill="#3f6fa8" {...ink} strokeWidth={3} />
      <ellipse cx={215} cy={floor - 6} rx={34} ry={10} fill="#3f6fa8" {...ink} strokeWidth={3} />
      {children}
    </g>
  );
};

/** One arrow board on the signpost: points left (-1) or right (1), centre (x, y). */
const ArrowSign: React.FC<{ x: number; y: number; dir: 1 | -1; text: string; color: string; tilt?: number }> = ({ x, y, dir, text, color, tilt = 0 }) => {
  const w = 300;
  const pts = dir > 0 ? `-${w / 2},-40 ${w / 2 - 40},-40 ${w / 2},0 ${w / 2 - 40},40 -${w / 2},40` : `${w / 2},-40 -${w / 2 - 40},-40 -${w / 2},0 -${w / 2 - 40},40 ${w / 2},40`;
  return (
    <g transform={`translate(${x},${y}) rotate(${tilt})`}>
      <polygon points={pts} fill={color} {...ink} strokeWidth={5} />
      <text x={dir * 12} y={16} textAnchor="middle" fontFamily={FONT.title} fontSize={46} fill="#f4f1e6" letterSpacing={2}>{text}</text>
    </g>
  );
};

/**
 * Crossroads at night: two roads meeting under a street lamp, a wooden signpost at x 540 with three arrow
 * boards (BAHAY right, 24 ORAS left, MALL up-left), a power pole with a transformer, closed shop shutters.
 */
export const Sangandaan: React.FC<{ children?: React.ReactNode; spin?: number }> = ({ children, spin = 0 }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <NightSky seed="sd" />
      {/* closed shops along the back */}
      {[[-30, 330, "#2c2a30", "#4a4f57"], [300, 300, "#2a2622", "#5a4f45"], [600, 300, "#262a2c", "#45505a"], [900, 220, "#2e2626", "#574a4a"]].map(([x, w, wall, shut], i) => (
        <g key={i}>
          <rect x={x as number} y={900} width={w as number} height={500} fill={wall as string} {...ink} />
          <rect x={(x as number) + 30} y={1080} width={(w as number) - 60} height={320} fill={shut as string} {...ink} />
          {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={(x as number) + 30} y1={1100 + k * 38} x2={(x as number) + (w as number) - 30} y2={1100 + k * 38} stroke="#000" strokeWidth={3} opacity={0.35} />)}
          <rect x={(x as number) + 20} y={960} width={(w as number) - 40} height={70} fill="#1a1716" {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* power pole + transformer + wires */}
      <rect x={930} y={300} width={26} height={1100} fill="#3a342e" {...ink} strokeWidth={3} />
      <rect x={880} y={360} width={126} height={14} fill="#3a342e" {...ink} strokeWidth={3} />
      <rect x={952} y={430} width={60} height={90} rx={10} fill="#6b7077" {...ink} strokeWidth={3} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-20,${330 + k * 26} Q470,${430 + k * 30} 940,${366}`} fill="none" stroke="#0a0808" strokeWidth={4} />)}
      {/* street lamp */}
      <rect x={140} y={440} width={18} height={960} fill="#3a3f46" {...ink} strokeWidth={3} />
      <path d="M149,450 q60,-40 140,-10" fill="none" stroke="#3a3f46" strokeWidth={12} />
      <path d="M250,430 h80 l-14,30 h-52Z" fill="#555c66" {...ink} strokeWidth={3} />
      <circle cx={290} cy={760} r={560} fill="url(#phWarm)" opacity={0.5} />
      {/* the roads: the crossing one goes back into the distance */}
      <rect x={0} y={1400} width={1080} height={520} fill="#24201e" />
      <path d="M430,1400 L650,1400 L1040,1920 L40,1920Z" fill="#2b2724" />
      <path d={`M0,1400 L1080,1400`} stroke={C.ink} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={530 - k * 6} y={1440 + k * 120} width={20 + k * 12} height={50 + k * 16} fill="#d9c9a0" opacity={0.5} />)}
      {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={k * 190 + 20} y={floor + 120} width={110} height={18} fill="#d9c9a0" opacity={0.35} />)}
      {/* the signpost */}
      <rect x={530} y={560} width={22} height={floor - 560} fill="#6b4a33" {...ink} strokeWidth={4} />
      <g transform={`rotate(${spin * 360} 541 760)`}>
        <ArrowSign x={660} y={640} dir={1} text="BAHAY" color="#3f6a3a" tilt={-3} />
        <ArrowSign x={420} y={750} dir={-1} text="24 ORAS" color="#28518b" tilt={2} />
        <ArrowSign x={650} y={860} dir={1} text="MALL" color="#8a4a2e" tilt={-4} />
      </g>
      <circle cx={541} cy={560} r={14} fill="#6b4a33" {...ink} strokeWidth={3} />
      {/* moths at the lamp */}
      {[0, 1, 2].map((k) => <circle key={k} cx={290 + Math.sin(frame / 5 + k * 2) * 40} cy={490 + Math.cos(frame / 4 + k) * 24} r={4} fill="#d9d1b4" />)}
      {children}
    </g>
  );
};

/** Shop shelf with rows of small coloured goods. Top-left (x, y), `w` wide, `rows` rows of 120 px. */
const Shelf: React.FC<{ x: number; y: number; w: number; rows?: number; seed: string; dim?: number }> = ({ x, y, w, rows = 4, seed, dim = 0 }) => {
  const cols = ["#c9382f", "#e9c43a", "#3f6fa8", "#3ecf6e", "#e07b39", "#8a5bb5", "#f4f1e6"];
  return (
    <g>
      <rect x={x} y={y} width={w} height={rows * 120 + 20} fill="#c9cfd2" {...ink} />
      {Array.from({ length: rows }).map((_, r) => (
        <g key={r}>
          {Array.from({ length: Math.floor(w / 46) }).map((_, i) => {
            const h = 50 + random(`${seed}h${r}${i}`) * 50;
            return <rect key={i} x={x + 12 + i * 46} y={y + 120 * (r + 1) - h} width={36} height={h} rx={4} fill={cols[Math.floor(random(`${seed}c${r}${i}`) * cols.length)]} stroke={C.ink} strokeWidth={2.5} />;
          })}
          <rect x={x} y={y + 120 * (r + 1)} width={w} height={14} fill="#8f969b" {...ink} strokeWidth={3} />
        </g>
      ))}
      {dim > 0 ? <rect x={x} y={y} width={w} height={rows * 120 + 20} fill="#000" opacity={dim} /> : null}
    </g>
  );
};

/**
 * The 24-hour convenience store from the street at night: a glowing glass front full of shelves, the sign
 * (`signOn` 0..1 lights the "BUKAS 24 ORAS" board), a sliding door at `PG.door` (`door` 0..1 open), a bike
 * by the curb, light spilling onto the pavement. Children draw in front.
 */
export const StoreLabas: React.FC<{ door?: number; signOn?: number; children?: React.ReactNode }> = ({ door = 0, signOn = 1, children }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  const D = PG.door;
  const buzz = 0.92 + 0.08 * Math.sin(frame / 1.7);
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <NightSky seed="sl" />
      {/* building */}
      <rect x={-20} y={560} width={1120} height={floor - 560} fill="#2b2a30" {...ink} />
      <rect x={-20} y={560} width={1120} height={40} fill="#3a3940" {...ink} />
      {/* sign band */}
      <rect x={20} y={640} width={1040} height={150} rx={10} fill="#1f6b4a" {...ink} strokeWidth={6} />
      <rect x={20} y={760} width={1040} height={30} fill="#e9c43a" {...ink} strokeWidth={4} />
      <text x={540} y={745} textAnchor="middle" fontFamily={FONT.title} fontSize={96} fill="#f4f1e6" letterSpacing={6}>{STORE_NAME}</text>
      <circle cx={540} cy={700} r={560} fill="url(#pgTube)" opacity={0.35} />
      {/* glass front with the bright interior */}
      <svg x={40} y={840} width={1000} height={floor - 860} viewBox={`40 840 1000 ${floor - 860}`}>
        <rect x={40} y={840} width={1000} height={floor - 860} fill="url(#pgStoreIn)" />
        <Shelf x={70} y={980} w={300} seed="sl1" />
        <Shelf x={760} y={980} w={260} seed="sl2" />
        <rect x={400} y={1240} width={300} height={400} fill="#d9dcd8" {...ink} />
        <rect x={420} y={1180} width={120} height={60} fill="#f4f1e6" {...ink} strokeWidth={3} />
        <rect x={40} y={840} width={1000} height={floor - 860} fill="url(#pgGlass)" />
      </svg>
      {[40, 400, D.x, D.x + D.w, 1040].map((x) => <rect key={x} x={x - 8} y={840} width={16} height={floor - 860} fill="#5a5f66" {...ink} strokeWidth={3} />)}
      <rect x={40} y={830} width={1000} height={18} fill="#5a5f66" {...ink} strokeWidth={3} />
      {/* sliding door panels */}
      <rect x={D.x + 6 - (D.w / 2) * door} y={850} width={D.w / 2 - 6} height={floor - 870} fill="#bfe0ea" opacity={0.25} {...ink} strokeWidth={3} />
      <rect x={D.x + D.w / 2 + (D.w / 2) * door} y={850} width={D.w / 2 - 6} height={floor - 870} fill="#bfe0ea" opacity={0.25} {...ink} strokeWidth={3} />
      {/* the 24-hours board on the glass */}
      <g transform="translate(250,900)" opacity={0.25 + 0.75 * signOn}>
        <rect x={-150} y={-46} width={300} height={92} rx={14} fill="#1a1716" stroke={signOn > 0.5 ? "#ff5a4a" : "#6a3a3a"} strokeWidth={6} />
        <text y={18} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={signOn > 0.5 ? "#ff6a5a" : "#6a3a3a"} letterSpacing={3} opacity={signOn > 0.5 ? buzz : 1}>BUKAS 24 ORAS</text>
        {signOn > 0.5 ? <ellipse cx={0} cy={0} rx={240} ry={110} fill="url(#phRed)" opacity={0.4 * signOn} /> : null}
      </g>
      {/* pavement and the spill of light */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#26231f" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      <path d={`M40,${floor} L1040,${floor} L1180,1920 L-100,1920Z`} fill="#e8f4ff" opacity={0.07} />
      {/* bike by the curb, right */}
      <g transform={`translate(880,${floor})`}>
        {[-70, 70].map((cx) => <circle key={cx} cx={cx} cy={-50} r={50} fill="none" stroke={C.ink} strokeWidth={8} />)}
        <path d="M-70,-50 L-10,-130 L60,-130 L70,-50 M-10,-130 L10,-50 L-70,-50 M60,-130 L50,-170 h-30" fill="none" stroke="#c9382f" strokeWidth={9} strokeLinejoin="round" />
        <rect x={-30} y={-150} width={50} height={14} rx={6} fill={C.ink} />
      </g>
      {children}
    </g>
  );
};

/**
 * Inside the 24-hour store. `view` "aisle": shelves left and right, the counter with the siopao steamer and a
 * cashier window, fluorescent tubes. `view` "bintana": the window bar: a long counter along the glass front,
 * stools, the dark street outside (with a lamp pool); `outside` draws behind the glass (the ghost), and the glass
 * reflection and frame draw over it. Children draw in front.
 */
export const StoreLoob: React.FC<{ view?: "aisle" | "bintana"; outside?: React.ReactNode; children?: React.ReactNode; steam?: boolean }> = ({ view = "aisle", outside, children, steam = true }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  if (view === "aisle") {
    return (
      <g>
        <PinoyDefs />
        <PGDefs />
        <rect width={1080} height={1920} fill="#dfe4df" />
        <rect x={0} y={0} width={1080} height={420} fill="#c6ccc8" {...ink} />
        <Tube x={300} y={430} w={260} />
        <Tube x={800} y={430} w={260} />
        {/* back wall: drinks chiller with glowing doors */}
        <rect x={250} y={560} width={580} height={600} fill="#3a4a56" {...ink} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <rect x={270 + k * 186} y={580} width={170} height={560} fill="#cfe6f2" opacity={0.5} {...ink} strokeWidth={3} />
            {[0, 1, 2, 3].map((r) => (
              <g key={r}>
                {[0, 1, 2].map((c) => <rect key={c} x={285 + k * 186 + c * 50} y={620 + r * 130} width={34} height={90} rx={8} fill={["#c9382f", "#3ecf6e", "#e9c43a", "#3f6fa8"][(r + c + k) % 4]} stroke={C.ink} strokeWidth={2.5} />)}
                <rect x={270 + k * 186} y={712 + r * 130} width={170} height={6} fill="#8f969b" />
              </g>
            ))}
          </g>
        ))}
        {/* side shelves in perspective */}
        <Shelf x={-40} y={700} w={260} rows={5} seed="sa1" />
        <Shelf x={860} y={700} w={260} rows={5} seed="sa2" />
        {/* floor tiles */}
        <rect x={0} y={1300} width={1080} height={620} fill="#cfd3cc" />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 180} y1={1300} x2={i * 180 - 200 + i * 60} y2={1920} stroke="#b9bdb6" strokeWidth={4} />)}
        {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1300 + i * i * 34 + i * 40} x2={1080} y2={1300 + i * i * 34 + i * 40} stroke="#b9bdb6" strokeWidth={4} />)}
        <path d="M0,1300 L1080,1300" stroke={C.ink} strokeWidth={5} />
        {/* siopao steamer on the counter, right */}
        <rect x={640} y={1260} width={440} height={400} fill="#8f969b" {...ink} />
        <rect x={640} y={1240} width={440} height={30} fill="#c6ccc8" {...ink} />
        <g transform="translate(760,1240)">
          <rect x={-90} y={-180} width={200} height={180} rx={12} fill="#e8f4ff" opacity={0.6} {...ink} />
          {[[-50, -30], [10, -30], [70, -30], [-20, -100], [40, -100]].map(([sx, sy], i) => <Siopao key={i} x={sx} y={sy} r={30} />)}
          <rect x={-90} y={-220} width={200} height={40} rx={8} fill="#c9382f" {...ink} strokeWidth={3} />
          <text x={10} y={-190} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill="#fff">SIOPAO</text>
          {steam ? [0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 50},-230 q${Math.sin(frame / 8 + k) * 16},-40 0,-80`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} />) : null}
        </g>
        {children}
      </g>
    );
  }
  const GT = PG.glassTop;
  const GB = PG.glassBottom;
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <rect width={1080} height={1920} fill="#d9ded9" />
      <rect x={0} y={0} width={1080} height={GT - 60} fill="#c6ccc8" />
      <Tube x={540} y={GT - 150} w={360} />
      {/* the glass front: night street outside */}
      <svg x={0} y={GT} width={1080} height={GB - GT} viewBox={`0 ${GT} 1080 ${GB - GT}`}>
        <rect x={0} y={GT} width={1080} height={GB - GT} fill="url(#phSky)" />
        <rect x={0} y={GT + 330} width={1080} height={GB - GT - 330} fill="#1c1816" />
        {[[-20, 260, "#221c1e"], [260, 220, "#1d2022"], [500, 280, "#241e1a"], [800, 300, "#1f1b20"]].map(([x, w, col], i) => (
          <g key={i}>
            <rect x={x as number} y={GT + 80} width={w as number} height={260} fill={col as string} />
            <rect x={(x as number) + 50} y={GT + 140} width={60} height={70} fill={i === 2 ? "#e2a748" : "#15100f"} opacity={0.8} />
          </g>
        ))}
        <rect x={160} y={GT} width={12} height={GB - GT} fill="#2a2d30" />
        <circle cx={166} cy={GT + 120} r={300} fill="url(#phWarm)" opacity={0.45} />
        {outside}
        <rect x={0} y={GT} width={1080} height={GB - GT} fill="url(#pgGlass)" />
        {/* faint reflection of the tube */}
        <rect x={360} y={GT + 30} width={360} height={10} rx={5} fill="#fff" opacity={0.12} />
        <text x={540} y={GT + 70} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#1f6b4a" opacity={0.16} letterSpacing={6} transform={`scale(-1,1) translate(-1080,0)`}>{STORE_NAME}</text>
      </svg>
      {[0, 360, 720, 1080].map((x) => <rect key={x} x={x - 10} y={GT - 10} width={20} height={GB - GT + 20} fill="#5a5f66" {...ink} strokeWidth={3} />)}
      <rect x={0} y={GT - 16} width={1080} height={18} fill="#5a5f66" {...ink} strokeWidth={3} />
      {/* window bar counter */}
      <rect x={-10} y={PG.bar} width={1100} height={34} rx={6} fill="#e9e1cf" {...ink} />
      <rect x={-10} y={PG.bar + 34} width={1100} height={floor - PG.bar - 34} fill="#b9b2a2" {...ink} />
      <rect x={-10} y={GB} width={1100} height={PG.bar - GB} fill="#a8a294" {...ink} strokeWidth={3} />
      {/* napkin holder + sauce bottles on the bar */}
      <rect x={830} y={PG.bar - 60} width={70} height={60} rx={6} fill="#8f969b" {...ink} strokeWidth={3} />
      <rect x={842} y={PG.bar - 80} width={46} height={30} fill="#f4f1e6" {...ink} strokeWidth={2.5} />
      <rect x={930} y={PG.bar - 100} width={34} height={100} rx={10} fill="#c9382f" {...ink} strokeWidth={3} />
      {/* floor */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#cfd3cc" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      {children}
    </g>
  );
};

/** Bar stool, seat top at (x, seatY), legs to the floor. */
export const Stool: React.FC<{ x: number; seatY: number; floor: number }> = ({ x, seatY, floor }) => (
  <g>
    <rect x={x - 8} y={seatY + 16} width={16} height={floor - seatY - 16} fill="#5a5f66" {...ink} strokeWidth={3} />
    <ellipse cx={x} cy={floor - 4} rx={60} ry={12} fill="#5a5f66" {...ink} strokeWidth={3} />
    <rect x={x - 70} y={seatY} width={140} height={24} rx={10} fill="#c9382f" {...ink} />
  </g>
);

/**
 * Mall entrance at night: a tall bright glass front, sliding doors at `PG.mallDoor` (`door` 0..1 open), the mall
 * sign, a guard's podium with a logbook at the right. `inside` draws behind the glass (someone walking in).
 */
export const MallPasukan: React.FC<{ door?: number; inside?: React.ReactNode; children?: React.ReactNode }> = ({ door = 0, inside, children }) => {
  const frame = useCurrentFrame();
  const floor = PG.floor;
  const D = PG.mallDoor;
  return (
    <g>
      <PinoyDefs />
      <PGDefs />
      <NightSky seed="ml" />
      {/* facade */}
      <rect x={-20} y={480} width={1120} height={floor - 480} fill="#3a3640" {...ink} />
      <rect x={-20} y={480} width={1120} height={60} fill="#4a4652" {...ink} />
      <rect x={140} y={590} width={800} height={130} rx={16} fill="#1a1716" stroke="#e2a748" strokeWidth={6} />
      <text x={540} y={690} textAnchor="middle" fontFamily={FONT.title} fontSize={92} fill="#ffd98a" letterSpacing={10}>GRAND MALL</text>
      <circle cx={540} cy={650} r={480} fill="url(#phWarm)" opacity={0.35} />
      {/* bright interior behind the glass */}
      <svg x={60} y={780} width={960} height={floor - 800} viewBox={`60 780 960 ${floor - 800}`}>
        <rect x={60} y={780} width={960} height={floor - 800} fill="url(#pgMallIn)" />
        {/* escalator and a shop front inside */}
        <path d="M600,1640 L900,1000 L960,1000 L660,1640Z" fill="#8f969b" {...ink} strokeWidth={3} />
        <path d="M640,1640 L940,1000" stroke="#5a5f66" strokeWidth={6} />
        <rect x={90} y={900} width={300} height={300} fill="#c9566b" opacity={0.6} {...ink} strokeWidth={3} />
        <rect x={110} y={920} width={260} height={60} fill="#f4f1e6" {...ink} strokeWidth={3} />
        <text x={240} y={964} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="#c9566b">SALE 50%</text>
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={160 + k * 230} cy={820} r={14} fill="#fff6d0" />)}
        {inside}
        <rect x={60} y={780} width={960} height={floor - 800} fill="url(#pgGlass)" />
      </svg>
      {[60, D.x, D.x + D.w, 1020].map((x) => <rect key={x} x={x - 10} y={770} width={20} height={floor - 780} fill="#6b6870" {...ink} strokeWidth={3} />)}
      <rect x={60} y={768} width={960} height={20} fill="#6b6870" {...ink} strokeWidth={3} />
      {/* sliding door panels */}
      <rect x={D.x + 8 - (D.w / 2 - 8) * door} y={790} width={D.w / 2 - 8} height={floor - 810} fill="#cfe6f2" opacity={0.28} {...ink} strokeWidth={3} />
      <rect x={D.x + D.w / 2 + (D.w / 2 - 8) * door} y={790} width={D.w / 2 - 8} height={floor - 810} fill="#cfe6f2" opacity={0.28} {...ink} strokeWidth={3} />
      <rect x={D.x + D.w / 2 - 60} y={1000} width={120} height={36} rx={6} fill="#1a1716" opacity={0.7} />
      <text x={D.x + D.w / 2} y={1028} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill="#3ecf6e">BUKAS</text>
      {/* guard podium */}
      <rect x={820} y={1380} width={150} height={280} fill="#5a3b26" {...ink} />
      <path d="M810,1380 L980,1380 L960,1340 L830,1340Z" fill="#6b4a33" {...ink} />
      <rect x={850} y={1330} width={90} height={14} fill="#f4f1e6" {...ink} strokeWidth={3} transform="rotate(-4 895 1337)" />
      {/* pavement + light spill */}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#24211f" />
      <path d={`M0,${floor} L1080,${floor}`} stroke={C.ink} strokeWidth={5} />
      <path d={`M60,${floor} L1020,${floor} L1160,1920 L-80,1920Z`} fill="#ffd98a" opacity={0.06 + 0.01 * Math.sin(frame / 10)} />
      {children}
    </g>
  );
};

/** A siopao: white bun with the pleated top and a red dot. `bitten` 0..1 takes a bite out of the right side. */
export const Siopao: React.FC<{ x?: number; y?: number; r?: number; bitten?: number }> = ({ x = 0, y = 0, r = 50, bitten = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M${-r},0 Q${-r},${-r * 1.1} 0,${-r * 1.1} Q${r},${-r * 1.1} ${r},0 Q0,${r * 0.22} ${-r},0Z`} fill="#f7f3e8" {...ink} strokeWidth={Math.max(2.5, r / 12)} />
    <path d={`M${-r * 0.3},${-r * 0.9} q${r * 0.3},${-r * 0.2} ${r * 0.6},0 M${-r * 0.15},${-r * 1.02} q${r * 0.15},${-r * 0.12} ${r * 0.3},0`} fill="none" stroke="#d9d0bc" strokeWidth={Math.max(2, r / 14)} strokeLinecap="round" />
    <circle cx={0} cy={-r * 0.98} r={r * 0.09} fill={C.alertRed} />
    {bitten > 0 ? (
      <g>
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={r * (1.05 - 0.05 * k)} cy={-r * (0.25 + 0.3 * k)} r={r * 0.32 * bitten} fill="#f3d7a0" stroke={C.ink} strokeWidth={Math.max(2, r / 16)} />
        ))}
        <circle cx={r * 0.92} cy={-r * 0.5} r={r * 0.22 * bitten} fill="#8a4a2e" />
      </g>
    ) : null}
  </g>
);

/** Dust puffs bursting from (x, y) from local frame `at` (one burst, ~16 frames). */
export const Alikabok: React.FC<{ x: number; y: number; at: number; seed: string; size?: number }> = ({ x, y, at, seed, size = 1 }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / 16;
  if (t < 0 || t > 1) return null;
  return (
    <g opacity={1 - t}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = (30 + random(`${seed}d${i}`) * 60) * t * size;
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d - 30 * t} r={(14 + random(`${seed}r${i}`) * 14) * (0.6 + t) * size} fill="#c9bfa6" opacity={0.7} />;
      })}
    </g>
  );
};

/** The ghost's look: pale, blank-eyed, no accessory. Drawn translucent by `Kaluluwa`. */
export const GHOST: Look = { body: "#d6e6ee", skin: "#e6f0f4", blankEyes: true };

/**
 * The comic ghost following people home: a pale stick figure, half transparent, floating (legs fade into a
 * wisp), with a soft cold glow. `opacity` 0..1, `float` px of bob; pose and face pass through to `Stick`.
 */
export const Kaluluwa: React.FC<{ x: number; floor: number; opacity?: number; facing?: 1 | -1; scale?: number; pose?: Pose; brows?: number; lookAt?: number; reach?: React.ComponentProps<typeof Stick>["reach"]; pout?: number }> = ({
  x, floor, opacity = 1, facing = 1, scale = 1, pose = STAND, brows, lookAt, reach, pout,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0) return null;
  const bob = Math.sin(frame / 11) * 14 * scale;
  const f = floor - 60 * scale + bob;
  return (
    <g opacity={opacity}>
      <ellipse cx={x} cy={f - 420 * scale} rx={260 * scale} ry={420 * scale} fill="url(#pgGhost)" />
      <g opacity={0.72}>
        <Stick x={x} floor={f} facing={facing} scale={scale} look={GHOST} pose={pose} brows={brows} lookAt={lookAt} reach={reach} pout={pout} hideLegs />
      </g>
      {/* the wisp where the legs would be */}
      <path d={`M${x - 26 * scale},${f - 254 * scale} Q${x - 40 * scale + Math.sin(frame / 7) * 10},${f - 120 * scale} ${x - facing * 70 * scale},${f - 20 * scale + Math.sin(frame / 6) * 8} Q${x + 10 * scale},${f - 110 * scale} ${x + 26 * scale},${f - 254 * scale}Z`} fill="#d6e6ee" opacity={0.5} />
    </g>
  );
};
