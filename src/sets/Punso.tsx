import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * Sets for the "tabi-tabi po" short: a grassy lot with a punso (anthill) under a balete tree, by night and at
 * noon; the mound in close-up; the moon through the balete; a child's room with a papag and a kulambo; the
 * albularyo's wooden house and the pagtatawas insert. Same flat ink style as `Pinoy.tsx`. Anchors in `LT`.
 */
export const LT = {
  floor: PF.floor,
  horizon: 1400,
  punso: [430, 1625] as [number, number],
  punsoR: 150,
  balete: 790,
  papag: { x: 120, top: 1470, w: 560 },
  table: { x: 560, top: 1390, w: 420 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const PunsoDefs: React.FC = () => (
  <defs>
    <radialGradient id="ttMoon">
      <stop offset="0" stopColor="#e9e2c8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#e9e2c8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="ttRed">
      <stop offset="0" stopColor="#ff5a3a" stopOpacity={0.7} />
      <stop offset="1" stopColor="#ff5a3a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ttNoon" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9d0c0" />
      <stop offset="1" stopColor="#e4dcc2" />
    </linearGradient>
    <linearGradient id="ttCone" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff1c4" stopOpacity={0.3} />
      <stop offset="1" stopColor="#fff1c4" stopOpacity={0.01} />
    </linearGradient>
  </defs>
);

/**
 * Anthill / termite mound, base centred at the origin, `r` = half width. Two tones (lit left, shadow right), a
 * dark opening with `eyes` 0..1 (two amber eyes open inside), small vent holes, grass tufts. `angry` tints the
 * opening red and shakes it.
 */
export const Punso: React.FC<{ r?: number; eyes?: number; angry?: number; glow?: number; shake?: number }> = ({ r = 150, eyes = 0, angry = 0, glow = 0, shake = 0 }) => {
  const frame = useCurrentFrame();
  const h = r * 0.98;
  const sx = shake ? (random(`pq${frame}`) - 0.5) * shake : 0;
  const hole: [number, number] = [-r * 0.22, -h * 0.5];
  return (
    <g transform={`translate(${sx},0)`}>
      {glow > 0 ? <ellipse cx={0} cy={-h * 0.4} rx={r * 1.5} ry={h * 1.1} fill="url(#phWarm)" opacity={glow} /> : null}
      {/* body: lit left, shadow right */}
      <path d={`M${-r},0 Q${-r * 0.9},${-h * 0.75} ${-r * 0.25},${-h * 0.96} Q${r * 0.1},${-h * 1.02} ${r * 0.45},${-h * 0.8} Q${r * 0.95},${-h * 0.45} ${r},0Z`} fill="#6e4b33" {...ink} strokeWidth={6} />
      <path d={`M${r * 0.05},${-h * 0.98} Q${r * 0.1},${-h * 1.02} ${r * 0.45},${-h * 0.8} Q${r * 0.95},${-h * 0.45} ${r},0 L${r * 0.15},0 Q${r * 0.3},${-h * 0.5} ${r * 0.05},${-h * 0.98}Z`} fill="#4b3123" />
      {/* ridges */}
      {[0.3, 0.55, 0.78].map((t) => (
        <path key={t} d={`M${-r * (1 - t * 0.9)},${-h * t} q${r * 0.3},${-h * 0.08} ${r * 0.7},${-h * 0.02}`} fill="none" stroke="#3d2719" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      ))}
      {/* vent holes */}
      {[[-0.55, -0.22], [0.35, -0.3], [-0.1, -0.85]].map(([dx, dy], i) => (
        <ellipse key={i} cx={dx * r} cy={dy * h} rx={r * 0.055} ry={r * 0.035} fill="#1a110c" />
      ))}
      {/* the opening */}
      <ellipse cx={hole[0]} cy={hole[1]} rx={r * 0.2} ry={r * 0.15} fill="#120c08" {...ink} strokeWidth={4} />
      {angry > 0 ? <ellipse cx={hole[0]} cy={hole[1]} rx={r * 0.5} ry={r * 0.38} fill="url(#ttRed)" opacity={angry} /> : null}
      {eyes > 0 ? (
        <g opacity={Math.min(1, eyes * 1.5)}>
          {[-1, 1].map((s) => (
            <g key={s}>
              <ellipse cx={hole[0] + s * r * 0.07} cy={hole[1] + r * 0.01} rx={r * 0.035} ry={r * 0.035 * eyes} fill={angry > 0 ? "#ff6a4a" : C.amber} />
              <circle cx={hole[0] + s * r * 0.07} cy={hole[1] + r * 0.01} r={r * 0.09} fill={angry > 0 ? "url(#ttRed)" : "url(#phWarm)"} opacity={0.8 * eyes} />
            </g>
          ))}
        </g>
      ) : null}
      {/* grass tufts at the foot */}
      {[-0.95, -0.6, 0.7, 1].map((dx, i) => (
        <g key={i} transform={`translate(${dx * r},0)`}>
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M0,0 q${k * 14 + Math.sin(frame / 15 + i + k) * 3},-${30 + Math.abs(k) * 6} ${k * 26},-${50 - Math.abs(k) * 10}`} fill="none" stroke="#2f4a2a" strokeWidth={5} strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

/** Balete (strangler fig): fat trunk with hanging aerial roots, dark canopy mass. Base centre at (x, base). */
export const Balete: React.FC<{ x: number; base: number; h?: number; tone?: string; canopy?: boolean }> = ({ x, base, h = 900, tone = "#231c16", canopy = true }) => {
  const frame = useCurrentFrame();
  const trunkW = h * 0.14;
  return (
    <g>
      {canopy ? (
        <g>
          <ellipse cx={x} cy={base - h * 1.02} rx={h * 0.62} ry={h * 0.26} fill="#141a14" {...ink} strokeWidth={5} />
          <ellipse cx={x - h * 0.3} cy={base - h * 0.92} rx={h * 0.36} ry={h * 0.2} fill="#161d16" {...ink} strokeWidth={5} />
          <ellipse cx={x + h * 0.34} cy={base - h * 0.9} rx={h * 0.34} ry={h * 0.19} fill="#121812" {...ink} strokeWidth={5} />
        </g>
      ) : null}
      {/* hanging roots */}
      {[-0.55, -0.3, 0.28, 0.5, 0.62].map((dx, i) => {
        const sway = Math.sin(frame / 25 + i) * 6;
        const len = h * (0.55 + random(`br${i}`) * 0.35);
        return <path key={i} d={`M${x + dx * h * 0.55},${base - h * 0.85} q${sway},${len / 2} ${sway * 0.4},${len}`} fill="none" stroke={tone} strokeWidth={8 + random(`bw${i}`) * 8} strokeLinecap="round" />;
      })}
      {/* trunk with buttress roots */}
      <path d={`M${x - trunkW * 2.2},${base} Q${x - trunkW * 0.7},${base - h * 0.2} ${x - trunkW * 0.6},${base - h * 0.75} L${x + trunkW * 0.6},${base - h * 0.75} Q${x + trunkW * 0.7},${base - h * 0.2} ${x + trunkW * 2.4},${base}Z`} fill={tone} {...ink} strokeWidth={6} />
      {[-0.4, -0.1, 0.2].map((dx, i) => (
        <path key={i} d={`M${x + dx * trunkW},${base - h * 0.7} q${8 * (i - 1)},${h * 0.3} ${dx * trunkW * 1.5},${h * 0.68}`} fill="none" stroke="#15100c" strokeWidth={4} opacity={0.7} />
      ))}
    </g>
  );
};

/** Drifting fireflies inside a box. */
export const Alitaptap: React.FC<{ x: number; y: number; w: number; h: number; n?: number; seed?: string }> = ({ x, y, w, h, n = 8, seed = "ff" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const cx = x + random(`${seed}x${i}`) * w + Math.sin(frame / (22 + i * 3) + i) * 30;
        const cy = y + random(`${seed}y${i}`) * h + Math.cos(frame / (27 + i * 2) + i * 2) * 22;
        const op = Math.max(0, Math.sin(frame / (9 + i) + i * 1.7));
        return (
          <g key={i} opacity={op}>
            <circle cx={cx} cy={cy} r={18} fill="url(#phWarm)" />
            <circle cx={cx} cy={cy} r={4} fill="#ffe89a" />
          </g>
        );
      })}
    </g>
  );
};

/** Small hunched old-man silhouette with a wide hat and a cane, feet at the origin. Facing +x by default. */
export const NunoSilhouette: React.FC<{ scale?: number; facing?: 1 | -1; dashed?: boolean; opacity?: number }> = ({ scale = 1, facing = 1, dashed = false, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 14) * 3;
  const stroke = dashed ? { fill: "none", stroke: "#e9e2c8", strokeWidth: 6, strokeDasharray: "14 12" } : { fill: "#15100c", stroke: C.ink, strokeWidth: 3 };
  return (
    <g transform={`translate(0,${bob}) scale(${facing * scale},${scale})`} opacity={opacity}>
      {/* legs */}
      <rect x={-26} y={-70} width={18} height={70} rx={8} {...stroke} />
      <rect x={6} y={-70} width={18} height={70} rx={8} {...stroke} />
      {/* body, hunched */}
      <path d="M-50,-70 q-10,-90 40,-120 q60,-30 70,40 q6,40 -20,80Z" {...stroke} strokeLinejoin="round" />
      {/* head + beard */}
      <circle cx={34} cy={-178} r={34} {...stroke} />
      <path d="M8,-160 q26,70 52,0Z" {...stroke} />
      {/* wide hat */}
      <path d="M-40,-196 L34,-250 L108,-196 Q34,-180 -40,-196Z" {...stroke} strokeLinejoin="round" />
      {/* cane */}
      <path d="M86,-130 L100,0" fill="none" stroke={dashed ? "#e9e2c8" : C.ink} strokeWidth={dashed ? 6 : 9} strokeLinecap="round" strokeDasharray={dashed ? "14 12" : undefined} />
      {!dashed ? <circle cx={86} cy={-130} r={9} fill="#15100c" stroke={C.ink} strokeWidth={3} /> : null}
    </g>
  );
};

/** Hand flashlight (hand at 0,0), lens toward +x. The light cone is drawn by the caller in world space. */
export const Flashlight: React.FC<{ on?: boolean }> = ({ on = true }) => (
  <g transform="rotate(10)">
    <rect x={-50} y={-20} width={100} height={40} rx={12} fill="#3a3f46" {...ink} />
    <path d="M50,-24 L82,-34 L82,34 L50,24Z" fill="#555c66" {...ink} />
    <rect x={82} y={-36} width={12} height={72} rx={4} fill={on ? "#fff6d0" : "#9a9a9a"} {...ink} strokeWidth={3.5} />
    {on ? <circle cx={90} cy={0} r={40} fill="url(#phWarm)" /> : null}
  </g>
);

/** Light cone from `from` toward `to`, `spread` px half-width at the far end. */
export const LightCone: React.FC<{ from: [number, number]; to: [number, number]; spread?: number; opacity?: number }> = ({ from, to, spread = 220, opacity = 1 }) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g opacity={opacity}>
      <polygon points={`${from[0]},${from[1] - 6} ${to[0] + nx * spread},${to[1] + ny * spread} ${to[0] - nx * spread},${to[1] - ny * spread} ${from[0]},${from[1] + 6}`} fill="url(#ttCone)" transform={`rotate(0)`} style={{ mixBlendMode: "screen" }} />
      <ellipse cx={to[0]} cy={to[1]} rx={spread * 1.1} ry={spread * 0.45} fill="#fff1c4" opacity={0.12} transform={`rotate(${ang * 0.15} ${to[0]} ${to[1]})`} />
    </g>
  );
};

/** A white chicken, feet at the origin, facing -x (toward the mound on its left). Pecks on its own. */
export const Manok: React.FC<{ scale?: number; facing?: 1 | -1 }> = ({ scale = 1, facing = -1 }) => {
  const frame = useCurrentFrame();
  const peck = Math.max(0, Math.sin(frame / 6)) * 18;
  return (
    <g transform={`scale(${-facing * scale},${scale})`}>
      {/* legs */}
      {[-14, 12].map((dx) => (
        <g key={dx}>
          <line x1={dx} y1={-40} x2={dx} y2={0} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
          <path d={`M${dx - 12},0 L${dx},0 L${dx + 12},0 M${dx},0 L${dx + 4},-10`} stroke={C.amber} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* tail */}
      <path d="M-60,-70 q-40,-50 -30,-110 q20,40 44,54Z" fill="#f4f1e6" {...ink} />
      <path d="M-56,-66 q-50,-30 -58,-80 q30,30 56,40Z" fill="#e4dfd0" {...ink} />
      {/* body */}
      <ellipse cx={0} cy={-78} rx={74} ry={48} fill="#f4f1e6" {...ink} strokeWidth={6} />
      <path d="M-30,-70 q30,-30 60,-10" fill="none" stroke="#d9d2bc" strokeWidth={5} strokeLinecap="round" />
      {/* neck + head */}
      <g transform={`translate(${56 + peck * 0.6},${-130 + peck}) rotate(${peck * 1.5})`}>
        <path d="M-30,30 q10,-50 40,-40 L34,10Z" fill="#f4f1e6" {...ink} strokeWidth={5} />
        <circle cx={14} cy={-14} r={30} fill="#f4f1e6" {...ink} strokeWidth={6} />
        <path d="M-4,-50 q6,-18 18,-10 q4,-18 18,-8 q6,-14 16,-2 L26,-36Z" fill={C.alertRed} {...ink} strokeWidth={3.5} />
        <path d="M42,-14 L74,-4 L42,6Z" fill={C.amber} {...ink} strokeWidth={3.5} />
        <path d="M34,8 q-6,24 8,26" fill={C.alertRed} {...ink} strokeWidth={3} />
        <circle cx={22} cy={-18} r={5} fill={C.ink} />
      </g>
    </g>
  );
};

/**
 * The lot: a grassy vacant lot behind the houses, a bamboo fence, the balete at the right and the punso at
 * `LT.punso`. `time` "gabi" (moon, stars, fireflies, warm window far left) or "tanghali" (washed bright sky, hard
 * shadows, heat shimmer). `punso` props pass through; children draw in front of the ground, behind nothing.
 */
export const Lote: React.FC<{ time?: "gabi" | "tanghali"; punsoEyes?: number; punsoAngry?: number; punsoShake?: number; punsoGlow?: number; punso?: boolean; children?: React.ReactNode }> = ({
  time = "gabi", punsoEyes = 0, punsoAngry = 0, punsoShake = 0, punsoGlow = 0, punso = true, children,
}) => {
  const frame = useCurrentFrame();
  const night = time === "gabi";
  const H0 = LT.horizon;
  const grass = night ? "#1d2a1c" : "#6d7c45";
  const grassDark = night ? "#141d13" : "#55633a";
  const [px, py] = LT.punso;
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill={night ? "url(#phSky)" : "url(#ttNoon)"} />
      {night ? (
        <g>
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={random(`lsx${i}`) * 1080} cy={random(`lsy${i}`) * 1000} r={1.5 + random(`lsr${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
          ))}
          <circle cx={250} cy={420} r={420} fill="url(#ttMoon)" opacity={0.6} />
          <circle cx={250} cy={420} r={92} fill="#efe8cc" {...ink} strokeWidth={3} />
          <circle cx={222} cy={400} r={14} fill="#d9d1b4" opacity={0.7} />
          <circle cx={275} cy={450} r={9} fill="#d9d1b4" opacity={0.7} />
        </g>
      ) : (
        <g>
          <circle cx={200} cy={330} r={520} fill="#fffbe8" opacity={0.35} />
          <circle cx={200} cy={330} r={110} fill="#fff7d6" opacity={0.9} />
        </g>
      )}
      {/* far houses + trees */}
      <g opacity={night ? 1 : 0.9}>
        {[[-40, 230, 220], [240, 180, 170], [460, 200, 150]].map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={H0 - h} width={w} height={h} fill={night ? "#1b1519" : "#9a8f80"} {...ink} />
            <path d={`M${x - 16},${H0 - h} L${x + w / 2},${H0 - h - w * 0.3} L${x + w + 16},${H0 - h}Z`} fill={night ? "#241a1e" : "#7a6a5a"} {...ink} />
            <rect x={x + w * 0.4} y={H0 - h * 0.7} width={w * 0.2} height={h * 0.3} fill={night ? (i === 0 ? C.amber : "#15100f") : "#4a5560"} {...ink} />
          </g>
        ))}
        {[640, 700, 1000].map((x, i) => (
          <ellipse key={i} cx={x} cy={H0 - 60} rx={90 + i * 10} ry={110 + i * 15} fill={night ? "#111a12" : "#4f6a3c"} {...ink} />
        ))}
      </g>
      {/* ground */}
      <rect x={0} y={H0} width={1080} height={1920 - H0} fill={grass} />
      <path d={`M0,${H0} Q540,${H0 - 10} 1080,${H0}`} fill="none" stroke={C.ink} strokeWidth={4} />
      {Array.from({ length: 28 }).map((_, i) => {
        const gx = random(`gt${i}`) * 1080;
        const gy = H0 + 40 + random(`gy${i}`) * (1920 - H0 - 80);
        const s = 0.6 + (gy - H0) / 500;
        return <path key={i} d={`M${gx},${gy} q${-8 * s},${-26 * s} ${-2 * s},${-40 * s} M${gx},${gy} q${6 * s},${-24 * s} ${12 * s},${-36 * s}`} fill="none" stroke={grassDark} strokeWidth={4} strokeLinecap="round" />;
      })}
      {/* bamboo fence along the back */}
      <line x1={0} y1={H0 + 40} x2={1080} y2={H0 + 36} stroke={night ? "#6b5a3a" : "#b59a62"} strokeWidth={10} />
      <line x1={0} y1={H0 + 110} x2={1080} y2={H0 + 106} stroke={night ? "#6b5a3a" : "#b59a62"} strokeWidth={10} />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={i * 80 + 8} y={H0 - 20} width={16} height={180} rx={6} fill={night ? "#7a6742" : "#c9ab6e"} {...ink} strokeWidth={3} />
      ))}
      {/* the balete */}
      <Balete x={LT.balete} base={H0 + 140} h={880} tone={night ? "#231c16" : "#4a3a2a"} />
      {!night ? <ellipse cx={LT.balete + 60} cy={H0 + 150} rx={420} ry={60} fill="#2a2a1a" opacity={0.35} /> : null}
      {/* dirt path in front */}
      <path d={`M-20,${py + 90} Q540,${py + 30} 1100,${py + 110} L1100,${py + 200} Q540,${py + 130} -20,${py + 190}Z`} fill={night ? "#2a2219" : "#a08a5e"} opacity={0.8} />
      {night ? <Alitaptap x={60} y={1000} w={960} h={600} n={9} seed="lt" /> : null}
      {punso ? (
        <g transform={`translate(${px},${py})`}>
          {!night ? <ellipse cx={120} cy={6} rx={LT.punsoR * 1.1} ry={26} fill="#2a2a1a" opacity={0.35} /> : null}
          <Punso r={LT.punsoR} eyes={punsoEyes} angry={punsoAngry} shake={punsoShake} glow={punsoGlow} />
        </g>
      ) : null}
      {children}
    </g>
  );
};
export const LoteGabi: React.FC<Omit<React.ComponentProps<typeof Lote>, "time">> = (p) => <Lote {...p} time="gabi" />;
export const LoteTanghali: React.FC<Omit<React.ComponentProps<typeof Lote>, "time">> = (p) => <Lote {...p} time="tanghali" />;

/** The mound in close-up: huge punso on a dark grass bank, foreground blades. `cx` moves it; children draw in front. */
export const PunsoClose: React.FC<{ cx?: number; cy?: number; r?: number; eyes?: number; angry?: number; glow?: number; shake?: number; children?: React.ReactNode; behind?: React.ReactNode }> = ({
  cx = 540, cy = 1600, r = 400, eyes = 0, angry = 0, glow = 0, shake = 0, children, behind,
}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill="#0f1410" />
      <circle cx={540} cy={700} r={700} fill="url(#ttMoon)" opacity={0.25} />
      <rect x={0} y={cy - r * 0.55} width={1080} height={1920} fill="#1a2619" />
      <path d={`M0,${cy - r * 0.55} Q540,${cy - r * 0.62} 1080,${cy - r * 0.55}`} fill="none" stroke={C.ink} strokeWidth={4} />
      {Array.from({ length: 18 }).map((_, i) => {
        const gx = random(`pcg${i}`) * 1080;
        const gy = cy - r * 0.5 + random(`pcy${i}`) * (r * 0.5 + 40);
        return <path key={i} d={`M${gx},${gy} q-10,-30 -2,-48 M${gx},${gy} q8,-28 16,-44`} fill="none" stroke="#121c12" strokeWidth={5} strokeLinecap="round" />;
      })}
      <Alitaptap x={60} y={600} w={960} h={600} n={6} seed="pc" />
      {behind}
      <g transform={`translate(${cx},${cy})`}>
        <Punso r={r} eyes={eyes} angry={angry} glow={glow} shake={shake} />
      </g>
      {children}
      {/* foreground blades */}
      {Array.from({ length: 16 }).map((_, i) => {
        const gx = i * 72 + random(`fb${i}`) * 40;
        const sway = Math.sin(frame / 18 + i) * 6;
        return <path key={i} d={`M${gx},1920 q${-20 + sway},-120 ${10 + sway},-${190 + random(`fh${i}`) * 90}`} fill="none" stroke="#0c120c" strokeWidth={16} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Low angle: the big moon behind the balete's hanging roots, a mound in silhouette at the bottom; children sit on it. */
export const BaleteBuwan: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const MOON: [number, number] = [540, 900];
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={random(`bbx${i}`) * 1080} cy={random(`bby${i}`) * 1300} r={1.5 + random(`bbr${i}`) * 2.5} fill="#fffbe8" opacity={0.25 + 0.45 * Math.abs(Math.sin(frame / 18 + i))} />
      ))}
      <circle cx={MOON[0]} cy={MOON[1]} r={720} fill="url(#ttMoon)" opacity={0.7} />
      <circle cx={MOON[0]} cy={MOON[1]} r={270} fill="#efe8cc" {...ink} strokeWidth={4} />
      {[[-90, -70, 40], [60, 90, 26], [110, -120, 18], [-40, 120, 22]].map(([dx, dy, rr], i) => (
        <circle key={i} cx={MOON[0] + dx} cy={MOON[1] + dy} r={rr} fill="#d9d1b4" opacity={0.6} />
      ))}
      {/* canopy at the top and roots hanging into the moon */}
      <ellipse cx={540} cy={60} rx={820} ry={260} fill="#111611" {...ink} strokeWidth={5} />
      {[-0.46, -0.36, -0.22, 0.2, 0.3, 0.44].map((dx, i) => {
        const sway = Math.sin(frame / 24 + i) * 8;
        const len = 520 + random(`bbl${i}`) * 560;
        return <path key={i} d={`M${540 + dx * 1080},300 q${sway},${len / 2} ${sway * 0.5},${len}`} fill="none" stroke="#1a1510" strokeWidth={10 + random(`bbw${i}`) * 10} strokeLinecap="round" />;
      })}
      <Balete x={60} base={1420} h={900} canopy={false} />
      <Alitaptap x={100} y={1000} w={880} h={360} n={6} seed="bb" />
      {/* the mound, dark against the glow */}
      <rect x={0} y={1400} width={1080} height={520} fill="#0d120d" />
      <path d={`M0,1400 Q540,1385 1080,1400`} fill="none" stroke={C.ink} strokeWidth={4} />
      <path d="M260,1400 Q330,1260 480,1232 Q640,1210 760,1300 Q820,1350 840,1400Z" fill="#17110c" {...ink} strokeWidth={6} />
      {children}
    </g>
  );
};

/** Child's room at night: nipa-and-wood walls, kapis window with the moon, a papag (bamboo bed) under a kulambo, a gasera on a stool. */
export const KwartoBata: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const P = LT.papag;
  const floor = LT.floor;
  const flick = 0.85 + 0.15 * Math.sin(frame / 3) * random(`gs${Math.floor(frame / 2)}`);
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill="#3a2e24" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={0} y1={i * 160 + 40} x2={1080} y2={i * 160 + 40} stroke="#2e241c" strokeWidth={6} />
      ))}
      <rect x={0} y={floor - 160} width={1080} height={24} fill="#261d16" {...ink} />
      {/* kapis window with the moon */}
      <rect x={700} y={560} width={300} height={360} fill="#4a3324" {...ink} />
      <svg x={716} y={576} width={268} height={328} viewBox="716 576 268 328">
        <rect x={716} y={576} width={268} height={328} fill="url(#phSky)" />
        <circle cx={900} cy={660} r={44} fill="#efe8cc" />
        <circle cx={900} cy={660} r={120} fill="url(#ttMoon)" opacity={0.6} />
      </svg>
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`v${i}`} x1={716 + (i + 1) * 53.6} y1={576} x2={716 + (i + 1) * 53.6} y2={904} stroke="#5a3b26" strokeWidth={8} />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`h${i}`} x1={716} y1={576 + (i + 1) * 65.6} x2={984} y2={576 + (i + 1) * 65.6} stroke="#5a3b26" strokeWidth={8} />
      ))}
      <rect x={716} y={576} width={268} height={328} fill="#fff6d0" opacity={0.08} />
      {/* kulambo: a net hanging from one ceiling hook over the papag */}
      <line x1={P.x + P.w / 2} y1={0} x2={P.x + P.w / 2} y2={520} stroke={C.ink} strokeWidth={5} />
      <path d={`M${P.x + P.w / 2},520 L${P.x - 60},${P.top - 40} L${P.x + P.w + 60},${P.top - 40}Z`} fill="#dfe8ee" opacity={0.16} stroke="#dfe8ee" strokeWidth={4} strokeOpacity={0.5} />
      <path d={`M${P.x - 60},${P.top - 40} q${P.w / 2 + 60},40 ${P.w + 120},0`} fill="none" stroke="#dfe8ee" strokeWidth={4} opacity={0.5} />
      {/* gasera on a stool, right of the bed */}
      <rect x={760} y={1500} width={120} height={16} rx={4} fill="#5a3b26" {...ink} />
      {[772, 856].map((lx) => <rect key={lx} x={lx} y={1516} width={14} height={floor - 1516} fill="#4a3324" {...ink} strokeWidth={3} />)}
      <rect x={800} y={1430} width={40} height={70} rx={8} fill="#8a6239" {...ink} />
      <path d={`M808,1430 q12,-${40 + 8 * flick} 24,0Z`} fill="#ffd36a" />
      <circle cx={820} cy={1440} r={420} fill="url(#phWarm)" opacity={0.42 * flick} />
      {/* floor */}
      <rect x={0} y={floor - 136} width={1080} height={1920 - floor + 136} fill="#1c130d" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#130d09" strokeWidth={5} />
      ))}
      {/* papag: bamboo platform */}
      {[P.x + 30, P.x + P.w - 50].map((lx) => <rect key={lx} x={lx} y={P.top + 30} width={24} height={floor - P.top - 30} fill="#8a6239" {...ink} />)}
      <rect x={P.x} y={P.top} width={P.w} height={40} rx={8} fill="#c9a66a" {...ink} />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={P.x + 20 + i * ((P.w - 40) / 10)} y1={P.top + 4} x2={P.x + 20 + i * ((P.w - 40) / 10)} y2={P.top + 36} stroke="#8a6239" strokeWidth={4} />
      ))}
      <rect x={P.x + 10} y={P.top - 26} width={P.w - 20} height={30} rx={10} fill="#8aa0b8" {...ink} />
      <rect x={P.x + 30} y={P.top - 62} width={130} height={40} rx={18} fill="#f3efe2" {...ink} />
      {children}
    </g>
  );
};

/** The albularyo's wooden house: plank walls, a sawali window, hanging herb bundles, shelves of bottles, a small altar, and the table with candle, bowl and tawas. */
export const BahayAlbularyo: React.FC<{ candle?: boolean; children?: React.ReactNode }> = ({ candle = true, children }) => {
  const frame = useCurrentFrame();
  const Tb = LT.table;
  const floor = LT.floor;
  const fl = 0.8 + 0.2 * Math.abs(Math.sin(frame / 2.6 + random(`cf${Math.floor(frame / 3)}`)));
  const bottles = ["#6b8f3a", "#b85a2e", "#3f6fa8", "#c9a24a", "#8a4a6b", "#4a8a7a"];
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill="#4a3a2a" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={i * 130 + 20} x2={1080} y2={i * 130 + 20} stroke="#3b2d20" strokeWidth={7} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={random(`kn${i}`) * 1080} y1={random(`km${i}`) * 1400} x2={random(`kn${i}`) * 1080 + 40} y2={random(`km${i}`) * 1400 + 8} stroke="#3b2d20" strokeWidth={5} strokeLinecap="round" />
      ))}
      <rect x={0} y={floor - 160} width={1080} height={24} fill="#2e241c" {...ink} />
      {/* sawali window, left */}
      <rect x={70} y={600} width={300} height={320} fill="#2a1f16" {...ink} />
      <svg x={82} y={612} width={276} height={296} viewBox="82 612 276 296">
        <rect x={82} y={612} width={276} height={296} fill="url(#phSky)" />
        {Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={90 + random(`aw${i}`) * 260} cy={620 + random(`az${i}`) * 200} r={2} fill="#fffbe8" opacity={0.5} />
        ))}
      </svg>
      <path d={`M60,590 h320 l-30,30 h-260Z`} fill="#8a6239" {...ink} />
      {[-1, 1].map((s) => <rect key={s} x={s < 0 ? 40 : 370} y={600} width={30} height={320} fill="#6b4a33" {...ink} />)}
      {/* bamboo pole with herb bundles */}
      <rect x={420} y={520} width={620} height={14} rx={6} fill="#c9a66a" {...ink} />
      {[480, 600, 720, 840, 960].map((x, i) => (
        <g key={x} transform={`translate(${x},534) rotate(${Math.sin(frame / 30 + i) * 2})`}>
          <line x1={0} y1={0} x2={0} y2={60} stroke="#8a6239" strokeWidth={4} />
          <path d={`M-30,60 q30,-20 60,0 L40,${150 + (i % 2) * 30} q-40,30 -80,0Z`} fill={i % 2 ? "#4f6b3a" : "#5f7a3a"} {...ink} />
          <path d={`M-12,80 q12,40 24,0 M-4,100 q6,50 14,0`} fill="none" stroke="#2f4a2a" strokeWidth={3} />
        </g>
      ))}
      {/* shelf of bottles, right */}
      <rect x={640} y={880} width={400} height={16} fill="#8a6239" {...ink} />
      <rect x={640} y={1060} width={400} height={16} fill="#8a6239" {...ink} />
      {bottles.map((col, i) => (
        <g key={i} transform={`translate(${670 + (i % 3) * 120},${880 + Math.floor(i / 3) * 180})`}>
          <rect x={0} y={-110} width={60} height={110} rx={10} fill={col} {...ink} />
          <rect x={16} y={-134} width={28} height={28} rx={4} fill="#d9c9a0" {...ink} strokeWidth={3} />
          <rect x={10} y={-80} width={40} height={30} fill="#efe3bd" opacity={0.8} />
        </g>
      ))}
      {/* small altar: a cross and a candle shelf */}
      <rect x={460} y={700} width={90} height={14} fill="#8a6239" {...ink} />
      <path d="M505,560 v120 M470,600 h70" stroke="#d9c9a0" strokeWidth={12} strokeLinecap="round" />
      <path d="M505,560 v120 M470,600 h70" stroke={C.ink} strokeWidth={4} fill="none" />
      {/* clay jar in the corner */}
      <path d={`M60,${floor} q-30,-120 20,-200 q40,-40 110,0 q50,80 20,200Z`} fill="#7a4a2e" {...ink} strokeWidth={6} />
      {/* floor */}
      <rect x={0} y={floor - 136} width={1080} height={1920 - floor + 136} fill="#2a1e14" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 100 + i * 90} x2={1080} y2={floor - 100 + i * 90} stroke="#1c130d" strokeWidth={5} />
      ))}
      {/* the table */}
      {[Tb.x + 30, Tb.x + Tb.w - 54].map((lx) => <rect key={lx} x={lx} y={Tb.top + 24} width={24} height={floor - Tb.top - 24} fill="#5a3b26" {...ink} />)}
      <rect x={Tb.x - 16} y={Tb.top} width={Tb.w + 32} height={30} rx={6} fill="#8a6239" {...ink} />
      {/* bowl of water */}
      <g transform={`translate(${Tb.x + 110},${Tb.top})`}>
        <path d="M-80,-70 q0,70 80,70 q80,0 80,-70Z" fill="#d9c9a0" {...ink} strokeWidth={5} />
        <ellipse cx={0} cy={-70} rx={80} ry={22} fill={C.water} {...ink} strokeWidth={5} />
      </g>
      {/* tawas lump on a saucer */}
      <g transform={`translate(${Tb.x + 300},${Tb.top})`}>
        <ellipse cx={0} cy={-6} rx={50} ry={14} fill="#efe3bd" {...ink} strokeWidth={4} />
        <path d="M-26,-10 L-16,-44 L10,-52 L30,-30 L22,-8Z" fill="#f4f6ec" {...ink} strokeWidth={4} />
      </g>
      {/* candle */}
      {candle ? (
        <g transform={`translate(${Tb.x + 210},${Tb.top})`}>
          <ellipse cx={0} cy={0} rx={34} ry={10} fill="#8a8f86" {...ink} strokeWidth={4} />
          <rect x={-16} y={-130} width={32} height={130} rx={6} fill="#f4efe0" {...ink} />
          <path d={`M-10,-130 q10,-${46 * fl} 20,0Z`} fill="#ffd36a" />
          <path d={`M-5,-130 q5,-${24 * fl} 10,0Z`} fill="#fff6d0" />
          <circle cx={0} cy={-150} r={380} fill="url(#phWarm)" opacity={0.5 * fl} />
        </g>
      ) : null}
      {children}
    </g>
  );
};

/**
 * Pagtatawas insert: the candle at left, the bowl of water at right, a hand holding a spoon of tawas over the
 * flame. `drop` 0..1 tilts the spoon and sends the melt into the bowl; `shape` 0..1 forms a little mound shape in the water.
 */
export const TawasInsert: React.FC<{ drop?: number; shape?: number }> = ({ drop = 0, shape = 0 }) => {
  const frame = useCurrentFrame();
  const fl = 0.8 + 0.2 * Math.abs(Math.sin(frame / 2.4 + random(`tf${Math.floor(frame / 3)}`)));
  const CAN: [number, number] = [300, 1400];
  const BOWL: [number, number] = [720, 1420];
  const tilt = -70 * drop;
  const bead = drop > 0.3 ? Math.min(1, (drop - 0.3) / 0.5) : 0;
  return (
    <g>
      <PinoyDefs />
      <PunsoDefs />
      <rect width={1080} height={1920} fill="#2a1e14" />
      <rect x={0} y={1400} width={1080} height={520} fill="#8a6239" {...ink} strokeWidth={5} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={0} y1={1480 + i * 110} x2={1080} y2={1476 + i * 110} stroke="#6b4a33" strokeWidth={5} />)}
      <circle cx={CAN[0]} cy={CAN[1] - 320} r={640} fill="url(#phWarm)" opacity={0.5 * fl} />
      {/* candle */}
      <g transform={`translate(${CAN[0]},${CAN[1]})`}>
        <ellipse cx={0} cy={0} rx={90} ry={26} fill="#8a8f86" {...ink} strokeWidth={5} />
        <rect x={-44} y={-320} width={88} height={320} rx={12} fill="#f4efe0" {...ink} strokeWidth={6} />
        <path d="M-44,-320 q20,40 44,10 q24,30 44,-10 v30 h-88Z" fill="#fff6d0" {...ink} strokeWidth={3} />
        <line x1={0} y1={-320} x2={0} y2={-350} stroke={C.ink} strokeWidth={6} />
        <path d={`M-28,-340 q28,-${130 * fl} 56,0Z`} fill="#ffd36a" />
        <path d={`M-13,-340 q13,-${70 * fl} 26,0Z`} fill="#fff6d0" />
      </g>
      {/* bowl */}
      <g transform={`translate(${BOWL[0]},${BOWL[1]})`}>
        <path d="M-210,-170 q0,170 210,170 q210,0 210,-170Z" fill="#d9c9a0" {...ink} strokeWidth={7} />
        <ellipse cx={0} cy={-170} rx={210} ry={58} fill={C.water} {...ink} strokeWidth={7} />
        {[0, 1].map((i) => <ellipse key={i} cx={0} cy={-170} rx={60 + i * 60 + ((frame * 2) % 50)} ry={(60 + i * 60 + ((frame * 2) % 50)) * 0.27} fill="none" stroke="#9fc4e8" strokeWidth={3} opacity={bead ? 0.6 * (1 - ((frame * 2) % 50) / 50) : 0} />)}
        {shape > 0 ? (
          <g opacity={Math.min(1, shape * 1.3)}>
            <path d={`M-100,-160 Q-60,${-160 - 70 * shape} 10,${-160 - 80 * shape} Q80,${-160 - 60 * shape} 110,-160Z`} fill="#f4f6ec" {...ink} strokeWidth={5} />
            <ellipse cx={-20} cy={-160 - 40 * shape} rx={14} ry={10 * shape} fill="#3b3b30" />
          </g>
        ) : null}
      </g>
      {/* hand with the spoon, from the right */}
      <g transform={`translate(${BOWL[0] - 150 + 90 * drop},${CAN[1] - 520 + 40 * drop}) rotate(${tilt})`}>
        <rect x={0} y={-10} width={300} height={20} rx={10} fill={C.steel} {...ink} />
        <ellipse cx={-30} cy={0} rx={56} ry={30} fill={C.steel} {...ink} strokeWidth={5} />
        <path d="M-56,-4 L-44,-30 L-20,-36 L-4,-14 L-2,-2Z" fill="#f4f6ec" {...ink} strokeWidth={4} opacity={1 - drop} />
        <ellipse cx={-30} cy={0} rx={40} ry={18} fill="#f4f6ec" opacity={0.6 * drop} />
      </g>
      <g transform={`translate(${BOWL[0] - 150 + 90 * drop + 300 * Math.cos((tilt * Math.PI) / 180)},${CAN[1] - 520 + 40 * drop + 300 * Math.sin((tilt * Math.PI) / 180)})`}>
        <path d="M0,0 L420,-140" stroke={C.ink} strokeWidth={70} strokeLinecap="round" />
        <path d="M0,0 L420,-140" stroke={C.skin} strokeWidth={54} strokeLinecap="round" />
        <circle cx={0} cy={0} r={46} fill={C.skin} {...ink} strokeWidth={7} />
        <path d="M-30,-20 q-30,20 -10,50" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      </g>
      {bead > 0 ? (
        <circle cx={BOWL[0] - 120 + 60 * bead} cy={CAN[1] - 480 + (BOWL[1] - 170 - (CAN[1] - 480)) * bead} r={14} fill="#f4f6ec" {...ink} strokeWidth={4} />
      ) : null}
    </g>
  );
};
