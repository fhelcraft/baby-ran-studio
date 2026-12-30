import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Clouds, Dust, Layer, LightRays } from "../kit/Cine";
import { FONT } from "../kit/style";
import { FLOOR } from "./Cinematic";

/**
 * Layered 2.5D sets for "Ang Yo-yo ni Pedro" (ep yy), makasaysayan palette: a period poster backdrop, the deck of a
 * 1915 steamship on the Pacific, a 1920s California hotel lobby, the hotel's mission-style garden, and a 1928 Santa
 * Barbara shopfront. Built like PlazaLuma in Cinematic.tsx: far layers wider than the frame, children on the subject
 * plane (depth 1), `front` in the blurred foreground. Also the `YoYo` prop.
 */
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };
const Y = { skyTop: "#6fc3e6", skyLow: "#fde9b8", cream: "#f6ead0", stucco: "#f4ecdc", stuccoShade: "#e2d3b6", tile: "#c05a35", tileDark: "#96422a", wood: "#8a5a36", woodDark: "#5f3c24", brass: "#c9a23a", green: "#5f9550", greenDark: "#3f6e3c", palm: "#4f8a4a", sea: "#2f7fb0", seaDark: "#225f88", seaLight: "#7cc0e0", red: "#b3352b", navy: "#2f4f7f", terracotta: "#d98a5a", terraDark: "#b86a3e", bougain: "#e0569a" };

interface SetProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
}

/** The toy. Origin at the hand: a string hanging `len` px down to the spinning yo-yo. `blur` 0..1 = spin streaks. */
export const YoYo: React.FC<{ len: number; spin: number; r?: number; color?: string; blur?: number }> = ({ len, spin, r = 34, color = Y.red, blur = 0 }) => (
  <g>
    <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={len} stroke="#fffaf0" strokeWidth={2.5} strokeLinecap="round" />
    <g transform={`translate(0,${len}) rotate(${spin})`}>
      <circle r={r} fill={color} {...ink} strokeWidth={5} />
      <circle r={r * 0.62} fill="none" stroke="#fff3d6" strokeWidth={r * 0.16} />
      <path d={`M${-r * 0.8},0 h${r * 1.6} M0,${-r * 0.8} v${r * 1.6}`} stroke={INK} strokeWidth={3} opacity={1 - blur} />
      <circle r={r * 0.16} fill={INK} />
      {blur > 0 ? <circle r={r * 0.82} fill="none" stroke="#fffaf0" strokeWidth={4} strokeDasharray={`${r * 0.9} ${r * 0.5}`} opacity={0.7 * blur} /> : null}
    </g>
  </g>
);

const Palm: React.FC<{ x: number; base: number; h: number; k?: number }> = ({ x, base, h, k = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <path d={`M${x},${base} q${-24 + k * 30},${-h * 0.5} ${12},${-h}`} stroke={Y.woodDark} strokeWidth={26} fill="none" strokeLinecap="round" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={x - 12 + k * 6} y1={base - 40 - i * (h / 9)} x2={x + 12 + k * 6} y2={base - 52 - i * (h / 9)} stroke="#3a2618" strokeWidth={4} opacity={0.5} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = -Math.PI * 0.98 + (i / 6) * Math.PI * 0.96;
        const s = Math.sin(frame / 26 + x + i) * 0.05;
        return <path key={i} d={`M${x + 12},${base - h} q${Math.cos(a + s) * 120},${Math.sin(a + s) * 110 - 40} ${Math.cos(a + s) * 250},${Math.sin(a + s) * 140 + 50}`} stroke={Y.palm} strokeWidth={28} fill="none" strokeLinecap="round" />;
      })}
      <circle cx={x + 12} cy={base - h} r={22} fill={Y.greenDark} />
    </g>
  );
};

/** Period poster backdrop for the host: cream sunburst turning slowly, halftone dots, a wooden stage floor. */
export const PosterBg: React.FC<SetProps & { tint?: string }> = ({ children, front, tint = "#f2a65a" }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="#fbe3b0" />
        <g transform={`rotate(${frame * 0.12} 540 900)`}>
          {Array.from({ length: 24 }).map((_, i) => {
            const a0 = (i / 24) * Math.PI * 2;
            const a1 = a0 + Math.PI / 24;
            return i % 2 ? null : <path key={i} d={`M540,900 L${540 + Math.cos(a0) * 2400},${900 + Math.sin(a0) * 2400} L${540 + Math.cos(a1) * 2400},${900 + Math.sin(a1) * 2400}Z`} fill={tint} opacity={0.55} />;
          })}
        </g>
        <circle cx={540} cy={900} r={330} fill="#fff4d6" opacity={0.6} />
      </Layer>
      <Layer depth={0.15}>
        {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 12 }).map((__, c) => <circle key={`${r}-${c}`} cx={-460 + c * 180 + (r % 2) * 90} cy={-100 + r * 150} r={6 + (r % 4)} fill={Y.red} opacity={0.12} />))}
      </Layer>
      <Layer depth={0.4}>
        {/* faded giant yo-yos pinned on the poster */}
        {[[-80, 640, 150, Y.navy], [1160, 760, 170, Y.green]].map(([x, y, r, c]) => (
          <g key={String(x)} opacity={0.35}>
            <line x1={x as number} y1={-200} x2={x as number} y2={(y as number) - (r as number)} stroke={INK} strokeWidth={6} />
            <circle cx={x as number} cy={y as number} r={r as number} fill={c as string} {...ink} strokeWidth={8} />
            <circle cx={x as number} cy={y as number} r={(r as number) * 0.6} fill="none" stroke="#fff3d6" strokeWidth={18} />
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill={Y.wood} />
        <rect x={WIDE.x} y={1548} width={WIDE.w} height={22} fill={Y.woodDark} {...ink} strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={WIDE.x} y1={1630 + i * 80} x2={WIDE.x + WIDE.w} y2={1630 + i * 80} stroke={Y.woodDark} strokeWidth={4} opacity={0.6} />)}
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-460 + i * 160 + (i % 2) * 60} y1={1570} x2={-460 + i * 160 + (i % 2) * 60} y2={1630} stroke={Y.woodDark} strokeWidth={4} opacity={0.6} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={6} dim={0.15}>{front}</Layer>
      <Layer depth={1.3}><Dust n={16} rise={0.3} color="#fff6d8" seed="pbd" /></Layer>
    </>
  );
};

/** The deck of a 1915 steamship by day: open Pacific to the horizon, a red-and-black funnel with smoke, a mast with
 * rigging, the deck house with portholes on the left, plank deck and the white rail behind the subject. */
export const Barko: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 22) * 8;
  return (
    <>
      <defs>
        <linearGradient id="yyBkSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#62b6e2" /><stop offset="0.7" stopColor="#fde9b8" /></linearGradient>
        <linearGradient id="yyBkSea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={Y.seaLight} /><stop offset="0.4" stopColor={Y.sea} /><stop offset="1" stopColor={Y.seaDark} /></linearGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#yyBkSky)" />
        <circle cx={820} cy={560} r={90} fill="#fff7cf" />
        <circle cx={820} cy={560} r={260} fill="#fff7cf" opacity={0.25} />
      </Layer>
      <Layer depth={0.08}><Clouds y={520} n={5} speed={0.3} seed="bk" /></Layer>
      <Layer depth={0.16} dy={bob * 0.3}>
        <rect x={WIDE.x} y={1200} width={WIDE.w} height={1300} fill="url(#yyBkSea)" />
        {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 10 }).map((__, c) => {
          const x = -480 + c * 220 + (r % 2) * 110 + ((frame * (0.6 + r * 0.1)) % 220);
          const y = 1230 + r * r * 9 + r * 14;
          return <path key={`${r}-${c}`} d={`M${x},${y} q${18 + r * 3},-${8 + r} ${36 + r * 6},0`} stroke="#e8f6ff" strokeWidth={3 + r * 0.4} fill="none" opacity={0.55} strokeLinecap="round" />;
        }))}
        {/* a far steamer on the horizon */}
        <g transform={`translate(${-260 + frame * 0.2},1196)`}>
          <path d="M0,0 h120 l-14,16 h-92Z" fill="#3a4a5a" />
          <rect x={52} y={-26} width={14} height={26} fill="#3a4a5a" />
        </g>
      </Layer>
      <Layer depth={0.3}>
        {[0, 1, 2].map((i) => {
          const t = ((frame * 0.9 + i * 120) % 360) / 360;
          const x = 900 - 1200 * t + i * 90;
          const y = 760 + i * 70 + Math.sin(frame / 8 + i) * 10;
          const w = Math.sin(frame / 4 + i) * 14;
          return <path key={i} d={`M${x - 34},${y + w} q17,-20 34,0 q17,-20 34,${w}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
        })}
      </Layer>
      <Layer depth={0.6} dy={bob * 0.6}>
        {/* mast and rigging */}
        <rect x={1030} y={360} width={22} height={1220} fill={Y.woodDark} {...ink} strokeWidth={4} />
        <rect x={960} y={520} width={160} height={16} fill={Y.woodDark} {...ink} strokeWidth={3} />
        <path d="M1041,380 L700,1560 M1041,380 L1420,1560 M1041,520 L820,1560" stroke={INK} strokeWidth={3} opacity={0.7} />
        {/* the funnel with smoke */}
        {[0, 1, 2, 3].map((i) => {
          const t = ((frame * 1.2 + i * 40) % 160) / 160;
          return <circle key={i} cx={-160 + t * 260} cy={520 - t * 300} r={50 + t * 90} fill="#5a5a5a" opacity={0.5 * (1 - t)} />;
        })}
        <rect x={-260} y={600} width={210} height={760} fill={Y.red} {...ink} />
        <rect x={-260} y={600} width={210} height={120} fill="#2a2018" {...ink} />
        <rect x={-260} y={840} width={210} height={26} fill="#f4ecdc" {...ink} strokeWidth={3} />
      </Layer>
      <Layer depth={1} dy={bob}>
        {/* deck house on the left with portholes and a door */}
        <rect x={-500} y={980} width={620} height={600} fill="#f4ecdc" {...ink} />
        <rect x={-520} y={950} width={660} height={40} fill={Y.woodDark} {...ink} />
        {[-360, -200, -40].map((x) => (
          <g key={x}>
            <circle cx={x} cy={1140} r={44} fill="#9fd4ee" {...ink} strokeWidth={7} />
            <circle cx={x} cy={1140} r={30} fill="none" stroke={Y.brass} strokeWidth={5} />
          </g>
        ))}
        <rect x={10} y={1260} width={90} height={320} fill={Y.wood} {...ink} />
        {/* life ring on the deck house */}
        <circle cx={-200} cy={1360} r={70} fill="none" stroke={INK} strokeWidth={46} />
        <circle cx={-200} cy={1360} r={70} fill="none" stroke="#f4ecdc" strokeWidth={34} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + Math.cos(i * 1.571 + 0.785) * 53},${1360 + Math.sin(i * 1.571 + 0.785) * 53} L${-200 + Math.cos(i * 1.571 + 0.785) * 87},${1360 + Math.sin(i * 1.571 + 0.785) * 87}`} stroke={Y.red} strokeWidth={26} />)}
        {/* rail along the sea side */}
        <rect x={120} y={1380} width={1480} height={14} rx={7} fill="#f4ecdc" {...ink} strokeWidth={4} />
        <rect x={120} y={1470} width={1480} height={10} rx={5} fill="#f4ecdc" {...ink} strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={150 + i * 130} y={1380} width={12} height={190} fill="#f4ecdc" {...ink} strokeWidth={3} />)}
        {/* deck planks */}
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#c9a66a" />
        <rect x={WIDE.x} y={1556} width={WIDE.w} height={14} fill={Y.woodDark} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={WIDE.x} y1={1600 + i * i * 9 + i * 30} x2={WIDE.x + WIDE.w} y2={1600 + i * i * 9 + i * 30} stroke={Y.wood} strokeWidth={4} />)}
        {/* crates and a coil of rope */}
        <rect x={880} y={1460} width={150} height={120} fill={Y.wood} {...ink} />
        <path d="M880,1460 l150,120 M1030,1460 l-150,120" stroke={Y.woodDark} strokeWidth={5} />
        <rect x={960} y={1370} width={110} height={90} fill="#b08a4a" {...ink} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.25}>
        <path d="M-300,1980 q260,-150 520,-60 q-120,80 -520,160Z" fill="#7a5a36" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={1240} cy={1940 - i * 34} rx={220 - i * 30} ry={60 - i * 8} fill="none" stroke="#b08a4a" strokeWidth={26} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={14} rise={0.2} color="#ffffff" size={4} seed="spray" /></Layer>
    </>
  );
};

/** California hotel lobby, 1920s, by day: cream stucco and terracotta wainscot, two arched windows onto palms, a
 * wall clock and a HOTEL plaque, the key board, a ceiling fan, a reception desk with a brass bell on the right, and a
 * black-and-cream diamond floor. DESK = where the desk's bell sits on the subject plane. */
export const DESK = { x: 860, top: 1330, bell: [800, 1318] as [number, number] };
export const HotelLobby: React.FC<SetProps & { clerk?: React.ReactNode }> = ({ children, front, clerk }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Layer depth={0.12}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={Y.stucco} />
        <rect x={WIDE.x} y={1180} width={WIDE.w} height={600} fill={Y.terracotta} />
        <rect x={WIDE.x} y={1168} width={WIDE.w} height={24} fill={Y.woodDark} {...ink} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-480 + i * 180} y={1230} width={130} height={260} rx={8} fill="none" stroke={Y.terraDark} strokeWidth={5} />)}
        {/* crown moulding */}
        <rect x={WIDE.x} y={360} width={WIDE.w} height={36} fill={Y.stuccoShade} {...ink} strokeWidth={4} />
      </Layer>
      <Layer depth={0.35}>
        {/* two arched windows with palms outside */}
        {[-220, 1000].map((x) => (
          <g key={x}>
            <path d={`M${x},1120 v-420 a150,150 0 0 1 300,0 v420Z`} fill="#8fd0ee" {...ink} strokeWidth={8} />
            <path d={`M${x + 40},1120 q40,-300 120,-360 q-10,120 30,360Z`} fill={Y.palm} opacity={0.8} />
            <path d={`M${x + 150},560 v560 M${x},860 h300`} stroke={Y.woodDark} strokeWidth={8} />
            <path d={`M${x - 20},1124 h340`} stroke={Y.woodDark} strokeWidth={14} />
          </g>
        ))}
        {/* HOTEL plaque and clock */}
        <rect x={330} y={470} width={420} height={120} rx={12} fill={Y.woodDark} {...ink} strokeWidth={6} />
        <rect x={346} y={486} width={388} height={88} rx={8} fill="none" stroke={Y.brass} strokeWidth={4} />
        <text x={540} y={556} textAnchor="middle" fontFamily={FONT.title} fontSize={68} fill={Y.brass} letterSpacing={14}>HOTEL</text>
        <circle cx={540} cy={720} r={70} fill="#fffaf0" {...ink} strokeWidth={7} />
        <path d={`M540,720 l0,-44 M540,720 l${Math.sin(frame / 20) * 32},${-Math.cos(frame / 20) * 32}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {/* key board behind the desk */}
        <rect x={780} y={820} width={320} height={260} rx={8} fill={Y.wood} {...ink} strokeWidth={6} />
        {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 5 }).map((__, c) => (
          <g key={`${r}${c}`}>
            <circle cx={820 + c * 60} cy={870 + r * 80} r={6} fill={Y.brass} />
            {(r * 5 + c) % 4 !== 1 ? <path d={`M${820 + c * 60},${876 + r * 80} v26 l-6,10 h12 l-6,-10`} stroke={Y.brass} strokeWidth={4} fill={Y.brass} /> : null}
          </g>
        )))}
      </Layer>
      <Layer depth={0.3}><LightRays x={-40} opacity={0.12} n={3} spread={300} /></Layer>
      <Layer depth={0.55}>
        {/* ceiling fan */}
        <rect x={536} y={-100} width={8} height={300} fill={INK} />
        <g transform={`translate(540,210) scale(1,0.22) rotate(${frame * 9})`}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-16} y={10} width={32} height={210} rx={14} fill={Y.woodDark} transform={`rotate(${i * 90})`} />)}
        </g>
        <ellipse cx={540} cy={210} rx={34} ry={18} fill={Y.brass} {...ink} strokeWidth={4} />
        {/* potted palm at the back left */}
        <path d="M100,1560 h140 l-20,-150 h-100Z" fill={Y.terraDark} {...ink} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M170,1410 q${-140 + i * 70},-200 ${-180 + i * 90},${-300 + Math.abs(i - 2) * 60}`} stroke={Y.greenDark} strokeWidth={22} fill="none" strokeLinecap="round" />)}
      </Layer>
      <Layer depth={1}>
        {/* diamond floor */}
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#f1e6cc" />
        {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 16 }).map((__, c) => {
          const cx = -460 + c * 140 + (r % 2) * 70;
          const cy = 1590 + r * 70;
          return <path key={`${r}-${c}`} d={`M${cx},${cy - 32} l60,32 l-60,32 l-60,-32Z`} fill="#2a2420" opacity={0.85} />;
        }))}
        <rect x={WIDE.x} y={1548} width={WIDE.w} height={16} fill={Y.woodDark} />
        {clerk}
        {/* reception desk */}
        <rect x={680} y={DESK.top} width={900} height={240} fill={Y.wood} {...ink} />
        <rect x={660} y={DESK.top - 24} width={940} height={30} rx={6} fill={Y.woodDark} {...ink} />
        {[740, 920, 1100].map((x) => <rect key={x} x={x} y={DESK.top + 40} width={140} height={160} rx={6} fill="none" stroke={Y.woodDark} strokeWidth={5} />)}
        {/* brass bell and the guest book */}
        <path d={`M${DESK.bell[0] - 30},${DESK.bell[1] + 12} a30,30 0 0 1 60,0Z`} fill={Y.brass} {...ink} strokeWidth={4} />
        <rect x={DESK.bell[0] - 40} y={DESK.bell[1] + 10} width={80} height={10} rx={4} fill={Y.woodDark} />
        <circle cx={DESK.bell[0]} cy={DESK.bell[1] - 22} r={7} fill={Y.brass} {...ink} strokeWidth={3} />
        <rect x={900} y={DESK.top - 40} width={150} height={20} fill="#fffaf0" {...ink} strokeWidth={4} transform={`rotate(-4 975 ${DESK.top - 30})`} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.3}>
        {/* fern in front, bottom left; luggage cart bar, right */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-120,${1980} q${80 + i * 50},${-260 - i * 40} ${260 + i * 60},${-300 + i * 30}`} stroke="#2f6a34" strokeWidth={36} fill="none" strokeLinecap="round" />)}
        <rect x={1180} y={1100} width={26} height={900} fill={Y.brass} />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.25} seed="lbd" /></Layer>
    </>
  );
};

/** The hotel's garden at noon: mission-style facade (white stucco arcade, red tile roof, a tower), mountains behind,
 * fan palms and bougainvillea, a tiled fountain, a terracotta patio and a wooden bench. BENCH = its seat. */
export const BENCH = { x: 250, w: 300, seat: FLOOR - 126 };
export const HotelHardin: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="yyHhSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5fb4e6" /><stop offset="0.8" stopColor="#fdf0c8" /></linearGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#yyHhSky)" />
        <circle cx={300} cy={420} r={84} fill="#fff7cf" />
        <circle cx={300} cy={420} r={240} fill="#fff7cf" opacity={0.25} />
      </Layer>
      <Layer depth={0.08}><Clouds y={430} n={4} speed={0.2} seed="hh" /></Layer>
      <Layer depth={0.15} dim={0.03}>
        <path d="M-500,1100 L-200,860 L80,1000 L380,780 L700,980 L980,820 L1300,1000 L1600,900 L1600,1500 L-500,1500Z" fill="#9aaec0" />
        <path d="M-500,1160 L-100,1010 L300,1100 L760,990 L1200,1100 L1600,1040 L1600,1500 L-500,1500Z" fill="#8ba58a" />
      </Layer>
      <Layer depth={0.35}>
        {/* mission-style hotel: arcade, tile roof, tower */}
        <rect x={-460} y={900} width={2000} height={620} fill={Y.stucco} {...ink} />
        <path d="M-490,900 L-460,840 L1540,840 L1570,900Z" fill={Y.tile} {...ink} />
        {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-470 + i * 70} y1={898} x2={-460 + i * 70} y2={842} stroke={Y.tileDark} strokeWidth={4} />)}
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-420 + i * 190},1520 v-260 a70,70 0 0 1 140,0 v260Z`} fill="#c9a274" {...ink} strokeWidth={4} opacity={0.95} />)}
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-400 + i * 190},1080 v-80 a50,50 0 0 1 100,0 v80Z`} fill="#7fb6d6" {...ink} strokeWidth={4} />)}
        <rect x={420} y={560} width={240} height={340} fill={Y.stucco} {...ink} />
        <path d="M400,560 L540,440 L680,560Z" fill={Y.tile} {...ink} />
        <path d="M500,720 v-70 a40,40 0 0 1 80,0 v70Z" fill="#2a2018" {...ink} />
        <path d={`M540,${652 + Math.sin(frame / 10) * 3} q-20,30 -24,44 h48 q-4,-14 -24,-44Z`} fill={Y.brass} stroke={INK} strokeWidth={3} />
      </Layer>
      <Layer depth={0.36}><LightRays x={420} opacity={0.12} /></Layer>
      <Layer depth={0.62}>
        <Palm x={-140} base={1570} h={1000} k={0} />
        <Palm x={1140} base={1570} h={1080} k={1} />
        {/* bougainvillea bushes along the arcade */}
        {[[-300, 1480], [80, 1500], [980, 1490], [1360, 1470]].map(([x, y]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx={170} ry={90} fill={Y.greenDark} {...ink} strokeWidth={4} />
            {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={x - 140 + random(`bg${x}${i}`) * 280} cy={y - 70 + random(`bgy${x}${i}`) * 110} r={14 + random(`bgr${x}${i}`) * 10} fill={Y.bougain} />)}
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill={Y.terracotta} />
        <rect x={WIDE.x} y={1550} width={WIDE.w} height={16} fill={Y.terraDark} />
        {Array.from({ length: 7 }).map((_, r) => <line key={r} x1={WIDE.x} y1={1610 + r * r * 8 + r * 40} x2={WIDE.x + WIDE.w} y2={1610 + r * r * 8 + r * 40} stroke={Y.terraDark} strokeWidth={4} />)}
        {Array.from({ length: 22 }).map((_, c) => <line key={c} x1={-480 + c * 100} y1={1560} x2={-900 + c * 140} y2={2400} stroke={Y.terraDark} strokeWidth={4} />)}
        {/* fountain, right */}
        <ellipse cx={900} cy={1560} rx={200} ry={46} fill="#3f8fb8" {...ink} />
        <path d="M700,1560 v-90 h400 v90" fill="#7fc0dc" {...ink} />
        <rect x={700} y={1470} width={400} height={90} fill="#f4ecdc" {...ink} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={712 + i * 48} y={1490} width={36} height={36} fill={i % 2 ? Y.navy : "#e8b84a"} opacity={0.85} />)}
        <rect x={884} y={1300} width={32} height={170} fill="#f4ecdc" {...ink} strokeWidth={4} />
        <ellipse cx={900} cy={1300} rx={80} ry={20} fill="#f4ecdc" {...ink} strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((frame * 2 + i * 12) % 72) / 72;
          const side = i % 2 ? 1 : -1;
          return <circle key={i} cx={900 + side * (20 + t * 90)} cy={1280 - Math.sin(t * Math.PI) * 70 + t * 160} r={7} fill="#cfefff" opacity={1 - t * 0.6} />;
        })}
        {/* wooden bench, left */}
        <rect x={BENCH.x - BENCH.w / 2} y={BENCH.seat - 14} width={BENCH.w} height={24} rx={6} fill={Y.wood} {...ink} />
        <rect x={BENCH.x - BENCH.w / 2} y={BENCH.seat - 120} width={BENCH.w} height={20} rx={6} fill={Y.wood} {...ink} strokeWidth={4} />
        {[BENCH.x - BENCH.w / 2 + 20, BENCH.x + BENCH.w / 2 - 34].map((x) => <rect key={x} x={x} y={BENCH.seat - 120} width={14} height={246} fill={Y.woodDark} {...ink} strokeWidth={3} />)}
        {children}
      </Layer>
      <Layer depth={1.6} blur={8} dim={0.3}>
        {[0, 1, 2].map((i) => <path key={i} d={`M1300,${200 + i * 120} q-300,${30} -540,${240 + i * 50} q290,-30 540,${-140}Z`} fill="#2f6a34" transform={`rotate(${Math.sin(frame / 30 + i) * 2.5} 1300 260)`} />)}
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-120 + random(`fb${i}`) * 300} cy={1760 + random(`fby${i}`) * 220} r={26} fill={Y.bougain} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={16} rise={0.35} color="#fff1c4" seed="hhd" /></Layer>
    </>
  );
};

/** Santa Barbara, 1928: a mission-style street of low shops under the mountains, and in front, on the subject plane,
 * one shopfront with an awning, a display window of yo-yos and a door. `sign` is drawn on the sign board (centre
 * SHOP.sign), so a shot can animate or swap it; `window` adds to the display. */
export const SHOP = { sign: [540, 850] as [number, number], door: 700 };
export const SantaBarbara: React.FC<SetProps & { sign?: React.ReactNode; awning?: string }> = ({ children, front, sign, awning = Y.red }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="yySbSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6fc3e6" /><stop offset="0.8" stopColor="#ffe7b8" /></linearGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#yySbSky)" />
        <circle cx={880} cy={430} r={80} fill="#fff7cf" />
      </Layer>
      <Layer depth={0.08}><Clouds y={420} n={4} speed={0.22} seed="sb" /></Layer>
      <Layer depth={0.15} dim={0.03}>
        <path d="M-500,980 L-180,760 L160,900 L480,700 L820,880 L1160,740 L1600,920 L1600,1400 L-500,1400Z" fill="#a3b4c6" />
      </Layer>
      <Layer depth={0.35}>
        {/* far street: low stucco shops and a courthouse tower */}
        {[[-480, 300, "#f2d7c2"], [-170, 260, "#f4ecdc"], [1000, 300, "#e9dcc0"], [1310, 280, "#f2d7c2"]].map(([x, w, c]) => (
          <g key={String(x)}>
            <rect x={x as number} y={1080} width={w as number} height={440} fill={c as string} {...ink} />
            <path d={`M${(x as number) - 16},1080 h${(w as number) + 32} l-20,-40 h${-(w as number) + 8}Z`} fill={Y.tile} {...ink} strokeWidth={4} />
            <path d={`M${(x as number) + 40},1520 v-150 a40,40 0 0 1 80,0 v150Z`} fill={Y.woodDark} {...ink} strokeWidth={4} />
            <rect x={(x as number) + 150} y={1170} width={90} height={110} fill="#7fb6d6" {...ink} strokeWidth={4} />
          </g>
        ))}
        <rect x={150} y={700} width={150} height={820} fill={Y.stucco} {...ink} />
        <path d="M130,700 L225,600 L320,700Z" fill={Y.tile} {...ink} />
        <circle cx={225} cy={790} r={40} fill="#fffaf0" {...ink} strokeWidth={4} />
      </Layer>
      <Layer depth={0.36}><LightRays x={900} opacity={0.1} n={4} /></Layer>
      <Layer depth={0.62}>
        <Palm x={-80} base={1560} h={900} />
        <Palm x={1180} base={1560} h={980} k={1} />
        {/* street lamp */}
        <rect x={1010} y={1060} width={16} height={500} fill="#2a2018" {...ink} strokeWidth={4} />
        <path d="M990,1060 h56 l-10,-60 h-36Z" fill="#ffe9a8" {...ink} strokeWidth={4} />
      </Layer>
      <Layer depth={1}>
        {/* sidewalk */}
        <rect x={WIDE.x} y={1560} width={WIDE.w} height={900} fill="#d9cdb4" />
        <rect x={WIDE.x} y={1550} width={WIDE.w} height={16} fill="#b9ad94" />
        {Array.from({ length: 16 }).map((_, c) => <line key={c} x1={-460 + c * 150} y1={1560} x2={-700 + c * 190} y2={2400} stroke="#b9ad94" strokeWidth={4} />)}
        {/* the shopfront */}
        <rect x={150} y={720} width={780} height={840} fill="#f6e6c8" {...ink} />
        <path d="M130,720 h820 l-26,-56 h-768Z" fill={Y.tile} {...ink} />
        <rect x={SHOP.sign[0] - 320} y={SHOP.sign[1] - 80} width={640} height={160} rx={12} fill={Y.navy} {...ink} strokeWidth={7} />
        <rect x={SHOP.sign[0] - 304} y={SHOP.sign[1] - 64} width={608} height={128} rx={8} fill="none" stroke={Y.brass} strokeWidth={4} />
        {sign}
        {/* striped awning */}
        <path d="M150,1000 h780 l50,110 h-880Z" fill="#fffaf0" {...ink} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${150 + i * 97.5},1000 h48 l${6 + i * 1.5},110 h-60Z`} fill={awning} />)}
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${100 + i * 110},1110 q55,40 110,0`} fill={awning} {...ink} strokeWidth={4} />)}
        {/* display window with hanging yo-yos */}
        <rect x={200} y={1170} width={380} height={300} fill="#bfe3f2" {...ink} strokeWidth={7} />
        {[[260, 1260, Y.red], [340, 1300, Y.green], [420, 1240, Y.navy], [500, 1290, "#e8b84a"]].map(([x, y, c], i) => (
          <g key={i}>
            <line x1={x as number} y1={1176} x2={x as number} y2={y as number} stroke={INK} strokeWidth={3} />
            <g transform={`translate(${x},${y}) rotate(${Math.sin(frame / 14 + i) * 8})`}>
              <circle r={28} fill={c as string} {...ink} strokeWidth={4} />
              <circle r={16} fill="none" stroke="#fff3d6" strokeWidth={5} />
            </g>
          </g>
        ))}
        <rect x={200} y={1420} width={380} height={50} fill="#e9d9b0" {...ink} strokeWidth={4} />
        <text x={390} y={1456} textAnchor="middle" fontFamily={FONT.title} fontSize={34} fill={Y.red} letterSpacing={3}>YO-YO</text>
        <path d="M200,1170 l120,300 M380,1170 l90,300" stroke="#fff" strokeWidth={10} opacity={0.35} />
        {/* door */}
        <rect x={SHOP.door - 70} y={1180} width={180} height={380} fill={Y.woodDark} {...ink} />
        <rect x={SHOP.door - 46} y={1210} width={132} height={150} fill="#bfe3f2" {...ink} strokeWidth={4} />
        <circle cx={SHOP.door + 84} cy={1390} r={9} fill={Y.brass} />
        <rect x={800} y={1180} width={110} height={290} fill="#bfe3f2" {...ink} strokeWidth={6} />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.3}>
        {/* a parked car fender, bottom right */}
        <path d="M900,2000 q60,-260 300,-260 h300 v260Z" fill="#1f2a36" />
        <circle cx={1120} cy={1980} r={110} fill="#111" />
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.3} seed="sbd" /></Layer>
    </>
  );
};
