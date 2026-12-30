import React from "react";
import { C, FONT } from "../kit/style";

/** Gym set and props (dumbbell, barbell, sofa, food) for story episodes. Floor at 1660. */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const Gym: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="gyLamp">
        <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
        <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#23282b" />
    {/* mirror wall */}
    <rect x={70} y={640} width={940} height={800} fill="#34414a" {...ink} strokeWidth={8} />
    {[0, 1, 2].map((i) => (
      <line key={i} x1={383 + i * 313} y1={640} x2={383 + i * 313} y2={1440} stroke={C.ink} strokeWidth={5} opacity={i < 2 ? 1 : 0} />
    ))}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${150 + i * 313},680 l-50,220`} stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={0.07} />
    ))}
    {/* poster */}
    <g transform="rotate(-2 540 560)">
      <rect x={330} y={510} width={420} height={100} fill={C.alertRed} {...ink} strokeWidth={6} />
      <text x={540} y={584} textAnchor="middle" fontFamily={FONT.title} fontSize={66} fill="#fff1c4" letterSpacing={3}>NO PAIN, NO GAIN</text>
    </g>
    {/* dumbbell rack */}
    <rect x={40} y={1470} width={300} height={22} fill="#2a2a2a" {...ink} />
    <rect x={60} y={1492} width={18} height={150} fill="#2a2a2a" {...ink} />
    <rect x={300} y={1492} width={18} height={150} fill="#2a2a2a" {...ink} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${100 + i * 92},1450)`}>
        <rect x={-30} y={-8} width={60} height={14} fill={C.steel} {...ink} strokeWidth={3.5} />
        <rect x={-40} y={-24} width={18} height={46} rx={5} fill="#17130f" {...ink} strokeWidth={3.5} />
        <rect x={22} y={-24} width={18} height={46} rx={5} fill="#17130f" {...ink} strokeWidth={3.5} />
      </g>
    ))}
    <circle cx={540} cy={300} r={520} fill="url(#gyLamp)" />
    <rect x={0} y={1600} width={1080} height={400} fill="#15181a" />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={i * 135} y1={1600} x2={i * 135 - 60} y2={1920} stroke="#0e1011" strokeWidth={5} />
    ))}
  </g>
);

/** Dumbbell held in the hand (hand at 0,0). */
export const Dumbbell: React.FC<{ size?: number }> = ({ size = 1 }) => (
  <g transform={`scale(${size})`}>
    <rect x={-52} y={-9} width={104} height={18} rx={6} fill={C.steel} {...ink} strokeWidth={4} />
    <rect x={-78} y={-34} width={30} height={68} rx={8} fill="#17130f" {...ink} />
    <rect x={48} y={-34} width={30} height={68} rx={8} fill="#17130f" {...ink} />
  </g>
);

/** Barbell centred on the origin; `bend` 0..1 droops the ends. */
export const Barbell: React.FC<{ bend?: number }> = ({ bend = 0 }) => (
  <g>
    <path d={`M-330,${20 * bend} Q0,${-14 * bend} 330,${20 * bend}`} stroke={C.ink} strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d={`M-330,${20 * bend} Q0,${-14 * bend} 330,${20 * bend}`} stroke={C.steel} strokeWidth={13} fill="none" strokeLinecap="round" />
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 290},${17 * bend})`}>
        <rect x={-18} y={-100} width={36} height={200} rx={10} fill="#17130f" {...ink} strokeWidth={6} />
        <rect x={s * 30 - 14} y={-78} width={28} height={156} rx={9} fill={C.alertRed} {...ink} />
      </g>
    ))}
  </g>
);

/** Sofa at the origin (ground, centred). */
export const Sofa: React.FC<{ color?: string }> = ({ color = "#7a5a8f" }) => (
  <g>
    <rect x={-260} y={-250} width={520} height={170} rx={34} fill={color} {...ink} strokeWidth={7} />
    <rect x={-290} y={-180} width={90} height={150} rx={30} fill={color} {...ink} strokeWidth={7} />
    <rect x={200} y={-180} width={90} height={150} rx={30} fill={color} {...ink} strokeWidth={7} />
    <rect x={-210} y={-130} width={420} height={96} rx={22} fill="#8f6ea6" {...ink} strokeWidth={7} />
    <line x1={0} y1={-130} x2={0} y2={-36} stroke={C.ink} strokeWidth={5} />
    <rect x={-250} y={-34} width={26} height={34} fill="#3a2a22" {...ink} />
    <rect x={224} y={-34} width={26} height={34} fill="#3a2a22" {...ink} />
  </g>
);

/** Diet props at the origin. */
export const Itlog: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={52} ry={66} fill="#fffbe8" {...ink} strokeWidth={6} />
    <path d="M-22,-30 q10,-20 28,-22" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
export const Manok: React.FC = () => (
  <g>
    <ellipse cx={0} cy={26} rx={110} ry={28} fill={C.stairCream} {...ink} strokeWidth={6} />
    <path d="M-70,10 q-10,-70 50,-78 q70,-6 76,50 q-6,36 -60,36Z" fill="#e8c9a0" {...ink} strokeWidth={6} />
    <path d="M-36,-30 l60,-18 M-30,-6 l70,-20" stroke="#8a5a2a" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Kanin: React.FC<{ banned?: boolean }> = ({ banned }) => (
  <g>
    <path d="M-100,0 h200 q-8,84 -100,88 q-92,-4 -100,-88Z" fill="#5f8fc9" {...ink} strokeWidth={6} />
    <path d="M-92,0 q8,-74 92,-78 q84,4 92,78Z" fill="#fffbe8" {...ink} strokeWidth={6} />
    {banned ? <path d="M-100,-90 L100,100 M100,-90 L-100,100" stroke={C.alertRed} strokeWidth={30} strokeLinecap="round" /> : null}
  </g>
);
