import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * Sets and props for the "Pinoy patent behind karaoke" short (ep `vk`): a kanto videoke night, a Kobe snack bar
 * in 1971, a shop window full of karaoke boxes, a Manila music school in 1975, a courtroom and an award stage.
 * Same flat ink style as `Pinoy.tsx`: ink outlines, two tones per surface, warm light pools, floor at PF.floor.
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

/** Anchors other files may need. */
export const VK = {
  floor: FLOOR,
  kanto: { table: [760, 1360] as [number, number], chair: 180, window: { x: 110, y: 760, w: 220, h: 220 } },
  bar: { counter: { x0: 380, top: 1330 }, juke: [720, 1330] as [number, number] },
  shop: { window: { x: 140, y: 780, w: 800, h: 600 } },
  studio: { table: [640, 1360] as [number, number], keys: [230, 1330] as [number, number] },
  korte: { bench: { x: 240, top: 1150, w: 600 }, judgeHip: 1180 },
  stage: { podium: [760, 1340] as [number, number] },
};

// ---------- small shared pieces ----------
/** A music note (origin at the note head). */
export const Note: React.FC<{ size?: number; color?: string; double?: boolean }> = ({ size = 1, color = "#fff1c4", double }) => (
  <g transform={`scale(${size})`}>
    <ellipse cx={0} cy={0} rx={16} ry={11} fill={color} stroke={C.ink} strokeWidth={4} transform="rotate(-20)" />
    <line x1={14} y1={-4} x2={14} y2={-64} stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
    <line x1={14} y1={-4} x2={14} y2={-64} stroke={color} strokeWidth={4} strokeLinecap="round" />
    {double ? (
      <g>
        <ellipse cx={52} cy={-10} rx={16} ry={11} fill={color} stroke={C.ink} strokeWidth={4} transform="rotate(-20 52 -10)" />
        <line x1={66} y1={-14} x2={66} y2={-72} stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
        <line x1={66} y1={-14} x2={66} y2={-72} stroke={color} strokeWidth={4} strokeLinecap="round" />
        <path d="M14,-64 L66,-72 L66,-56 L14,-48Z" fill={color} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </g>
    ) : (
      <path d="M14,-64 q34,10 22,44 q4,-24 -22,-26Z" fill={color} stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
    )}
  </g>
);

/** Notes drifting up from (x, y) while someone sings; `from` = first frame they appear. */
export const Notes: React.FC<{ x: number; y: number; from?: number; n?: number; seed?: string; color?: string }> = ({ x, y, from = 0, n = 3, seed = "nt", color }) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame - from + i * (40 / n)) % 40) / 40;
        const dx = (random(`${seed}${i}`) - 0.5) * 120 + Math.sin(frame / 6 + i * 2) * 18;
        return (
          <g key={i} transform={`translate(${x + dx},${y - t * 260}) rotate(${Math.sin(frame / 8 + i) * 12})`} opacity={Math.min(1, t * 5) * (1 - t)}>
            <Note size={0.9 + random(`${seed}s${i}`) * 0.5} double={i % 2 === 1} color={color} />
          </g>
        );
      })}
    </g>
  );
};

/** Handheld microphone, held at the handle end (hand at 0,0), pointing up and forward. */
export const Mic: React.FC<{ dir?: number }> = ({ dir = 1 }) => (
  <g transform={`rotate(${-28 * dir})`}>
    <rect x={-13} y={-74} width={26} height={96} rx={10} fill="#2a2a30" {...ink} strokeWidth={4} />
    <rect x={-13} y={-30} width={26} height={8} fill={C.alertRed} />
    <circle cx={0} cy={-96} r={32} fill="#8f969b" {...ink} strokeWidth={4.5} />
    {[-14, 0, 14].map((dy) => <line key={dy} x1={-26} y1={-96 + dy} x2={26} y2={-96 + dy} stroke={C.ink} strokeWidth={2.5} opacity={0.6} />)}
    {[-12, 12].map((dx) => <line key={dx} x1={dx} y1={-124} x2={dx} y2={-68} stroke={C.ink} strokeWidth={2.5} opacity={0.6} />)}
  </g>
);

const Star: React.FC<{ i: number; seed: string }> = ({ i, seed }) => {
  const frame = useCurrentFrame();
  return <circle cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * 760} r={1.5 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />;
};

// ---------- 1. kanto videoke ----------
/** Videoke machine on its stand: speaker box with coin slot and keypad, CRT on top. Origin = base centre. `score` shows on the screen. */
export const VideokeMachine: React.FC<{ score?: string; glow?: number; lyric?: number }> = ({ score, glow = 1, lyric = 0 }) => {
  const frame = useCurrentFrame();
  const bar = Math.floor(lyric + frame / 18) % 4;
  return (
    <g>
      <ellipse cx={0} cy={-330} rx={360} ry={300} fill="#7fb6ff" opacity={0.12 * glow} />
      {/* speaker box */}
      <rect x={-130} y={-300} width={260} height={300} rx={10} fill="#2b2b30" {...ink} strokeWidth={6} />
      <rect x={-130} y={-300} width={30} height={300} rx={10} fill="#3a3a42" />
      <circle cx={0} cy={-200} r={62} fill="#15151a" {...ink} strokeWidth={4} />
      <circle cx={0} cy={-200} r={40} fill="none" stroke="#3a3a42" strokeWidth={5} />
      <circle cx={0} cy={-200} r={16} fill="#3a3a42" {...ink} strokeWidth={3} />
      {/* keypad + coin slot */}
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-70 + c * 36} y={-116 + r * 30} width={26} height={20} rx={4} fill="#d9d4c6" stroke={C.ink} strokeWidth={2.5} />))}
      <rect x={52} y={-116} width={56} height={30} rx={6} fill="#8f969b" {...ink} strokeWidth={3} />
      <rect x={70} y={-108} width={20} height={5} fill={C.ink} />
      <circle cx={80} cy={-56} r={13} fill={C.alertRed} {...ink} strokeWidth={3} />
      <text x={-60} y={-16} fontFamily={FONT.mono} fontWeight={800} fontSize={16} fill="#8f969b" letterSpacing={2}>₱5 / KANTA</text>
      {/* CRT */}
      <rect x={-175} y={-560} width={350} height={262} rx={18} fill="#d9d4c6" {...ink} strokeWidth={6} />
      <rect x={-175} y={-560} width={350} height={262} rx={18} fill="#a9a496" opacity={0.5} />
      <rect x={-150} y={-540} width={300} height={200} rx={14} fill="#1c3a6b" {...ink} strokeWidth={5} />
      <rect x={-150} y={-540} width={300} height={200} rx={14} fill="url(#phWarm)" opacity={0.35 * glow} />
      {score ? (
        <g>
          <text x={0} y={-410} textAnchor="middle" fontFamily={FONT.title} fontSize={120} fill={C.capYellow} stroke={C.ink} strokeWidth={8} paintOrder="stroke fill">{score}</text>
          <text x={0} y={-366} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={20} fill="#fff1c4" letterSpacing={3}>SCORE</text>
        </g>
      ) : (
        [0, 1, 2, 3].map((i) => (
          <rect key={i} x={-120} y={-510 + i * 42} width={120 + random(`vl${i}`) * 110} height={18} rx={6} fill={i === bar ? C.capYellow : "#dfe8ee"} opacity={i === bar ? 1 : 0.7} />
        ))
      )}
      <circle cx={130} cy={-320} r={9} fill={C.optionGreen} {...ink} strokeWidth={2.5} />
      {/* rabbit-ear antenna */}
      <line x1={-40} y1={-560} x2={-120} y2={-720} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <line x1={40} y1={-560} x2={110} y2={-700} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** White plastic monobloc chair, origin at the floor under its centre. `facing` = which way the seat opens. */
export const Monobloc: React.FC<{ facing?: 1 | -1 }> = ({ facing = 1 }) => (
  <g transform={`scale(${facing},1)`}>
    <path d="M-70,-200 L-60,-400 L60,-400 L50,-200Z" fill="#f2efe4" {...ink} strokeWidth={5} />
    {[-320, -290, -260].map((y) => <line key={y} x1={-54} y1={y} x2={56} y2={y - 4} stroke="#cfcab3" strokeWidth={5} />)}
    <path d="M-70,-200 L90,-200 L96,-150 L-62,-150Z" fill="#f2efe4" {...ink} strokeWidth={5} />
    <path d="M-62,-150 L-50,0 M90,-150 L104,0 M-52,-160 L-66,-150" stroke={C.ink} strokeWidth={13} strokeLinecap="round" fill="none" />
    <path d="M-62,-150 L-50,0 M90,-150 L104,0" stroke="#f2efe4" strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);

/** Round monobloc table; origin at the floor under its centre; the top surface is at y = -300. */
export const MonoblocTable: React.FC<{ cloth?: boolean }> = ({ cloth = true }) => (
  <g>
    <path d="M-20,-290 L-28,0 M20,-290 L28,0 M-20,-290 L-110,-40 M20,-290 L110,-40" stroke={C.ink} strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M-20,-290 L-28,0 M20,-290 L28,0 M-20,-290 L-110,-40 M20,-290 L110,-40" stroke="#f2efe4" strokeWidth={7} strokeLinecap="round" fill="none" />
    <ellipse cx={0} cy={-300} rx={230} ry={48} fill={cloth ? "#b84a3c" : "#f2efe4"} {...ink} strokeWidth={5} />
    <ellipse cx={0} cy={-306} rx={200} ry={34} fill={cloth ? "#c9584a" : "#fffbe8"} opacity={0.8} />
  </g>
);

/**
 * The kanto at 2 AM: night sky, far houses, a neighbour's house on the left with a lit window, a street lamp, the
 * videoke machine on a monobloc table at the right, chairs. `neighbor` is drawn inside the window (the sill covers
 * the lower body). Children are drawn in front of the set.
 */
export const VideokeKanto: React.FC<{ score?: string; neighbor?: React.ReactNode; windowLit?: number; children?: React.ReactNode }> = ({ score, neighbor, windowLit = 1, children }) => {
  const frame = useCurrentFrame();
  const W = VK.kanto.window;
  const base = 1500;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="url(#phSky)" />
      {Array.from({ length: 40 }).map((_, i) => <Star key={i} i={i} seed="vk" />)}
      <circle cx={820} cy={330} r={62} fill="#fff1c4" opacity={0.9} />
      <circle cx={845} cy={318} r={54} fill="#1a1420" opacity={0.92} />
      {/* far houses */}
      {[[-30, 220, 260, "#2a2026"], [220, 180, 220, "#33262a"], [430, 260, 300, "#2c2228"], [720, 200, 250, "#35282a"], [900, 220, 280, "#2a2026"]].map(([x, w, h, wall], i) => (
        <g key={i} opacity={0.9}>
          <rect x={Number(x)} y={base - Number(h)} width={Number(w)} height={Number(h)} fill={String(wall)} {...ink} />
          <path d={`M${Number(x) - 18},${base - Number(h)} L${Number(x) + Number(w) / 2},${base - Number(h) - Number(w) * 0.3} L${Number(x) + Number(w) + 18},${base - Number(h)}Z`} fill="#3a2320" {...ink} />
          <rect x={Number(x) + Number(w) * 0.3} y={base - Number(h) * 0.7} width={Number(w) * 0.2} height={Number(h) * 0.26} fill={i % 2 ? C.amber : "#1a1412"} {...ink} strokeWidth={3} />
        </g>
      ))}
      {/* neighbour's house, left */}
      <rect x={-20} y={620} width={440} height={base - 620} fill="#4a3a3a" {...ink} />
      <rect x={-20} y={620} width={440} height={40} fill="#3a2a2a" {...ink} />
      <path d="M-40,620 L200,470 L440,620Z" fill="#3a2320" {...ink} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-20} y1={700 + i * 120} x2={420} y2={700 + i * 120} stroke="#3f3030" strokeWidth={3} />)}
      {/* lit window with grille */}
      <rect x={W.x - 16} y={W.y - 16} width={W.w + 32} height={W.h + 32} fill="#2a1c18" {...ink} strokeWidth={5} />
      <rect x={W.x} y={W.y} width={W.w} height={W.h} fill={windowLit > 0 ? "#f0c070" : "#1a1412"} {...ink} strokeWidth={4} />
      {windowLit > 0 ? <ellipse cx={W.x + W.w / 2} cy={W.y + W.h + 120} rx={300} ry={160} fill="url(#phWarm)" opacity={0.45 * windowLit} /> : null}
      {neighbor}
      <rect x={W.x - 20} y={W.y + W.h - 30} width={W.w + 40} height={38} fill="#5a4a4a" {...ink} strokeWidth={4} />
      {[0, 1, 2].map((i) => <line key={i} x1={W.x + 40 + i * 70} y1={W.y} x2={W.x + 40 + i * 70} y2={W.y + W.h - 30} stroke={C.ink} strokeWidth={5} opacity={0.75} />)}
      <line x1={W.x} y1={W.y + 100} x2={W.x + W.w} y2={W.y + 100} stroke={C.ink} strokeWidth={5} opacity={0.75} />
      {/* door with a step */}
      <rect x={280} y={1180} width={120} height={base - 1180} rx={4} fill="#5a3b26" {...ink} />
      <circle cx={380} cy={1340} r={7} fill={C.amber} {...ink} strokeWidth={2.5} />
      {/* pole and wires, lamp */}
      <rect x={940} y={700} width={22} height={base - 700} fill="#241a16" {...ink} />
      <rect x={900} y={740} width={110} height={14} fill="#241a16" {...ink} />
      {[0, 1].map((i) => <path key={i} d={`M-20,${790 + i * 26} Q520,${880 + i * 30} 950,${748}`} stroke="#0c0908" strokeWidth={4} fill="none" />)}
      <path d="M951,760 q60,-40 60,40" stroke={C.ink} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M951,760 q60,-40 60,40" stroke="#5a4a3a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={1011} cy={808} rx={28} ry={14} fill="#fff1c4" {...ink} strokeWidth={3} />
      <polygon points="985,812 1037,812 1100,1500 880,1500" fill="url(#bulbCone)" opacity={0.7} />
      {/* road */}
      <rect x={0} y={base} width={1080} height={44} fill="#3b3130" {...ink} />
      <rect x={0} y={base + 44} width={1080} height={1920 - base - 44} fill="#1a1517" />
      {[0, 1, 2].map((i) => <rect key={i} x={60 + i * 400} y={1800} width={180} height={14} fill="#3b3130" />)}
      <ellipse cx={760} cy={FLOOR - 10} rx={420} ry={90} fill="url(#phWarm)" opacity={0.35} />
      {/* the machine on its table, cables on the ground */}
      <path d={`M${760},${FLOOR - 300} q-120,80 -300,60 q-60,-8 -90,40`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      <g transform={`translate(${VK.kanto.table[0]},${FLOOR})`}>
        <MonoblocTable />
        <g transform="translate(0,-300)"><VideokeMachine score={score} lyric={Math.floor(frame / 90)} /></g>
      </g>
      <g transform={`translate(${VK.kanto.chair},${FLOOR})`}><Monobloc facing={1} /></g>
      {children}
    </g>
  );
};

// ---------- 2. kobe snack bar, 1971 ----------
/** Inoue's Juke 8: amplifier, mic, coin box and an eight-track car stereo in a wooden box. Origin = base centre.
 *  `show` reveals parts for the insert: amp dials, mic, coin box, tape. */
export const Juke8: React.FC<{ show?: { amp?: number; mic?: number; coin?: number; tape?: number }; glow?: number }> = ({ show = { amp: 1, mic: 1, coin: 1, tape: 1 }, glow = 0 }) => {
  const frame = useCurrentFrame();
  /** 0..1 reveal -> overshoot scale around (cx, cy). */
  const popAt = (s: number | undefined, cx: number, cy: number) => {
    const v = Math.max(0, Math.min(1, s ?? 0));
    const k = v * (1.3 - 0.3 * v);
    return `translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})`;
  };
  return (
    <g>
      {glow > 0 ? <ellipse cx={0} cy={-120} rx={280} ry={200} fill="url(#phWarm)" opacity={0.7 * glow} /> : null}
      {/* box */}
      <rect x={-150} y={-230} width={300} height={230} rx={10} fill="#6b4a2a" {...ink} strokeWidth={6} />
      <rect x={-150} y={-230} width={300} height={26} rx={8} fill="#8a6239" {...ink} strokeWidth={4} />
      <rect x={-134} y={-190} width={268} height={176} rx={6} fill="#3a2a1a" {...ink} strokeWidth={3.5} />
      {/* amplifier: dials + VU meter */}
      {show.amp ? (
        <g transform={popAt(show.amp, 0, -110)}>
          {[-80, -20].map((x) => (
            <g key={x}>
              <circle cx={x} cy={-130} r={22} fill="#d9d4c6" {...ink} strokeWidth={3.5} />
              <line x1={x} y1={-130} x2={x + 12 * Math.cos(-1.2 + Math.sin(frame / 30) * 0.2)} y2={-130 + 12 * Math.sin(-1.2)} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          <rect x={30} y={-150} width={90} height={40} rx={6} fill="#fff1c4" {...ink} strokeWidth={3} />
          <line x1={75} y1={-116} x2={75 + 26 * Math.sin(frame / 4) * glow} y2={-144} stroke={C.alertRed} strokeWidth={3.5} strokeLinecap="round" />
          <line x1={-120} y1={-80} x2={120} y2={-80} stroke="#5a4a3a" strokeWidth={3} />
          {[-110, -70, -30, 10, 50, 90].map((x) => <circle key={x} cx={x} cy={-50} r={6} fill="#5a4a3a" />)}
        </g>
      ) : null}
      {/* eight-track slot with a cartridge */}
      {show.tape ? (
        <g transform={popAt(show.tape, -40, -85)}>
          <rect x={-120} y={-100} width={160} height={30} rx={5} fill="#15151a" {...ink} strokeWidth={3} />
          <rect x={-104} y={-98} width={120} height={24} rx={3} fill="#2a4a7a" stroke={C.ink} strokeWidth={2.5} />
          <text x={-44} y={-80} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} fill="#fff1c4">8-TRACK</text>
        </g>
      ) : null}
      {/* coin box on the right side */}
      {show.coin ? (
        <g transform={`${popAt(show.coin, 185, -95)} translate(150,-150)`}>
          <rect x={0} y={0} width={70} height={110} rx={6} fill="#8f969b" {...ink} strokeWidth={4} />
          <rect x={18} y={16} width={34} height={7} fill={C.ink} />
          <circle cx={35} cy={70} r={10} fill="#5c6166" {...ink} strokeWidth={2.5} />
          <text x={35} y={102} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} fill="#fff1c4">¥100</text>
        </g>
      ) : null}
      {/* mic on a hook, left */}
      {show.mic ? (
        <g transform={`${popAt(show.mic, -176, -60)} translate(-170,-120)`}>
          <path d="M0,0 q-20,-30 10,-40" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform="translate(-6,120) rotate(170)"><Mic dir={0} /></g>
          <path d="M-6,120 q-30,60 -10,110" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

/** Paper lantern hanging from a cord. Origin = where the cord meets the ceiling. */
const Lantern: React.FC<{ color?: string; r?: number; phase?: number }> = ({ color = "#d9472e", r = 70, phase = 0 }) => {
  const frame = useCurrentFrame();
  const sw = Math.sin(frame / 26 + phase) * 3;
  return (
    <g transform={`rotate(${sw})`}>
      <line x1={0} y1={0} x2={0} y2={90} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={0} cy={90 + r} rx={r} ry={r * 1.15} fill={color} {...ink} strokeWidth={5} />
      <ellipse cx={0} cy={90 + r} rx={r} ry={r * 1.15} fill="url(#phWarm)" opacity={0.7} />
      {[-0.6, -0.2, 0.2, 0.6].map((k) => <ellipse key={k} cx={0} cy={90 + r + k * r * 1.1} rx={r * Math.sqrt(1 - k * k)} ry={5} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={0.5} />)}
      <rect x={-18} y={88} width={36} height={14} fill={C.ink} />
      <rect x={-18} y={90 + r * 2.15} width={36} height={14} fill={C.ink} />
      <circle cx={0} cy={90 + r} r={r * 3.2} fill="url(#phWarm)" opacity={0.4} />
    </g>
  );
};

/** A small snack bar in Kobe, 1971: wood walls, shelf of bottles, a counter on the right, lanterns, a noren curtain. */
export const SnackBar: React.FC<{ children?: React.ReactNode; counterTop?: React.ReactNode }> = ({ children, counterTop }) => {
  const B = VK.bar.counter;
  const bottles = ["#2a6a3a", "#c9a24a", "#7a2e2a", "#dfe8ee", "#3a5a8a", "#e07b39", "#2a6a3a", "#c9a24a", "#7a2e2a", "#dfe8ee"];
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#2b1d17" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 124} y={0} width={60} height={FLOOR - 120} fill="#33231c" />)}
      <rect x={0} y={560} width={1080} height={16} fill="#1c130d" />
      {/* back shelf with bottles */}
      <rect x={B.x0 - 20} y={880} width={1080 - B.x0 + 20} height={330} fill="#1c130d" {...ink} />
      {[0, 1].map((row) => (
        <g key={row}>
          <rect x={B.x0 - 10} y={1040 + row * 150} width={1080 - B.x0 + 10} height={12} fill="#6b4a2a" {...ink} strokeWidth={3} />
          {bottles.map((col, i) => (
            <g key={i} transform={`translate(${B.x0 + 30 + i * 66 + (row ? 30 : 0)},${1040 + row * 150})`}>
              <path d={`M-16,0 v-${70 + (i % 3) * 14} q0,-14 7,-20 v-22 h18 v22 q7,6 7,20 v${70 + (i % 3) * 14}Z`} fill={col} {...ink} strokeWidth={3.5} />
              <rect x={-16} y={-54} width={32} height={18} fill="#fffbe8" stroke={C.ink} strokeWidth={2} opacity={0.85} />
            </g>
          ))}
        </g>
      ))}
      {/* noren curtain, left */}
      <rect x={40} y={590} width={300} height={16} fill="#5a3a26" {...ink} strokeWidth={3} />
      {[0, 1].map((i) => (
        <path key={i} d={`M${54 + i * 146},606 h134 v300 q-67,20 -134,0Z`} fill="#243b6b" {...ink} strokeWidth={4} />
      ))}
      <circle cx={190} cy={740} r={48} fill="#fffbe8" opacity={0.9} />
      <circle cx={190} cy={740} r={22} fill="#d9472e" />
      {/* sign board */}
      <rect x={60} y={1000} width={240} height={90} rx={8} fill="#1c130d" {...ink} strokeWidth={4} />
      <text x={180} y={1062} textAnchor="middle" fontFamily={FONT.title} fontSize={56} fill="#fff1c4" letterSpacing={6}>SNACK</text>
      {/* lanterns */}
      <g transform="translate(300,0)"><Lantern phase={0} /></g>
      <g transform="translate(760,0)"><Lantern color="#e07b39" r={60} phase={2} /></g>
      {/* floor */}
      <rect x={0} y={FLOOR - 120} width={1080} height={1920 - FLOOR + 120} fill="#1c1812" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 80 + i * 80} x2={1080} y2={FLOOR - 80 + i * 80} stroke="#130f0b" strokeWidth={4} />)}
      {/* counter */}
      <rect x={B.x0} y={B.top + 30} width={1080 - B.x0 + 20} height={FLOOR - B.top - 30} fill="#5a3d2a" {...ink} />
      {[0, 1, 2].map((i) => <rect key={i} x={B.x0 + 30 + i * 230} y={B.top + 70} width={190} height={FLOOR - B.top - 110} rx={6} fill="#4a3324" {...ink} strokeWidth={3.5} />)}
      <rect x={B.x0 - 16} y={B.top} width={1080 - B.x0 + 40} height={40} rx={8} fill="#8a6239" {...ink} />
      <rect x={B.x0 - 16} y={B.top} width={1080 - B.x0 + 40} height={12} rx={4} fill="#a87a4a" opacity={0.7} />
      {counterTop}
      {/* stool */}
      <g transform="translate(250,0)">
        <rect x={-46} y={1420} width={92} height={22} rx={8} fill="#7a2e2a" {...ink} />
        <path d={`M-34,1442 L-44,${FLOOR} M34,1442 L44,${FLOOR}`} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
        <path d={`M-34,1442 L-44,${FLOOR} M34,1442 L44,${FLOOR}`} stroke="#5a3a26" strokeWidth={6} strokeLinecap="round" />
      </g>
      {children}
    </g>
  );
};

// ---------- 3. shop window ----------
/** A boxed karaoke machine, origin = bottom centre of the box. */
export const KaraokeBox: React.FC<{ label?: string; w?: number; h?: number; color?: string }> = ({ label = "KARAOKE", w = 150, h = 110, color = "#c9382f" }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={color} {...ink} strokeWidth={4} />
    <rect x={-w / 2} y={-h} width={w} height={h * 0.22} rx={6} fill="#fff1c4" opacity={0.85} />
    <rect x={-w / 2 + 14} y={-h * 0.62} width={w - 28} height={h * 0.4} rx={4} fill="#1c3a6b" stroke={C.ink} strokeWidth={2.5} />
    <text x={0} y={-h * 0.08} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(26, (w / label.length) * 1.7)} fill="#fff1c4" letterSpacing={1}>{label}</text>
  </g>
);

/**
 * Night storefront: sign board, striped awning, a big display window with three shelves of boxes, a sidewalk.
 * `boxes` = how many boxes are on the shelves (0..12, pop them in from the shot by raising it).
 */
export const ShopWindow: React.FC<{ sign?: string; box?: string; boxes?: number; glow?: number; boxColor?: string; children?: React.ReactNode }> = ({ sign = "KARAOKE", box = "KARAOKE", boxes = 12, glow = 1, boxColor, children }) => {
  const Wn = VK.shop.window;
  const slots: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) slots.push([Wn.x + 110 + c * 190, Wn.y + 160 + r * 180]);
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#1a1620" />
      {Array.from({ length: 30 }).map((_, i) => <Star key={i} i={i} seed="sh" />)}
      <rect x={0} y={420} width={1080} height={FLOOR - 420} fill="#2a2630" {...ink} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={440 + i * 150} x2={1080} y2={440 + i * 150} stroke="#241f2a" strokeWidth={4} />)}
      {/* sign */}
      <rect x={100} y={560} width={880} height={120} rx={10} fill="#1c130d" {...ink} strokeWidth={6} />
      <rect x={112} y={572} width={856} height={96} rx={6} fill="#c8241c" />
      <text x={540} y={650} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(78, 1300 / Math.max(6, sign.length))} fill="#fff1c4" letterSpacing={6}>{sign}</text>
      {/* awning */}
      {Array.from({ length: 11 }).map((_, i) => (
        <path key={i} d={`M${100 + i * 80},690 h80 l10,70 h-100Z`} fill={i % 2 ? "#fff1c4" : "#c8241c"} {...ink} strokeWidth={3} />
      ))}
      <rect x={90} y={758} width={900} height={14} fill="#1c130d" />
      {/* window */}
      <rect x={Wn.x - 18} y={Wn.y - 18} width={Wn.w + 36} height={Wn.h + 36} rx={8} fill="#3a3440" {...ink} strokeWidth={6} />
      <rect x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} fill="#17262f" {...ink} strokeWidth={4} />
      <rect x={Wn.x} y={Wn.y} width={Wn.w} height={Wn.h} fill="url(#phWarm)" opacity={0.6 * glow} />
      {[0, 1, 2].map((r) => <rect key={r} x={Wn.x + 10} y={Wn.y + 160 + r * 180} width={Wn.w - 20} height={14} fill="#6b4a2a" {...ink} strokeWidth={3} />)}
      {slots.map(([x, y], i) => {
        const v = Math.max(0, Math.min(1, boxes - i));
        if (v <= 0) return null;
        const k = v * (1.3 - 0.3 * v);
        return (
          <g key={i} transform={`translate(${x},${y}) scale(${k})`}><KaraokeBox label={box} color={boxColor ?? (i % 3 === 1 ? "#e2a748" : i % 3 === 2 ? "#28518b" : "#c9382f")} /></g>
        );
      })}
      {/* glass reflections */}
      <line x1={Wn.x + 60} y1={Wn.y + Wn.h - 20} x2={Wn.x + 260} y2={Wn.y + 20} stroke="#fff" strokeWidth={10} opacity={0.08} />
      <line x1={Wn.x + 120} y1={Wn.y + Wn.h - 20} x2={Wn.x + 320} y2={Wn.y + 20} stroke="#fff" strokeWidth={26} opacity={0.05} />
      <ellipse cx={540} cy={FLOOR} rx={560} ry={110} fill="url(#phWarm)" opacity={0.4 * glow} />
      {/* sidewalk + street */}
      <rect x={0} y={FLOOR - 150} width={1080} height={150} fill="#4a4652" {...ink} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={i * 270} y1={FLOOR - 150} x2={i * 270 - 40} y2={FLOOR} stroke="#3a3642" strokeWidth={4} />)}
      <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#1a1517" />
      {children}
    </g>
  );
};

// ---------- 4. manila music studio, 1975 ----------
/** Del Rosario's Sing-Along System: a cream console with two cassette decks, dials and a mic jack. Origin = base centre. */
export const SingAlong: React.FC<{ glow?: number }> = ({ glow = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {glow > 0 ? <ellipse cx={0} cy={-90} rx={260} ry={170} fill="url(#phWarm)" opacity={0.8 * glow} /> : null}
      <rect x={-150} y={-150} width={300} height={150} rx={12} fill="#d9d4c6" {...ink} strokeWidth={6} />
      <rect x={-150} y={-150} width={300} height={24} rx={10} fill="#8a6239" {...ink} strokeWidth={4} />
      {[-96, 12].map((x) => (
        <g key={x}>
          <rect x={x} y={-112} width={84} height={52} rx={6} fill="#2a2a30" {...ink} strokeWidth={3.5} />
          {[22, 62].map((cx) => <circle key={cx} cx={x + cx} cy={-86} r={11} fill="#8f969b" stroke={C.ink} strokeWidth={2.5} transform={glow > 0 ? `rotate(${frame * 6} ${x + cx} -86)` : undefined} />)}
          {[22, 62].map((cx) => <line key={`s${cx}`} x1={x + cx - 7} y1={-86} x2={x + cx + 7} y2={-86} stroke={C.ink} strokeWidth={2.5} transform={glow > 0 ? `rotate(${frame * 6} ${x + cx} -86)` : undefined} />)}
        </g>
      ))}
      {[-110, -70, -30].map((x) => <circle key={x} cx={x} cy={-30} r={13} fill="#5c6166" {...ink} strokeWidth={3} />)}
      <rect x={20} y={-44} width={110} height={28} rx={4} fill="#fff1c4" {...ink} strokeWidth={3} />
      <line x1={75} y1={-18} x2={75 + 22 * Math.sin(frame / 3) * glow} y2={-40} stroke={C.alertRed} strokeWidth={3} strokeLinecap="round" />
      <circle cx={126} cy={-120} r={9} fill={C.ink} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} fill="#5c6166" letterSpacing={2}>SING-ALONG SYSTEM</text>
    </g>
  );
};

/** Upright piano, origin = floor under its left edge. Width 380. `keyHit` = index of a lit key (or -1). */
const Piano: React.FC<{ keyHit?: number }> = ({ keyHit = -1 }) => (
  <g>
    <rect x={0} y={-640} width={380} height={640} rx={8} fill="#3a2316" {...ink} strokeWidth={6} />
    <rect x={14} y={-620} width={352} height={300} rx={6} fill="#4a2c1c" {...ink} strokeWidth={3} />
    <rect x={0} y={-330} width={400} height={40} rx={6} fill="#5a3b26" {...ink} strokeWidth={5} />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={14 + i * 25} y={-328} width={24} height={64} fill={keyHit === i ? C.capYellow : "#f2efe4"} stroke={C.ink} strokeWidth={2.5} />)}
    {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((i) => <rect key={i} x={30 + i * 25} y={-328} width={16} height={38} fill={C.ink} />)}
    <rect x={0} y={-264} width={400} height={20} rx={4} fill="#3a2316" {...ink} strokeWidth={4} />
    <rect x={40} y={-600} width={300} height={16} fill="#2a1a10" />
    {/* music sheet on the stand */}
    <g transform="translate(190,-470) rotate(-4)">
      <rect x={-70} y={-90} width={140} height={180} fill="#efe6c8" {...ink} strokeWidth={3.5} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-56} y1={-60 + i * 12} x2={56} y2={-60 + i * 12} stroke={C.ink} strokeWidth={1.5} />)}
      {[0, 1, 2, 3, 4].map((i) => <line key={`b${i}`} x1={-56} y1={20 + i * 12} x2={56} y2={20 + i * 12} stroke={C.ink} strokeWidth={1.5} />)}
      {[-40, -10, 20, 44].map((x, i) => <ellipse key={x} cx={x} cy={-60 + (i % 3) * 12} rx={6} ry={4} fill={C.ink} />)}
    </g>
    {/* pedals and bench */}
    <rect x={150} y={-20} width={80} height={20} fill="#c9a24a" {...ink} strokeWidth={3} />
  </g>
);

/** A chalkboard with staff lines and notes. */
const Chalkboard: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={8} fill="#5a3b26" {...ink} strokeWidth={5} />
    <rect x={x} y={y} width={w} height={h} fill="#2e3b33" {...ink} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x + 30} y1={y + 90 + i * 22} x2={x + w - 30} y2={y + 90 + i * 22} stroke="#dfe8ee" strokeWidth={2.5} opacity={0.8} />)}
    {[[70, 0], [130, 2], [190, 1], [250, 3]].map(([dx, k], i) => (
      <g key={i} transform={`translate(${x + dx},${y + 90 + Number(k) * 22})`}><Note size={0.55} color="#dfe8ee" /></g>
    ))}
    <text x={x + w / 2} y={y + 54} textAnchor="middle" fontFamily={FONT.hand} fontSize={40} fill="#fff1c4">DO RE MI FA</text>
    <rect x={x + 20} y={y + h - 26} width={90} height={14} rx={3} fill="#fff1c4" {...ink} strokeWidth={2} />
  </g>
);

/** Manila music school, 1975: upright piano on the left, chalkboard, jalousie window, fluorescent tube, a side table for the machine. */
export const Studio: React.FC<{ keyHit?: number; machine?: boolean; machineGlow?: number; children?: React.ReactNode }> = ({ keyHit = -1, machine = true, machineGlow = 0, children }) => {
  const Tb = VK.studio.table;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#5a4636" />
      <rect x={0} y={0} width={1080} height={FLOOR - 120} fill="#6b563f" />
      <rect x={0} y={1100} width={1080} height={FLOOR - 1220} fill="#4a3826" />
      <rect x={0} y={1090} width={1080} height={24} fill="#3a2a1c" {...ink} strokeWidth={3} />
      {/* fluorescent tube */}
      <rect x={300} y={240} width={480} height={26} rx={10} fill="#f6fbe8" {...ink} strokeWidth={4} />
      <polygon points="300,266 780,266 1000,1100 80,1100" fill="url(#tubeGlow2)" />
      {/* jalousie window, night */}
      <rect x={720} y={560} width={280} height={360} fill="#4a3324" {...ink} strokeWidth={5} />
      <rect x={740} y={580} width={240} height={320} fill="url(#phSky)" />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={740} y={586 + i * 46} width={240} height={14} rx={3} fill="#9fb7c7" stroke={C.ink} strokeWidth={2.5} opacity={0.8} />)}
      <Chalkboard x={300} y={600} w={360} h={300} />
      {/* framed photo + sign */}
      <rect x={60} y={620} width={190} height={70} rx={6} fill="#1c130d" {...ink} strokeWidth={4} />
      <text x={155} y={668} textAnchor="middle" fontFamily={FONT.title} fontSize={34} fill="#fff1c4" letterSpacing={2}>MUSIC SCHOOL</text>
      {/* floor */}
      <rect x={0} y={FLOOR - 120} width={1080} height={1920 - FLOOR + 120} fill="#2a2016" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 80 + i * 80} x2={1080} y2={FLOOR - 80 + i * 80} stroke="#1c130d" strokeWidth={4} />)}
      <ellipse cx={540} cy={FLOOR - 10} rx={520} ry={100} fill="url(#phWarm)" opacity={0.25} />
      <g transform={`translate(40,${FLOOR})`}><Piano keyHit={keyHit} /></g>
      {/* side table */}
      <rect x={Tb[0] - 160} y={Tb[1]} width={320} height={26} rx={6} fill="#8a6239" {...ink} strokeWidth={4} />
      <rect x={Tb[0] - 140} y={Tb[1] + 26} width={22} height={FLOOR - Tb[1] - 26} fill="#5a3b26" {...ink} strokeWidth={3} />
      <rect x={Tb[0] + 118} y={Tb[1] + 26} width={22} height={FLOOR - Tb[1] - 26} fill="#5a3b26" {...ink} strokeWidth={3} />
      {machine ? <g transform={`translate(${Tb[0]},${Tb[1]})`}><SingAlong glow={machineGlow} /></g> : null}
      {children}
    </g>
  );
};

/** The letters patent, origin = centre, 620 x 820. `seal` 0..1 stamps the red seal on. */
export const PatentPaper: React.FC<{ seal?: number; year?: string }> = ({ seal = 0, year = "1983" }) => (
  <g>
    <rect x={-300} y={-400} width={600} height={800} fill="#efe6c8" {...ink} strokeWidth={7} transform="rotate(-2)" />
    <rect x={-284} y={-384} width={568} height={768} fill="none" stroke="#8a6239" strokeWidth={4} transform="rotate(-2)" />
    <g transform="rotate(-2)">
      <text x={0} y={-320} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill="#8a6239" letterSpacing={5}>REPUBLIKA NG PILIPINAS</text>
      <text x={0} y={-284} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={20} fill="#8a6239" letterSpacing={4}>PHILIPPINE PATENT OFFICE</text>
      <text x={0} y={-200} textAnchor="middle" fontFamily={FONT.title} fontSize={78} fill={C.ink} letterSpacing={3}>LETTERS PATENT</text>
      <text x={0} y={-140} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} fill={C.ink} letterSpacing={3}>No. UM-5269</text>
      <text x={0} y={-96} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={24} fill="#5c6166" letterSpacing={2}>UTILITY MODEL · SING-ALONG SYSTEM</text>
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-240} y={-50 + i * 34} width={360 + random(`pp${i}`) * 110} height={10} rx={5} fill="#9a8e74" opacity={0.6} />)}
      {/* a small drawing of the machine */}
      <g transform="translate(140,120) scale(0.5)" opacity={0.85}><SingAlong /></g>
      <text x={-240} y={300} fontFamily={FONT.hand} fontSize={44} fill="#2a4a7a">R. del Rosario</text>
      <text x={200} y={340} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill={C.ink}>{year}</text>
      {/* ribbon */}
      <path d="M-262,-400 l0,120 l34,-30 l34,30 l0,-120Z" fill="#c8241c" {...ink} strokeWidth={3.5} />
    </g>
    {seal > 0 ? (
      <g transform={`translate(150,230) scale(${seal}) rotate(-14)`}>
        <circle r={96} fill="none" stroke={C.alertRed} strokeWidth={12} opacity={0.9} />
        <circle r={72} fill="none" stroke={C.alertRed} strokeWidth={5} opacity={0.9} />
        <text y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={C.alertRed} letterSpacing={3}>PATENTED</text>
        <text y={48} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill={C.alertRed}>{year}</text>
        <path d="M0,-58 l8,16 l18,2 l-13,12 l4,18 l-17,-9 l-17,9 l4,-18 l-13,-12 l18,-2Z" fill={C.alertRed} />
      </g>
    ) : null}
  </g>
);

// ---------- 5. courtroom ----------
/** Gavel lying on the bench, origin = where the head rests. `hit` 0..1 lifts and drops it. */
export const Gavel: React.FC<{ hit?: number }> = ({ hit = 0 }) => (
  <g transform={`rotate(${-50 * hit}) translate(0,${-30 * hit})`}>
    <rect x={-10} y={-20} width={150} height={20} rx={8} fill="#8a6239" {...ink} strokeWidth={4} />
    <rect x={-50} y={-62} width={90} height={62} rx={14} fill="#5a3b26" {...ink} strokeWidth={5} />
    <rect x={-50} y={-62} width={90} height={14} rx={6} fill="#6b4a2a" />
  </g>
);

/**
 * Courtroom: wood panels, red drapes, the seal on the back wall, a high bench. `seal` text, `judges` 1 or 3 (the
 * shot draws the figures behind the bench with `hip` pinned at VK.korte.judgeHip). `behind` draws between the
 * wall and the bench (the judges); children draw in front.
 */
export const Korte: React.FC<{ seal?: string; sub?: string; emblem?: boolean; gavelHit?: number; behind?: React.ReactNode; children?: React.ReactNode }> = ({ seal = "COURT OF APPEALS", sub = "REPUBLIKA NG PILIPINAS", emblem = true, gavelHit = 0, behind, children }) => {
  const B = VK.korte.bench;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#2a1c14" />
      <rect x={0} y={0} width={1080} height={FLOOR} fill="#4a3222" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 140 + 20} y={300} width={100} height={FLOOR - 400} rx={6} fill="#3f2a1c" {...ink} strokeWidth={3} />)}
      <rect x={0} y={280} width={1080} height={30} fill="#2a1c14" {...ink} strokeWidth={3} />
      {/* drapes */}
      {[0, 1].map((s) => (
        <g key={s} transform={s ? "translate(1080,0) scale(-1,1)" : undefined}>
          <path d={`M-10,300 h230 q-40,300 -20,${FLOOR - 100} q-40,40 -80,20 q-60,10 -140,0Z`} fill="#6b1f1f" {...ink} strokeWidth={5} />
          {[40, 90, 140].map((x) => <path key={x} d={`M${x},320 q-20,500 10,${FLOOR - 120}`} stroke="#4a1414" strokeWidth={8} fill="none" />)}
          <path d="M-10,290 h250 v30 h-250Z" fill="#c9a24a" {...ink} strokeWidth={4} />
        </g>
      ))}
      {/* seal */}
      {emblem ? (
        <g>
          <circle cx={540} cy={600} r={132} fill="#c9a24a" {...ink} strokeWidth={6} />
          <circle cx={540} cy={600} r={104} fill="#2a3a5a" {...ink} strokeWidth={4} />
          <path d="M540,540 l14,30 l34,4 l-25,22 l7,34 l-30,-17 l-30,17 l7,-34 l-25,-22 l34,-4Z" fill="#c9a24a" />
          <path d="M470,660 q70,40 140,0" stroke="#c9a24a" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {seal ? <text x={540} y={786} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(58, 1100 / Math.max(8, seal.length))} fill="#fff1c4" letterSpacing={5}>{seal}</text> : null}
      {sub ? <text x={540} y={824} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={20} fill="#c9a24a" letterSpacing={4}>{sub}</text> : null}
      {/* flags */}
      {[[150, 1], [930, -1]].map(([x, d]) => (
        <g key={x}>
          <line x1={x} y1={940} x2={x} y2={FLOOR - 150} stroke={C.ink} strokeWidth={10} />
          <path d={`M${x},950 q${30 * d},40 ${80 * d},10 v150 q${-50 * d},30 ${-80 * d},-10Z`} fill={C.alertRed} {...ink} strokeWidth={3} />
          <path d={`M${x},950 q${30 * d},40 ${80 * d},10 v70 q${-50 * d},30 ${-80 * d},-10Z`} fill="#28518b" {...ink} strokeWidth={3} />
        </g>
      ))}
      <ellipse cx={540} cy={1200} rx={520} ry={260} fill="url(#phWarm)" opacity={0.28} />
      {behind}
      {/* bench */}
      <rect x={B.x} y={B.top} width={B.w} height={FLOOR - B.top - 120} fill="#5a3b26" {...ink} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={B.x + 30 + i * 190} y={B.top + 60} width={160} height={FLOOR - B.top - 240} rx={6} fill="#4a2c1c" {...ink} strokeWidth={3.5} />)}
      <rect x={B.x - 24} y={B.top - 24} width={B.w + 48} height={44} rx={8} fill="#8a6239" {...ink} strokeWidth={5} />
      <g transform={`translate(${B.x + B.w - 150},${B.top - 24})`}><Gavel hit={gavelHit} /></g>
      <rect x={B.x + 60} y={B.top + 10} width={200} height={34} rx={4} fill="#1c130d" {...ink} strokeWidth={3} />
      <text x={B.x + 160} y={B.top + 35} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={18} fill="#fff1c4" letterSpacing={4}>HUKOM</text>
      {/* floor */}
      <rect x={0} y={FLOOR - 120} width={1080} height={1920 - FLOOR + 120} fill="#2a2016" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 80 + i * 80} x2={1080} y2={FLOOR - 80 + i * 80} stroke="#1c130d" strokeWidth={4} />)}
      <rect x={0} y={FLOOR - 120} width={1080} height={16} fill="#8a6239" {...ink} strokeWidth={3} />
      {children}
    </g>
  );
};

// ---------- 6. award stage ----------
/** A tiny trophy held in the hand (hand at 0,0). */
export const Trophy: React.FC = () => (
  <g>
    <rect x={-26} y={-8} width={52} height={14} rx={4} fill="#5a3b26" {...ink} strokeWidth={3} />
    <rect x={-8} y={-40} width={16} height={34} fill="#e9c43a" {...ink} strokeWidth={3} />
    <path d="M-34,-110 h68 q0,70 -34,70 q-34,0 -34,-70Z" fill="#e9c43a" {...ink} strokeWidth={4} />
    <path d="M-34,-100 q-30,0 -30,30 q0,24 30,24 M34,-100 q30,0 30,30 q0,24 -30,24" stroke={C.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-34,-100 q-30,0 -30,30 q0,24 30,24 M34,-100 q30,0 30,30 q0,24 -30,24" stroke="#e9c43a" strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-80} r={10} fill="#fff1c4" />
  </g>
);

/** A paper plane, origin at its nose, pointing right. */
export const PaperPlane: React.FC<{ size?: number }> = ({ size = 1 }) => (
  <g transform={`scale(${size})`}>
    <path d="M0,0 L-90,-30 L-60,0 L-90,30Z" fill="#fffbe8" {...ink} strokeWidth={3.5} />
    <path d="M0,0 L-60,0 L-74,22Z" fill="#dfe8ee" {...ink} strokeWidth={3} />
  </g>
);

/**
 * Award stage: red curtains, a spotlight, a podium, a banner that drops from above (`banner` 0..1). Children draw
 * on the stage floor (FLOOR).
 */
export const Stage: React.FC<{ banner?: number; bannerText?: string; children?: React.ReactNode }> = ({ banner = 0, bannerText = "IG NOBEL PRIZE", children }) => {
  const frame = useCurrentFrame();
  const P = VK.stage.podium;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#1a0c0c" />
      <rect x={0} y={0} width={1080} height={FLOOR} fill="#4a1414" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 94},0 q20,${FLOOR / 2} 0,${FLOOR}`} stroke="#3a1010" strokeWidth={30} fill="none" />)}
      {/* side curtains */}
      {[0, 1].map((s) => (
        <g key={s} transform={s ? "translate(1080,0) scale(-1,1)" : undefined}>
          <path d={`M-10,0 h260 q-60,${FLOOR * 0.5} -30,${FLOOR} h-230Z`} fill="#8a1f1f" {...ink} strokeWidth={5} />
          {[50, 110, 170].map((x) => <path key={x} d={`M${x},0 q-30,${FLOOR * 0.5} 10,${FLOOR}`} stroke="#6b1414" strokeWidth={12} fill="none" />)}
          <path d={`M-10,${FLOOR * 0.55} q120,-40 240,0 v40 q-120,-40 -240,0Z`} fill="#c9a24a" {...ink} strokeWidth={4} />
        </g>
      ))}
      {/* spotlight */}
      <polygon points={`500,0 580,0 ${P[0] + 300},${FLOOR} ${P[0] - 420},${FLOOR}`} fill="#fff1c4" opacity={0.14 + 0.02 * Math.sin(frame / 9)} />
      <ellipse cx={P[0] - 60} cy={FLOOR - 6} rx={380} ry={70} fill="#fff1c4" opacity={0.2} />
      {/* banner */}
      {banner > 0 ? (
        <g transform={`translate(0,${-320 + 320 * banner})`}>
          {[260, 820].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={420} stroke={C.ink} strokeWidth={5} />)}
          <rect x={190} y={420} width={700} height={150} rx={8} fill="#efe6c8" {...ink} strokeWidth={6} />
          <rect x={190} y={420} width={700} height={150} rx={8} fill="none" stroke="#c9a24a" strokeWidth={5} transform="translate(0,0)" />
          <text x={540} y={522} textAnchor="middle" fontFamily={FONT.title} fontSize={84} fill={C.ink} letterSpacing={5}>{bannerText}</text>
        </g>
      ) : null}
      {/* stage floor */}
      <rect x={0} y={FLOOR - 140} width={1080} height={1920 - FLOOR + 140} fill="#3a2a1c" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 100 + i * 70} x2={1080} y2={FLOOR - 100 + i * 70} stroke="#2a1c12" strokeWidth={4} />)}
      <rect x={0} y={FLOOR - 140} width={1080} height={14} fill="#5a4a3a" {...ink} strokeWidth={3} />
      {/* podium */}
      <g transform={`translate(${P[0]},${FLOOR})`}>
        <path d="M-90,0 L-100,-320 L100,-320 L90,0Z" fill="#5a3b26" {...ink} strokeWidth={6} />
        <rect x={-120} y={-350} width={240} height={40} rx={6} fill="#8a6239" {...ink} strokeWidth={5} />
        <circle cx={0} cy={-200} r={44} fill="#c9a24a" {...ink} strokeWidth={4} />
        <path d="M0,-228 l8,16 l18,2 l-13,12 l4,18 l-17,-9 l-17,9 l4,-18 l-13,-12 l18,-2Z" fill="#2a3a5a" />
        <rect x={-16} y={-440} width={10} height={90} fill={C.ink} />
        <ellipse cx={-11} cy={-446} rx={16} ry={10} fill="#2a2a30" {...ink} strokeWidth={3} />
      </g>
      {children}
    </g>
  );
};
