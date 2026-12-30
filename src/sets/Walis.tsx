import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { Frame } from "./Bahay";
import { Tube } from "./Pagpag";
import { Coin, PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for the "bawal magwalis sa gabi" short: a plain sala at night with a fluorescent tube and the front door, the
 * open door seen from inside (three dressings: today, a Tsinoy house at Chinese New Year, a wooden house of the
 * past), the Tsinoy sala at New Year, a wooden house lit by one gasera, a floor insert where a coin, a ring and a
 * needle hide in the dust, and the front yard in the morning. Plus the walis tingting, the dust pile and the gasera.
 * Same flat ink style as `Pinoy.tsx` / `Punso.tsx`. Anchors in `WG`.
 */
export const WG = {
  floor: PF.floor,
  door: { x: 760, w: 250, top: 1010 }, // sala: the front door at the right
  doorIn: { x: 300, w: 480, top: 820 }, // PintoLabas: the big door frame
  cabinet: { x: 780, w: 230, top: 1080 }, // Tsinoy cabinet
  lamp: [620, 1600] as [number, number], // BahayNoon: the gasera on the floor
  pile: [430, 1655] as [number, number], // BakuranUmaga: the dust pile
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const WalisDefs: React.FC = () => (
  <defs>
    <radialGradient id="wgCold">
      <stop offset="0" stopColor="#dfeeff" stopOpacity={0.4} />
      <stop offset="1" stopColor="#dfeeff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="wgGold">
      <stop offset="0" stopColor="#ffd36a" stopOpacity={0.8} />
      <stop offset="1" stopColor="#ffd36a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="wgMorning" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9fb3bd" />
      <stop offset="0.6" stopColor="#d8d3c0" />
      <stop offset="1" stopColor="#e6ddc4" />
    </linearGradient>
    <radialGradient id="wgSun">
      <stop offset="0" stopColor="#fff6d6" stopOpacity={0.7} />
      <stop offset="1" stopColor="#fff6d6" stopOpacity={0} />
    </radialGradient>
  </defs>
);

// ---------- props ----------
/**
 * Walis tingting held by the handle: hand at (0,0), the bristles end `len` px below. `tilt` in degrees leans the
 * bristles toward +x (the sweeping direction); `spread` 0..1 fans the bristles out on the floor.
 */
export const WalisTingting: React.FC<{ len?: number; tilt?: number; spread?: number }> = ({ len = 420, tilt = 18, spread = 0.6 }) => (
  <g transform={`rotate(${-tilt})`}>
    <rect x={-9} y={-110} width={18} height={len * 0.72 + 110} rx={8} fill="#8a6239" {...ink} strokeWidth={3.5} />
    {/* binding */}
    <rect x={-18} y={len * 0.68} width={36} height={34} rx={6} fill={C.alertRed} {...ink} strokeWidth={3.5} />
    {/* bristles */}
    {Array.from({ length: 13 }).map((_, i) => {
      const k = (i - 6) / 6;
      const dx = k * (26 + 70 * spread);
      return <path key={i} d={`M${k * 10},${len * 0.72} Q${k * 14},${len * 0.9} ${dx},${len}`} fill="none" stroke="#c9a66a" strokeWidth={4} strokeLinecap="round" />;
    })}
    <path d={`M${-12},${len * 0.72} Q${-10},${len * 0.9} ${-(26 + 70 * spread)},${len}`} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={0.6} />
    <path d={`M${12},${len * 0.72} Q${10},${len * 0.9} ${26 + 70 * spread},${len}`} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={0.6} />
  </g>
);

/** A walis standing on its bristles, leaning against a wall: bristles at the origin, handle rising to -x side. */
export const WalisNakasandal: React.FC<{ lean?: number }> = ({ lean = -12 }) => (
  <g transform={`rotate(${lean})`}>
    <rect x={-9} y={-560} width={18} height={480} rx={8} fill="#8a6239" {...ink} strokeWidth={3.5} />
    <rect x={-18} y={-96} width={36} height={34} rx={6} fill={C.alertRed} {...ink} strokeWidth={3.5} />
    {Array.from({ length: 13 }).map((_, i) => {
      const k = (i - 6) / 6;
      return <path key={i} d={`M${k * 10},-80 Q${k * 14},-30 ${k * 70},0`} fill="none" stroke="#c9a66a" strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

/** A small pile of dust at the origin, `w` wide; specks drift when `blow` > 0 (toward +x). */
export const Alikabok: React.FC<{ w?: number; blow?: number; seed?: string }> = ({ w = 160, blow = 0, seed = "ab" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <path d={`M${-w / 2},0 Q${-w * 0.2},${-w * 0.3} ${w * 0.05},${-w * 0.28} Q${w * 0.35},${-w * 0.26} ${w / 2},0Z`} fill="#6a5a48" {...ink} strokeWidth={3.5} />
      <path d={`M${-w * 0.3},0 Q${-w * 0.1},${-w * 0.16} ${w * 0.1},${-w * 0.14}`} fill="none" stroke="#857560" strokeWidth={3} strokeLinecap="round" />
      {Array.from({ length: 10 }).map((_, i) => {
        const bx = (random(`${seed}x${i}`) - 0.5) * w;
        const by = -random(`${seed}y${i}`) * w * 0.3;
        const t = blow > 0 ? ((frame * 2 + i * 7) % 40) / 40 : 0;
        return <circle key={i} cx={bx + t * 120 * blow} cy={by - t * 50 * blow} r={2.5 + random(`${seed}r${i}`) * 3} fill="#9a8a72" opacity={blow > 0 ? 1 - t : 0.9} />;
      })}
    </g>
  );
};

/** Kerosene lamp (gasera) standing on the origin, with its warm pool. `flame` 0..1 is its brightness. */
export const Gasera: React.FC<{ flame?: number; pool?: number }> = ({ flame = 1, pool = 1 }) => {
  const frame = useCurrentFrame();
  const fl = flame * (0.82 + 0.18 * Math.abs(Math.sin(frame / 2.7 + random(`gf${Math.floor(frame / 2)}`))));
  return (
    <g>
      {pool > 0 ? <circle cx={0} cy={-110} r={520} fill="url(#phWarm)" opacity={0.9 * fl * pool} /> : null}
      <ellipse cx={0} cy={0} rx={48} ry={14} fill="#5a3b26" {...ink} />
      <path d="M-40,-4 q-10,-60 14,-80 h52 q24,20 14,80Z" fill="#7a4a2e" {...ink} />
      <rect x={-20} y={-100} width={40} height={18} rx={4} fill="#9a6a3a" {...ink} strokeWidth={3.5} />
      {/* glass chimney */}
      <path d="M-30,-100 q-6,-70 12,-120 h36 q18,50 12,120Z" fill="#dfeeff" opacity={0.25} stroke="#dfeeff" strokeWidth={3} strokeOpacity={0.6} />
      <path d={`M-10,-108 q10,-${44 * fl} 20,0Z`} fill="#ffd36a" />
      <path d={`M-5,-108 q5,-${22 * fl} 10,0Z`} fill="#fff6d0" />
      <circle cx={0} cy={-130} r={90} fill="url(#phWarm)" opacity={0.7 * fl} />
      {/* wire handle */}
      <path d="M-26,-215 q26,-50 52,0" fill="none" stroke={C.steel} strokeWidth={5} />
    </g>
  );
};

/** Small gold ring, lying flat (seen at an angle), at the origin. */
export const Singsing: React.FC<{ r?: number }> = ({ r = 30 }) => (
  <g>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.55} fill="none" stroke="#d9a938" strokeWidth={r * 0.3} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.55} fill="none" stroke={C.ink} strokeWidth={r * 0.46} opacity={0.0} />
    <ellipse cx={0} cy={0} rx={r * 1.15} ry={r * 0.7} fill="none" stroke={C.ink} strokeWidth={3.5} />
    <ellipse cx={0} cy={0} rx={r * 0.85} ry={r * 0.4} fill="none" stroke={C.ink} strokeWidth={3.5} />
    <circle cx={0} cy={-r * 0.62} r={r * 0.2} fill="#cfe9ff" {...ink} strokeWidth={3} />
  </g>
);

/** Sewing needle with a short thread, at the origin, pointing along `angle` degrees. */
export const Karayom: React.FC<{ len?: number; angle?: number }> = ({ len = 120, angle = -20 }) => (
  <g transform={`rotate(${angle})`}>
    <line x1={-len / 2} y1={0} x2={len / 2} y2={0} stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
    <line x1={-len / 2} y1={0} x2={len / 2} y2={0} stroke="#cfd6da" strokeWidth={5} strokeLinecap="round" />
    <ellipse cx={-len / 2 + 14} cy={0} rx={8} ry={4} fill="#2a2a2a" />
    <path d={`M${-len / 2 + 10},0 q-40,30 -70,10 q-20,-10 -50,20`} fill="none" stroke={C.alertRed} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

// ---------- sets ----------
/** Night street seen through a door or window: a far house, a street light, stars. Drawn inside the given box. */
const LabasGabi: React.FC<{ x: number; y: number; w: number; h: number; seed?: string; lamp?: boolean }> = ({ x, y, w, h, seed = "lg", lamp = true }) => {
  const frame = useCurrentFrame();
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`}>
      <rect x={x} y={y} width={w} height={h} fill="url(#phSky)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={x + random(`${seed}x${i}`) * w} cy={y + random(`${seed}y${i}`) * h * 0.5} r={1.5 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {/* far house */}
      <rect x={x + w * 0.1} y={y + h * 0.62} width={w * 0.5} height={h * 0.22} fill="#1b1519" {...ink} strokeWidth={3} />
      <path d={`M${x + w * 0.06},${y + h * 0.62} L${x + w * 0.35},${y + h * 0.5} L${x + w * 0.64},${y + h * 0.62}Z`} fill="#241a1e" {...ink} strokeWidth={3} />
      <rect x={x + w * 0.28} y={y + h * 0.68} width={w * 0.12} height={h * 0.1} fill={C.amber} {...ink} strokeWidth={3} />
      {lamp ? (
        <g>
          <rect x={x + w * 0.8} y={y + h * 0.3} width={10} height={h * 0.56} fill="#241a16" {...ink} strokeWidth={3} />
          <circle cx={x + w * 0.8} cy={y + h * 0.3} r={w * 0.45} fill="url(#phWarm)" opacity={0.5} />
          <circle cx={x + w * 0.8} cy={y + h * 0.3} r={9} fill="#fff1c4" />
        </g>
      ) : null}
      <rect x={x} y={y + h * 0.84} width={w} height={h * 0.16} fill="#1a1517" />
      <line x1={x} y1={y + h * 0.84} x2={x + w} y2={y + h * 0.84} stroke={C.ink} strokeWidth={3} />
    </svg>
  );
};

/**
 * A plain sala at night: cool grey-green walls, a fluorescent tube, a jalousie window, a calendar and framed
 * photos, a TV that is off, tiled floor, the front door at the right (`door` 0..1 open). `lights` 0..1 dims the
 * tube for a brownout; `candle` lights a candle on the TV stand; `walis` parks a walis behind the door.
 */
export const SalaGabi: React.FC<{ door?: number; lights?: number; candle?: number; walis?: boolean; children?: React.ReactNode }> = ({ door = 0.7, lights = 1, candle = 0, walis = false, children }) => {
  const frame = useCurrentFrame();
  const floor = WG.floor;
  const D = WG.door;
  const dim = 1 - lights;
  const cfl = candle * (0.8 + 0.2 * Math.abs(Math.sin(frame / 2.6)));
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill="#2b3538" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={0} y={i * 190 + 30} width={1080} height={70} fill="#283134" />
      ))}
      <rect x={0} y={floor - 170} width={1080} height={26} fill="#1f2628" {...ink} />
      {/* tube light */}
      <Tube x={430} y={330} w={320} flick={dim} glow={lights} />
      {/* jalousie window */}
      <rect x={80} y={600} width={320} height={380} fill="#4a3324" {...ink} />
      <LabasGabi x={96} y={616} w={288} h={348} seed="sw" lamp={false} />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M96,${626 + i * 48} h288 l0,14 l-288,22Z`} fill="#d9dde0" opacity={0.18} stroke="#c9ced2" strokeWidth={2} strokeOpacity={0.4} />
      ))}
      {/* calendar */}
      <g transform="translate(500,640)">
        <rect x={-70} y={-20} width={140} height={200} fill="#f4efe0" {...ink} strokeWidth={3.5} />
        <rect x={-70} y={-20} width={140} height={46} fill={C.alertRed} {...ink} strokeWidth={3.5} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill="#fff1c4">DISYEMBRE</text>
        {Array.from({ length: 20 }).map((_, i) => (
          <rect key={i} x={-56 + (i % 5) * 26} y={44 + Math.floor(i / 5) * 30} width={14} height={14} fill={i === 17 ? C.alertRed : "#c9c4b4"} />
        ))}
        <circle cx={0} cy={-26} r={6} fill={C.ink} />
      </g>
      <Frame x={590} y={620} w={130} h={160} seed="wg1" />
      {/* TV on a stand, off */}
      <rect x={120} y={1300} width={360} height={30} rx={6} fill="#4a3324" {...ink} />
      {[150, 440].map((lx) => <rect key={lx} x={lx} y={1330} width={20} height={floor - 1330 - 150 + 150} fill="#3a2418" {...ink} strokeWidth={3} />)}
      <rect x={150} y={1070} width={300} height={220} rx={10} fill="#15181a" {...ink} strokeWidth={6} />
      <rect x={166} y={1086} width={268} height={188} rx={6} fill="#0d1012" />
      <path d="M180,1100 L260,1100 L200,1260 L180,1260Z" fill="#ffffff" opacity={0.05} />
      {candle > 0 ? (
        <g transform="translate(520,1300)">
          <ellipse cx={0} cy={0} rx={30} ry={9} fill="#8a8f86" {...ink} strokeWidth={3.5} />
          <rect x={-14} y={-96} width={28} height={96} rx={6} fill="#f4efe0" {...ink} strokeWidth={3.5} />
          <path d={`M-9,-96 q9,-${40 * cfl} 18,0Z`} fill="#ffd36a" />
          <circle cx={0} cy={-110} r={420} fill="url(#phWarm)" opacity={0.55 * cfl} />
        </g>
      ) : null}
      {/* floor: tiles */}
      <rect x={0} y={floor - 144} width={1080} height={1920 - floor + 144} fill="#4a4f49" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={floor - 110 + i * 76} x2={1080} y2={floor - 110 + i * 76} stroke="#353a35" strokeWidth={4} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 150 + 20} y1={floor - 144} x2={i * 150 - 60} y2={1920} stroke="#353a35" strokeWidth={4} />
      ))}
      <ellipse cx={430} cy={floor - 40} rx={520} ry={120} fill="url(#wgCold)" opacity={0.5 * lights} />
      {/* the front door, right: frame, dark opening onto the street, the leaf swung inward */}
      <rect x={D.x - 20} y={D.top - 20} width={D.w + 40} height={floor - 144 - D.top + 20} fill="#5a3b26" {...ink} />
      <LabasGabi x={D.x} y={D.top} w={D.w} h={floor - 144 - D.top} seed="dr" />
      <g transform={`translate(${D.x},${D.top})`}>
        <path d={`M0,0 L${-D.w * 0.55 * door},${-70 * door} L${-D.w * 0.55 * door},${floor - 144 - D.top + 40 * door} L0,${floor - 144 - D.top}Z`} fill="#6b4a33" {...ink} strokeWidth={5} />
        <circle cx={-D.w * 0.48 * door} cy={(floor - 144 - D.top) * 0.55} r={9} fill={C.amber} {...ink} strokeWidth={3} />
      </g>
      {walis ? (
        <g transform={`translate(${D.x - 60},${floor - 20})`}>
          <WalisNakasandal lean={-10} />
        </g>
      ) : null}
      {/* brownout shade */}
      {dim > 0 ? <rect width={1080} height={1920} fill="#05070a" opacity={0.62 * dim * (1 - 0.5 * candle)} /> : null}
      {children}
    </g>
  );
};

/**
 * The open front door seen from inside, large: the frame, the leaf swung open to the right, the night outside, the
 * threshold at `WG.floor`. `dress`: "ngayon" (tiles, tube light), "tsinoy" (red couplets and a lantern), "noon"
 * (plank walls, a gasera glow, no electric light). Children draw in front of the floor.
 */
export const PintoLabas: React.FC<{ dress?: "ngayon" | "tsinoy" | "noon"; children?: React.ReactNode }> = ({ dress = "ngayon", children }) => {
  const frame = useCurrentFrame();
  const floor = WG.floor;
  const D = WG.doorIn;
  const noon = dress === "noon";
  const tsinoy = dress === "tsinoy";
  const wall = noon ? "#3a2c20" : tsinoy ? "#5a1f1f" : "#2b3538";
  const wallLine = noon ? "#2e221a" : tsinoy ? "#4a1818" : "#283134";
  const sway = Math.sin(frame / 22) * 4;
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill={wall} />
      {noon
        ? Array.from({ length: 11 }).map((_, i) => <line key={i} x1={0} y1={i * 140 + 30} x2={1080} y2={i * 140 + 30} stroke={wallLine} strokeWidth={7} />)
        : Array.from({ length: 8 }).map((_, i) => <rect key={i} x={0} y={i * 190 + 30} width={1080} height={70} fill={wallLine} />)}
      <rect x={0} y={floor - 170} width={1080} height={26} fill={noon ? "#2a1e14" : "#1f2628"} {...ink} />
      {/* door frame + outside */}
      <rect x={D.x - 26} y={D.top - 26} width={D.w + 52} height={floor - 144 - D.top + 26} fill={noon ? "#6b4a33" : "#5a3b26"} {...ink} strokeWidth={6} />
      <LabasGabi x={D.x} y={D.top} w={D.w} h={floor - 144 - D.top} seed="pl" />
      {/* the leaf, open to the right */}
      <g transform={`translate(${D.x + D.w},${D.top})`}>
        <path d={`M0,0 L${D.w * 0.5},${-90} L${D.w * 0.5},${floor - 144 - D.top + 60} L0,${floor - 144 - D.top}Z`} fill={noon ? "#5a3b26" : "#6b4a33"} {...ink} strokeWidth={6} />
        {[0.18, 0.55].map((p) => (
          <path key={p} d={`M${D.w * 0.08},${(floor - 144 - D.top) * p} L${D.w * 0.42},${(floor - 144 - D.top) * p - 70} L${D.w * 0.42},${(floor - 144 - D.top) * (p + 0.28) - 70} L${D.w * 0.08},${(floor - 144 - D.top) * (p + 0.28)}Z`} fill="none" stroke={C.ink} strokeWidth={3.5} opacity={0.6} />
        ))}
        <circle cx={D.w * 0.1} cy={(floor - 144 - D.top) * 0.52} r={10} fill={C.amber} {...ink} strokeWidth={3} />
      </g>
      {tsinoy ? (
        <g>
          {/* red couplets each side, gold characters suggested as strokes */}
          {[D.x - 150, D.x + D.w + 290].map((cx, i) => (
            <g key={i}>
              <rect x={cx - 50} y={D.top + 40} width={100} height={560} fill="#b8242a" {...ink} strokeWidth={4} />
              {Array.from({ length: 5 }).map((_, k) => (
                <g key={k} transform={`translate(${cx},${D.top + 110 + k * 105})`}>
                  <path d="M-26,-22 h52 M0,-30 v60 M-20,10 q20,24 40,-4" fill="none" stroke="#e9c43a" strokeWidth={7} strokeLinecap="round" />
                </g>
              ))}
            </g>
          ))}
          {/* lantern over the door */}
          <g transform={`translate(${D.x + D.w / 2 + sway},${D.top - 140}) rotate(${sway * 0.6})`}>
            <line x1={0} y1={-400} x2={0} y2={-70} stroke={C.ink} strokeWidth={4} />
            <circle cx={0} cy={0} r={200} fill="url(#wgGold)" opacity={0.45} />
            <ellipse cx={0} cy={0} rx={70} ry={58} fill="#d9282e" {...ink} strokeWidth={5} />
            {[-40, -14, 14, 40].map((dx) => <path key={dx} d={`M${dx},-54 q${-dx * 0.2},54 ${0},108`} fill="none" stroke="#8a1418" strokeWidth={3} />)}
            <rect x={-30} y={-70} width={60} height={16} rx={4} fill="#e9c43a" {...ink} strokeWidth={3} />
            <rect x={-30} y={54} width={60} height={16} rx={4} fill="#e9c43a" {...ink} strokeWidth={3} />
            {[-14, 0, 14].map((dx) => <line key={dx} x1={dx} y1={70} x2={dx} y2={130} stroke="#e9c43a" strokeWidth={5} strokeLinecap="round" />)}
          </g>
        </g>
      ) : null}
      {noon ? (
        <g>
          {/* a window shutter and a hanging bunch of garlic, the gasera glow from the left */}
          <circle cx={60} cy={1300} r={620} fill="url(#phWarm)" opacity={0.5 + 0.1 * Math.sin(frame / 3)} />
          <rect x={60} y={560} width={170} height={200} fill="#2a1f16" {...ink} />
          <path d="M60,560 h170 l-24,22 h-122Z" fill="#6b4a33" {...ink} />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={70} y1={580 + i * 30} x2={220} y2={580 + i * 30} stroke="#4a3324" strokeWidth={6} />)}
        </g>
      ) : (
        <Tube x={200} y={330} w={240} glow={0.7} />
      )}
      {/* floor */}
      <rect x={0} y={floor - 144} width={1080} height={1920 - floor + 144} fill={noon ? "#2a1e14" : "#4a4f49"} />
      {noon
        ? Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#1c130d" strokeWidth={5} />)
        : (
          <g>
            {Array.from({ length: 6 }).map((_, i) => <line key={`h${i}`} x1={0} y1={floor - 110 + i * 76} x2={1080} y2={floor - 110 + i * 76} stroke="#353a35" strokeWidth={4} />)}
            {Array.from({ length: 8 }).map((_, i) => <line key={`v${i}`} x1={i * 150 + 20} y1={floor - 144} x2={i * 150 - 60} y2={1920} stroke="#353a35" strokeWidth={4} />)}
          </g>
        )}
      {/* threshold step */}
      <rect x={D.x - 26} y={floor - 150} width={D.w + 52} height={16} rx={4} fill={noon ? "#8a6239" : "#9aa0a3"} {...ink} strokeWidth={3.5} />
      {children}
    </g>
  );
};

/**
 * A Tsinoy sala at Chinese New Year: deep red walls, lanterns, a gold "fu" diamond, a round table with tikoy and
 * ampao, a string of firecrackers, and a cabinet at the right whose door is `cabinet` 0..1 open.
 */
export const TsinoyBahay: React.FC<{ cabinet?: number; walisInside?: boolean; children?: React.ReactNode }> = ({ cabinet = 0, walisInside = false, children }) => {
  const frame = useCurrentFrame();
  const floor = WG.floor;
  const K = WG.cabinet;
  const sway = Math.sin(frame / 24) * 5;
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill="#5a1f1f" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={0} y={i * 190 + 30} width={1080} height={70} fill="#4f1b1b" />
      ))}
      <rect x={0} y={floor - 170} width={1080} height={26} fill="#3a1414" {...ink} />
      {/* lanterns */}
      {[[200, 300], [540, 260], [880, 320]].map(([lx, ly], i) => (
        <g key={i} transform={`translate(${lx + sway * (i % 2 ? -1 : 1)},${ly}) rotate(${sway * 0.5})`}>
          <line x1={0} y1={-300} x2={0} y2={-70} stroke={C.ink} strokeWidth={4} />
          <circle cx={0} cy={0} r={230} fill="url(#wgGold)" opacity={0.4} />
          <ellipse cx={0} cy={0} rx={80} ry={66} fill="#d9282e" {...ink} strokeWidth={5} />
          {[-46, -16, 16, 46].map((dx) => <path key={dx} d={`M${dx},-62 q${-dx * 0.2},62 ${0},124`} fill="none" stroke="#8a1418" strokeWidth={3} />)}
          <rect x={-34} y={-80} width={68} height={18} rx={4} fill="#e9c43a" {...ink} strokeWidth={3} />
          <rect x={-34} y={62} width={68} height={18} rx={4} fill="#e9c43a" {...ink} strokeWidth={3} />
          {[-16, 0, 16].map((dx) => <line key={dx} x1={dx} y1={80} x2={dx} y2={150} stroke="#e9c43a" strokeWidth={5} strokeLinecap="round" />)}
        </g>
      ))}
      {/* fu diamond on the wall */}
      <g transform="translate(400,780) rotate(45)">
        <rect x={-120} y={-120} width={240} height={240} fill="#b8242a" {...ink} strokeWidth={5} />
        <rect x={-100} y={-100} width={200} height={200} fill="none" stroke="#e9c43a" strokeWidth={5} />
      </g>
      <text x={400} y={818} textAnchor="middle" fontFamily={FONT.title} fontSize={120} fill="#e9c43a" stroke={C.ink} strokeWidth={4} paintOrder="stroke fill">福</text>
      {/* firecracker string, left */}
      <g transform={`translate(110,560) rotate(${sway * 0.4})`}>
        <line x1={0} y1={-60} x2={0} y2={520} stroke="#e9c43a" strokeWidth={5} />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i % 2 ? -8 : -34} y={i * 56} width={42} height={40} rx={6} fill="#d9282e" {...ink} strokeWidth={3.5} />
        ))}
      </g>
      {/* round table with tikoy and ampao */}
      <g transform="translate(400,1400)">
        {[-150, 150].map((lx) => <rect key={lx} x={lx - 12} y={20} width={24} height={floor - 144 - 1420} fill="#5a3b26" {...ink} />)}
        <ellipse cx={0} cy={0} rx={300} ry={70} fill="#8a1418" {...ink} strokeWidth={5} />
        <ellipse cx={0} cy={-6} rx={270} ry={52} fill="#b8242a" />
        {/* tikoy on a plate */}
        <ellipse cx={-90} cy={-20} rx={90} ry={26} fill="#f4efe0" {...ink} strokeWidth={4} />
        <path d="M-160,-30 q0,-60 70,-60 q70,0 70,60Z" fill="#8a5a2e" {...ink} strokeWidth={4} />
        <path d="M-150,-40 q60,-30 120,0" fill="none" stroke="#b07a3a" strokeWidth={5} strokeLinecap="round" />
        {/* ampao */}
        {[60, 110, 160].map((ax, i) => (
          <g key={ax} transform={`translate(${ax},${-30 - i * 10}) rotate(${-10 + i * 8})`}>
            <rect x={-40} y={-60} width={80} height={120} rx={6} fill="#d9282e" {...ink} strokeWidth={3.5} />
            <circle cx={0} cy={-10} r={18} fill="#e9c43a" {...ink} strokeWidth={3} />
          </g>
        ))}
        {/* oranges */}
        {[-230, 230].map((ox) => <circle key={ox} cx={ox} cy={-30} r={32} fill="#e8892b" {...ink} strokeWidth={4} />)}
      </g>
      {/* floor */}
      <rect x={0} y={floor - 144} width={1080} height={1920 - floor + 144} fill="#3b2a22" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#2a1d17" strokeWidth={5} />
      ))}
      <ellipse cx={540} cy={floor - 60} rx={560} ry={120} fill="url(#wgGold)" opacity={0.25} />
      {/* cabinet at the right */}
      <rect x={K.x} y={K.top} width={K.w} height={floor - 144 - K.top} fill="#4a3324" {...ink} strokeWidth={6} />
      <rect x={K.x + 16} y={K.top + 16} width={K.w - 32} height={floor - 144 - K.top - 32} fill="#2a1a14" {...ink} strokeWidth={4} />
      {walisInside ? (
        <g transform={`translate(${K.x + K.w / 2 + 20},${floor - 150})`} opacity={Math.min(1, cabinet * 2)}>
          <WalisNakasandal lean={-6} />
        </g>
      ) : null}
      {/* the door leaf, hinged at the left, swings toward the viewer / left */}
      <g transform={`translate(${K.x + 16},${K.top + 16})`}>
        <path d={`M0,0 L${(K.w - 32) * (1 - cabinet) + -(K.w - 32) * 0.4 * cabinet},${-50 * cabinet} L${(K.w - 32) * (1 - cabinet) + -(K.w - 32) * 0.4 * cabinet},${floor - 144 - K.top - 32 + 40 * cabinet} L0,${floor - 144 - K.top - 32}Z`} fill="#6b4a33" {...ink} strokeWidth={5} />
        <circle cx={((K.w - 32) * (1 - cabinet) + -(K.w - 32) * 0.4 * cabinet) * 0.85} cy={(floor - 144 - K.top - 32) * 0.5} r={8} fill={C.amber} {...ink} strokeWidth={3} />
      </g>
      {children}
    </g>
  );
};

/**
 * A wooden house of the past at night: plank walls, a slatted window with a sliver of moon, a baul, and one gasera
 * on the floor at `WG.lamp` lighting a small pool; everything else falls to black. `dark` 0..1 is how much the
 * rest of the room is swallowed (default 0.75).
 */
export const BahayNoon: React.FC<{ dark?: number; lamp?: boolean; children?: React.ReactNode }> = ({ dark = 0.75, lamp = true, children }) => {
  const floor = WG.floor;
  const [lx, ly] = WG.lamp;
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill="#3a2c20" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={0} y1={i * 140 + 30} x2={1080} y2={i * 140 + 30} stroke="#2e221a" strokeWidth={7} />
      ))}
      <rect x={0} y={floor - 170} width={1080} height={26} fill="#2a1e14" {...ink} />
      {/* slatted window with the moon */}
      <rect x={120} y={560} width={300} height={320} fill="#2a1f16" {...ink} />
      <svg x={134} y={574} width={272} height={292} viewBox="134 574 272 292">
        <rect x={134} y={574} width={272} height={292} fill="url(#phSky)" />
        <circle cx={340} cy={640} r={40} fill="#efe8cc" />
        <circle cx={340} cy={640} r={110} fill="#e9e2c8" opacity={0.15} />
      </svg>
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={134} y1={600 + i * 56} x2={406} y2={600 + i * 56} stroke="#5a3b26" strokeWidth={10} />)}
      {/* baul (chest) at the right */}
      <g transform={`translate(820,${floor - 144})`}>
        <rect x={-150} y={-180} width={300} height={180} rx={10} fill="#5a3b26" {...ink} strokeWidth={5} />
        <path d="M-150,-180 q150,-70 300,0Z" fill="#6b4a33" {...ink} strokeWidth={5} />
        <rect x={-150} y={-120} width={300} height={10} fill="#3a2418" />
        <rect x={-20} y={-150} width={40} height={40} rx={6} fill={C.amber} {...ink} strokeWidth={3} />
      </g>
      {/* floor */}
      <rect x={0} y={floor - 144} width={1080} height={1920 - floor + 144} fill="#2a1e14" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#1c130d" strokeWidth={5} />
      ))}
      {/* darkness, then the lamp cuts a pool out of it */}
      <rect width={1080} height={1920} fill="#05040a" opacity={dark} />
      {lamp ? (
        <g transform={`translate(${lx},${ly})`}>
          <Gasera flame={1} pool={1.2} />
        </g>
      ) : null}
      {children}
    </g>
  );
};

/**
 * Floor insert: dark planks under a weak warm light from the upper left; dust and three small things hidden in it.
 * `coin`, `ring`, `needle` 0..1 reveal each with a glint; `light` 0..1 brightens the whole floor (the "may ilaw" state).
 */
export const SahigInsert: React.FC<{ coin?: number; ring?: number; needle?: number; light?: number; children?: React.ReactNode }> = ({ coin = 0, ring = 0, needle = 0, light = 0, children }) => {
  const frame = useCurrentFrame();
  const glint = (t: number, seed: number) => (t <= 0 ? 0 : Math.min(1, t) * (0.75 + 0.25 * Math.sin(frame / 3 + seed)));
  const item = (x: number, y: number, t: number, seed: number, node: React.ReactNode) => (
    <g transform={`translate(${x},${y})`}>
      <g opacity={0.18 + 0.82 * Math.min(1, t)}>{node}</g>
      {t > 0 ? (
        <g opacity={glint(t, seed)}>
          <circle cx={0} cy={0} r={120} fill="url(#wgGold)" opacity={0.6} />
          <path d={`M0,${-70 * t} L${12 * t},${-12 * t} L${70 * t},0 L${12 * t},${12 * t} L0,${70 * t} L${-12 * t},${12 * t} L${-70 * t},0 L${-12 * t},${-12 * t}Z`} fill="#fffbe8" />
        </g>
      ) : null}
    </g>
  );
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill="#1b140e" />
      {/* planks, seen from above at a slant */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <rect x={0} y={i * 290 - 60} width={1080} height={280} fill={i % 2 ? "#2d2219" : "#33261b"} />
          <line x1={0} y1={i * 290 - 60} x2={1080} y2={i * 290 - 60} stroke="#15100b" strokeWidth={8} />
          {[0.2, 0.55, 0.85].map((p) => (
            <path key={p} d={`M${p * 1080 - 120},${i * 290 + 40} q60,8 140,-6 q60,-6 130,4`} fill="none" stroke="#1f1710" strokeWidth={3} opacity={0.7} />
          ))}
        </g>
      ))}
      {/* dust */}
      {Array.from({ length: 70 }).map((_, i) => (
        <circle key={i} cx={random(`sdx${i}`) * 1080} cy={600 + random(`sdy${i}`) * 1100} r={2 + random(`sdr${i}`) * 5} fill="#8a7a62" opacity={0.35 + 0.4 * random(`sdo${i}`)} />
      ))}
      {[[300, 1000, 190], [740, 1240, 150], [520, 1500, 220]].map(([cx, cy, w], i) => (
        <g key={i} transform={`translate(${cx},${cy})`} opacity={0.8}>
          <path d={`M${-w / 2},0 Q${-w * 0.2},${-w * 0.22} ${w * 0.05},${-w * 0.2} Q${w * 0.35},${-w * 0.18} ${w / 2},0Z`} fill="#5a4a3a" {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* the three things */}
      {item(330, 960, coin, 0, <Coin r={46} squash={0.85} />)}
      {item(760, 1230, ring, 1, <Singsing r={34} />)}
      {item(540, 1470, needle, 2, <Karayom len={150} angle={-18} />)}
      {/* the weak light, upper left, and the dark */}
      <rect width={1080} height={1920} fill="#05040a" opacity={0.6 * (1 - light)} />
      <ellipse cx={80} cy={700} rx={700} ry={520} fill="url(#phWarm)" opacity={0.55 * (1 - 0.5 * light)} />
      {light > 0 ? <rect width={1080} height={1920} fill="#fff6d0" opacity={0.08 * light} /> : null}
      {children}
    </g>
  );
};

/**
 * The front yard in the morning: a pale sky, the house wall with a window and the front door, a low gate at the
 * right, potted plants, concrete yard, and the dust pile at `WG.pile`. Muted morning light (the palette stays
 * washed, not bright). `pile` toggles the pile.
 */
export const BakuranUmaga: React.FC<{ pile?: boolean; children?: React.ReactNode }> = ({ pile = true, children }) => {
  const frame = useCurrentFrame();
  const floor = WG.floor;
  const [px, py] = WG.pile;
  return (
    <g>
      <PinoyDefs />
      <WalisDefs />
      <rect width={1080} height={1920} fill="url(#wgMorning)" />
      <circle cx={900} cy={420} r={520} fill="url(#wgSun)" />
      {/* distant roofs */}
      {[[-60, 320, 1080], [300, 260, 1060], [720, 380, 1100]].map(([x, w, base], i) => (
        <g key={i} opacity={0.8}>
          <rect x={x} y={base - 220} width={w} height={220} fill="#8e8a7e" {...ink} strokeWidth={3} />
          <path d={`M${x - 16},${base - 220} L${x + w / 2},${base - 220 - w * 0.22} L${x + w + 16},${base - 220}Z`} fill="#6f6560" {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* the house wall, left two thirds */}
      <rect x={0} y={700} width={760} height={floor - 144 - 700} fill="#cfc4a8" {...ink} strokeWidth={5} />
      <rect x={0} y={660} width={790} height={50} fill="#8a4a3a" {...ink} strokeWidth={4} />
      <rect x={90} y={820} width={260} height={300} fill="#4a3324" {...ink} />
      <svg x={104} y={834} width={232} height={272} viewBox="104 834 232 272">
        <rect x={104} y={834} width={232} height={272} fill="#6f7f86" />
      </svg>
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M104,${844 + i * 44} h232 l0,12 l-232,18Z`} fill="#e9eef0" opacity={0.5} stroke="#c9ced2" strokeWidth={2} />
      ))}
      <rect x={480} y={880} width={220} height={floor - 144 - 880} fill="#5a3b26" {...ink} strokeWidth={5} />
      <rect x={500} y={900} width={180} height={floor - 144 - 900} fill="#6b4a33" {...ink} strokeWidth={4} />
      <circle cx={660} cy={1300} r={10} fill={C.amber} {...ink} strokeWidth={3} />
      {/* gate at the right */}
      <rect x={800} y={1060} width={30} height={floor - 144 - 1060} fill="#3a4a5a" {...ink} />
      <rect x={1040} y={1060} width={30} height={floor - 144 - 1060} fill="#3a4a5a" {...ink} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={840 + i * 34} y={1100} width={12} height={floor - 144 - 1100} fill="#4a5a6a" {...ink} strokeWidth={3} />
      ))}
      <rect x={830} y={1120} width={210} height={14} fill="#3a4a5a" {...ink} strokeWidth={3} />
      <rect x={830} y={1420} width={210} height={14} fill="#3a4a5a" {...ink} strokeWidth={3} />
      {/* yard */}
      <rect x={0} y={floor - 144} width={1080} height={1920 - floor + 144} fill="#a9a08a" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#8d8471" strokeWidth={4} />
      ))}
      <path d={`M0,${floor - 144} L1080,${floor - 144}`} stroke={C.ink} strokeWidth={4} />
      {/* potted plants by the wall */}
      {[60, 300].map((ppx, i) => (
        <g key={ppx} transform={`translate(${ppx},${floor - 144})`}>
          <path d="M-50,0 L-40,-90 L40,-90 L50,0Z" fill="#9a4a2e" {...ink} />
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M0,-90 q${k * 40 + Math.sin(frame / 20 + i + k) * 4},-80 ${k * 70},-150`} fill="none" stroke="#4f7a3a" strokeWidth={8} strokeLinecap="round" />
          ))}
          <ellipse cx={0} cy={-200} rx={60} ry={30} fill="#5f8a44" {...ink} strokeWidth={3.5} />
        </g>
      ))}
      {/* a sleeping dog's bowl, a detail */}
      <ellipse cx={720} cy={floor - 110} rx={36} ry={12} fill="#c9382f" {...ink} strokeWidth={3} />
      {pile ? (
        <g transform={`translate(${px},${py})`}>
          <Alikabok w={200} seed="bk" />
        </g>
      ) : null}
      {children}
    </g>
  );
};
