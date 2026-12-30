import React from "react";
import { useCurrentFrame } from "remotion";
import { type Look, type Pose, type Reach, STAND, Stick } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { Kalsada, PF } from "./Pinoy";

/** The tambayan in front of the sari-sari store: a table, stools, and what ends up on the table. */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

/** Anchors: table top surface y, seat height, stool x positions (boyet = left, then the tropa on the right). */
export const TB = { top: 1380, seat: 1500, floor: PF.floor, table: { x0: 400, x1: 720 }, stools: [300, 820, 960] as const };

const Stool: React.FC<{ x: number; web?: boolean }> = ({ x, web }) => (
  <g>
    <rect x={x - 46} y={TB.seat + 14} width={92} height={20} rx={8} fill="#6b4a33" {...ink} />
    <line x1={x - 34} y1={TB.seat + 34} x2={x - 44} y2={TB.floor} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
    <line x1={x + 34} y1={TB.seat + 34} x2={x + 44} y2={TB.floor} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
    <line x1={x - 34} y1={TB.seat + 34} x2={x - 44} y2={TB.floor} stroke="#5a3a26" strokeWidth={6} strokeLinecap="round" />
    <line x1={x + 34} y1={TB.seat + 34} x2={x + 44} y2={TB.floor} stroke="#5a3a26" strokeWidth={6} strokeLinecap="round" />
    {web ? (
      <g stroke="#e8e6dc" strokeWidth={3} fill="none" opacity={0.85}>
        <path d={`M${x - 44},${TB.floor} L${x - 40},${TB.seat + 34} L${x + 40},${TB.seat + 34}`} />
        <path d={`M${x - 43},${TB.floor - 40} Q${x - 20},${TB.seat + 70} ${x + 10},${TB.seat + 34}`} />
        <path d={`M${x - 42},${TB.floor - 80} Q${x - 26},${TB.seat + 56} ${x - 12},${TB.seat + 34}`} />
        <path d={`M${x - 40},${TB.seat + 60} L${x + 30},${TB.seat + 34} M${x - 42},${TB.floor - 30} L${x + 8},${TB.seat + 34}`} />
      </g>
    ) : null}
  </g>
);

/** Street + store + table + three stools. Children are drawn on the table/in the scene by the episode. `web` = cobweb on Boyet's stool. */
export const Tambayan: React.FC<{ web?: boolean; stools?: boolean }> = ({ web, stools = true }) => (
  <g>
    <Kalsada fireworks={false} />
    {stools ? TB.stools.map((x, i) => <Stool key={x} x={x} web={web && i === 0} />) : null}
    {/* table */}
    <line x1={TB.table.x0 + 40} y1={TB.top + 20} x2={TB.table.x0 + 24} y2={TB.floor} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
    <line x1={TB.table.x1 - 40} y1={TB.top + 20} x2={TB.table.x1 - 24} y2={TB.floor} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
    <line x1={TB.table.x0 + 40} y1={TB.top + 20} x2={TB.table.x0 + 24} y2={TB.floor} stroke="#5a3a26" strokeWidth={12} strokeLinecap="round" />
    <line x1={TB.table.x1 - 40} y1={TB.top + 20} x2={TB.table.x1 - 24} y2={TB.floor} stroke="#5a3a26" strokeWidth={12} strokeLinecap="round" />
    <rect x={TB.table.x0 - 20} y={TB.top} width={TB.table.x1 - TB.table.x0 + 40} height={26} rx={8} fill="#7a5638" {...ink} />
  </g>
);

/** Stick figure sitting on a stool at x (hip pinned to the seat, feet on the ground toward `facing`). */
export const Upo: React.FC<{
  x: number; look: Look; facing?: 1 | -1; pose?: Partial<Pose>; reach?: Reach; lookAt?: number; brows?: number; pout?: number; eyesClosed?: boolean; holdF?: React.ReactNode; dy?: number;
}> = ({ x, look, facing = 1, pose, reach, lookAt = 0.8, brows, pout, eyesClosed, holdF, dy = 0 }) => (
  <Stick x={x} floor={TB.floor} hip={[x, TB.seat + dy]} facing={facing} look={look} lookAt={lookAt} brows={brows} pout={pout} eyesClosed={eyesClosed} holdF={holdF}
    pose={{ ...STAND, ...pose }} reach={{ footF: [x + facing * 108, TB.floor], footB: [x + facing * 72, TB.floor], ...reach }} />
);

// ---------- things on the table (origin = where they stand on the table surface) ----------
export const Bote: React.FC<{ tip?: boolean }> = ({ tip }) => (
  <g transform={tip ? "translate(0,-14) rotate(90)" : undefined}>
    <path d="M-15,0 v-58 q0,-16 8,-22 v-26 h14 v26 q8,6 8,22 v58Z" fill="#7a4a22" {...ink} strokeWidth={4} />
    <rect x={-15} y={-46} width={30} height={22} fill="#e9c43a" stroke={C.ink} strokeWidth={3} />
    <rect x={-8} y={-112} width={16} height={8} fill="#c9ced3" stroke={C.ink} strokeWidth={3} />
  </g>
);

export const Bucket: React.FC = () => (
  <g>
    {[-34, -8, 20, 42].map((x, i) => (
      <g key={i} transform={`translate(${x},${-70 - (i % 2) * 10}) rotate(${-14 + i * 9})`}><Bote /></g>
    ))}
    <path d="M-66,-96 L66,-96 L52,0 L-52,0Z" fill="#8f969b" {...ink} strokeWidth={5} />
    <path d="M-66,-96 Q0,-190 66,-96" stroke={C.ink} strokeWidth={5} fill="none" />
    {[-36, -6, 26].map((x, i) => (
      <rect key={i} x={x} y={-112 + (i % 2) * 8} width={26} height={22} rx={4} fill="#dff3ff" stroke={C.ink} strokeWidth={3} transform={`rotate(${i * 20 - 14} ${x + 13} -100)`} />
    ))}
  </g>
);

export const Sisig: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect x={-78} y={-12} width={156} height={14} rx={6} fill="#6b4a33" {...ink} strokeWidth={4} />
      <ellipse cx={0} cy={-18} rx={70} ry={16} fill="#17130f" {...ink} strokeWidth={4} />
      <path d="M-52,-20 q10,-36 52,-34 q44,-2 52,34Z" fill="#8a5a2a" {...ink} strokeWidth={4} />
      <circle cx={4} cy={-44} r={13} fill="#fffbe8" stroke={C.ink} strokeWidth={3} />
      <circle cx={4} cy={-44} r={6} fill="#e9a23a" />
      {[-24, 22].map((x, i) => (
        <path key={i} d={`M${x},-64 q${-10 + Math.sin(frame / 6 + i) * 8},-26 0,-54`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />
      ))}
    </g>
  );
};

/** Aling Nena's list: a long strip of paper. `lines` are revealed up to `shown`; `total` is the big number. */
export const Listahan: React.FC<{ w?: number; lines: [string, string][]; shown?: number; total?: string }> = ({ w = 620, lines, shown = lines.length, total }) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={150 + lines.length * 92 + (total ? 210 : 0)} fill={C.paper} {...ink} strokeWidth={8} />
    <text x={0} y={92} textAnchor="middle" fontFamily={FONT.title} fontSize={76} fill={C.ink} letterSpacing={3}>LISTAHAN NG UTANG</text>
    <line x1={-w / 2 + 40} y1={120} x2={w / 2 - 40} y2={120} stroke={C.ink} strokeWidth={5} />
    {lines.map(([item, price], i) =>
      i < shown ? (
        <g key={item}>
          <text x={-w / 2 + 50} y={200 + i * 92} fontFamily={FONT.mono} fontWeight={800} fontSize={48} fill={C.ink}>{item}</text>
          <text x={w / 2 - 50} y={200 + i * 92} textAnchor="end" fontFamily={FONT.mono} fontWeight={800} fontSize={48} fill={C.ink}>{price}</text>
        </g>
      ) : null,
    )}
    {total ? (
      <g>
        <line x1={-w / 2 + 40} y1={170 + lines.length * 92} x2={w / 2 - 40} y2={170 + lines.length * 92} stroke={C.ink} strokeWidth={8} />
        <text x={-w / 2 + 50} y={300 + lines.length * 92} fontFamily={FONT.title} fontSize={58} fill={C.ink}>TOTAL</text>
        <text x={w / 2 - 50} y={310 + lines.length * 92} textAnchor="end" fontFamily={FONT.title} fontSize={112} fill={C.alertRed}>{total}</text>
      </g>
    ) : null}
  </g>
);

/** A crumpled twenty, centred on the origin. */
export const Bente: React.FC = () => (
  <g transform="rotate(-8)">
    <path d="M-150,-66 L-40,-74 L60,-62 L150,-70 L144,62 L40,70 L-50,60 L-150,68Z" fill="#e8892b" {...ink} strokeWidth={6} />
    <circle cx={0} cy={0} r={40} fill="#f3b877" stroke={C.ink} strokeWidth={4} />
    <text x={-98} y={22} textAnchor="middle" fontFamily={FONT.title} fontSize={62} fill={C.ink}>20</text>
    <text x={98} y={22} textAnchor="middle" fontFamily={FONT.title} fontSize={62} fill={C.ink}>20</text>
    <path d="M-60,-70 L-40,66 M50,-64 L70,68" stroke={C.ink} strokeWidth={3} opacity={0.35} />
  </g>
);
