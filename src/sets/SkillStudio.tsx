import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Sets for "Skill Libre" (sk): BIDA's late-night video setup. His desk with the laptop, the laptop screen up close,
 * the recording corner with the ring light, the storyboard wall, and the window over the city. Plus the props the
 * story needs: the glowing SKILL file, the PRO card, the gift box, the phone with the comment box.
 * Same flat ink style as `Pinoy.tsx`; one accent colour for the story (`SK.coral`, the skill's glow). Anchors in `SK`.
 */
export const SK = {
  floor: 1660,
  coral: "#e07a52",
  coralLit: "#f3a27f",
  /** desk: top surface, laptop screen rect (on the desk, facing the camera) */
  desk: { x0: 90, x1: 720, top: 1270 },
  laptop: { x: 200, y: 930, w: 420, h: 290 },
  /** laptop insert: the screen rect */
  screen: { x: 110, y: 560, w: 860, h: 600 },
  /** storyboard wall: the four card slots (centres) */
  cards: [[300, 650], [770, 640], [310, 1010], [760, 1000]] as [number, number][],
};
const FLOOR = SK.floor;
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const WALL = "#2b2024";
const WALL_LIT = "#3a2b2e";
const WOOD = "#5a3d2a";
const WOOD_DARK = "#3e2a1d";
const METAL = "#3a3d44";

export const SKDefs: React.FC = () => (
  <defs>
    <radialGradient id="skCoral">
      <stop offset="0" stopColor="#ff9a6e" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ff9a6e" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="skScreen">
      <stop offset="0" stopColor="#bcd6ff" stopOpacity={0.4} />
      <stop offset="1" stopColor="#bcd6ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="skRing">
      <stop offset="0" stopColor="#fff6e2" stopOpacity={0.5} />
      <stop offset="1" stopColor="#fff6e2" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="skWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="skCity" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0d0c18" />
      <stop offset="0.65" stopColor="#25182a" />
      <stop offset="1" stopColor="#5a2a2a" />
    </linearGradient>
    <linearGradient id="skWallShade" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.45} />
      <stop offset="0.4" stopColor="#000" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="skScreenBg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1d2230" />
      <stop offset="1" stopColor="#141822" />
    </linearGradient>
  </defs>
);

/** Back wall + floor of a room at night, with the top shade. */
const Room: React.FC<{ wall?: string; floorTone?: string }> = ({ wall = WALL, floorTone = "#1a1210" }) => (
  <g>
    <rect x={0} y={0} width={1080} height={FLOOR} fill={wall} />
    <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#skWallShade)" />
    <rect x={0} y={FLOOR - 26} width={1080} height={26} fill="#22171a" />
    <rect x={0} y={FLOOR} width={1080} height={260} fill={floorTone} />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={FLOOR + 40 + i * 50} x2={1080} y2={FLOOR + 40 + i * 50} stroke="#120c0a" strokeWidth={3} />)}
  </g>
);

/** City skyline with lit windows (for the window views). */
const Skyline: React.FC<{ x: number; y: number; w: number; h: number; seed: string }> = ({ x, y, w, h, seed }) => {
  const frame = useCurrentFrame();
  const blds = Array.from({ length: 9 }).map((_, i) => {
    const bw = w / 8 + random(`${seed}w${i}`) * 40;
    const bx = x + (i * w) / 9 - 20;
    const bh = h * (0.3 + random(`${seed}h${i}`) * 0.55);
    return { bx, bw, bh };
  });
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#skCity)" />
      <circle cx={x + w * 0.78} cy={y + h * 0.18} r={34} fill="#efe6c8" opacity={0.9} />
      <circle cx={x + w * 0.78} cy={y + h * 0.18} r={90} fill="url(#skWarm)" opacity={0.5} />
      {blds.map((b, i) => (
        <g key={i}>
          <rect x={b.bx} y={y + h - b.bh} width={b.bw} height={b.bh} fill={i % 2 ? "#17131c" : "#1f1922"} />
          {Array.from({ length: Math.floor(b.bh / 34) }).map((_, r) =>
            Array.from({ length: Math.max(1, Math.floor(b.bw / 30)) }).map((__, c) => {
              const lit = random(`${seed}l${i}-${r}-${c}`) > 0.62;
              const flick = random(`${seed}f${i}-${r}-${c}-${Math.floor(frame / 40)}`) > 0.97;
              return lit && !flick ? <rect key={`${r}-${c}`} x={b.bx + 10 + c * 30} y={y + h - b.bh + 14 + r * 34} width={12} height={16} fill={C.amber} opacity={0.8} /> : null;
            }),
          )}
        </g>
      ))}
    </g>
  );
};

/** BIDA's desk at night: window with blinds (city glow), shelf with books, a poster, the desk with laptop, lamp, mug.
 *  `screen` is drawn inside the laptop screen (coordinates of SK.laptop). */
export const Workdesk: React.FC<{ screen?: React.ReactNode; glow?: number }> = ({ screen, glow = 1 }) => {
  const { x0, x1, top } = SK.desk;
  const L = SK.laptop;
  return (
    <g>
      <Room />
      {/* window with blinds */}
      <g>
        <rect x={70} y={420} width={400} height={420} fill="#1a1420" {...ink} />
        <Skyline x={82} y={432} w={376} h={396} seed="wd" />
        {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={82} y={440 + i * 36} width={376} height={14} fill="#3a2c2c" opacity={0.85} />)}
        <rect x={60} y={404} width={420} height={22} fill={WOOD_DARK} {...ink} />
        <rect x={60} y={838} width={420} height={20} fill={WOOD} {...ink} />
      </g>
      {/* shelf with books and a small plant */}
      <g>
        <rect x={600} y={560} width={400} height={20} fill={WOOD} {...ink} />
        {[["#6b3b34", 34, 120], ["#36506b", 28, 104], ["#7a6a3a", 40, 130], ["#40583e", 30, 96], ["#5a4062", 26, 112]].map(([c, w, h], i) => (
          <rect key={i} x={620 + i * 44} y={560 - (h as number)} width={w as number} height={h as number} fill={c as string} {...ink} strokeWidth={3.5} />
        ))}
        <path d="M880,560 l10,-50 h50 l10,50z" fill="#7a4a32" {...ink} strokeWidth={3.5} />
        <path d="M915,510 q-30,-60 -10,-90 M915,510 q10,-70 40,-80 M915,510 q-50,-30 -60,-60" stroke="#4f7a46" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      {/* poster */}
      <g transform="rotate(3 800 760)">
        <rect x={700} y={640} width={200} height={260} fill="#2e2630" {...ink} />
        <circle cx={800} cy={730} r={46} fill="none" stroke={SK.coral} strokeWidth={8} opacity={0.75} />
        <text x={800} y={850} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="#d8cfbd">ACTION</text>
      </g>
      {/* desk */}
      <rect x={x0} y={top} width={x1 - x0} height={34} fill={WOOD} {...ink} />
      <rect x={x0} y={top + 26} width={x1 - x0} height={8} fill={WOOD_DARK} />
      <rect x={x0 + 20} y={top + 34} width={26} height={FLOOR - top - 34} fill={WOOD_DARK} {...ink} />
      <rect x={x1 - 220} y={top + 34} width={200} height={FLOOR - top - 34} fill={WOOD} {...ink} />
      <rect x={x1 - 200} y={top + 70} width={160} height={110} fill={WOOD_DARK} {...ink} strokeWidth={3.5} />
      <rect x={x1 - 200} y={top + 200} width={160} height={110} fill={WOOD_DARK} {...ink} strokeWidth={3.5} />
      <rect x={x1 - 140} y={top + 118} width={40} height={10} rx={5} fill={C.steel} />
      <rect x={x1 - 140} y={top + 248} width={40} height={10} rx={5} fill={C.steel} />
      {/* laptop, screen facing us */}
      <ellipse cx={L.x + L.w / 2} cy={L.y + L.h / 2} rx={L.w} ry={L.h * 1.2} fill="url(#skScreen)" opacity={glow} />
      <rect x={L.x - 14} y={L.y - 14} width={L.w + 28} height={L.h + 28} rx={16} fill="#24262c" {...ink} />
      <rect x={L.x} y={L.y} width={L.w} height={L.h} fill="url(#skScreenBg)" />
      <svg x={L.x} y={L.y} width={L.w} height={L.h} viewBox={`0 0 ${L.w} ${L.h}`} overflow="hidden">{screen}</svg>
      <path d={`M${L.x - 40},${top} L${L.x - 14},${L.y + L.h + 14} L${L.x + L.w + 14},${L.y + L.h + 14} L${L.x + L.w + 40},${top}Z`} fill="#30333a" {...ink} />
      {/* mug + lamp */}
      <g>
        <rect x={650} y={top - 70} width={52} height={70} rx={6} fill="#c9c1ad" {...ink} />
        <path d="M702,1215 q26,0 26,22 q0,22 -26,22" fill="none" stroke={C.ink} strokeWidth={8} />
        <path d="M665,1185 q-8,-20 4,-34 M685,1185 q-8,-24 6,-40" stroke="#bdb6a6" strokeWidth={4} fill="none" opacity={0.5} />
      </g>
    </g>
  );
};

/** The laptop screen up close (insert). Children are drawn in screen coordinates (0..SK.screen.w, 0..SK.screen.h). */
export const LaptopScreen: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const S = SK.screen;
  return (
    <g>
      <ellipse cx={540} cy={860} rx={620} ry={520} fill="url(#skScreen)" />
      <rect x={S.x - 34} y={S.y - 40} width={S.w + 68} height={S.h + 74} rx={30} fill="#1c1e23" {...ink} strokeWidth={6} />
      <circle cx={540} cy={S.y - 20} r={6} fill="#3a3d44" />
      <rect x={S.x} y={S.y} width={S.w} height={S.h} fill="url(#skScreenBg)" />
      <svg x={S.x} y={S.y} width={S.w} height={S.h} viewBox={`0 0 ${S.w} ${S.h}`} overflow="hidden">{children}</svg>
      {/* deck and keyboard edge */}
      <path d={`M${S.x - 90},${S.y + S.h + 150} L${S.x - 34},${S.y + S.h + 34} L${S.x + S.w + 34},${S.y + S.h + 34} L${S.x + S.w + 90},${S.y + S.h + 150}Z`} fill="#2c2f36" {...ink} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={S.x + 10 + i * 72} y={S.y + S.h + 60} width={58} height={26} rx={5} fill="#1b1d22" />)}
      {Array.from({ length: 13 }).map((_, i) => <rect key={`b${i}`} x={S.x - 20 + i * 72} y={S.y + S.h + 100} width={58} height={28} rx={5} fill="#1b1d22" />)}
    </g>
  );
};

/** The recording corner: foam panels, an LED strip in the accent colour, a ring light on a tripod, a stool. */
export const RingCorner: React.FC<{ ringX?: number; ringY?: number; ringR?: number; ringOn?: number }> = ({ ringX = 230, ringY = 860, ringR = 150, ringOn = 1 }) => {
  const frame = useCurrentFrame();
  const hum = 0.92 + Math.sin(frame / 9) * 0.04;
  return (
    <g>
      <Room wall="#241d22" />
      {/* LED strip along the ceiling line */}
      <rect x={0} y={330} width={1080} height={10} fill={SK.coral} opacity={0.9} />
      <rect x={0} y={340} width={1080} height={160} fill={SK.coral} opacity={0.07} />
      {/* foam panels: 3 x 4 grid of wedges */}
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => {
          const x = 70 + c * 192;
          const y = 520 + r * 192;
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width={176} height={176} fill="#2d262c" stroke="#171215" strokeWidth={3} />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={x + 8} y={y + 10 + k * 42} width={160} height={20} fill={(r + c) % 2 ? "#352d34" : "#262025"} />)}
            </g>
          );
        }),
      )}
      {/* stool */}
      <g>
        <ellipse cx={900} cy={1430} rx={90} ry={22} fill={WOOD} {...ink} />
        <path d="M840,1440 L810,1660 M960,1440 L990,1660 M900,1450 L900,1660" stroke={WOOD_DARK} strokeWidth={14} strokeLinecap="round" />
        <path d="M840,1440 L810,1660 M960,1440 L990,1660 M900,1450 L900,1660" stroke={C.ink} strokeWidth={4} fill="none" opacity={0.5} />
      </g>
      {/* ring light on a tripod */}
      <circle cx={ringX} cy={ringY} r={ringR * 2.6} fill="url(#skRing)" opacity={ringOn * hum} />
      <path d={`M${ringX},${ringY + ringR} L${ringX},${FLOOR - 120} M${ringX},${FLOOR - 120} L${ringX - 90},${FLOOR} M${ringX},${FLOOR - 120} L${ringX + 90},${FLOOR} M${ringX},${FLOOR - 120} L${ringX},${FLOOR}`} stroke={METAL} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${ringX},${ringY + ringR} L${ringX},${FLOOR - 120}`} stroke={C.ink} strokeWidth={3} opacity={0.5} />
      <circle cx={ringX} cy={ringY} r={ringR} fill="none" stroke={C.ink} strokeWidth={42} />
      <circle cx={ringX} cy={ringY} r={ringR} fill="none" stroke={ringOn > 0.5 ? "#fff8ea" : "#77736a"} strokeWidth={30} />
      <circle cx={ringX} cy={ringY} r={ringR} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6 * ringOn} />
    </g>
  );
};

/** A phone in a clip at the centre of a ring light (draw after RingCorner when the ring is not behind a character). */
export const RingPhone: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 6} y={y + 40} width={12} height={110} fill={METAL} />
    <rect x={x - 40} y={y - 70} width={80} height={140} rx={12} fill="#16181c" {...ink} />
    <circle cx={x} cy={y - 50} r={7} fill="#3b4a6a" />
    <circle cx={x + 26} cy={y - 56} r={5} fill={C.alertRed} />
  </g>
);

/** Storyboard wall: a corkboard with pins and a red string. Cards are passed as children. */
export const StoryWall: React.FC<{ children?: React.ReactNode; string?: number }> = ({ children, string = 0 }) => {
  const [a, b, c, d] = SK.cards;
  const pts = [a, b, d, c].map(([x, y]) => [x, y - 120]);
  const len = 470 + 360 + 450;
  return (
    <g>
      <Room wall="#2a2124" />
      <circle cx={540} cy={420} r={520} fill="url(#skWarm)" opacity={0.35} />
      {/* clip lamp above the board */}
      <path d="M520,230 L540,330" stroke={METAL} strokeWidth={10} />
      <path d="M490,330 L590,330 L570,380 L510,380Z" fill="#2f3238" {...ink} />
      <rect x={70} y={420} width={940} height={800} rx={10} fill={WOOD_DARK} {...ink} strokeWidth={6} />
      <rect x={92} y={442} width={896} height={756} fill="#9a7650" />
      {Array.from({ length: 140 }).map((_, i) => (
        <circle key={i} cx={100 + random(`ck${i}`) * 880} cy={450 + random(`cky${i}`) * 740} r={2 + random(`ckr${i}`) * 3} fill="#7d5d3c" opacity={0.6} />
      ))}
      {string > 0 ? (
        <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} fill="none" stroke={C.alertRed} strokeWidth={6} strokeDasharray={len} strokeDashoffset={len * (1 - string)} strokeLinecap="round" />
      ) : null}
      {children}
      {/* desk edge below the board */}
      <rect x={0} y={1290} width={1080} height={40} fill={WOOD} {...ink} />
      <rect x={0} y={1330} width={1080} height={FLOOR - 1330} fill="#1f1714" />
    </g>
  );
};

/** One storyboard card (centre at 0,0), pinned. kind: script | voice | drawing | captions. `done` draws a check. */
export const BoardCard: React.FC<{ kind: "script" | "voice" | "drawing" | "captions"; label: string; done?: number; rot?: number }> = ({ kind, label, done = 0, rot = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`rotate(${rot})`}>
      <rect x={-175} y={-140} width={350} height={290} fill="#000" opacity={0.35} transform="translate(10,12)" />
      <rect x={-175} y={-140} width={350} height={290} fill={C.paper} {...ink} strokeWidth={5} />
      <g transform="translate(0,-20)">
        {kind === "script"
          ? [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-130} y={-70 + i * 30} width={i === 4 ? 140 : 260} height={12} rx={6} fill="#6a5a44" />)
          : null}
        {kind === "voice"
          ? Array.from({ length: 21 }).map((_, i) => {
              const h = 14 + Math.abs(Math.sin(i * 1.7 + frame / 4)) * 70;
              return <rect key={i} x={-130 + i * 12.6} y={-10 - h / 2} width={7} height={h} rx={3} fill={SK.coral} />;
            })
          : null}
        {kind === "drawing" ? (
          <g stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round">
            <circle cx={0} cy={-58} r={24} fill={C.skin} />
            <path d="M-24,-66 h48" stroke={C.alertRed} strokeWidth={8} />
            <path d="M0,-34 L0,20 M0,-20 L-36,4 M0,-20 L40,-40 M0,20 L-26,62 M0,20 L26,62" />
          </g>
        ) : null}
        {kind === "captions" ? (
          <g>
            <rect x={-150} y={-60} width={300} height={100} fill="#1d1a22" />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT.caption} fontWeight={900} fontSize={40} fill="white" stroke="#000" strokeWidth={6} paintOrder="stroke">
              ANG <tspan fill={C.capYellow}>SKILL</tspan>
            </text>
          </g>
        ) : null}
      </g>
      <text x={0} y={120} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill={C.ink} letterSpacing={2}>{label}</text>
      <circle cx={0} cy={-128} r={14} fill={C.alertRed} {...ink} strokeWidth={3.5} />
      {done > 0 ? (
        <g transform={`translate(140,-110) scale(${done})`}>
          <circle r={40} fill={C.optionGreen} {...ink} strokeWidth={5} />
          <path d="M-18,0 L-4,14 L20,-14" stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

/** Big window over the city at night, curtains on both sides, a sill. */
export const BintanaSiyudad: React.FC = () => (
  <g>
    <Room wall="#271e24" />
    <rect x={110} y={430} width={860} height={860} fill="#16121a" {...ink} strokeWidth={6} />
    <Skyline x={124} y={444} w={832} h={832} seed="bs" />
    <path d="M540,444 V1276 M124,860 H956" stroke={WOOD_DARK} strokeWidth={18} />
    <path d="M540,444 V1276 M124,860 H956" stroke={C.ink} strokeWidth={4} opacity={0.6} />
    {/* reflections */}
    <path d="M180,520 l90,-60 M200,560 l140,-100" stroke="#fff" strokeWidth={6} opacity={0.08} />
    <rect x={80} y={1280} width={920} height={34} fill={WOOD} {...ink} />
    {/* curtains */}
    <path d="M40,380 C120,700 60,1000 150,1400 L40,1400Z" fill="#4a2f36" {...ink} />
    <path d="M70,400 C130,700 90,1000 140,1380" stroke="#38232a" strokeWidth={10} fill="none" />
    <path d="M1040,380 C960,700 1020,1000 930,1400 L1040,1400Z" fill="#4a2f36" {...ink} />
    <path d="M1010,400 C950,700 990,1000 940,1380" stroke="#38232a" strokeWidth={10} fill="none" />
    <rect x={20} y={370} width={1040} height={18} rx={9} fill={METAL} {...ink} strokeWidth={3} />
    {/* small cactus on the sill */}
    <path d="M830,1280 l8,-46 h52 l8,46z" fill="#7a4a32" {...ink} strokeWidth={3.5} />
    <rect x={850} y={1150} width={28} height={86} rx={14} fill="#4f7a46" {...ink} strokeWidth={3.5} />
  </g>
);

/** The glowing SKILL file (centre at 0,0, about 220 x 270). */
export const SkillFile: React.FC<{ glow?: number; scale?: number; rot?: number }> = ({ glow = 1, scale = 1, rot = 0 }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 6) * 0.06;
  return (
    <g transform={`rotate(${rot}) scale(${scale})`}>
      <circle r={230 * pulse} fill="url(#skCoral)" opacity={glow} />
      <path d="M-110,-135 H60 L110,-85 V135 H-110Z" fill="#fbf3e4" {...ink} strokeWidth={7} />
      <path d="M60,-135 V-85 H110" fill="#e6d9c2" {...ink} strokeWidth={6} />
      <rect x={-110} y={-30} width={220} height={74} fill={SK.coral} stroke={C.ink} strokeWidth={6} />
      <text x={0} y={22} textAnchor="middle" fontFamily={FONT.title} fontSize={62} fill="white" letterSpacing={3}>SKILL</text>
      {/* sparkle mark */}
      <path d="M-50,-92 l8,-22 l8,22 l22,8 l-22,8 l-8,22 l-8,-22 l-22,-8z" fill={SK.coral} stroke={C.ink} strokeWidth={3} />
      <rect x={-80} y={70} width={160} height={10} rx={5} fill="#cdbfa6" />
      <rect x={-80} y={95} width={110} height={10} rx={5} fill="#cdbfa6" />
    </g>
  );
};

/** "PRO" plan card (credit card, centre at 0,0). */
export const ProCard: React.FC = () => (
  <g>
    <rect x={-200} y={-122} width={400} height={250} rx={26} fill="#000" opacity={0.4} transform="translate(12,14)" />
    <rect x={-200} y={-122} width={400} height={250} rx={26} fill="#2e3350" {...ink} strokeWidth={6} />
    <rect x={-200} y={-70} width={400} height={44} fill="#1c2036" />
    <rect x={-160} y={0} width={70} height={52} rx={8} fill={C.capYellow} {...ink} strokeWidth={3} />
    <text x={170} y={60} textAnchor="end" fontFamily={FONT.title} fontSize={84} fill="white" letterSpacing={3}>PRO</text>
    <text x={-160} y={104} fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill="#b9bdd6" letterSpacing={4}>•••• •••• ••••</text>
  </g>
);

/** Gift box (base centre at 0,0). `open` 0..1 lifts and tips the lid. */
export const GiftBox: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <g>
    <rect x={-110} y={-170} width={220} height={170} fill="#8c2f2a" {...ink} strokeWidth={6} />
    <rect x={-20} y={-170} width={40} height={170} fill={C.capYellow} stroke={C.ink} strokeWidth={4} />
    <g transform={`translate(${open * 250},${-open * 40}) rotate(${open * 55} 110 -170)`} opacity={1 - Math.max(0, open - 0.7) / 0.3 * 0.0}>
      <rect x={-124} y={-210} width={248} height={46} fill="#a63a33" {...ink} strokeWidth={6} />
      <rect x={-20} y={-210} width={40} height={46} fill={C.capYellow} stroke={C.ink} strokeWidth={4} />
      <path d="M0,-210 C-60,-270 -90,-220 0,-210 C90,-220 60,-270 0,-210Z" fill={C.capYellow} {...ink} strokeWidth={4} />
    </g>
  </g>
);

/** A hand-held phone (POV, centre of screen at 540, 900) showing a post's comment box. Children drawn on the screen
 *  (coordinates 0..560, 0..1000). */
export const CommentPhone: React.FC<{ children?: React.ReactNode; rise?: number }> = ({ children, rise = 1 }) => (
  <g transform={`translate(0,${(1 - rise) * 900}) rotate(-3 540 960)`}>
    <rect x={250} y={380} width={580} height={1120} rx={70} fill="#16181c" {...ink} strokeWidth={9} />
    <svg x={270} y={400} width={540} height={1080} viewBox="0 0 540 1080" overflow="hidden">
      <rect width={540} height={1080} rx={52} fill="#f2f0ea" />
      {children}
    </svg>
    <rect x={480} y={414} width={120} height={26} rx={13} fill="#16181c" />
    {/* thumbs; the right one is BIDA's: no band, a red bandana-coloured sleeve cuff */}
    <g transform="translate(250,1420) rotate(28)">
      <rect x={-46} y={-40} width={92} height={420} rx={46} fill={C.skin} stroke={C.ink} strokeWidth={9} />
    </g>
    <g transform="translate(830,1420) rotate(-28)">
      <rect x={-46} y={-40} width={92} height={420} rx={46} fill={C.skin} stroke={C.ink} strokeWidth={9} />
    </g>
  </g>
);
