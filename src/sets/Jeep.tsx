import React from "react";
import { random, useCurrentFrame } from "remotion";
import { type Look, type Pose, STAND, Stick } from "../kit/Stick";
import { C, FONT } from "../kit/style";

/**
 * Jeepney set: the jeep from the side (`Jeepney`) and the inside seen as a cutaway (`JeepLoob`),
 * plus `Seated` (a stick figure on the bench) and `Driver`. Same flat ink style as the rest of the engine.
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

/** Anchors inside the jeep (world px). */
export const JL = {
  floor: 1620, // jeep floor the feet rest on
  seat: 1405, // hip height when seated
  driverX: 930,
  wheel: [1000, 1170] as [number, number], // steering wheel centre
  wheelR: 72,
  window: { y0: 690, y1: 1010 },
};

const Wheel: React.FC<{ x: number; r?: number; spin?: number }> = ({ x, r = 64, spin = 0 }) => (
  <g transform={`translate(${x},${-r})`}>
    <circle r={r} fill="#17130f" stroke={C.ink} strokeWidth={6} />
    <circle r={r * 0.58} fill="#c9ced3" stroke={C.ink} strokeWidth={4} />
    <g transform={`rotate(${spin})`}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={0} y1={0} x2={Math.cos((i / 6) * Math.PI * 2) * r * 0.54} y2={Math.sin((i / 6) * Math.PI * 2) * r * 0.54} stroke={C.ink} strokeWidth={5} />
      ))}
    </g>
    <circle r={r * 0.14} fill={C.ink} />
  </g>
);

/**
 * Jeepney seen from the side, drawn at the origin (ground, midway between the wheels), facing +x.
 * `spin` = wheel rotation, `pitch` = nose-dive in degrees (braking), `heads` = passenger heads in the windows.
 */
export const Jeepney: React.FC<{ spin?: number; pitch?: number; heads?: Look[]; bounce?: number; light?: number; name?: string }> = ({
  spin = 0, pitch = 0, heads = [], bounce = 0, light = 0.6, name = "BIYAHENG LANGIT",
}) => {
  const frame = useCurrentFrame();
  const dy = bounce ? Math.sin(frame * 1.7) * bounce : 0;
  return (
    <g>
      <ellipse cx={0} cy={-4} rx={470} ry={22} fill="#000" opacity={0.45} />
      {light > 0 ? <polygon points="470,-200 1100,-300 1100,-30 470,-120" fill="#fff1c4" opacity={0.18 * light} /> : null}
      <Wheel x={-250} spin={spin} />
      <Wheel x={270} spin={spin} />
      <g transform={`translate(0,${dy}) rotate(${pitch} 0 -120)`}>
        {/* lower body */}
        <path d="M-440,-70 L-440,-300 L250,-300 L300,-210 L450,-200 L460,-70Z" fill="#c9ced3" {...ink} strokeWidth={7} />
        {/* wheel arches */}
        <path d="M-330,-70 a80,80 0 0 1 160,0Z" fill="#1a1412" {...ink} />
        <path d="M190,-70 a80,80 0 0 1 160,0Z" fill="#1a1412" {...ink} />
        {/* stripes + name */}
        <rect x={-430} y={-178} width={640} height={26} fill={C.alertRed} {...ink} strokeWidth={3} />
        <rect x={-430} y={-150} width={640} height={16} fill={C.capYellow} {...ink} strokeWidth={3} />
        <text x={-110} y={-112} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={C.signBlue} letterSpacing={2}>{name}</text>
        {/* hood */}
        <path d="M300,-210 L450,-200 L460,-70 L300,-70Z" fill="#b4bbc0" {...ink} strokeWidth={5} />
        <rect x={420} y={-190} width={30} height={100} rx={6} fill="#8f969b" {...ink} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={426} y1={-180 + i * 24} x2={444} y2={-180 + i * 24} stroke={C.ink} strokeWidth={3} />)}
        <ellipse cx={452} cy={-130} rx={12} ry={22} fill={light > 0 ? "#fffbe8" : "#d8d3bd"} {...ink} strokeWidth={4} />
        <rect x={290} y={-80} width={190} height={20} rx={8} fill="#8f969b" {...ink} />
        {/* side windows (open) */}
        <rect x={-420} y={-290} width={640} height={110} fill="#1d1712" {...ink} strokeWidth={5} />
        {heads.map((h, i) => (
          <g key={i}>
            <circle cx={-370 + i * 112 + Math.sin(frame / 7 + i) * 3} cy={-218 + Math.sin(frame / 5 + i * 2) * 3} r={34} fill={h.skin ?? C.skin} stroke={C.ink} strokeWidth={6} />
            <rect x={-404 + i * 112} y={-200} width={70} height={30} fill={h.body} />
            {[-1, 1].map((s) => <circle key={s} cx={-370 + i * 112 + s * 8 + 8} cy={-220} r={6} fill={C.ink} />)}
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-330 + i * 112} y={-290} width={14} height={110} fill="#c9ced3" {...ink} strokeWidth={3} />)}
        {/* windshield */}
        <path d="M250,-300 L300,-210 L300,-290Z" fill="#7fd6ff" opacity={0.7} {...ink} strokeWidth={5} />
        <path d="M226,-300 L300,-296 L300,-210 L252,-300Z" fill="#7fd6ff" opacity={0.6} {...ink} strokeWidth={5} />
        {/* roof + visor + rack */}
        <rect x={-460} y={-330} width={740} height={34} rx={6} fill={C.alertRed} {...ink} strokeWidth={6} />
        <path d="M280,-330 L360,-318 L300,-296 L280,-296Z" fill={C.alertRed} {...ink} strokeWidth={5} />
        <rect x={-440} y={-362} width={620} height={16} fill="#8f969b" {...ink} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-420 + i * 150} y={-348} width={10} height={20} fill="#8f969b" {...ink} strokeWidth={3} />)}
        {/* chrome horses on the hood */}
        {[0, 1].map((i) => (
          <path key={i} d={`M${340 + i * 40},-212 l10,-26 l12,4 l-2,10 l10,-6 l4,8 l-14,14Z`} fill="#e6eaee" {...ink} strokeWidth={3} />
        ))}
        {/* rear step */}
        <rect x={-500} y={-96} width={70} height={16} rx={6} fill="#8f969b" {...ink} />
        <line x1={-440} y1={-300} x2={-440} y2={-70} stroke={C.ink} strokeWidth={7} />
      </g>
    </g>
  );
};

/** Buildings sliding past the open windows. `scroll` in px (increase to move the street). */
const Labas: React.FC<{ scroll: number }> = ({ scroll }) => {
  const W = 1700;
  const blocks = Array.from({ length: 9 }).map((_, i) => ({ x: i * 190, w: 150 + random(`jb${i}`) * 50, h: 170 + random(`jh${i}`) * 170, c: ["#2a2026", "#33262a", "#2c2228", "#35282a"][i % 4] }));
  return (
    <g>
      <rect x={0} y={JL.window.y0} width={1080} height={JL.window.y1 - JL.window.y0} fill="#241828" />
      {blocks.map((b, i) => {
        const x = ((((b.x - scroll) % W) + W) % W) - 200;
        return (
          <g key={i}>
            <rect x={x} y={JL.window.y1 - b.h} width={b.w} height={b.h} fill={b.c} {...ink} />
            {[0.2, 0.6].map((p, k) => (
              <rect key={k} x={x + b.w * p} y={JL.window.y1 - b.h * 0.7} width={b.w * 0.2} height={b.h * 0.25} fill={random(`jw${i}${k}`) > 0.3 ? C.amber : "#1a1412"} {...ink} strokeWidth={3} />
            ))}
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const x = ((((i * 430 - scroll * 1.3) % W) + W) % W) - 200;
        return <rect key={i} x={x} y={JL.window.y0 + 40} width={16} height={JL.window.y1 - JL.window.y0 - 40} fill="#241a16" {...ink} />;
      })}
    </g>
  );
};

/**
 * Inside the jeep, cut away from the side: ceiling with grab handles, open windows with the street going by,
 * the long bench, and the driver's cabin on the right (steering wheel, dashboard, the classic sign).
 * `scroll` moves the street outside; `sign` = the sign above the driver.
 */
export const JeepLoob: React.FC<{ scroll?: number; sign?: string; cabin?: boolean }> = ({ scroll = 0, sign = "GOD KNOWS HUDAS NOT PAY", cabin = true }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 9) * 4;
  return (
    <g>
      <defs>
        <radialGradient id="jlWarm">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.4} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* ceiling */}
      <rect width={1080} height={JL.window.y0} fill="#5a2a2c" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={0} y1={80 + i * 90} x2={1080} y2={80 + i * 90} stroke="#4a2224" strokeWidth={6} />
      ))}
      <circle cx={420} cy={420} r={420} fill="url(#jlWarm)" />
      {/* bulb */}
      <rect x={400} y={540} width={60} height={22} rx={8} fill="#fff1c4" {...ink} strokeWidth={3} />
      {/* handrail + grab handles */}
      <rect x={0} y={600} width={cabin ? 840 : 1080} height={18} rx={9} fill="#c9ced3" {...ink} />
      {[120, 330, 540, 750].map((x) => (
        <g key={x} transform={`translate(${x},618) rotate(${sway})`}>
          <line x1={0} y1={0} x2={0} y2={70} stroke={C.ink} strokeWidth={7} />
          <rect x={-26} y={70} width={52} height={30} rx={10} fill={C.capYellow} {...ink} strokeWidth={3.5} />
        </g>
      ))}
      {/* windows */}
      <Labas scroll={scroll} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-10 + i * 215} y={JL.window.y0 - 10} width={22} height={JL.window.y1 - JL.window.y0 + 20} fill="#c9ced3" {...ink} />
      ))}
      <rect x={0} y={JL.window.y0 - 24} width={1080} height={22} fill="#c9ced3" {...ink} />
      {/* wall panel below the windows */}
      <rect x={0} y={JL.window.y1} width={1080} height={JL.seat - JL.window.y1} fill="#8f969b" {...ink} />
      <rect x={0} y={JL.window.y1 + 60} width={1080} height={30} fill={C.alertRed} {...ink} strokeWidth={3} />
      <rect x={0} y={JL.window.y1 + 96} width={1080} height={18} fill={C.capYellow} {...ink} strokeWidth={3} />
      {/* bench */}
      <rect x={0} y={JL.seat - 12} width={cabin ? 850 : 1080} height={56} rx={14} fill="#7a3a2a" {...ink} strokeWidth={6} />
      <rect x={0} y={JL.seat + 44} width={cabin ? 850 : 1080} height={JL.floor - JL.seat - 44} fill="#3a2a26" {...ink} />
      {/* floor */}
      <rect x={0} y={JL.floor} width={1080} height={1920 - JL.floor} fill="#2a2420" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={i * 200} y1={JL.floor} x2={i * 200 + 60} y2={1920} stroke="#1f1a17" strokeWidth={5} />
      ))}
      {cabin ? (
        <g>
          {/* partition + dashboard */}
          <rect x={846} y={620} width={14} height={JL.floor - 620} fill="#c9ced3" {...ink} />
          <rect x={860} y={1230} width={220} height={150} rx={10} fill="#3a3942" {...ink} strokeWidth={6} />
          {[0, 1, 2].map((i) => <circle key={i} cx={900 + i * 56} cy={1300} r={18} fill="#1a1412" stroke="#8f969b" strokeWidth={4} />)}
          {/* steering column + wheel */}
          <line x1={JL.wheel[0]} y1={JL.wheel[1]} x2={1060} y2={1290} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
          <line x1={JL.wheel[0]} y1={JL.wheel[1]} x2={1060} y2={1290} stroke="#3a3942" strokeWidth={12} strokeLinecap="round" />
          <circle cx={JL.wheel[0]} cy={JL.wheel[1]} r={JL.wheelR} fill="none" stroke={C.ink} strokeWidth={26} />
          <circle cx={JL.wheel[0]} cy={JL.wheel[1]} r={JL.wheelR} fill="none" stroke="#1c1c1c" strokeWidth={16} />
          <circle cx={JL.wheel[0]} cy={JL.wheel[1]} r={16} fill="#1c1c1c" {...ink} />
          {/* fare box + rosary */}
          <rect x={870} y={1140} width={70} height={50} rx={8} fill={C.steel} {...ink} />
          <path d={`M900,640 q${30 + sway * 2},120 60,0`} stroke="#d9a938" strokeWidth={5} fill="none" />
          <circle cx={960 + sway * 2} cy={700} r={10} fill="#d9a938" {...ink} strokeWidth={3} />
          {/* the sign */}
          <rect x={858} y={640} width={212} height={46} rx={6} fill={C.paper} {...ink} />
          <text x={964} y={672} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={20} fill={C.alertRed}>{sign}</text>
        </g>
      ) : null}
    </g>
  );
};

/** Stick figure sitting on the bench. `hands` = where the front hand goes (default: on the lap). */
export const Seated: React.FC<{ x: number; look: Look; facing?: 1 | -1; scale?: number; hands?: [number, number]; handB?: [number, number]; pose?: Partial<Pose>; brows?: number; pout?: number; lookAt?: number; holdF?: React.ReactNode; dy?: number }> = ({
  x, look, facing = 1, scale = 1, hands, handB, pose, brows, pout, lookAt = 0.8, holdF, dy = 0,
}) => {
  const f = facing;
  const hip: [number, number] = [x, JL.seat + dy];
  return (
    <Stick
      x={x} floor={JL.floor} hip={hip} scale={scale} facing={facing} look={look} lookAt={lookAt} brows={brows} pout={pout} holdF={holdF}
      pose={{ ...STAND, lean: 0.04, ...pose }}
      reach={{
        footF: [x + f * 118 * scale, JL.floor], footB: [x + f * 60 * scale, JL.floor],
        handF: hands ?? [x + f * 92 * scale, JL.seat - 10 * scale],
        ...(handB ? { handB } : { handB: [x + f * 60 * scale, JL.seat - 6 * scale] }),
      }}
    />
  );
};

/** The driver at the wheel (facing +x). `handF` overrides the front hand (taking the fare). */
export const Driver: React.FC<{ look: Look; brows?: number; lookAt?: number; handF?: [number, number]; holdF?: React.ReactNode; headTilt?: number }> = ({ look, brows, lookAt = 0.9, handF, holdF, headTilt = 0 }) => {
  const [wx, wy] = JL.wheel;
  return (
    <Stick
      x={JL.driverX} floor={JL.floor} hip={[JL.driverX, JL.seat - 20]} look={look} lookAt={lookAt} brows={brows} holdF={holdF}
      pose={{ ...STAND, lean: 0.12, headTilt }}
      reach={{ footF: [JL.driverX + 150, JL.floor], footB: [JL.driverX + 90, JL.floor], handB: [wx - 20, wy + 50], handF: handF ?? [wx + 10, wy - 66] }}
    />
  );
};

/** Jagged shout bubble with the text inside, tail pointing down-left. */
export const Sigaw: React.FC<{ text: string; soft?: boolean; color?: string; size?: number }> = ({ text, soft = false, color = C.capYellow, size = 96 }) => {
  const w = text.length * size * 0.55 + 70;
  const h = size + 50;
  const pts = soft
    ? null
    : Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = i % 2 ? 1 : 1.22;
        return `${Math.cos(a) * (w / 2) * r},${Math.sin(a) * (h / 2) * r}`;
      }).join(" ");
  return (
    <g>
      {soft ? (
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fffbe8" {...ink} strokeWidth={7} />
      ) : (
        <polygon points={pts ?? ""} fill="#fffbe8" {...ink} strokeWidth={7} />
      )}
      <path d={`M${-w * 0.2},${h * 0.4} l-40,70 l80,-50Z`} fill="#fffbe8" {...ink} strokeWidth={6} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={color} stroke={C.ink} strokeWidth={size * 0.08} paintOrder="stroke fill">{text}</text>
    </g>
  );
};
