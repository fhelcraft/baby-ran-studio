import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/** Filipino sets for the Tagalog trivia shorts. Same dark flat style as the rest of the engine. */
export const PF = { floor: 1660, table: { x: 330, top: 1330, w: 440 }, window: { x: 640, y: 560, w: 330, h: 420 }, clock: [250, 640] as [number, number] };

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FW_COLORS = [C.amber, C.alertRed, "#7fd6ff", C.optionGreen, "#ff8ad0", "#fff1c4"];
export const FRUIT_COLORS = ["#e8892b", "#7ea43a", "#6b3f8f", "#e9c43a", "#c9382f", "#d9692b"];

export const PinoyDefs: React.FC = () => (
  <defs>
    <linearGradient id="phSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0d0b16" />
      <stop offset="0.65" stopColor="#231828" />
      <stop offset="1" stopColor="#4a2428" />
    </linearGradient>
    <radialGradient id="phWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="phRed">
      <stop offset="0" stopColor="#ff5a3a" stopOpacity={0.6} />
      <stop offset="1" stopColor="#ff5a3a" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/**
 * Looping fireworks inside the box x0..x1, y0..y1. Each of the `count` shells repeats every `every` frames:
 * a rocket trail rises, then a ring of sparks opens, droops and fades.
 */
export const Fireworks: React.FC<{ count?: number; every?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: string; size?: number }> = ({
  count = 4, every = 70, x0 = 80, x1 = 1000, y0 = 180, y1 = 620, seed = "fw", size = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const off = Math.floor(random(`${seed}o${i}`) * every);
        const lap = Math.floor((frame + off) / every);
        const t = (frame + off) % every;
        const cx = x0 + random(`${seed}x${i}-${lap}`) * (x1 - x0);
        const cy = y0 + random(`${seed}y${i}-${lap}`) * (y1 - y0);
        const col = FW_COLORS[Math.floor(random(`${seed}c${i}-${lap}`) * FW_COLORS.length)];
        const R = (150 + random(`${seed}r${i}-${lap}`) * 130) * size;
        const RISE = 12;
        if (t < RISE) {
          const p = t / RISE;
          const y = cy + (1 - p) * 520;
          return <line key={i} x1={cx} y1={y} x2={cx} y2={y + 70} stroke="#fff1c4" strokeWidth={5} strokeLinecap="round" opacity={0.75} />;
        }
        const b = (t - RISE) / (every - RISE);
        if (b > 0.8) return null;
        const grow = 1 - (1 - Math.min(1, b / 0.45)) ** 3;
        const op = Math.max(0, 1 - b / 0.8);
        const N = 14;
        return (
          <g key={i} opacity={op}>
            <circle cx={cx} cy={cy} r={R * 1.5} fill={col} opacity={0.1 * (1 - b)} />
            {Array.from({ length: N }).map((__, k) => {
              const a = (k / N) * Math.PI * 2 + i;
              const dx = Math.cos(a) * R * grow;
              const dy = Math.sin(a) * R * grow + 90 * b * b * size;
              return (
                <g key={k}>
                  <line x1={cx + dx * 0.62} y1={cy + dy * 0.62} x2={cx + dx} y2={cy + dy} stroke={col} strokeWidth={7 * size} strokeLinecap="round" />
                  <circle cx={cx + dx} cy={cy + dy} r={6 * size} fill="#fffbe8" />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

const House: React.FC<{ x: number; w: number; h: number; base: number; wall: string; lit?: boolean; seed: string }> = ({ x, w, h, base, wall, lit = true, seed }) => (
  <g>
    <rect x={x} y={base - h} width={w} height={h} fill={wall} {...ink} />
    <path d={`M${x - 22},${base - h} L${x + w / 2},${base - h - w * 0.34} L${x + w + 22},${base - h}Z`} fill="#3a2320" {...ink} />
    {[0.22, 0.62].map((p, i) => {
      const on = lit && random(`${seed}w${i}`) > 0.25;
      return (
        <g key={i}>
          <rect x={x + w * p} y={base - h * 0.72} width={w * 0.2} height={h * 0.3} fill={on ? C.amber : "#1a1412"} {...ink} />
          <line x1={x + w * (p + 0.1)} y1={base - h * 0.72} x2={x + w * (p + 0.1)} y2={base - h * 0.42} stroke={C.ink} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

/**
 * Night street on New Year's Eve: sky + fireworks, a row of houses, a sari-sari store, a pole with wires and banderitas.
 * `sky` draws between the sky and the houses (fireworks go there); `fireworks` = false hides the default ones.
 */
export const Kalsada: React.FC<{ fireworks?: boolean; sky?: React.ReactNode; store?: boolean }> = ({ fireworks = true, sky, store = true }) => {
  const frame = useCurrentFrame();
  const base = 1500;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 46 }).map((_, i) => (
        <circle key={i} cx={random(`sx${i}`) * 1080} cy={random(`sy${i}`) * 900} r={1.5 + random(`sr${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {fireworks ? <Fireworks y0={560} y1={820} /> : null}
      {sky}
      {/* far row */}
      <g opacity={0.9}>
        <House x={-40} w={250} h={300} base={base} wall="#2a2026" seed="h1" />
        <House x={250} w={210} h={250} base={base} wall="#33262a" seed="h2" />
        <House x={500} w={260} h={330} base={base} wall="#2c2228" seed="h3" />
        <House x={800} w={300} h={280} base={base} wall="#35282a" seed="h4" />
      </g>
      {/* pole + wires */}
      <rect x={968} y={760} width={22} height={base - 760} fill="#241a16" {...ink} />
      <rect x={920} y={800} width={120} height={14} fill="#241a16" {...ink} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-20,${840 + i * 26} Q480,${930 + i * 30} 980,${808}`} stroke="#0c0908" strokeWidth={4} fill="none" />
      ))}
      {/* banderitas */}
      <path d="M-20,1010 Q540,1110 1100,1000" stroke="#0c0908" strokeWidth={4} fill="none" />
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 20 + i * 86;
        const y = 1012 + 96 * (1 - ((x - 540) / 560) ** 2) - 4;
        const sway = Math.sin(frame / 14 + i) * 5;
        return <path key={i} d={`M${x - 20},${y} L${x + 20},${y} L${x + sway},${y + 50}Z`} fill={FW_COLORS[i % 5]} {...ink} strokeWidth={3.5} />;
      })}
      {/* sari-sari store */}
      {store ? (
        <g>
          <rect x={30} y={1130} width={330} height={370} fill="#4a3324" {...ink} />
          <rect x={10} y={1090} width={370} height={56} fill={C.alertRed} {...ink} />
          <text x={195} y={1132} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="#fff1c4">SARI-SARI STORE</text>
          <rect x={64} y={1190} width={262} height={170} fill="#1a1210" {...ink} />
          <rect x={64} y={1190} width={262} height={170} fill="url(#phWarm)" />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={80 + i * 38} y1={1190} x2={80 + i * 38} y2={1360} stroke={C.ink} strokeWidth={5} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={72 + i * 31} y={1196 + (i % 2) * 6} width={20} height={44} fill={FW_COLORS[i % 5]} stroke={C.ink} strokeWidth={3} />
          ))}
          <rect x={64} y={1360} width={262} height={18} fill="#6b4a33" {...ink} />
        </g>
      ) : null}
      <ellipse cx={200} cy={1560} rx={260} ry={70} fill="url(#phWarm)" opacity={store ? 0.6 : 0} />
      {/* road */}
      <rect x={0} y={base} width={1080} height={50} fill="#3b3130" {...ink} />
      <rect x={0} y={base + 50} width={1080} height={1920 - base - 50} fill="#1a1517" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={120 + i * 380} y={1790} width={170} height={14} fill="#3b3130" />
      ))}
    </g>
  );
};

/** Round fruits in a bilao on the media noche table. `count` 0..12 are shown (they pop in one by one). */
export const Fruits: React.FC<{ cx: number; y: number; count?: number; r?: number }> = ({ cx, y, count = 12, r = 34 }) => {
  const rows = [5, 4, 3];
  let n = 0;
  return (
    <g>
      <ellipse cx={cx} cy={y + 6} rx={r * 6.2} ry={r * 0.75} fill="#a9824a" {...ink} />
      {rows.map((len, row) =>
        Array.from({ length: len }).map((_, i) => {
          const idx = n++;
          if (idx >= count) return null;
          const x = cx + (i - (len - 1) / 2) * r * 2.05;
          const yy = y - r * 0.9 - row * r * 1.62;
          return (
            <g key={idx}>
              <circle cx={x} cy={yy} r={r} fill={FRUIT_COLORS[idx % FRUIT_COLORS.length]} {...ink} />
              <path d={`M${x - r * 0.45},${yy - r * 0.35} q${r * 0.2},-${r * 0.3} ${r * 0.5},-${r * 0.3}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
            </g>
          );
        }),
      )}
    </g>
  );
};

/** A five-point parol (Christmas star lantern) with tails. */
export const Parol: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => {
  const frame = useCurrentFrame();
  const pts = Array.from({ length: 10 }).map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  });
  const glow = 0.7 + 0.3 * Math.sin(frame / 9);
  return (
    <g>
      <line x1={x} y1={y - r - 90} x2={x} y2={y - r} stroke={C.ink} strokeWidth={4} />
      <circle cx={x} cy={y} r={r * 2.3} fill="url(#phWarm)" opacity={glow} />
      <circle cx={x} cy={y} r={r * 1.08} fill="none" stroke={C.alertRed} strokeWidth={7} />
      <polygon points={pts.join(" ")} fill={C.amber} {...ink} />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${x + s * r * 0.6},${y + r * 0.85} q${s * 10},50 ${s * -6 + Math.sin(frame / 12) * 6},100`} stroke={C.alertRed} strokeWidth={9} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
};

/**
 * Sala on New Year's Eve: wall clock, calendar, window with a parol and the night outside, a hanging bulb,
 * and the media noche table. `fruits` = how many of the 12 are on the table. `minute` = minutes past 11 PM (60 = midnight).
 */
export const Sala: React.FC<{ fruits?: number; minute?: number; outside?: React.ReactNode; table?: boolean }> = ({ fruits = 12, minute = 55, outside, table = true }) => {
  const Wn = PF.window;
  const [cx, cy] = PF.clock;
  const minA = (minute / 60) * Math.PI * 2;
  const hourA = ((11 + minute / 60) / 12) * Math.PI * 2;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#33252a" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={i * 135} y1={0} x2={i * 135} y2={PF.floor - 180} stroke="#2a1e22" strokeWidth={6} />
      ))}
      <rect x={0} y={PF.floor - 180} width={1080} height={30} fill="#231819" {...ink} />
      {/* window */}
      <rect x={Wn.x - 18} y={Wn.y - 18} width={Wn.w + 36} height={Wn.h + 36} fill="#4a3324" {...ink} />
      <svg x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} viewBox={`${Wn.x} ${Wn.y} ${Wn.w} ${Wn.h}`}>
        <rect x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} fill="url(#phSky)" />
        {outside ?? <Fireworks x0={Wn.x + 60} x1={Wn.x + Wn.w - 60} y0={Wn.y + 90} y1={Wn.y + 260} count={3} every={56} size={0.55} seed="win" />}
      </svg>
      <line x1={Wn.x + Wn.w / 2} y1={Wn.y} x2={Wn.x + Wn.w / 2} y2={Wn.y + Wn.h} stroke="#4a3324" strokeWidth={14} />
      <line x1={Wn.x} y1={Wn.y + Wn.h / 2} x2={Wn.x + Wn.w} y2={Wn.y + Wn.h / 2} stroke="#4a3324" strokeWidth={14} />
      <Parol x={Wn.x + Wn.w / 2} y={Wn.y - 130} r={62} />
      {/* clock */}
      <circle cx={cx} cy={cy} r={104} fill={C.stairCream} {...ink} strokeWidth={9} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={cx + Math.sin(a) * 82} y1={cy - Math.cos(a) * 82} x2={cx + Math.sin(a) * 94} y2={cy - Math.cos(a) * 94} stroke={C.ink} strokeWidth={i % 3 ? 4 : 8} />;
      })}
      <line x1={cx} y1={cy} x2={cx + Math.sin(hourA) * 50} y2={cy - Math.cos(hourA) * 50} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + Math.sin(minA) * 78} y2={cy - Math.cos(minA) * 78} stroke={C.alertRed} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={9} fill={C.ink} />
      {/* bulb */}
      <line x1={470} y1={0} x2={470} y2={330} stroke={C.ink} strokeWidth={5} />
      <circle cx={470} cy={350} r={24} fill="#fff1c4" {...ink} />
      <circle cx={470} cy={350} r={330} fill="url(#phWarm)" opacity={0.55} />
      {/* floor */}
      <rect x={0} y={PF.floor - 150} width={1080} height={1920 - PF.floor + 150} fill="#1c130d" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={PF.floor - 110 + i * 90} x2={1080} y2={PF.floor - 110 + i * 90} stroke="#130d09" strokeWidth={5} />
      ))}
      {/* table */}
      {table ? (
        <g>
          <rect x={PF.table.x + 30} y={PF.table.top + 30} width={24} height={PF.floor - PF.table.top - 60} fill="#4a3324" {...ink} />
          <rect x={PF.table.x + PF.table.w - 54} y={PF.table.top + 30} width={24} height={PF.floor - PF.table.top - 60} fill="#4a3324" {...ink} />
          <path d={`M${PF.table.x - 20},${PF.table.top} h${PF.table.w + 40} l-16,120 h-${PF.table.w + 8}Z`} fill={C.alertRed} {...ink} />
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx={PF.table.x + 30 + i * 76} cy={PF.table.top + 62} r={15} fill="#fff1c4" opacity={0.85} />
          ))}
          <Fruits cx={PF.table.x + PF.table.w / 2} y={PF.table.top - 8} count={fruits} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- hand props (hand at 0,0) ----------
/** Party horn. Points toward +x; flip with a negative `dir`. */
export const Torotot: React.FC<{ dir?: number }> = ({ dir = 1 }) => (
  <g transform={`scale(${dir},1) rotate(-28)`}>
    <path d="M-6,-8 L120,-40 L120,40 L-6,8Z" fill={C.amber} {...ink} />
    <path d="M40,-17 L62,-23 L62,23 L40,17Z" fill={C.alertRed} stroke={C.ink} strokeWidth={3} />
    <ellipse cx={120} cy={0} rx={12} ry={40} fill="#fff1c4" {...ink} />
  </g>
);

/** Cooking pot, held by the handle. */
export const Kaldero: React.FC = () => (
  <g>
    <rect x={-70} y={-10} width={140} height={84} rx={12} fill={C.steel} {...ink} />
    <rect x={-80} y={-22} width={160} height={20} rx={8} fill="#b4bbc0" {...ink} />
    <rect x={-98} y={8} width={30} height={16} rx={6} fill="#2a2a2a" {...ink} />
    <rect x={68} y={8} width={30} height={16} rx={6} fill="#2a2a2a" {...ink} />
  </g>
);

/** Ladle used to bang the pot. */
export const Sandok: React.FC = () => (
  <g transform="rotate(20)">
    <rect x={-6} y={-130} width={12} height={140} rx={5} fill="#6b4a33" {...ink} strokeWidth={3.5} />
    <ellipse cx={0} cy={-140} rx={26} ry={20} fill={C.steel} {...ink} />
  </g>
);

/** Peso coin, drawn at the origin. */
export const Coin: React.FC<{ r?: number; squash?: number }> = ({ r = 60, squash = 1 }) => (
  <g transform={`scale(${squash},1)`}>
    <circle r={r} fill="#d9a938" stroke={C.ink} strokeWidth={Math.max(4, r * 0.07)} />
    <circle r={r * 0.78} fill="none" stroke="#a87c1e" strokeWidth={Math.max(3, r * 0.05)} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={FONT.title} fontSize={r * 1.05} fill="#7a5810">₱</text>
  </g>
);
