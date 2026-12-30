import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { Kaldero, Parol, PF, PinoyDefs } from "./Pinoy";

/**
 * Pinoy kitchen for the holiday-leftovers shorts, same flat ink style as `Pinoy.tsx`.
 * Anchors: `KU.stove` (top of the burner where a pot sits), `KU.ref` (box), `KU.counter` (top y).
 */
export const KU = {
  stove: [330, 1340] as [number, number],
  counter: { x: 40, top: 1380, w: 600 },
  ref: { x: 720, y: 900, w: 290, h: PF.floor - 900 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
/** x of the pot on the left (-1) or right (1) burner; the pot's rim is at about y = KU.stove[1] - 94. */
export const potX = (burner: -1 | 1 = -1) => KU.stove[0] + burner * 85;

/** Rising steam: three wavy lines that drift up and fade. `x,y` = where it starts. */
export const Steam: React.FC<{ x: number; y: number; n?: number; size?: number; color?: string }> = ({ x, y, n = 3, size = 1, color = "#fff1c4" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame + i * 11) % 34) / 34;
        const dx = (i - (n - 1) / 2) * 46 * size;
        const sway = Math.sin(frame / 5 + i) * 12 * size;
        return (
          <path
            key={i}
            d={`M${x + dx},${y - t * 150 * size} q${18 * size + sway},${-28 * size} 0,${-56 * size} q${-18 * size - sway},${-28 * size} 0,${-56 * size}`}
            stroke={color} strokeWidth={9 * size} fill="none" strokeLinecap="round" opacity={0.6 * (1 - t)}
          />
        );
      })}
    </g>
  );
};

/** Stink lines: like steam, but green and jittery (food that has turned). */
export const Baho: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 1 }) => <Steam x={x} y={y} size={size} color="#9fd65a" />;

/** Gas flame under a pot. */
const Apoy: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[-1, 0, 1].map((k) => {
        const h = 26 + 10 * Math.abs(Math.sin(frame / 2.3 + k));
        return <path key={k} d={`M${x + k * 34 - 12},${y} q12,-${h} 24,0Z`} fill={k ? "#4f9cff" : "#ffd36a"} opacity={0.9} />;
      })}
    </g>
  );
};

/**
 * Kitchen: tiled wall, window with a parol, hanging bulb, counter with a stove, refrigerator on the right,
 * wall calendar. `day` = number shown on the calendar. `pot` draws a pot on the stove (with flame and steam
 * when `cooking`). `refOpen` 0..1 swings the ref door open and shows the shelves (`shelves` renders inside).
 */
export const Kusina: React.FC<{ day?: number; month?: string; pot?: boolean; burner?: -1 | 1; cooking?: boolean; refOpen?: number; shelves?: React.ReactNode; parol?: boolean }> = ({
  day = 25, month = "DIS", pot = true, burner = -1, cooking = true, refOpen = 0, shelves, parol = true,
}) => {
  const frame = useCurrentFrame();
  const R = KU.ref;
  const Ct = KU.counter;
  const [sx, sy] = KU.stove;
  const px = potX(burner);
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#2b2a22" />
      {/* tiles */}
      <rect x={0} y={1000} width={1080} height={PF.floor - 1000 - 140} fill="#3a3b31" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 95} y1={1000} x2={i * 95} y2={PF.floor - 140} stroke="#2b2a22" strokeWidth={5} />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={1000 + i * 95} x2={1080} y2={1000 + i * 95} stroke="#2b2a22" strokeWidth={5} />
      ))}
      {/* window */}
      <rect x={110} y={560} width={360} height={360} fill="#4a3324" {...ink} />
      <svg x={130} y={580} width={320} height={320} viewBox="130 580 320 320">
        <rect x={130} y={580} width={320} height={320} fill="url(#phSky)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={140 + random(`kw${i}`) * 300} cy={590 + random(`kz${i}`) * 220} r={2 + random(`kr${i}`) * 2} fill="#fffbe8" opacity={0.4 + 0.4 * Math.abs(Math.sin(frame / 18 + i))} />
        ))}
      </svg>
      <line x1={290} y1={580} x2={290} y2={900} stroke="#4a3324" strokeWidth={14} />
      <line x1={130} y1={740} x2={450} y2={740} stroke="#4a3324" strokeWidth={14} />
      {parol ? <Parol x={290} y={470} r={52} /> : null}
      {/* calendar */}
      <g>
        <rect x={560} y={620} width={190} height={230} rx={8} fill={C.paper} {...ink} strokeWidth={6} />
        <rect x={560} y={620} width={190} height={64} rx={8} fill={C.alertRed} {...ink} strokeWidth={6} />
        <text x={655} y={668} textAnchor="middle" fontFamily={FONT.title} fontSize={46} fill="#fff1c4">{month}</text>
        <text x={655} y={810} textAnchor="middle" fontFamily={FONT.title} fontSize={124} fill={C.ink}>{day}</text>
        <circle cx={655} cy={608} r={8} fill={C.steel} {...ink} strokeWidth={3} />
      </g>
      {/* bulb */}
      <line x1={520} y1={0} x2={520} y2={300} stroke={C.ink} strokeWidth={5} />
      <circle cx={520} cy={322} r={24} fill="#fff1c4" {...ink} />
      <circle cx={520} cy={340} r={360} fill="url(#phWarm)" opacity={0.5} />
      {/* floor */}
      <rect x={0} y={PF.floor - 140} width={1080} height={1920 - PF.floor + 140} fill="#1c1812" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={PF.floor - 100 + i * 90} x2={1080} y2={PF.floor - 100 + i * 90} stroke="#130f0b" strokeWidth={5} />
      ))}
      {/* counter + cabinet */}
      <rect x={Ct.x} y={Ct.top + 40} width={Ct.w} height={PF.floor - Ct.top - 40} fill="#5a3d2a" {...ink} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={Ct.x + 24 + i * 190} y={Ct.top + 70} width={160} height={PF.floor - Ct.top - 100} rx={6} fill="#4a3324" {...ink} strokeWidth={3.5} />
          <circle cx={Ct.x + 104 + i * 190} cy={Ct.top + 130} r={9} fill={C.amber} {...ink} strokeWidth={3} />
        </g>
      ))}
      <rect x={Ct.x - 10} y={Ct.top} width={Ct.w + 20} height={44} rx={8} fill="#8a8f86" {...ink} />
      {/* stove */}
      <rect x={sx - 170} y={sy} width={340} height={44} rx={10} fill="#d9d4c6" {...ink} />
      {[-85, 85].map((dx) => (
        <g key={dx}>
          <ellipse cx={sx + dx} cy={sy + 8} rx={62} ry={16} fill="#2a2a2a" {...ink} />
          <ellipse cx={sx + dx} cy={sy + 8} rx={40} ry={10} fill="none" stroke="#5c5c5c" strokeWidth={4} />
        </g>
      ))}
      {[-120, -40, 40, 120].map((dx) => (
        <circle key={dx} cx={sx + dx} cy={sy + 60} r={9} fill="#2a2a2a" {...ink} strokeWidth={3} />
      ))}
      {pot ? (
        <g>
          {cooking ? <Apoy x={px} y={sy + 4} /> : null}
          <g transform={`translate(${px},${sy - 72})`}>
            <Kaldero />
          </g>
          {cooking ? <Steam x={px} y={sy - 100} /> : null}
        </g>
      ) : null}
      {/* refrigerator */}
      <rect x={R.x} y={R.y} width={R.w} height={R.h} rx={16} fill="#d9e2e6" {...ink} strokeWidth={6} />
      <line x1={R.x} y1={R.y + 240} x2={R.x + R.w} y2={R.y + 240} stroke={C.ink} strokeWidth={5} />
      {refOpen > 0 ? (
        <g>
          {/* interior */}
          <rect x={R.x + 10} y={R.y + 250} width={R.w - 20} height={R.h - 262} fill="#0f2a33" />
          <rect x={R.x + 10} y={R.y + 250} width={R.w - 20} height={R.h - 262} fill="url(#phWarm)" opacity={0.4} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={R.x + 10} y={R.y + 400 + i * 160} width={R.w - 20} height={10} fill="#c9d6dc" {...ink} strokeWidth={3} />
          ))}
          {shelves}
          {/* door swinging toward the viewer-left */}
          <g transform={`translate(${R.x},${R.y + 250})`}>
            <polygon points={`0,0 ${-(R.w - 10) * Math.min(1, refOpen) * 0.55},${40 * refOpen} ${-(R.w - 10) * Math.min(1, refOpen) * 0.55},${R.h - 262 + 40 * refOpen} 0,${R.h - 262}`} fill="#c3ced3" {...ink} strokeWidth={6} />
          </g>
        </g>
      ) : (
        <g>
          <rect x={R.x + 22} y={R.y + 300} width={14} height={120} rx={6} fill="#5c6166" {...ink} strokeWidth={3} />
          <rect x={R.x + 22} y={R.y + 60} width={14} height={120} rx={6} fill="#5c6166" {...ink} strokeWidth={3} />
          {/* fridge magnets */}
          <rect x={R.x + 150} y={R.y + 70} width={80} height={60} fill="#fff1c4" {...ink} strokeWidth={3} transform={`rotate(-6 ${R.x + 190} ${R.y + 100})`} />
          <circle cx={R.x + 200} cy={R.y + 330} r={16} fill={C.alertRed} {...ink} strokeWidth={3} />
          <circle cx={R.x + 240} cy={R.y + 380} r={16} fill={C.optionGreen} {...ink} strokeWidth={3} />
        </g>
      )}
      {/* cabinet above the ref */}
      <rect x={R.x - 10} y={R.y - 220} width={R.w + 20} height={180} fill="#5a3d2a" {...ink} />
      <line x1={R.x + R.w / 2} y1={R.y - 220} x2={R.x + R.w / 2} y2={R.y - 40} stroke={C.ink} strokeWidth={4} />
    </g>
  );
};

// ---------- food props (drawn with the plate bottom at y = 0) ----------
/** Plate. */
export const Plato: React.FC<{ rx?: number; color?: string }> = ({ rx = 140, color = "#f2efe4" }) => (
  <g>
    <ellipse cx={0} cy={0} rx={rx} ry={rx * 0.3} fill={color} {...ink} />
    <ellipse cx={0} cy={-4} rx={rx * 0.72} ry={rx * 0.3 * 0.6} fill="none" stroke="#cfcab3" strokeWidth={4} />
  </g>
);

/** Christmas ham with pineapple rings. `dull` 0..1 greys it out. */
export const Hamon: React.FC<{ dull?: number; scale?: number }> = ({ dull = 0, scale = 1 }) => {
  const meat = dull > 0.5 ? "#7a5a4a" : "#b8503e";
  return (
    <g transform={`scale(${scale})`} opacity={1 - 0.25 * dull}>
      <Plato rx={150} />
      <ellipse cx={0} cy={-58} rx={118} ry={70} fill={meat} {...ink} strokeWidth={6} />
      <path d="M-118,-58 q0,-70 118,-70 q118,0 118,70" fill="none" stroke="#e58a5b" strokeWidth={8} opacity={1 - dull} />
      {[-60, 10, 70].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={-74 + (i % 2) * 14} r={24} fill={C.amber} {...ink} strokeWidth={4} />
          <circle cx={x} cy={-74 + (i % 2) * 14} r={8} fill={meat} />
        </g>
      ))}
      <circle cx={-30} cy={-62} r={7} fill={C.alertRed} />
      <circle cx={42} cy={-54} r={7} fill={C.alertRed} />
    </g>
  );
};

/** Plate of sweet spaghetti. `sauce` colour changes as the days go by. */
export const Spaghetti: React.FC<{ sauce?: string; scale?: number }> = ({ sauce = "#c43a2f", scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <Plato rx={140} />
    <path d="M-100,-20 q-20,-80 50,-90 q90,-20 110,50 q10,40 -60,50 q-90,10 -100,-10Z" fill={sauce} {...ink} strokeWidth={6} />
    {[[-60, -40], [-10, -70], [40, -30], [70, -60]].map(([x, y], i) => (
      <path key={i} d={`M${x},${y} q14,-10 28,0 q14,10 28,0`} stroke="#ffd36a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />
    ))}
    {[[-40, -20], [20, -50], [60, -15]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={14} ry={9} fill="#e0534a" {...ink} strokeWidth={3} />
    ))}
    {[[-20, -40], [45, -35], [-70, -30]].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={12} height={12} fill="#ffe08a" stroke={C.ink} strokeWidth={2} />
    ))}
  </g>
);

/** Roast pig on a long tray, apple in the mouth. */
export const Lechon: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-210} y={-30} width={420} height={30} rx={10} fill="#8a8f86" {...ink} />
    <ellipse cx={-20} cy={-90} rx={150} ry={62} fill="#c2662e" {...ink} strokeWidth={6} />
    <path d="M-160,-110 q140,-50 280,-10" fill="none" stroke="#e8955a" strokeWidth={8} opacity={0.8} />
    <circle cx={150} cy={-96} r={48} fill="#c2662e" {...ink} strokeWidth={6} />
    <path d="M118,-134 l-14,-30 l30,10Z" fill="#c2662e" {...ink} strokeWidth={4} />
    <circle cx={160} cy={-104} r={6} fill={C.ink} />
    <ellipse cx={192} cy={-84} rx={16} ry={11} fill="#d9774a" {...ink} strokeWidth={3} />
    <circle cx={214} cy={-78} r={16} fill={C.alertRed} {...ink} strokeWidth={4} />
    {[-110, -60, 40, 90].map((x) => (
      <rect key={x} x={x} y={-44} width={18} height={26} rx={6} fill="#c2662e" {...ink} strokeWidth={3} />
    ))}
    <path d="M-168,-90 q-40,-40 -20,-70" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Plastic food container. `eyes` 0..1 opens two cartoon eyes on the lid (the ulam that lives in the ref now). */
export const Tupperware: React.FC<{ color?: string; label?: string; eyes?: number; lookAt?: number; scale?: number; w?: number }> = ({
  color = "#b8503e", label, eyes = 0, lookAt = 0, scale = 1, w = 180,
}) => (
  <g transform={`scale(${scale})`}>
    <rect x={-w / 2} y={-120} width={w} height={120} rx={14} fill={color} {...ink} strokeWidth={5} />
    <rect x={-w / 2} y={-120} width={w} height={120} rx={14} fill="#dfe8ee" opacity={0.35} />
    <rect x={-w / 2 - 10} y={-134} width={w + 20} height={24} rx={8} fill="#7fb6d6" {...ink} strokeWidth={4} />
    {label ? <text x={0} y={-50} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill="#fff1c4" letterSpacing={2}>{label}</text> : null}
    {eyes > 0 ? (
      <g transform="translate(0,-162)">
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 34},0)`}>
            <ellipse rx={28} ry={32 * eyes} fill="#f4f6ec" {...ink} strokeWidth={5} />
            <circle cx={lookAt * 10} cy={4 * eyes} r={11 * eyes} fill={C.ink} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

/** Dining table top with legs; children are placed on the table line (y = `top`). */
export const Mesa: React.FC<{ x: number; top: number; w: number; cloth?: string; children?: React.ReactNode }> = ({ x, top, w, cloth = C.alertRed, children }) => (
  <g>
    <rect x={x + 40} y={top + 30} width={26} height={PF.floor - top - 60} fill="#4a3324" {...ink} />
    <rect x={x + w - 66} y={top + 30} width={26} height={PF.floor - top - 60} fill="#4a3324" {...ink} />
    <path d={`M${x - 20},${top} h${w + 40} l-16,110 h-${w + 8}Z`} fill={cloth} {...ink} />
    {Array.from({ length: Math.floor(w / 80) }).map((_, i) => (
      <circle key={i} cx={x + 30 + i * 80} cy={top + 58} r={14} fill="#fff1c4" opacity={0.85} />
    ))}
    {children}
  </g>
);
