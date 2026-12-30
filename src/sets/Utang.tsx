import React from "react";
import { useCurrentFrame } from "remotion";
import type { Pose } from "../kit/Stick";
import { C, FONT } from "../kit/style";

/** Props for "Utang kay Aling Nena": the WANTED tarpaulin, disguise pieces, the calendar, the detour map, a broom. */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

/**
 * Where a Stick's head centre ends up (world px), for drawing shades / a headband on it.
 * Mirrors the rig maths in kit/Stick.tsx. Pass `hip` when the Stick is hip-pinned.
 */
export const headAt = (x: number, floor: number, pose: Pose, facing: 1 | -1 = 1, scale = 1, hip?: [number, number]): [number, number] => {
  const low = (l: readonly [number, number]) => Math.cos(l[0]) * 128 + Math.cos(l[0] - l[1]) * 126;
  const ox = hip ? hip[0] : x;
  const oy = hip ? hip[1] : floor - Math.max(low(pose.legF), low(pose.legB)) * scale;
  const tilt = pose.headTilt ?? 0;
  return [
    ox + (Math.sin(pose.lean) * 190 + Math.sin(pose.lean + tilt) * 86) * facing * scale,
    oy - (Math.cos(pose.lean) * 190 + Math.cos(pose.lean + tilt) * 86) * scale,
  ];
};

/** Dark shades drawn over a head centred at (x, y). `r` = head radius (68 x scale). */
export const Shades: React.FC<{ x: number; y: number; r?: number; facing?: 1 | -1; lookAt?: number }> = ({ x, y, r = 68, facing = 1, lookAt = 0.5 }) => {
  const cx = x + lookAt * 0.22 * r * facing;
  const cy = y + r * 0.02;
  return (
    <g>
      <line x1={cx - r * 0.95} y1={cy - r * 0.08} x2={cx + r * 0.95} y2={cy - r * 0.08} stroke={C.ink} strokeWidth={r * 0.1} strokeLinecap="round" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={cx + s * r * 0.3 - r * 0.25} y={cy - r * 0.2} width={r * 0.5} height={r * 0.38} rx={r * 0.1} fill="#0c0908" stroke={C.ink} strokeWidth={4} />
          <line x1={cx + s * r * 0.3 - r * 0.14} y1={cy - r * 0.1} x2={cx + s * r * 0.3 - r * 0.02} y2={cy - r * 0.1} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        </g>
      ))}
    </g>
  );
};

/** Red ninja headband on a head centred at (x, y); the tails flap behind (opposite `facing`). */
export const Headband: React.FC<{ x: number; y: number; r?: number; facing?: 1 | -1 }> = ({ x, y, r = 68, facing = 1 }) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame / 3) * 10;
  const bx = x - facing * r * 0.88;
  const by = y - r * 0.44;
  return (
    <g>
      {[0, 1].map((i) => (
        <path key={i} d={`M${bx},${by} q${-facing * 40},${-10 + i * 26 + flap * (i ? 1 : -1)} ${-facing * 88},${4 + i * 30 + flap}`} stroke={C.ink} strokeWidth={22} fill="none" strokeLinecap="round" />
      ))}
      {[0, 1].map((i) => (
        <path key={i} d={`M${bx},${by} q${-facing * 40},${-10 + i * 26 + flap * (i ? 1 : -1)} ${-facing * 88},${4 + i * 30 + flap}`} stroke={C.tvRed} strokeWidth={12} fill="none" strokeLinecap="round" />
      ))}
      <line x1={x - r * 0.88} y1={by} x2={x + r * 0.88} y2={by} stroke={C.ink} strokeWidth={r * 0.34} strokeLinecap="round" />
      <line x1={x - r * 0.88} y1={by} x2={x + r * 0.88} y2={by} stroke={C.tvRed} strokeWidth={r * 0.2} strokeLinecap="round" />
    </g>
  );
};

/**
 * The tarpaulin, hung on ropes. Origin = top centre. `photo` is drawn inside the mugshot frame
 * (local coords; the frame is x -w/2+40..-w/2+340, y 200..540). `wanted` prints the header;
 * leave it off when a Stamp lands there instead. `name` / `amount` show the right-hand text.
 */
export const Tarp: React.FC<{ w?: number; h?: number; photo?: React.ReactNode; wanted?: boolean; name?: boolean; amount?: string; ropes?: boolean }> = ({
  w = 860, h = 600, photo, wanted, name = true, amount, ropes = true,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 16) * 5;
  const x0 = -w / 2;
  const tx = x0 + 370;
  return (
    <g>
      {ropes ? (
        <g stroke="#0c0908" strokeWidth={7} strokeLinecap="round">
          <line x1={x0 + 16} y1={16} x2={x0 - 190} y2={-150} />
          <line x1={-x0 - 16} y1={16} x2={-x0 + 190} y2={-150} />
          <line x1={x0 + 16} y1={h - 16} x2={x0 - 190} y2={h + 90} />
          <line x1={-x0 - 16} y1={h - 16} x2={-x0 + 190} y2={h + 90} />
        </g>
      ) : null}
      <path d={`M${x0},0 L${-x0},0 L${-x0},${h} Q${-x0 / 2},${h + 14 + sway} 0,${h} Q${x0 / 2},${h - 14 - sway} ${x0},${h}Z`} fill="#f2ead2" {...ink} strokeWidth={9} />
      <rect x={x0 + 14} y={14} width={w - 28} height={h - 30} fill="none" stroke={C.tvRed} strokeWidth={7} />
      {[[x0 + 16, 16], [-x0 - 16, 16], [x0 + 16, h - 16], [-x0 - 16, h - 16]].map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r={11} fill="#8f969b" stroke={C.ink} strokeWidth={4} />
      ))}
      {wanted ? <text x={0} y={170} textAnchor="middle" fontFamily={FONT.title} fontSize={160} fill={C.tvRed} letterSpacing={10}>WANTED</text> : null}
      {/* mugshot */}
      <clipPath id="unTarpPhoto"><rect x={x0 + 40} y={200} width={300} height={340} /></clipPath>
      <rect x={x0 + 40} y={200} width={300} height={340} fill="#aeb9be" {...ink} strokeWidth={7} />
      <g clipPath="url(#unTarpPhoto)">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={x0 + 40} y1={236 + i * 62} x2={x0 + 340} y2={236 + i * 62} stroke="#7f8a90" strokeWidth={4} />
        ))}
        {photo}
      </g>
      <rect x={x0 + 40} y={200} width={300} height={340} fill="none" {...ink} strokeWidth={7} />
      {name ? <text x={tx} y={318} fontFamily={FONT.title} fontSize={124} fill={C.ink} letterSpacing={4}>JEPOY</text> : null}
      {amount ? (
        <g>
          <text x={tx} y={386} fontFamily={FONT.mono} fontWeight={800} fontSize={50} fill={C.ink} letterSpacing={4}>UTANG:</text>
          <text x={tx} y={522} fontFamily={FONT.title} fontSize={132} fill={C.tvRed}>{amount}</text>
        </g>
      ) : null}
      {name ? <text x={tx} y={566} fontFamily={FONT.mono} fontWeight={800} fontSize={27} fill={C.ink} letterSpacing={2}>HANAPIN SI ALING NENA</text> : null}
    </g>
  );
};

/** Daytime sky + noon sun, to pass as `sky` to Kalsada. */
export const ArawSky: React.FC<{ sun?: [number, number] }> = ({ sun = [830, 700] }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width={1080} height={1520} fill="#6fa9cf" />
      <rect y={900} width={1080} height={620} fill="#f3d9a0" opacity={0.45} />
      <circle cx={sun[0]} cy={sun[1]} r={230} fill="#fff1c4" opacity={0.28 + 0.06 * Math.sin(frame / 5)} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + frame / 40;
        return <line key={i} x1={sun[0] + Math.cos(a) * 120} y1={sun[1] + Math.sin(a) * 120} x2={sun[0] + Math.cos(a) * 168} y2={sun[1] + Math.sin(a) * 168} stroke="#ffc338" strokeWidth={14} strokeLinecap="round" />;
      })}
      <circle cx={sun[0]} cy={sun[1]} r={96} fill="#ffc338" {...ink} strokeWidth={7} />
    </g>
  );
};

/** Wall calendar, every day crossed out. Origin = top centre; 640 x 800. */
export const Kalendaryo: React.FC<{ month: string; note?: string }> = ({ month, note = "BUKAS NA LANG" }) => (
  <g>
    <rect x={-320} y={0} width={640} height={800} fill="#fffbe8" {...ink} strokeWidth={9} />
    <rect x={-320} y={0} width={640} height={176} fill={C.tvRed} {...ink} strokeWidth={9} />
    <text x={0} y={132} textAnchor="middle" fontFamily={FONT.title} fontSize={112} fill="#fff1c4" letterSpacing={4}>{month}</text>
    <circle cx={0} cy={-6} r={18} fill="#8f969b" stroke={C.ink} strokeWidth={6} />
    {Array.from({ length: 35 }).map((_, i) => {
      const cx = -246 + (i % 7) * 82;
      const cy = 248 + Math.floor(i / 7) * 82;
      if (i >= 31) return null;
      return (
        <g key={i}>
          <text x={cx} y={cy + 14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={38} fill={C.ink}>{i + 1}</text>
          <path d={`M${cx - 24},${cy - 24} L${cx + 24},${cy + 26} M${cx + 24},${cy - 24} L${cx - 24},${cy + 26}`} stroke={C.alertRed} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
        </g>
      );
    })}
    <text x={0} y={742} textAnchor="middle" fontFamily={FONT.hand} fontSize={70} fill={C.ink}>{note}</text>
  </g>
);

/** Top-down map: the short way passes the store (blocked), the long way goes round the block. `t` 0..1 draws the detour. */
const ROUTE: [number, number][] = [[210, 1260], [210, 640], [870, 640], [870, 1260]];
export const Mapa: React.FC<{ t: number; hair?: string }> = ({ t, hair = "#d9a441" }) => {
  const frame = useCurrentFrame();
  const total = 620 + 660 + 620;
  let left = t * total;
  const pts: [number, number][] = [ROUTE[0]];
  for (let i = 1; i < ROUTE.length && left > 0; i++) {
    const [ax, ay] = ROUTE[i - 1];
    const [bx, by] = ROUTE[i];
    const len = Math.hypot(bx - ax, by - ay);
    const k = Math.min(1, left / len);
    pts.push([ax + (bx - ax) * k, ay + (by - ay) * k]);
    left -= len;
  }
  const [hx, hy] = pts[pts.length - 1];
  const pulse = 0.5 + 0.5 * Math.sin(frame / 4);
  const loop = "M210,640 L870,640 L870,1260 L210,1260Z";
  return (
    <g>
      <path d={loop} stroke={C.ink} strokeWidth={112} fill="none" strokeLinejoin="round" />
      <path d={loop} stroke="#3b3130" strokeWidth={98} fill="#22302c" strokeLinejoin="round" />
      {/* houses inside the block */}
      {Array.from({ length: 12 }).map((_, i) => {
        const bx = 290 + (i % 4) * 134;
        const by = 720 + Math.floor(i / 4) * 124;
        if (i >= 8 && (i === 9 || i === 10)) return null;
        return (
          <g key={i}>
            <rect x={bx} y={by} width={98} height={88} fill={["#4a3a3f", "#3f4a52", "#54463a"][i % 3]} {...ink} />
            <line x1={bx} y1={by + 44} x2={bx + 98} y2={by + 44} stroke={C.ink} strokeWidth={4} />
          </g>
        );
      })}
      {/* the store, facing the short road */}
      <circle cx={540} cy={1232} r={150 + pulse * 14} fill={C.alertRed} opacity={0.2 + 0.14 * pulse} />
      <circle cx={540} cy={1232} r={150 + pulse * 14} fill="none" stroke={C.alertRed} strokeWidth={6} strokeDasharray="20 14" />
      <rect x={440} y={1088} width={200} height={96} fill="#4a3324" {...ink} strokeWidth={6} />
      <rect x={428} y={1066} width={224} height={40} fill={C.tvRed} {...ink} strokeWidth={6} />
      <text x={540} y={1098} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill="#fff1c4">SARI-SARI</text>
      <rect x={476} y={1122} width={128} height={46} fill={C.amber} {...ink} />
      {/* the short way: blocked */}
      <line x1={270} y1={1260} x2={810} y2={1260} stroke="#c9c4b4" strokeWidth={9} strokeDasharray="22 20" opacity={0.55} />
      <path d="M494,1214 L586,1306 M586,1214 L494,1306" stroke={C.ink} strokeWidth={34} strokeLinecap="round" />
      <path d="M494,1214 L586,1306 M586,1214 L494,1306" stroke={C.alertRed} strokeWidth={20} strokeLinecap="round" />
      {/* the long way */}
      {pts.length > 1 ? <path d={`M${pts.map((p) => p.join(",")).join("L")}`} stroke={C.capYellow} strokeWidth={15} fill="none" strokeDasharray="30 20" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {/* home and the tambayan */}
      <g transform="translate(210,1260)">
        <rect x={-46} y={-30} width={92} height={70} fill="#efe9d6" {...ink} strokeWidth={6} />
        <path d="M-64,-30 L0,-84 L64,-30Z" fill="#8a3a2f" {...ink} strokeWidth={6} />
      </g>
      <g transform="translate(870,1260)">
        <circle r={50} fill={C.optionGreen} {...ink} strokeWidth={6} />
        <path d="M0,-30 L9,-9 L31,-9 L13,5 L20,27 L0,14 L-20,27 L-13,5 L-31,-9 L-9,-9Z" fill="#fffbe8" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* him */}
      <g transform={`translate(${hx},${hy})`}>
        <circle r={44} fill={C.skin} {...ink} strokeWidth={7} />
        <path d="M-44,2 A44,44 0 0 1 44,-2 Q10,-26 -44,2Z" fill={hair} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={-11} cy={6} r={5.5} fill={C.ink} />
        <circle cx={11} cy={6} r={5.5} fill={C.ink} />
      </g>
    </g>
  );
};

/** Walis tambo, held at the origin (the hand); the bristles reach down to `len` px below. */
export const Walis: React.FC<{ len?: number; tilt?: number }> = ({ len = 250, tilt = 14 }) => (
  <g transform={`rotate(${tilt})`}>
    <line x1={0} y1={-150} x2={0} y2={len - 70} stroke={C.ink} strokeWidth={20} strokeLinecap="round" />
    <line x1={0} y1={-150} x2={0} y2={len - 70} stroke="#8a5a2a" strokeWidth={10} strokeLinecap="round" />
    <path d={`M-16,${len - 80} L16,${len - 80} L58,${len} L-58,${len}Z`} fill="#d9b25a" {...ink} strokeWidth={5} />
    {[-30, -10, 10, 30].map((x) => (
      <line key={x} x1={x * 0.4} y1={len - 70} x2={x} y2={len - 6} stroke={C.ink} strokeWidth={3} />
    ))}
    <rect x={-20} y={len - 94} width={40} height={20} fill={C.tvRed} {...ink} strokeWidth={4} />
  </g>
);
