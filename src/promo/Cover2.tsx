import React from "react";
import { AbsoluteFill, random } from "remotion";
import { lookOf } from "../kit/Cast";
import { Pose, STAND, Stick, StickDefs } from "../kit/Stick";
import { BRAND_HEAD, BRAND_TAIL, brandSize, C, FONT } from "../kit/style";

/** Facebook cover for "Your Page" (1640 x 624): the whole cast lined up on a barangay street at night, the host in
 *  the middle. Everything important sits in the centre 1100 px, which is what the mobile crop keeps. */
const W = 1640;
const H = 624;
const FLOOR = 566;
const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const };
const BULBS = [C.capYellow, "#ff8a5c", "#fff1c9", C.capYellow, "#7fd6ff", "#fff1c9"];

type Who = { id: string; x: number; s: number; f?: 1 | -1; pose?: Partial<Pose>; brows?: number; pout?: number; look?: number };
const HIP: Partial<Pose> = { armB: [-0.5, 1.2] };
const WAVE: Partial<Pose> = { armF: [2.6, 0.4] };
const POINT: Partial<Pose> = { armF: [1.5, 0.08], armB: [-0.5, 1.2] };
const BACK: Who[] = [
  { id: "TATAY", x: 205, s: 0.34 }, { id: "PROF", x: 415, s: 0.29 }, { id: "TINDERA", x: 610, s: 0.29, pose: WAVE },
  { id: "JEPOY", x: 1030, s: 0.34, f: -1, pose: WAVE }, { id: "PAENG", x: 1225, s: 0.29, f: -1 }, { id: "NANAY", x: 1435, s: 0.34, f: -1, pose: HIP },
];
const FRONT: Who[] = [
  { id: "LOLA", x: 95, s: 0.38, brows: 1 }, { id: "NENA", x: 305, s: 0.40, pose: HIP, brows: 0 }, { id: "BOYET", x: 510, s: 0.42, pose: WAVE },
  { id: "TOL", x: 690, s: 0.42, pose: { armF: [0.9, 1.6] } },
  { id: "TONTON", x: 960, s: 0.45, f: -1 }, { id: "MICA", x: 1135, s: 0.40, f: -1, pose: WAVE },
  { id: "JOMAR", x: 1330, s: 0.41, f: -1, pose: { armF: [1.2, 1.1] }, brows: 1, pout: 0.3 }, { id: "BUNSO", x: 1500, s: 0.31, f: -1, pose: WAVE, brows: 1 },
  { id: "ATE", x: 1590, s: 0.39, f: -1, pose: HIP },
];

const Row: React.FC<{ list: Who[]; floor: number; dim?: number }> = ({ list, floor, dim = 0 }) => (
  <g style={dim ? { filter: `brightness(${1 - dim}) saturate(0.8)` } : undefined}>
    {list.map((w) => (
      <g key={w.id}>
        <ellipse cx={w.x} cy={floor + 4} rx={70 * w.s * 2} ry={9} fill="#000" opacity={0.45} />
        <Stick x={w.x} floor={floor} scale={w.s} facing={w.f ?? 1} look={lookOf(w.id)} pose={{ ...STAND, ...w.pose }} lookAt={w.look ?? 0.5} brows={w.brows} pout={w.pout} still />
      </g>
    ))}
    </g>
);

export const PageCover2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d0b16" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <StickDefs />
      <defs>
        <linearGradient id="c2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0914" /><stop offset="0.7" stopColor="#1f1626" /><stop offset="1" stopColor="#3a2424" /></linearGradient>
        <radialGradient id="c2glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffc233" stopOpacity="0.34" /><stop offset="1" stopColor="#ffc233" stopOpacity="0" /></radialGradient>
        <radialGradient id="c2pool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.28" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#c2sky)" />
      {Array.from({ length: 90 }).map((_, i) => (
        <circle key={i} cx={random(`c2x${i}`) * W} cy={random(`c2y${i}`) * 330} r={1 + random(`c2r${i}`) * 1.8} fill="#fffbe8" opacity={0.2 + random(`c2o${i}`) * 0.45} />
      ))}
      <ellipse cx={W / 2} cy={200} rx={760} ry={300} fill="url(#c2glow)" />
      {/* rooftops, far and quiet */}
      {Array.from({ length: 11 }).map((_, i) => {
        const x = -60 + i * 165;
        const h = 70 + random(`c2h${i}`) * 80;
        return (
          <g key={i} opacity={0.9}>
            <rect x={x} y={FLOOR - 60 - h} width={150} height={h + 60} fill={i % 2 ? "#221a22" : "#291f26"} />
            <path d={`M${x - 12},${FLOOR - 60 - h} L${x + 75},${FLOOR - 60 - h - 44} L${x + 162},${FLOOR - 60 - h}Z`} fill="#2f1f20" />
            {[0.22, 0.62].map((p, k) => (random(`c2w${i}${k}`) > 0.45 ? <rect key={k} x={x + 150 * p} y={FLOOR - 60 - h * 0.72} width={24} height={30} fill={C.amber} opacity={0.75} /> : null))}
          </g>
        );
      })}
      {/* string of bulbs */}
      <path d={`M-20,14 Q${W / 2},64 ${W + 20},10`} stroke="#0c0908" strokeWidth={3.5} fill="none" />
      {Array.from({ length: 27 }).map((_, i) => {
        const x = 30 + i * 61;
        const y = 14 + 25 * (1 - ((x - W / 2) / (W / 2)) ** 2) + 10;
        const col = BULBS[i % BULBS.length];
        return (
          <g key={i}>
            <circle cx={x} cy={y + 8} r={24} fill={col} opacity={0.13} />
            <circle cx={x} cy={y + 8} r={8} fill={col} {...ink} strokeWidth={2.5} />
          </g>
        );
      })}
      {/* street */}
      <rect x={0} y={FLOOR - 62} width={W} height={H} fill="#1d1719" />
      <rect x={0} y={FLOOR - 62} width={W} height={7} fill="#3b3130" />
      <ellipse cx={W / 2} cy={FLOOR - 4} rx={880} ry={74} fill="url(#c2pool)" />
      {/* title */}
      <g transform={`translate(${W / 2},196) rotate(-2)`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontSize={brandSize(138, 1040)} fill="white" stroke={C.ink} strokeWidth={18} paintOrder="stroke fill" letterSpacing={4}>
          {BRAND_HEAD} <tspan fill={C.capYellow}>{BRAND_TAIL}</tspan>
        </text>
      </g>
      <text x={W / 2} y={252} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={25} fill="#f1e6cf" letterSpacing={7}>TRIVIA AT KWENTONG PINOY NA PINOY</text>
      {/* the cast */}
      <Row list={BACK} floor={FLOOR - 36} dim={0.24} />
      <Row list={FRONT} floor={FLOOR} />
      <ellipse cx={820} cy={FLOOR + 22} rx={96} ry={11} fill="#000" opacity={0.5} />
      <Stick x={820} floor={FLOOR + 18} scale={0.52} look={lookOf("BIDA")} pose={{ ...STAND, ...POINT, armF: [1.9, 0.5] }} lookAt={0} brows={1} pout={0.25} still />
    </svg>
  </AbsoluteFill>
);
