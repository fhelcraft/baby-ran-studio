import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Clouds, Dust, Layer, LightRays } from "../kit/Cine";
import { FONT } from "../kit/style";

/**
 * Layered 2.5D sets for the "makasaysayan" and "pop" looks. Use them inside <Cine>: each set is a stack of depth
 * layers, and `children` are drawn on the subject plane (depth 1), standing on FLOOR. `front` is drawn nearer than
 * the subject. Far layers are drawn wider than the frame so a camera pan never shows an edge.
 */
export const FLOOR = 1660;
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };

interface SetProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
}

// ======================================================================================= MAKASAYSAYAN
const M = { skyTop: "#6fc3e6", skyLow: "#fde9b8", stone: "#d9c7a0", stoneDark: "#b9a47a", cream: "#f3e6c4", roof: "#c05a35", roofDark: "#96422a", wood: "#8a5a36", woodDark: "#5f3c24", green: "#5f9550", greenDark: "#3f6e3c", hill: "#8fb7b0", capiz: "#fbf3d6", ground: "#d8b98a", groundDark: "#b9966a" };

const Capiz: React.FC<{ x: number; y: number; w: number; h: number; cols?: number; rows?: number }> = ({ x, y, w, h, cols = 4, rows = 3 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={M.capiz} {...ink} />
    {Array.from({ length: cols - 1 }).map((_, i) => <line key={`c${i}`} x1={x + ((i + 1) * w) / cols} y1={y} x2={x + ((i + 1) * w) / cols} y2={y + h} stroke={M.woodDark} strokeWidth={3.5} />)}
    {Array.from({ length: rows - 1 }).map((_, i) => <line key={`r${i}`} x1={x} y1={y + ((i + 1) * h) / rows} x2={x + w} y2={y + ((i + 1) * h) / rows} stroke={M.woodDark} strokeWidth={3.5} />)}
  </g>
);

/** Bahay na bato: stone ground floor, wooden upper floor with capiz windows, tiled roof. Base line at y = base. */
const BahayNaBato: React.FC<{ x: number; w: number; base: number; h?: number; door?: boolean }> = ({ x, w, base, h = 620, door = true }) => {
  const mid = base - h * 0.46;
  const top = base - h;
  return (
    <g>
      <rect x={x} y={mid} width={w} height={base - mid} fill={M.stone} {...ink} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={x} y1={mid + 50 + i * 62} x2={x + w} y2={mid + 50 + i * 62} stroke={M.stoneDark} strokeWidth={3} />)}
      {door ? <path d={`M${x + w * 0.38},${base} v-170 a${w * 0.12},${w * 0.12} 0 0 1 ${w * 0.24},0 v170Z`} fill={M.woodDark} {...ink} /> : null}
      <rect x={x - 26} y={top} width={w + 52} height={mid - top} fill={M.wood} {...ink} />
      <Capiz x={x + 10} y={top + 54} w={w * 0.42} h={mid - top - 110} />
      <Capiz x={x + w * 0.52} y={top + 54} w={w * 0.42} h={mid - top - 110} />
      <rect x={x - 26} y={mid - 34} width={w + 52} height={34} fill={M.woodDark} {...ink} />
      <path d={`M${x - 70},${top} L${x + w * 0.16},${top - 150} L${x + w * 0.84},${top - 150} L${x + w + 70},${top}Z`} fill={M.roof} {...ink} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={x - 40 + (i * (w + 80)) / 6} y1={top} x2={x + w * 0.2 + (i * w * 0.6) / 6} y2={top - 150} stroke={M.roofDark} strokeWidth={3} />)}
    </g>
  );
};

/** Spanish-era town plaza by day: church and bell tower, stone wall, bahay na bato on both sides, cobbled ground. */
export const PlazaLuma: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="mkSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={M.skyTop} /><stop offset="0.75" stopColor={M.skyLow} /></linearGradient>
        <radialGradient id="mkSun"><stop offset="0" stopColor="#fffbe0" stopOpacity={0.95} /><stop offset="1" stopColor="#fffbe0" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#mkSky)" />
        <circle cx={800} cy={520} r={420} fill="url(#mkSun)" />
        <circle cx={800} cy={520} r={84} fill="#fff7cf" />
      </Layer>
      <Layer depth={0.08}><Clouds y={470} n={5} speed={0.22} /></Layer>
      <Layer depth={0.16} dim={0.04}>
        <path d="M-500,1320 Q-200,1040 140,1200 T700,1130 T1250,1180 T1600,1120 L1600,1700 L-500,1700Z" fill={M.hill} />
        <path d="M-500,1400 Q0,1240 420,1330 T1200,1300 T1600,1350 L1600,1700 L-500,1700Z" fill="#7aa58f" />
      </Layer>
      <Layer depth={0.34}>
        {/* stone wall with battlements */}
        <rect x={-460} y={1180} width={700} height={360} fill={M.stoneDark} {...ink} />
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-450 + i * 100} y={1130} width={56} height={56} fill={M.stoneDark} {...ink} />)}
        {/* church */}
        <rect x={330} y={900} width={470} height={640} fill={M.cream} {...ink} />
        <path d="M300,900 L565,700 L830,900Z" fill={M.cream} {...ink} />
        <circle cx={565} cy={1010} r={58} fill="#7fb6d6" {...ink} />
        <path d="M565,952 v116 M507,1010 h116" stroke={INK} strokeWidth={4} />
        <path d="M480,1540 v-250 a85,85 0 0 1 170,0 v250Z" fill={M.woodDark} {...ink} />
        {[380, 720].map((x) => <rect key={x} x={x} y={930} width={36} height={600} fill={M.stone} {...ink} />)}
        <rect x={540} y={610} width={50} height={96} fill={M.cream} {...ink} />
        <path d="M565,560 v60 M540,584 h50" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        {/* bell tower */}
        <rect x={830} y={760} width={190} height={780} fill={M.cream} {...ink} />
        <path d="M812,760 L925,640 L1038,760Z" fill={M.roof} {...ink} />
        <path d="M882,930 v-70 a43,43 0 0 1 86,0 v70Z" fill="#2a2018" {...ink} />
        <path d={`M925,${862 + Math.sin(frame / 9) * 4} q-26,40 -30,58 h60 q-4,-18 -30,-58Z`} fill="#c9a23a" stroke={INK} strokeWidth={4} />
        {[1010, 1180, 1350].map((y) => <rect key={y} x={896} y={y} width={58} height={84} rx={29} fill="#2a2018" {...ink} />)}
      </Layer>
      <Layer depth={0.36}><LightRays x={900} opacity={0.13} /></Layer>
      <Layer depth={0.62}>
        <BahayNaBato x={-330} w={420} base={1560} h={700} />
        <BahayNaBato x={1010} w={440} base={1560} h={660} />
        {/* lamp posts */}
        {[150, 950].map((x) => (
          <g key={x}>
            <rect x={x - 8} y={1130} width={16} height={430} fill="#2a2018" {...ink} strokeWidth={4} />
            <path d={`M${x - 30},1130 h60 l-12,-70 h-36Z`} fill="#ffe9a8" {...ink} strokeWidth={4} />
            <path d={`M${x - 36},1060 h72 l-36,-34Z`} fill="#2a2018" {...ink} strokeWidth={4} />
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={900} fill={M.ground} />
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={16} fill={M.groundDark} />
        {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 16 }).map((__, c) => (
          <ellipse key={`${r}-${c}`} cx={-460 + c * 130 + (r % 2) * 65} cy={1600 + r * 58} rx={52 + r * 3} ry={15 + r * 1.5} fill="none" stroke={M.groundDark} strokeWidth={3} opacity={0.7} />
        )))}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.3}>
        {/* calesa wheel, bottom left */}
        <g transform={`translate(-40,1840) rotate(${frame * 0.3})`}>
          <circle r={210} fill="none" stroke="#3a2618" strokeWidth={34} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 10) * Math.PI * 2) * 200} y2={Math.sin((i / 10) * Math.PI * 2) * 200} stroke="#3a2618" strokeWidth={16} />)}
          <circle r={36} fill="#3a2618" />
        </g>
        {/* palm fronds, top right */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M1180,${120 + i * 40} q-260,${60 + i * 50} -480,${220 + i * 90} q230,-30 480,${-130 - i * 30}Z`} fill={M.greenDark} transform={`rotate(${Math.sin(frame / 30 + i) * 2.5} 1180 160)`} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={18} rise={0.3} /></Layer>
    </>
  );
};

/** Bukid at sunrise: a cone volcano, rice terraces, a bahay kubo, coconut palms, and a dirt path. */
export const Baryo: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  const palm = (x: number, base: number, h: number, k: number) => (
    <g key={x}>
      <path d={`M${x},${base} q${-30 + k * 20},${-h * 0.5} ${20},${-h}`} stroke={M.woodDark} strokeWidth={22} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = -Math.PI * 0.95 + (i / 5) * Math.PI * 0.9;
        const sway = Math.sin(frame / 28 + x + i) * 0.05;
        return <path key={i} d={`M${x + 20},${base - h} q${Math.cos(a + sway) * 110},${Math.sin(a + sway) * 110 - 30} ${Math.cos(a + sway) * 230},${Math.sin(a + sway) * 150 + 40}`} stroke={M.greenDark} strokeWidth={26} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id="brSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7cc0e8" /><stop offset="0.55" stopColor="#ffd9a0" /><stop offset="0.8" stopColor="#ffb37a" /></linearGradient>
        <radialGradient id="brSun"><stop offset="0" stopColor="#fff4c2" stopOpacity={1} /><stop offset="1" stopColor="#ffd27a" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#brSky)" />
        <circle cx={330} cy={980} r={520} fill="url(#brSun)" />
        <circle cx={330} cy={980} r={96} fill="#fff6cf" />
      </Layer>
      <Layer depth={0.07}><Clouds y={520} n={4} speed={0.18} color="#fff3e0" seed="br" /></Layer>
      <Layer depth={0.14} dim={0.03}>
        <path d="M250,1420 L690,640 Q720,600 750,640 L1200,1420Z" fill="#8a9fb8" />
        <path d="M640,730 L690,640 Q720,600 750,640 L800,730 Q760,700 720,740 Q680,700 640,730Z" fill="#f3ece0" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={720 + Math.sin(frame / 50 + i) * 20 + i * 26} cy={560 - i * 70 - ((frame * 0.25) % 40)} rx={44 + i * 22} ry={26 + i * 10} fill="#f3ece0" opacity={0.75 - i * 0.2} />)}
      </Layer>
      <Layer depth={0.3}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M-500,${1300 + i * 62} Q100,${1220 + i * 62} 560,${1290 + i * 62} T1600,${1270 + i * 62} L1600,${1380 + i * 62} L-500,${1380 + i * 62}Z`} fill={i % 2 ? "#8fbf5a" : "#a6cf6a"} stroke={M.greenDark} strokeWidth={4} />
        ))}
      </Layer>
      <Layer depth={0.58}>
        {palm(-120, 1580, 760, 0)}
        {palm(1010, 1580, 700, 1)}
        {/* bahay kubo */}
        {[640, 760, 900].map((x) => <rect key={x} x={x} y={1330} width={20} height={250} fill={M.woodDark} {...ink} strokeWidth={4} />)}
        <rect x={610} y={1140} width={330} height={210} fill="#c9a66a" {...ink} />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={610 + i * 55} y1={1140} x2={610 + i * 55} y2={1350} stroke={M.wood} strokeWidth={3} />)}
        <rect x={690} y={1190} width={90} height={100} fill="#3a2618" {...ink} />
        <path d="M560,1150 L775,950 L990,1150Z" fill="#b08a4a" {...ink} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={590 + i * 46} y1={1150} x2={775} y2={955} stroke="#8a6a36" strokeWidth={3} />)}
        <path d="M800,1350 l60,230 M840,1350 l60,230" stroke={M.woodDark} strokeWidth={9} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={812 + i * 15} y1={1396 + i * 56} x2={852 + i * 15} y2={1396 + i * 56} stroke={M.woodDark} strokeWidth={8} />)}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#9cc25e" />
        <path d="M-500,2400 L330,1560 L760,1560 L1600,2400Z" fill="#d9b784" />
        <path d="M330,1560 L-500,2400 M760,1560 L1600,2400" stroke="#b9945e" strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, i) => {
          const x = -460 + random(`gx${i}`) * 2000;
          const y = 1580 + random(`gy${i}`) * 300;
          return <path key={i} d={`M${x},${y} l-10,-34 M${x},${y} l4,-42 M${x},${y} l16,-30`} stroke={M.greenDark} strokeWidth={5} strokeLinecap="round" />;
        })}
        {children}
      </Layer>
      <Layer depth={1.6} blur={8} dim={0.32}>
        {[0, 1, 2].map((i) => <path key={i} d={`M-220,${1780 + i * 90} q240,${-110 - i * 24} 420,${-10 + i * 34} q-210,${60} -420,${80}Z`} fill="#2f6a34" transform={`rotate(${Math.sin(frame / 26 + i) * 3} -220 1860)`} />)}
        {[0, 1].map((i) => <path key={i} d={`M1260,${260 + i * 130} q-300,${40} -520,${240 + i * 60} q280,-20 520,${-150}Z`} fill="#2f6a34" transform={`rotate(${Math.sin(frame / 30 + i) * 2.5} 1260 300)`} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={16} rise={0.35} color="#fff1c4" seed="brd" /></Layer>
    </>
  );
};

/** Town corner by day (makasaysayan palette, present day): low concrete houses with tin roofs, a sari-sari store on
 * the left, a lotto outlet booth on the right, an electric post, asphalt road. `sign` = the booth's sign text. */
export const Kanto: React.FC<SetProps & { sign?: string }> = ({ children, front, sign = "LOTTO" }) => {
  const frame = useCurrentFrame();
  const houses: [number, number, number, string][] = [[-480, 300, 360, "#f2d7c2"], [-150, 260, 300, "#d9e6c9"], [140, 320, 400, M.cream], [490, 280, 330, "#cfe0ea"], [800, 340, 380, "#f2d7c2"], [1170, 300, 320, "#d9e6c9"]];
  return (
    <>
      <defs>
        <linearGradient id="ktSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={M.skyTop} /><stop offset="0.8" stopColor={M.skyLow} /></linearGradient>
        <radialGradient id="ktSun"><stop offset="0" stopColor="#fffbe0" stopOpacity={0.9} /><stop offset="1" stopColor="#fffbe0" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#ktSky)" />
        <circle cx={260} cy={480} r={380} fill="url(#ktSun)" />
        <circle cx={260} cy={480} r={78} fill="#fff7cf" />
      </Layer>
      <Layer depth={0.08}><Clouds y={440} n={5} speed={0.24} seed="kt" /></Layer>
      <Layer depth={0.16} dim={0.04}>
        <path d="M-500,1340 Q-100,1120 300,1260 T900,1200 T1600,1240 L1600,1700 L-500,1700Z" fill={M.hill} />
      </Layer>
      <Layer depth={0.34}>
        {houses.map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x} y={1540 - h} width={w} height={h} fill={c} {...ink} />
            <path d={`M${x - 24},${1540 - h} h${w + 48} l-30,-70 h-${w - 12}Z`} fill={i % 2 ? M.stoneDark : M.roofDark} {...ink} />
            {Array.from({ length: Math.floor(w / 110) }).map((_, k) => <rect key={k} x={x + 30 + k * 110} y={1540 - h + 90} width={60} height={80} rx={6} fill="#7fb6d6" {...ink} strokeWidth={3.5} />)}
            {i % 3 === 0 ? <rect x={x + w - 90} y={1540 - h - 150} width={60} height={80} rx={10} fill="#8fa9c2" {...ink} strokeWidth={4} /> : null}
          </g>
        ))}
      </Layer>
      <Layer depth={0.36}><LightRays x={300} opacity={0.11} /></Layer>
      <Layer depth={0.62}>
        {/* sari-sari store, left */}
        <rect x={-320} y={1040} width={480} height={520} fill={M.cream} {...ink} />
        <rect x={-320} y={1040} width={480} height={26} fill={M.stoneDark} {...ink} strokeWidth={4} />
        <rect x={-200} y={1180} width={300} height={200} fill="#4a382a" {...ink} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-200 + i * 60} y1={1180} x2={-200 + i * 60} y2={1380} stroke="#c9a66a" strokeWidth={4} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={-180 + i * 90} y={1210 + (i % 2) * 70} width={50} height={60} rx={6} fill={["#b3352b", "#2f8f5a", "#ffd23f"][i]} {...ink} strokeWidth={3} />)}
        <path d="M-340,1130 h520 l-30,80 h-460Z" fill={M.roof} {...ink} />
        <text x={-60} y={1185} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#fff3d6">SARI-SARI</text>
        {/* electric post with wires */}
        <rect x={548} y={760} width={22} height={800} fill="#6b5a44" {...ink} strokeWidth={4} />
        <rect x={470} y={790} width={180} height={16} fill="#6b5a44" {...ink} strokeWidth={4} />
        <path d="M480,806 Q0,900 -500,880 M640,806 Q1100,900 1600,880 M480,806 Q0,960 -500,930 M640,806 Q1100,960 1600,930" stroke="#2a2018" strokeWidth={4} fill="none" />
        {/* lotto outlet booth, right */}
        <rect x={760} y={1080} width={440} height={480} fill="#2f4f7f" {...ink} />
        <rect x={790} y={1220} width={240} height={200} fill="#8fd0ee" {...ink} />
        <path d="M910,1220 v200 M790,1320 h240" stroke={INK} strokeWidth={4} />
        <rect x={1060} y={1250} width={110} height={310} fill="#1f3355" {...ink} />
        <rect x={780} y={1100} width={400} height={96} rx={12} fill="#f2c12e" {...ink} />
        <text x={980} y={1168} textAnchor="middle" fontFamily={FONT.title} fontSize={70} fill={INK} letterSpacing={6}>{sign}</text>
        <path d="M740,1210 h480 l-30,70 h-420Z" fill="#b3352b" {...ink} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${760 + i * 80},1210 l-10,70 h40 l10,-70Z`} fill="#fff3d6" opacity={0.85} />)}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={900} fill="#8d8a80" />
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={60} fill="#d8cfb8" {...ink} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-480 + i * 220} y={1860} width={120} height={18} rx={6} fill="#fff3d6" opacity={0.7} />)}
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-440 + i * 270},${1700 + (i % 3) * 50} q30,-10 60,0`} stroke="#6f6c63" strokeWidth={4} fill="none" opacity={0.6} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.3}>
        {/* tricycle, bottom left */}
        <g transform="translate(-40,1860)">
          <circle r={150} cx={0} cy={0} fill="none" stroke="#3a2618" strokeWidth={30} />
          <circle r={110} cx={330} cy={20} fill="none" stroke="#3a2618" strokeWidth={26} />
          <path d="M-60,-150 h420 l-20,-220 h-360Z" fill="#b3352b" />
          <rect x={60} y={-330} width={240} height={30} rx={10} fill="#3a2618" />
        </g>
        {[0, 1, 2].map((i) => <path key={i} d={`M1180,${100 + i * 50} q-260,${70 + i * 50} -480,${240 + i * 80} q230,-30 480,${-140 - i * 30}Z`} fill={M.greenDark} transform={`rotate(${Math.sin(frame / 30 + i) * 2.5} 1180 160)`} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={14} rise={0.3} seed="ktd" /></Layer>
    </>
  );
};

// ======================================================================================= POP
const P = { sky1: "#3fb9f5", sky2: "#bdf0ff", red: "#ff5d5d", yellow: "#ffd23f", teal: "#27c9b8", violet: "#9b5de5", pink: "#ff8ad0", orange: "#ff9f1c", white: "#fffaf0", road: "#3c3a52", walk: "#f4e3c1" };

const Halftone: React.FC<{ x: number; y: number; w: number; h: number; color?: string; gap?: number }> = ({ x, y, w, h, color = "#ffffff", gap = 46 }) => (
  <g opacity={0.35}>
    {Array.from({ length: Math.ceil(h / gap) }).map((_, r) => Array.from({ length: Math.ceil(w / gap) }).map((__, c) => {
      const t = r / Math.ceil(h / gap);
      return <circle key={`${r}-${c}`} cx={x + c * gap + (r % 2) * (gap / 2)} cy={y + r * gap} r={3 + 11 * t} fill={color} />;
    }))}
  </g>
);

const PopShop: React.FC<{ x: number; w: number; h: number; base: number; color: string; awning: string; sign: string }> = ({ x, w, h, base, color, awning, sign }) => (
  <g>
    <rect x={x} y={base - h} width={w} height={h} fill={color} {...ink} strokeWidth={6} />
    {[0.16, 0.58].map((p) => <rect key={p} x={x + w * p} y={base - h + 60} width={w * 0.26} height={h * 0.22} rx={10} fill="#bdf0ff" {...ink} />)}
    <rect x={x + w * 0.1} y={base - h * 0.5} width={w * 0.8} height={h * 0.3} rx={8} fill="#2a2540" {...ink} />
    <rect x={x + 14} y={base - h * 0.5 - 92} width={w - 28} height={70} rx={12} fill={P.white} {...ink} />
    <text x={x + w / 2} y={base - h * 0.5 - 42} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(52, (w - 40) / (sign.length * 0.5))} fill={INK}>{sign}</text>
    <path d={`M${x - 16},${base - h * 0.5 - 12} h${w + 32} l-24,62 h-${w - 16}Z`} fill={awning} {...ink} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${x + 20 + (i * (w - 20)) / 5},${base - h * 0.5 - 12} l-10,62 h${(w - 20) / 10} l10,-62Z`} fill={P.white} opacity={0.85} />)}
  </g>
);

/** Bright daytime street: sunburst sky, pastel skyline, three colourful shops, striped road. */
export const PopKalye: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs><linearGradient id="ppSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={P.sky1} /><stop offset="0.8" stopColor={P.sky2} /></linearGradient></defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#ppSky)" />
        <g transform={`translate(540,900) rotate(${frame * 0.12})`} opacity={0.2}>
          {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0,0 L${Math.cos((i / 14) * Math.PI * 2 - 0.1) * 1800},${Math.sin((i / 14) * Math.PI * 2 - 0.1) * 1800} L${Math.cos((i / 14) * Math.PI * 2 + 0.1) * 1800},${Math.sin((i / 14) * Math.PI * 2 + 0.1) * 1800}Z`} fill="#fff" />)}
        </g>
        <Halftone x={-400} y={620} w={1900} h={760} />
      </Layer>
      <Layer depth={0.08}><Clouds y={430} n={5} speed={0.35} seed="pp" /></Layer>
      <Layer depth={0.26}>
        {[[-380, 300, 560, "#8ed8ff"], [-60, 240, 720, "#a9e4ff"], [220, 200, 480, "#8ed8ff"], [460, 280, 660, "#a9e4ff"], [780, 230, 540, "#8ed8ff"], [1040, 300, 700, "#a9e4ff"]].map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x as number} y={1500 - (h as number)} width={w as number} height={h as number} fill={c as string} />
            {Array.from({ length: Math.floor((h as number) / 90) }).map((_, r) => [0.2, 0.6].map((p) => <rect key={`${r}${p}`} x={(x as number) + (w as number) * p} y={1500 - (h as number) + 40 + r * 90} width={(w as number) * 0.2} height={44} fill="#e9faff" opacity={0.8} />))}
          </g>
        ))}
      </Layer>
      <Layer depth={0.6}>
        <PopShop x={-300} w={400} h={640} base={1560} color={P.red} awning={P.yellow} sign="KARINDERYA" />
        <PopShop x={130} w={360} h={560} base={1560} color={P.teal} awning={P.pink} sign="SARI-SARI" />
        <PopShop x={520} w={380} h={680} base={1560} color={P.violet} awning={P.orange} sign="LOAD DITO" />
        <PopShop x={930} w={420} h={600} base={1560} color={P.yellow} awning={P.red} sign="BARBERO" />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={70} fill={P.walk} stroke={INK} strokeWidth={5} />
        <rect x={WIDE.x} y={1610} width={WIDE.w} height={900} fill={P.road} />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-460 + i * 240} y={1800} width={130} height={22} rx={8} fill={P.yellow} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.12}>
        <g transform="translate(-30,1900)">
          <path d="M-120,0 h240 l-30,-150 h-180Z" fill={P.orange} stroke={INK} strokeWidth={7} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M0,-150 q${-150 + i * 100},${-260} ${-220 + i * 150},${-420 + Math.sin(frame / 20 + i) * 14}`} stroke="#1f9d55" strokeWidth={46} fill="none" strokeLinecap="round" />)}
        </g>
        {front}
      </Layer>
    </>
  );
};

/** Bright room: two-tone wall with a pattern, window, shelf, sofa and plant. */
export const PopKwarto: React.FC<SetProps & { wall?: string }> = ({ children, front, wall = P.teal }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={wall} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill="#ffe9c9" />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
        <Halftone x={-400} y={200} w={1900} h={900} color="#ffffff" gap={64} />
      </Layer>
      <Layer depth={0.4}>
        <rect x={610} y={520} width={380} height={460} rx={22} fill="#bdf0ff" {...ink} strokeWidth={8} />
        <path d="M800,520 v460 M610,750 h380" stroke={INK} strokeWidth={7} />
        <circle cx={880} cy={640} r={52} fill={P.yellow} />
        <rect x={60} y={620} width={400} height={26} rx={10} fill={P.white} {...ink} />
        {[[90, 150, P.red], [150, 110, P.yellow], [210, 170, P.violet], [270, 130, P.pink], [360, 90, P.orange]].map(([x, h, c]) => <rect key={x as number} x={x as number} y={620 - (h as number)} width={48} height={h as number} rx={6} fill={c as string} {...ink} />)}
        <rect x={120} y={800} width={260} height={320} rx={12} fill={P.yellow} {...ink} transform="rotate(-4 250 960)" />
        <text x={250} y={990} textAnchor="middle" fontFamily={FONT.title} fontSize={120} fill={INK} transform="rotate(-4 250 960)">WOW</text>
      </Layer>
      <Layer depth={0.72}>
        <rect x={560} y={1250} width={520} height={250} rx={60} fill={P.red} {...ink} strokeWidth={7} />
        <rect x={520} y={1330} width={120} height={230} rx={50} fill={P.red} {...ink} strokeWidth={7} />
        <rect x={1000} y={1330} width={120} height={230} rx={50} fill={P.red} {...ink} strokeWidth={7} />
        <rect x={620} y={1400} width={400} height={130} rx={40} fill="#ff8a8a" {...ink} strokeWidth={7} />
        <path d="M-60,1560 h200 l-26,-170 h-148Z" fill={P.orange} {...ink} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M40,1390 q${-180 + i * 90},${-200} ${-230 + i * 115},${-380 + Math.sin(frame / 22 + i) * 12}`} stroke="#1f9d55" strokeWidth={36} fill="none" strokeLinecap="round" />)}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#f6c98a" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-460 + i * 160} y1={1560} x2={-700 + i * 200} y2={2400} stroke="#d9a866" strokeWidth={5} />)}
        <ellipse cx={540} cy={1700} rx={480} ry={86} fill={P.violet} opacity={0.85} stroke={INK} strokeWidth={6} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.15}>
        <path d="M1200,2000 q-120,-520 -40,-900" stroke="#2a2540" strokeWidth={30} fill="none" />
        <path d="M1040,1100 q120,-190 300,-40 l-40,170 h-220Z" fill={P.yellow} stroke={INK} strokeWidth={8} />
        {front}
      </Layer>
    </>
  );
};

/** A plate of food on the kusina table (origin = plate centre). `small` = the tiny "bisita" plate. */
export const Plato: React.FC<{ small?: boolean; food?: boolean }> = ({ small, food = true }) => {
  const k = small ? 0.42 : 1;
  return (
    <g transform={`scale(${k})`}>
      <ellipse rx={96} ry={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      <ellipse rx={66} ry={19} fill="none" stroke="#c9c4b4" strokeWidth={3} />
      {food ? (
        <g>
          <ellipse cx={-18} cy={-16} rx={44} ry={20} fill="#fff3d6" stroke={INK} strokeWidth={4} />
          <ellipse cx={34} cy={-12} rx={30} ry={16} fill="#b5542b" stroke={INK} strokeWidth={4} />
          <path d="M-40,-30 q10,-26 30,-20 M-10,-34 q12,-20 26,-16" stroke="#7fbf4a" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

/**
 * Bright Pinoy dining room: orange wall with halftone, window with curtains, wall clock, the framed "Huling Hapunan"
 * picture, a rice cooker on a cabinet, and a long table with a checkered cloth on the subject plane.
 * `behind` is drawn behind the table (people sitting at it); `children` in front of it.
 */
export const PopKusina: React.FC<SetProps & { behind?: React.ReactNode; plates?: [number, number][]; wall?: string; plant?: boolean }> = ({ children, front, behind, plates = [[540, 1396], [780, 1396]], wall = P.orange, plant = true }) => {
  const frame = useCurrentFrame();
  const TABLE = { x: 420, w: 480, y: 1400 };
  return (
    <>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={wall} />
        <Halftone x={-400} y={160} w={1900} h={900} color="#ffffff" gap={64} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill="#ffe9c9" />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
      </Layer>
      <Layer depth={0.4}>
        {/* window with curtains */}
        <rect x={120} y={520} width={360} height={420} rx={18} fill="#bdf0ff" {...ink} strokeWidth={8} />
        <path d="M300,520 v420 M120,730 h360" stroke={INK} strokeWidth={7} />
        <path d={`M110,500 q${40 + Math.sin(frame / 30) * 6},220 20,440 h-20 v-440Z`} fill={P.pink} {...ink} />
        <path d={`M490,500 q${-40 - Math.sin(frame / 30) * 6},220 -20,440 h20 v-440Z`} fill={P.pink} {...ink} />
        {/* the framed last supper */}
        <rect x={600} y={560} width={400} height={250} rx={8} fill="#5a3a26" {...ink} strokeWidth={8} />
        <rect x={622} y={582} width={356} height={206} fill="#fde9b8" />
        <rect x={660} y={700} width={280} height={30} fill="#fffaf0" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={690 + i * 37} cy={672} r={13} fill="#fbf8ee" stroke={INK} strokeWidth={3} />)}
        <circle cx={800} cy={660} r={26} fill="#ffd23f" opacity={0.7} />
        {/* wall clock */}
        <circle cx={880} cy={430} r={70} fill="#fffaf0" {...ink} strokeWidth={7} />
        <path d={`M880,430 l0,-46 M880,430 l${Math.sin(frame / 15) * 30},${-Math.cos(frame / 15) * 30}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </Layer>
      <Layer depth={0.72}>
        {/* cabinet with a rice cooker, right */}
        <rect x={1000} y={1240} width={300} height={330} rx={10} fill={P.teal} {...ink} strokeWidth={7} />
        <rect x={1030} y={1300} width={110} height={120} rx={8} fill="#1f9d8e" {...ink} />
        <rect x={1160} y={1300} width={110} height={120} rx={8} fill="#1f9d8e" {...ink} />
        <rect x={1050} y={1130} width={180} height={120} rx={26} fill="#fffaf0" {...ink} strokeWidth={6} />
        <rect x={1040} y={1110} width={200} height={34} rx={14} fill={P.red} {...ink} strokeWidth={5} />
        <circle cx={1140} cy={1210} r={8} fill={P.red} />
        {[0, 1].map((i) => <path key={i} d={`M${1110 + i * 60},${1100 - ((frame * 2 + i * 20) % 60)} q10,-20 0,-40`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.6 - ((frame * 2 + i * 20) % 60) / 100} strokeLinecap="round" />)}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#f6c98a" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-460 + i * 160} y1={1560} x2={-700 + i * 200} y2={2400} stroke="#d9a866" strokeWidth={5} />)}
        {/* chairs behind the table */}
        {[540, 780].map((x) => (
          <g key={x}>
            <rect x={x - 70} y={1210} width={140} height={200} rx={18} fill={P.violet} {...ink} strokeWidth={6} />
            <rect x={x - 50} y={1250} width={100} height={120} rx={12} fill="#b48ae8" />
          </g>
        ))}
        {behind}
        {/* the table */}
        <rect x={TABLE.x + 30} y={TABLE.y + 30} width={26} height={FLOOR - TABLE.y - 30} fill="#5a3a26" {...ink} strokeWidth={5} />
        <rect x={TABLE.x + TABLE.w - 56} y={TABLE.y + 30} width={26} height={FLOOR - TABLE.y - 30} fill="#5a3a26" {...ink} strokeWidth={5} />
        <rect x={TABLE.x - 20} y={TABLE.y} width={TABLE.w + 40} height={34} rx={6} fill={P.red} {...ink} strokeWidth={6} />
        <path d={`M${TABLE.x - 20},${TABLE.y + 34} h${TABLE.w + 40} l-30,70 h-${TABLE.w - 20}Z`} fill="#fffaf0" {...ink} strokeWidth={5} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={TABLE.x + 10 + i * 62} y={TABLE.y + 34} width={30} height={70} fill={P.red} opacity={0.35} />)}
        {plates.map(([px, py], i) => <g key={i} transform={`translate(${px},${py})`}><Plato /></g>)}
        {/* the kaldero in the middle */}
        <g transform={`translate(${TABLE.x + TABLE.w / 2 + 120},${TABLE.y - 10})`}>
          <path d="M-70,0 h140 l-12,-80 h-116Z" fill="#c9ced3" {...ink} strokeWidth={5} />
          <ellipse rx={76} ry={16} cy={-80} fill="#9aa3ab" {...ink} strokeWidth={5} />
          <rect x={-10} y={-104} width={20} height={18} rx={5} fill={INK} />
          {[0, 1].map((i) => <path key={i} d={`M${-20 + i * 40},${-110 - ((frame * 1.5 + i * 25) % 50)} q8,-16 0,-32`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.55 - ((frame * 1.5 + i * 25) % 50) / 100} strokeLinecap="round" />)}
        </g>
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.15}>
        {plant ? (
          <>
            <path d="M-60,2000 q-40,-520 60,-900" stroke="#2a2540" strokeWidth={30} fill="none" />
            <path d="M-160,1100 q120,-190 300,-40 l-40,170 h-220Z" fill={P.yellow} stroke={INK} strokeWidth={8} />
          </>
        ) : null}
        {front}
      </Layer>
    </>
  );
};

// ======================================================================================= MAKASAYSAYAN (interior)
/**
 * Session hall by day (makasaysayan palette): cream walls with tall arched windows, wood wainscot, two stone
 * columns, a gold seal and a flag, a low wooden dais behind the subject plane, red carpet on the floor.
 * `dais` = false removes the dais (a plain hall).
 */
export const Bulwagan: React.FC<SetProps & { dais?: boolean }> = ({ children, front, dais = true }) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 8) * 8;
  return (
    <>
      <Layer depth={0.12}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={M.cream} />
        {[-300, 60, 420, 780, 1140].map((x) => (
          <g key={x}>
            <path d={`M${x},1120 v-480 a110,110 0 0 1 220,0 v480Z`} fill="#8fd0ee" {...ink} />
            <path d={`M${x + 110},640 v480 M${x},880 h220`} stroke={M.woodDark} strokeWidth={5} />
            <path d={`M${x + 30},1120 v-420 a80,80 0 0 1 80,-70`} stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.45} strokeLinecap="round" />
          </g>
        ))}
        <rect x={WIDE.x} y={1120} width={WIDE.w} height={700} fill={M.wood} />
        <rect x={WIDE.x} y={1120} width={WIDE.w} height={26} fill={M.woodDark} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-480 + i * 180} y={1180} width={120} height={300} rx={6} fill={M.woodDark} opacity={0.35} />)}
      </Layer>
      <Layer depth={0.2}><LightRays x={720} opacity={0.14} n={4} spread={220} /></Layer>
      <Layer depth={0.38}>
        {[90, 990].map((x) => (
          <g key={x}>
            <rect x={x - 45} y={330} width={90} height={1260} fill={M.stone} {...ink} />
            <rect x={x - 66} y={300} width={132} height={46} fill={M.stoneDark} {...ink} />
            <line x1={x - 14} y1={360} x2={x - 14} y2={1560} stroke={M.stoneDark} strokeWidth={4} />
            <line x1={x + 16} y1={360} x2={x + 16} y2={1560} stroke={M.stoneDark} strokeWidth={4} />
          </g>
        ))}
        {/* seal */}
        <circle cx={540} cy={520} r={150} fill="#c9a23a" {...ink} strokeWidth={6} />
        <circle cx={540} cy={520} r={108} fill="#2f4f7f" {...ink} strokeWidth={4} />
        <path d="M540,430 l22,66 h70 l-56,42 l22,66 l-58,-40 l-58,40 l22,-66 l-56,-42 h70Z" fill="#ffe9a8" {...ink} strokeWidth={3} />
        {/* flag */}
        <rect x={874} y={640} width={14} height={940} fill={M.woodDark} {...ink} strokeWidth={3} />
        <circle cx={881} cy={632} r={16} fill="#c9a23a" {...ink} strokeWidth={3} />
        <g transform="translate(888,660)">
          <path d={`M0,0 h230 q${wave},40 0,80 h-230Z`} fill="#2f4f7f" {...ink} strokeWidth={3} />
          <path d={`M0,80 h230 q${-wave},40 0,80 h-230Z`} fill="#b3352b" {...ink} strokeWidth={3} />
          <path d="M0,0 L120,80 L0,160Z" fill="#fbf8ee" {...ink} strokeWidth={3} />
          <circle cx={40} cy={80} r={14} fill="#c9a23a" />
        </g>
      </Layer>
      <Layer depth={0.62}>
        {dais ? (
          <g>
            <rect x={200} y={1340} width={680} height={240} rx={8} fill={M.wood} {...ink} />
            <rect x={180} y={1320} width={720} height={40} rx={6} fill={M.woodDark} {...ink} />
            {[240, 420, 600, 780].map((x) => <rect key={x} x={x} y={1400} width={100} height={130} rx={6} fill={M.woodDark} opacity={0.5} />)}
          </g>
        ) : null}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill={M.stone} />
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={14} fill={M.stoneDark} />
        {Array.from({ length: 6 }).map((_, r) => <line key={r} x1={WIDE.x} y1={1640 + r * 90} x2={WIDE.x + WIDE.w} y2={1640 + r * 90} stroke={M.stoneDark} strokeWidth={3} opacity={0.6} />)}
        <path d="M250,1574 L830,1574 L1120,2460 L-40,2460Z" fill="#9c2f2a" {...ink} strokeWidth={4} />
        <path d="M290,1574 L790,1574 L1060,2460 L20,2460Z" fill="none" stroke="#c9a23a" strokeWidth={6} opacity={0.7} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.25}>
        <rect x={-260} y={1720} width={480} height={420} rx={34} fill={M.woodDark} />
        <rect x={860} y={1720} width={480} height={420} rx={34} fill={M.woodDark} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={14} rise={0.25} seed="bw" /></Layer>
    </>
  );
};

// ======================================================================================= POP (gabi)
/** Night palette for the pop style: the same saturated colours under a violet sky. */
const N = { sky1: "#1d1b4b", sky2: "#4a3f9a", wallPink: "#ffb3c7", lit: "#ffe08a", concrete: "#d9d2ea", concreteDark: "#b9b0d4", road: "#2e2c44", curb: "#cfc8e4", wood: "#8a4b2a", dark: "#2a2540" };

/** Violet night sky with stars and a moon, drawn in the far layer. `id` must match a gradient in the set's <defs>. */
const NightSky: React.FC<{ id: string; moon?: [number, number]; seed?: string }> = ({ id, moon = [820, 430], seed = "ns" }) => {
  const frame = useCurrentFrame();
  return (
    <Layer depth={0.03}>
      <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={`url(#${id})`} />
      {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={-480 + random(`${seed}x${i}`) * 2040} cy={-200 + random(`${seed}y${i}`) * 1100} r={2 + random(`${seed}r${i}`) * 4} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 20 + i))} />)}
      <circle cx={moon[0]} cy={moon[1]} r={74} fill="#fff6cf" />
      <circle cx={moon[0] - 30} cy={moon[1] - 18} r={14} fill="#e9e0b8" opacity={0.6} />
      <circle cx={moon[0] + 26} cy={moon[1] + 30} r={9} fill="#e9e0b8" opacity={0.6} />
      <Halftone x={-400} y={620} w={1900} h={760} color="#8a7fd0" />
    </Layer>
  );
};

/** Row of neighbouring houses at night: dark silhouettes, lit windows, a water tank, two palms. Base at y = 1500. */
const Kapitbahay: React.FC<{ seed?: string }> = ({ seed = "kb" }) => {
  const frame = useCurrentFrame();
  const houses: [number, number, number][] = [[-480, 300, 360], [-150, 260, 300], [140, 320, 400], [490, 280, 330], [800, 340, 380], [1170, 300, 320], [1500, 260, 350]];
  return (
    <g>
      {houses.map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={1500 - h} width={w} height={h} fill={i % 2 ? "#3a3570" : "#2d2a5c"} />
          <path d={`M${x - 20},${1500 - h} h${w + 40} l-26,-60 h-${w - 12}Z`} fill="#242150" />
          {Array.from({ length: Math.floor(w / 110) }).map((_, k) => <rect key={k} x={x + 30 + k * 110} y={1500 - h + 90} width={56} height={70} rx={6} fill={N.lit} opacity={0.25 + 0.65 * random(`${seed}w${i}${k}`)} />)}
          {i % 3 === 0 ? <rect x={x + w - 90} y={1500 - h - 140} width={60} height={80} rx={10} fill="#3a3570" /> : null}
        </g>
      ))}
      {[260, 1080].map((x, k) => (
        <g key={x}>
          <path d={`M${x},1500 q${k ? -30 : 30},-300 ${k ? 10 : -10},-560`} stroke="#242150" strokeWidth={22} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = -Math.PI * 0.95 + (i / 4) * Math.PI * 0.9 + Math.sin(frame / 28 + i) * 0.04;
            return <path key={i} d={`M${x + (k ? 10 : -10)},940 q${Math.cos(a) * 100},${Math.sin(a) * 100 - 30} ${Math.cos(a) * 210},${Math.sin(a) * 140 + 40}`} stroke="#242150" strokeWidth={22} fill="none" strokeLinecap="round" />;
          })}
        </g>
      ))}
    </g>
  );
};

/** Bungalow facade seen from the street, base line at y = 0 and the door centred on x = 0: pink walls, red tin roof,
 * two lit windows, the front door open with warm light spilling out, a porch lamp, a parol under the eave, pots. */
const Bahay: React.FC<{ parol?: boolean }> = ({ parol = true }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect x={-420} y={-700} width={840} height={700} fill={N.wallPink} {...ink} strokeWidth={6} />
      <rect x={-420} y={-700} width={840} height={700} fill="url(#ppNightShade)" opacity={0.35} />
      <path d="M-490,-700 L0,-930 L490,-700Z" fill={P.red} {...ink} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-440 + i * 110} y1={-700} x2={-40 + i * 10} y2={-912} stroke="#b33f3f" strokeWidth={4} />)}
      {[-360, 160].map((x) => (
        <g key={x}>
          <rect x={x} y={-600} width={200} height={200} rx={10} fill={N.lit} {...ink} strokeWidth={6} />
          <path d={`M${x + 100},-600 v200 M${x},-500 h200`} stroke={INK} strokeWidth={5} />
          <path d={`M${x - 10},-610 q30,100 10,220 h-20 v-220Z`} fill={P.teal} {...ink} strokeWidth={4} />
          <path d={`M${x + 210},-610 q-30,100 -10,220 h20 v-220Z`} fill={P.teal} {...ink} strokeWidth={4} />
        </g>
      ))}
      {/* open front door: lit hallway and the leaf swung out */}
      <rect x={-90} y={-390} width={180} height={390} fill="#ffd98a" {...ink} strokeWidth={6} />
      <rect x={-70} y={-370} width={140} height={370} fill="#fff1bd" />
      <path d="M90,-390 L170,-430 L170,30 L90,0Z" fill={N.wood} {...ink} strokeWidth={5} />
      <circle cx={150} cy={-200} r={9} fill={P.yellow} {...ink} strokeWidth={3} />
      {/* porch lamp */}
      <path d="M-30,-460 h60 l-10,-40 h-40Z" fill={N.dark} {...ink} strokeWidth={4} />
      <circle cx={0} cy={-440} r={22} fill="#fff6cf" />
      <circle cx={0} cy={-430} r={360} fill="url(#ppGlow)" />
      {/* parol under the eave, swinging a little */}
      {parol ? (
        <g transform={`translate(-290,-700) rotate(${Math.sin(frame / 22) * 4})`}>
          <line x1={0} y1={0} x2={0} y2={40} stroke={INK} strokeWidth={4} />
          <g transform="translate(0,110)">
            <path d="M0,-70 L20,-22 L68,-22 L30,8 L44,56 L0,28 L-44,56 L-30,8 L-68,-22 L-20,-22Z" fill={P.yellow} stroke={P.red} strokeWidth={8} strokeLinejoin="round" />
            <circle r={18} fill="#fff6cf" />
            {[-16, 16].map((dx) => <path key={dx} d={`M${dx},56 q${dx * 0.4},50 ${dx * 0.2},100`} stroke={P.red} strokeWidth={6} fill="none" strokeLinecap="round" />)}
          </g>
        </g>
      ) : null}
      {/* pots and a doormat */}
      {[-200, 200].map((x) => (
        <g key={x}>
          <path d={`M${x - 50},0 h100 l-14,-90 h-72Z`} fill={P.orange} {...ink} strokeWidth={5} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${x},-90 q${-60 + i * 60},${-90} ${-90 + i * 90},${-150 + Math.sin(frame / 24 + i) * 6}`} stroke="#1f9d55" strokeWidth={22} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      <rect x={-80} y={-16} width={160} height={16} rx={4} fill={P.red} {...ink} strokeWidth={3} />
    </g>
  );
};

/** Low concrete fence with grill on top and the gate opening centred on x = 0 (160 px each side), base at y = 0.
 * The gate leaf is swung open toward the street on the right. `plate` = the house number on the post. */
const Bakod: React.FC<{ plate?: string }> = ({ plate = "26" }) => (
  <g>
    {[[-1300, 1100], [200, 1500]].map(([x, w]) => (
      <g key={x}>
        <rect x={x} y={-200} width={w} height={200} fill={N.concrete} {...ink} strokeWidth={5} />
        <rect x={x} y={-200} width={w} height={22} fill={N.concreteDark} />
        {Array.from({ length: Math.floor(w / 50) }).map((_, i) => <line key={i} x1={x + 25 + i * 50} y1={-330} x2={x + 25 + i * 50} y2={-200} stroke={P.teal} strokeWidth={8} />)}
        <rect x={x} y={-338} width={w} height={12} rx={4} fill="#1f7f76" />
      </g>
    ))}
    {[-200, 170].map((x) => (
      <g key={x}>
        <rect x={x} y={-400} width={60} height={400} fill={P.teal} {...ink} strokeWidth={5} />
        <rect x={x - 10} y={-420} width={80} height={30} rx={6} fill="#1f7f76" {...ink} strokeWidth={4} />
      </g>
    ))}
    <rect x={176} y={-300} width={48} height={48} rx={6} fill={P.yellow} {...ink} strokeWidth={3} />
    <text x={200} y={-265} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={INK}>{plate}</text>
    {/* open gate leaf */}
    <path d="M230,-380 L520,-440 L520,-30 L230,0Z" fill="none" stroke={P.teal} strokeWidth={12} strokeLinejoin="round" />
    {Array.from({ length: 7 }).map((_, i) => { const t = (i + 1) / 8; const x = 230 + 290 * t; return <line key={i} x1={x} y1={-380 - 60 * t} x2={x} y2={-30 * t} stroke={P.teal} strokeWidth={8} />; })}
    <path d="M230,-200 L520,-240" stroke="#1f7f76" strokeWidth={10} />
  </g>
);

const PopNightDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={N.sky1} /><stop offset="0.8" stopColor={N.sky2} /></linearGradient>
    <radialGradient id="ppGlow"><stop offset="0" stopColor="#fff6cf" stopOpacity={0.75} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0} /></radialGradient>
    <linearGradient id="ppNightShade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2a2540" /><stop offset="1" stopColor="#2a2540" stopOpacity={0} /></linearGradient>
  </defs>
);

/**
 * In front of the house at night: the lit bungalow behind a low fence, the gate open, the family saying goodbye on
 * the sidewalk (subject plane). `inside` is drawn in the yard between the fence and the door (someone at the door).
 */
export const PopBakuran: React.FC<SetProps & { inside?: React.ReactNode }> = ({ children, front, inside }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <PopNightDefs id="bkSky" />
      <NightSky id="bkSky" seed="bks" />
      <Layer depth={0.26}><Kapitbahay seed="bkk" /></Layer>
      <Layer depth={0.55}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={300} fill="#8f87a8" />
        <g transform="translate(540,1560)"><Bahay /></g>
        {inside}
      </Layer>
      <Layer depth={0.8}>
        <g transform="translate(540,1600)"><Bakod /></g>
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1600} width={WIDE.w} height={130} fill={N.curb} stroke={INK} strokeWidth={5} />
        <rect x={WIDE.x} y={1730} width={WIDE.w} height={800} fill={N.road} />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-460 + i * 240} y={1900} width={130} height={22} rx={8} fill={P.yellow} opacity={0.8} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.3}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-300,${2000 - i * 40} q${120 + i * 30},${-220 - i * 30} ${260 + i * 50},${-300 + Math.sin(frame / 20 + i) * 14}`} stroke="#1f9d55" strokeWidth={42} fill="none" strokeLinecap="round" />)}
        <path d="M-200,120 Q540,300 1280,120" stroke={N.dark} strokeWidth={6} fill="none" />
        {Array.from({ length: 14 }).map((_, i) => { const t = (i + 0.5) / 14; const x = -200 + 1480 * t; const y = 120 + 180 * Math.sin(Math.PI * t); return <circle key={i} cx={x} cy={y + 20} r={18} fill={[P.red, P.yellow, P.teal, P.pink][i % 4]} opacity={0.7 + 0.3 * Math.sin(frame / 6 + i)} />; })}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.2} color="#fff1c4" seed="bkd" /></Layer>
    </>
  );
};

/** Geometry of `Tricycle` relative to its origin (x, floor): where the driver and the sidecar passengers sit. */
export const TRIKE = { driverHip: [-130, -330] as [number, number], bar: [90, -395] as [number, number], footrest: -150, seatHip: -210, seatA: -150, seatB: -10 };

/**
 * Pinoy tricycle, side view, facing right, origin at (x, floor). `driver` is drawn on the motorcycle (behind the
 * sidecar); `children` are the sidecar passengers. Both are drawn in the tricycle's own coordinates (origin = its
 * x, floor): seat a passenger with `hip={[TRIKE.seatA, TRIKE.seatHip]} floor={0} hideLegs`; the driver with
 * `hip={TRIKE.driverHip}` and hands reaching `TRIKE.bar`. `lights` turns the headlight on; `puff` adds exhaust.
 */
export const Tricycle: React.FC<{ x: number; floor: number; lights?: boolean; puff?: boolean; driver?: React.ReactNode; children?: React.ReactNode; toda?: string }> = ({ x, floor, lights, puff, driver, children, toda = "MALIGAYA TODA" }) => {
  const frame = useCurrentFrame();
  const wheel = (cx: number, cy: number, r: number) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1b1410" />
      <circle cx={cx} cy={cy} r={r * 0.6} fill="#c9ced3" {...ink} strokeWidth={4} />
      {[0, 1, 2].map((i) => <line key={i} x1={cx} y1={cy} x2={cx + Math.cos((i / 3) * Math.PI * 2 + frame * 0.05) * r * 0.55} y2={cy + Math.sin((i / 3) * Math.PI * 2 + frame * 0.05) * r * 0.55} stroke={INK} strokeWidth={4} />)}
      <circle cx={cx} cy={cy} r={10} fill={INK} />
    </g>
  );
  return (
    <g transform={`translate(${x},${floor})`}>
      {/* motorcycle */}
      {wheel(-330, -72, 72)}
      {wheel(170, -72, 72)}
      <path d="M-330,-72 L-250,-300 L-40,-300 L70,-200 L170,-72" stroke={INK} strokeWidth={18} fill="none" strokeLinejoin="round" />
      <path d="M-120,-210 L-380,-160" stroke="#8d8a80" strokeWidth={16} strokeLinecap="round" />
      <path d="M-380,-160 l-20,0" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={-50} cy={-300} rx={76} ry={40} fill={P.red} {...ink} strokeWidth={5} />
      <rect x={-220} y={-352} width={150} height={34} rx={14} fill={INK} />
      <path d="M70,-200 L90,-400 M60,-400 h80" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <circle cx={170} cy={-310} r={32} fill={lights ? "#fff6cf" : "#c9ced3"} {...ink} strokeWidth={5} />
      {lights ? <path d="M190,-340 L620,-480 L620,-120 L190,-280Z" fill="#fff6cf" opacity={0.22} /> : null}
      <path d="M100,-72 a70,70 0 0 1 140,0" fill="none" stroke={P.yellow} strokeWidth={14} />
      {driver}
      {/* sidecar: far wall, passengers, near wall */}
      <rect x={-290} y={-520} width={460} height={430} rx={24} fill="#1f9d8e" {...ink} strokeWidth={5} />
      <rect x={-250} y={-290} width={380} height={40} fill="#146e63" />
      {children}
      <rect x={-290} y={-300} width={460} height={210} rx={24} fill={P.teal} {...ink} strokeWidth={6} />
      <rect x={-250} y={-250} width={380} height={110} rx={12} fill={P.yellow} {...ink} strokeWidth={4} />
      <text x={-60} y={-180} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={INK}>{toda}</text>
      <text x={120} y={-110} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill={INK}>No. 26</text>
      {wheel(-60, -60, 62)}
      {[-260, 140].map((px) => <rect key={px} x={px} y={-560} width={16} height={270} fill="#1f7f76" {...ink} strokeWidth={3} />)}
      <path d="M-320,-560 h520 l-24,-44 h-472Z" fill={P.yellow} {...ink} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-300 + i * 86},-560 l6,-44 h40 l-6,44Z`} fill={P.red} opacity={0.8} />)}
      {puff ? [0, 1, 2].map((i) => { const t = ((frame + i * 9) % 27) / 27; return <circle key={i} cx={-410 - t * 90} cy={-160 - t * 120} r={14 + t * 34} fill="#c9c4b4" opacity={0.75 * (1 - t)} />; }) : null}
    </g>
  );
};

/**
 * The street side of the same house at night: the fence and open gate behind, a lamp post, the road on the subject
 * plane (put `Tricycle` and people here). `gate` is drawn in the gate opening, in the fence layer (people inside).
 */
export const PopTrike: React.FC<SetProps & { gate?: React.ReactNode }> = ({ children, front, gate }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <PopNightDefs id="trSky" />
      <NightSky id="trSky" moon={[260, 400]} seed="trs" />
      <Layer depth={0.26}><Kapitbahay seed="trk" /></Layer>
      <Layer depth={0.5}>
        <rect x={WIDE.x} y={1480} width={WIDE.w} height={300} fill="#8f87a8" />
        <g transform="translate(560,1500) scale(0.82)"><Bahay /></g>
        <g transform="translate(560,1540) scale(0.9)"><Bakod /></g>
        {gate}
      </Layer>
      <Layer depth={0.75}>
        <rect x={944} y={560} width={22} height={1040} fill="#4a4a5a" {...ink} strokeWidth={3} />
        <rect x={900} y={540} width={110} height={40} rx={8} fill={N.dark} {...ink} strokeWidth={4} />
        <rect x={910} y={574} width={90} height={14} fill="#fff6cf" />
        <path d="M900,590 L1010,590 L1240,1620 L600,1620Z" fill="#fff6cf" opacity={0.12} />
        <circle cx={955} cy={590} r={160} fill="url(#ppGlow)" />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={70} fill={N.curb} stroke={INK} strokeWidth={5} />
        <rect x={WIDE.x} y={1630} width={WIDE.w} height={900} fill={N.road} />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-460 + i * 240} y={1860} width={130} height={22} rx={8} fill={P.yellow} opacity={0.8} />)}
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-440 + i * 270},${1720 + (i % 3) * 40} q30,-10 60,0`} stroke="#3e3b58" strokeWidth={4} fill="none" />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.3}>
        <path d="M-200,140 Q540,320 1280,140" stroke={N.dark} strokeWidth={6} fill="none" />
        {Array.from({ length: 14 }).map((_, i) => { const t = (i + 0.5) / 14; const x = -200 + 1480 * t; const y = 140 + 180 * Math.sin(Math.PI * t); return <path key={i} d={`M${x},${y} l-30,0 l30,70 l30,-70Z`} fill={[P.red, P.yellow, P.teal, P.pink][i % 4]} transform={`rotate(${Math.sin(frame / 18 + i) * 6} ${x} ${y})`} />; })}
        <g transform="translate(-40,1960)">
          <rect x={-120} y={-260} width={240} height={260} rx={20} fill="#1f9d55" />
          <rect x={-130} y={-290} width={260} height={40} rx={12} fill="#146e3c" />
        </g>
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.2} color="#fff1c4" seed="trd" /></Layer>
    </>
  );
};

/**
 * Bright sala at night: violet wall with halftone, a window on the night sky, a wall clock (`clock` = [hour, minute]),
 * framed family photos, a Christmas tree and a TV cabinet, a long sofa on the subject plane (sit with hip y 1410 on
 * FLOOR 1660) and the open front door on the right (x 880-1070) showing the dark yard.
 */
export const PopSala: React.FC<SetProps & { clock?: [number, number]; wall?: string }> = ({ children, front, clock = [7, 0], wall = P.violet }) => {
  const frame = useCurrentFrame();
  const hourA = ((clock[0] % 12) / 12 + clock[1] / 720) * Math.PI * 2;
  const minA = (clock[1] / 60) * Math.PI * 2;
  return (
    <>
      <defs>
        <linearGradient id="slNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={N.sky1} /><stop offset="1" stopColor={N.sky2} /></linearGradient>
        <radialGradient id="slGlow"><stop offset="0" stopColor="#fff6cf" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.1}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={wall} />
        <Halftone x={-400} y={200} w={1900} h={900} color="#ffffff" gap={64} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={420} fill="#ffe9c9" />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={INK} />
      </Layer>
      <Layer depth={0.4}>
        {/* window on the night */}
        <rect x={90} y={520} width={340} height={400} rx={18} fill="url(#slNight)" {...ink} strokeWidth={8} />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={110 + random(`slsx${i}`) * 300} cy={540 + random(`slsy${i}`) * 360} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 18 + i))} />)}
        <circle cx={340} cy={620} r={34} fill="#fff6cf" />
        <path d="M260,520 v400 M90,720 h340" stroke={INK} strokeWidth={7} />
        <path d={`M80,500 q${40 + Math.sin(frame / 30) * 6},220 20,420 h-20 v-420Z`} fill={P.pink} {...ink} />
        <path d={`M440,500 q${-40 - Math.sin(frame / 30) * 6},220 -20,420 h20 v-420Z`} fill={P.pink} {...ink} />
        {/* wall clock */}
        <circle cx={900} cy={470} r={86} fill="#fffaf0" {...ink} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={900 + Math.sin((i / 12) * Math.PI * 2) * 66} cy={470 - Math.cos((i / 12) * Math.PI * 2) * 66} r={i % 3 === 0 ? 6 : 3} fill={INK} />)}
        <path d={`M900,470 L${900 + Math.sin(hourA) * 40},${470 - Math.cos(hourA) * 40}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d={`M900,470 L${900 + Math.sin(minA) * 60},${470 - Math.cos(minA) * 60}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M900,470 L${900 + Math.sin(frame / 10) * 62},${470 - Math.cos(frame / 10) * 62}`} stroke={P.red} strokeWidth={3} strokeLinecap="round" />
        <circle cx={900} cy={470} r={8} fill={P.red} />
        {/* family photos */}
        {[[540, "#ffd23f"], [680, P.teal], [820, P.pink]].map(([x, c], i) => (
          <g key={i}>
            <rect x={x as number} y={640} width={110} height={130} rx={8} fill={N.wood} {...ink} strokeWidth={5} />
            <rect x={(x as number) + 14} y={654} width={82} height={102} fill={c as string} />
            <circle cx={(x as number) + 55} cy={690} r={16} fill="#fbf8ee" stroke={INK} strokeWidth={3} />
            <rect x={(x as number) + 38} y={706} width={34} height={44} rx={6} fill="#fbf8ee" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.72}>
        {/* christmas tree, left */}
        <g transform="translate(-60,1560)">
          <rect x={-30} y={-90} width={60} height={90} fill={N.wood} {...ink} strokeWidth={4} />
          {[0, 1, 2].map((i) => <path key={i} d={`M0,${-620 + i * 150} L${-200 + i * 30},${-330 + i * 120} L${200 - i * 30},${-330 + i * 120}Z`} fill={i % 2 ? "#1f9d55" : "#27b86a"} {...ink} strokeWidth={5} />)}
          {[[-90, -200], [60, -260], [-30, -380], [100, -140], [-130, -120], [30, -500]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={16} fill={[P.red, P.yellow, P.pink, P.orange][i % 4]} {...ink} strokeWidth={3} />)}
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-120 + i * 34} cy={-150 - Math.abs(Math.sin(i)) * 300} r={6} fill="#fff6cf" opacity={0.5 + 0.5 * Math.sin(frame / 5 + i)} />)}
          <path d="M0,-690 L14,-650 L56,-650 L22,-624 L36,-584 L0,-608 L-36,-584 L-22,-624 L-56,-650 L-14,-650Z" fill={P.yellow} {...ink} strokeWidth={4} />
        </g>
        {/* TV cabinet with a teleserye on */}
        <rect x={140} y={1400} width={300} height={160} rx={10} fill={N.wood} {...ink} strokeWidth={6} />
        <rect x={160} y={1180} width={260} height={200} rx={14} fill={INK} />
        <rect x={172} y={1192} width={236} height={176} rx={8} fill="#7fd6ff" />
        <rect x={172} y={1192} width={236} height={60} fill="#ff8ad0" opacity={0.7} />
        <circle cx={290} cy={1280} r={34} fill="#fbf8ee" stroke={INK} strokeWidth={3} />
        <rect x={262} y={1310} width={56} height={58} fill={P.red} stroke={INK} strokeWidth={3} />
        <rect x={172} y={1192} width={236} height={176} fill="#fff" opacity={0.08 + 0.06 * Math.sin(frame / 3)} />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#f6c98a" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-460 + i * 160} y1={1560} x2={-700 + i * 200} y2={2400} stroke="#d9a866" strokeWidth={5} />)}
        <ellipse cx={560} cy={1720} rx={520} ry={90} fill={P.orange} opacity={0.85} stroke={INK} strokeWidth={6} />
        {/* sofa */}
        <rect x={300} y={1300} width={520} height={220} rx={40} fill={P.teal} {...ink} strokeWidth={7} />
        {[300, 740].map((x) => <rect key={x} x={x} y={1400} width={80} height={170} rx={34} fill={P.teal} {...ink} strokeWidth={7} />)}
        <rect x={360} y={1500} width={400} height={60} rx={20} fill="#7fe3d8" {...ink} strokeWidth={6} />
        <path d="M560,1500 v60" stroke={INK} strokeWidth={5} />
        {[340, 780].map((x) => <rect key={x} x={x} y={1570} width={40} height={40} rx={8} fill={N.wood} {...ink} strokeWidth={4} />)}
        {/* the open front door, right */}
        <rect x={880} y={1080} width={190} height={520} fill={N.sky1} {...ink} strokeWidth={8} />
        <circle cx={1010} cy={1160} r={22} fill="#fff6cf" />
        <circle cx={975} cy={1560} r={120} fill="url(#slGlow)" />
        <path d="M1070,1080 L1200,1040 L1200,1640 L1070,1600Z" fill={N.wood} {...ink} strokeWidth={6} />
        <circle cx={1100} cy={1350} r={10} fill={P.yellow} {...ink} strokeWidth={3} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.15}>
        <path d="M-60,2000 q-40,-520 60,-900" stroke={N.dark} strokeWidth={30} fill="none" />
        <path d="M-160,1100 q120,-190 300,-40 l-40,170 h-220Z" fill={P.yellow} stroke={INK} strokeWidth={8} />
        {front}
      </Layer>
    </>
  );
};