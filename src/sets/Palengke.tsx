import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Sets for the mindset comparison "Inggit o Inspirado": a palengke at night, one covered aisle. In the foreground
 * two stalls face each other across the aisle (yours on the left, Tonton's on the right); at the far end, in the
 * middle, Aling Nena's stall is the only lit, crowded one. Mindset look: near-black, greys and off-white, cool
 * white bulbs; the only warm colour is Tonton's lamp, and it turns brand yellow in the last beat. Anchors in `PK`.
 */
export const PK = {
  floor: 1660,
  vp: [540, 1180] as [number, number],
  /** foreground stalls: table left/right x, where the vendor stands (behind the table), table top y */
  left: { x0: 30, x1: 400, stand: 215, floor: 1590 },
  right: { x0: 680, x1: 1050, stand: 865, floor: 1590 },
  table: { back: 1370, front: 1430 },
  tarp: { top: 760, front: 840 },
  /** Nena's stall at the far end of the aisle */
  nena: { x: 540, floor: 1300, scale: 0.5, crowdFloor: 1380 },
  /** the medium set: one stall fills the frame */
  near: { floor: 1560, tableBack: 1300, tableFront: 1380, tarpFront: 700, scale: 1.15 },
};

const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const };

export const PalengkeDefs: React.FC = () => (
  <defs>
    <linearGradient id="pkSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#07080b" />
      <stop offset="1" stopColor="#111317" />
    </linearGradient>
    <radialGradient id="pkPool">
      <stop offset="0" stopColor="#d6dbe3" stopOpacity={0.26} />
      <stop offset="1" stopColor="#d6dbe3" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="pkBulb">
      <stop offset="0" stopColor="#efe9d8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#efe9d8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="pkWarm">
      <stop offset="0" stopColor="#ffe2a6" stopOpacity={0.4} />
      <stop offset="1" stopColor="#ffe2a6" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="pkGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.5} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="pkWet" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d6dbe3" stopOpacity={0.14} />
      <stop offset="1" stopColor="#d6dbe3" stopOpacity={0} />
    </linearGradient>
  </defs>
);

/** The shed roof over the aisle: corrugated sheets seen from below, a ridge, two trusses. */
const Bubong: React.FC<{ h?: number }> = ({ h = 540 }) => (
  <g>
    <rect width={1080} height={h} fill="#0e1013" />
    {Array.from({ length: 19 }).map((_, i) => (
      <line key={i} x1={i * 60} y1={0} x2={i * 60 + 30} y2={h} stroke="#15181c" strokeWidth={14} />
    ))}
    <path d={`M0,${h} L1080,${h} L1080,${h + 16} L0,${h + 16}Z`} fill="#1a1d21" />
    {/* trusses */}
    {[260, 820].map((x) => (
      <g key={x}>
        <rect x={x - 8} y={h - 300} width={16} height={300 + 16} fill="#0a0b0d" />
        <path d={`M${x - 170},${h} L${x},${h - 260} L${x + 170},${h}`} stroke="#0a0b0d" strokeWidth={12} fill="none" />
      </g>
    ))}
  </g>
);

/** A wire with bulbs sagging across the aisle at `y`; `dim` 0..1 lowers the glow. Each bulb flickers a little. */
export const Bombilya: React.FC<{ y: number; n?: number; sag?: number; dim?: number; seed?: string }> = ({ y, n = 6, sag = 50, dim = 0, seed = "bb" }) => {
  const frame = useCurrentFrame();
  const pts = Array.from({ length: n }).map((_, i) => {
    const t = (i + 0.5) / n;
    return [t * 1080, y + Math.sin(Math.PI * t) * sag] as [number, number];
  });
  return (
    <g>
      <path d={`M0,${y} Q540,${y + sag * 2} 1080,${y}`} stroke="#2a2d31" strokeWidth={3} fill="none" />
      {pts.map(([x, by], i) => {
        const fl = 0.86 + 0.14 * random(`${seed}${i}-${Math.floor(frame / 3)}`);
        return (
          <g key={i} opacity={(1 - dim) * fl}>
            <line x1={x} y1={by} x2={x} y2={by + 26} stroke="#2a2d31" strokeWidth={3} />
            <circle cx={x} cy={by + 40} r={70} fill="url(#pkBulb)" />
            <circle cx={x} cy={by + 40} r={11} fill="#efe9d8" />
          </g>
        );
      })}
    </g>
  );
};

/** The aisle floor from the vanishing point to the bottom: dark tiles in perspective, wet. */
const Sahig: React.FC<{ horizon: number; vp: [number, number] }> = ({ horizon, vp }) => (
  <g>
    <rect x={0} y={horizon} width={1080} height={1920 - horizon} fill="#121417" />
    {Array.from({ length: 11 }).map((_, i) => {
      const xb = 540 + (i - 5) * 230;
      return <line key={i} x1={vp[0]} y1={vp[1]} x2={xb} y2={1920} stroke="#1b1e22" strokeWidth={3} />;
    })}
    {Array.from({ length: 9 }).map((_, i) => {
      const t = (i + 1) / 9;
      const yy = horizon + (1920 - horizon) * t * t;
      return <line key={`h${i}`} x1={0} y1={yy} x2={1080} y2={yy} stroke="#1b1e22" strokeWidth={2 + 2 * t} />;
    })}
    <rect x={0} y={horizon} width={1080} height={300} fill="url(#pkWet)" />
  </g>
);

/** Closed stalls at the far end of the aisle: rolled tarps, dark counters, one grille. */
const SaradongPuwesto: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y - 220} width={1080} height={222} fill="#0b0c0f" />
    {Array.from({ length: 6 }).map((_, i) => {
      const x = i * 190 - 30;
      return (
        <g key={i}>
          <rect x={x + 10} y={y - 200} width={160} height={28} rx={8} fill="#1d2025" />
          <rect x={x + 16} y={y - 172} width={148} height={120} fill="#101216" />
          <rect x={x + 16} y={y - 60} width={148} height={60} fill="#17191d" />
          {i % 3 === 1 ? Array.from({ length: 6 }).map((_, k) => <line key={k} x1={x + 30 + k * 24} y1={y - 172} x2={x + 30 + k * 24} y2={y - 52} stroke="#1f2227" strokeWidth={3} />) : null}
        </g>
      );
    })}
    <line x1={0} y1={y} x2={1080} y2={y} stroke="#8d887a" strokeWidth={2} opacity={0.25} />
  </g>
);

/** A grey back to the camera: one person in a crowd. Bottom centre at origin; `s` scale; bobs on its own clock. */
export const Tao: React.FC<{ s?: number; seed?: number; shade?: string }> = ({ s = 1, seed = 0, shade = "#2b343a" }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 11 + seed * 1.7) * 3;
  return (
    <g transform={`translate(0,${bob}) scale(${s})`}>
      <path d="M-62,0 L62,0 L58,-150 Q40,-212 0,-214 Q-40,-212 -58,-150Z" fill={shade} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-262} r={52} fill={shade} stroke={C.ink} strokeWidth={5} />
    </g>
  );
};

/** A round woven tray with a mound of produce. `fill` 0 = empty, 1 = heaped. Centre of the rim at origin. */
export const Bilao: React.FC<{ fill?: number; scale?: number; tone?: string; wilted?: boolean }> = ({ fill = 1, scale = 1, tone = "#5d6a52", wilted }) => (
  <g transform={`scale(${scale})`}>
    <ellipse cx={0} cy={0} rx={78} ry={26} fill="#6a5a44" {...ink} strokeWidth={3.5} />
    <ellipse cx={0} cy={-3} rx={66} ry={19} fill="#3d3224" />
    {fill > 0 ? (
      <g>
        <ellipse cx={0} cy={-6} rx={62 * Math.min(1, 0.6 + 0.4 * fill)} ry={18 + 18 * fill} fill={wilted ? "#4a4a3a" : tone} {...ink} strokeWidth={3} />
        {[-28, 0, 26].map((dx, i) => <circle key={i} cx={dx} cy={-14 - 14 * fill + (i % 2) * 6} r={9 + 3 * fill} fill={wilted ? "#575645" : "#73815f"} />)}
      </g>
    ) : null}
  </g>
);

/** A hanging clip lamp: shade and bulb below a hook at the origin. `on` 0..1 lights it; `gold` 0..1 turns it brand yellow. */
export const Lampara: React.FC<{ on?: number; gold?: number; scale?: number; pool?: number }> = ({ on = 1, gold = 0, scale = 1, pool = 1 }) => {
  const frame = useCurrentFrame();
  const fl = 0.9 + 0.1 * random(`lmp${Math.floor(frame / 4)}`);
  return (
    <g transform={`scale(${scale})`}>
      <line x1={0} y1={0} x2={0} y2={56} stroke="#2a2d31" strokeWidth={4} />
      <path d="M-46,100 L46,100 L22,56 L-22,56Z" fill="#3a3e45" {...ink} strokeWidth={3.5} />
      <path d="M-22,56 L22,56 L14,40 L-14,40Z" fill="#2b2e33" {...ink} strokeWidth={3} />
      {on > 0 ? (
        <g opacity={on * fl}>
          {pool > 0 ? <ellipse cx={0} cy={330} rx={300} ry={330} fill={gold > 0.5 ? "url(#pkGold)" : "url(#pkWarm)"} opacity={pool} /> : null}
          <circle cx={0} cy={104} r={60} fill={gold > 0.5 ? "url(#pkGold)" : "url(#pkWarm)"} />
          <circle cx={0} cy={100} r={13} fill={gold > 0 ? C.capYellow : "#ffe9bd"} />
        </g>
      ) : (
        <circle cx={0} cy={100} r={13} fill="#4a4a46" stroke={C.ink} strokeWidth={2} />
      )}
    </g>
  );
};

/** A hand-lettered sign board hanging on two strings from the origin. `swing` in degrees. */
export const Karatula: React.FC<{ text: string; sub?: string; w?: number; swing?: number; scale?: number; on?: number }> = ({ text, sub, w = 250, swing = 0, scale = 1, on = 1 }) => (
  <g transform={`rotate(${swing}) scale(${scale})`} opacity={on}>
    <line x1={-w / 2 + 20} y1={0} x2={-w / 2 + 40} y2={40} stroke="#d8d2c0" strokeWidth={2.5} />
    <line x1={w / 2 - 20} y1={0} x2={w / 2 - 40} y2={40} stroke="#d8d2c0" strokeWidth={2.5} />
    <rect x={-w / 2} y={40} width={w} height={sub ? 92 : 70} rx={6} fill="#e9e2cf" {...ink} strokeWidth={4} />
    <text x={0} y={sub ? 82 : 88} textAnchor="middle" fontFamily={FONT.hand} fontSize={sub ? 36 : 40} fill="#1d1b17">{text}</text>
    {sub ? <text x={0} y={118} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={18} letterSpacing={4} fill="#5a554a">{sub}</text> : null}
  </g>
);

/** A small plastic bag with goods, hanging from the hand at the origin. */
export const Supot: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-6,0 L6,0 L22,18 L30,86 Q0,96 -30,86 L-22,18Z" fill="#c8ccd2" {...ink} strokeWidth={3} />
    <path d="M-14,24 L14,24 L18,60 L-18,60Z" fill="#9aa2a9" opacity={0.6} />
  </g>
);

/** A small notebook with a pencil, held at the origin. */
export const Kwaderno: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-6} y={-30} width={64} height={84} rx={4} fill="#d8d2c0" {...ink} strokeWidth={3} transform="rotate(-12)" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={6 + i * 2} y1={-14 + i * 16} x2={44 + i * 2} y2={-18 + i * 16} stroke="#6b665a" strokeWidth={2.5} transform="rotate(-12)" />)}
  </g>
);

/** A fly circling a point: a dot with a tiny figure-of-eight path. */
export const Langaw: React.FC<{ x: number; y: number; r?: number; seed?: number }> = ({ x, y, r = 60, seed = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / 7 + seed;
  return <circle cx={x + Math.sin(t) * r} cy={y + Math.sin(2 * t) * r * 0.35} r={4} fill="#c9c4b4" />;
};

/** A hinged-off stool seen from the front: for the one who sits. Bottom centre at origin. */
export const Bangko: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-50} y={-150} width={100} height={18} rx={4} fill="#4a3f33" {...ink} strokeWidth={3} />
    <line x1={-40} y1={-132} x2={-46} y2={0} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
    <line x1={40} y1={-132} x2={46} y2={0} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
  </g>
);

/**
 * One foreground stall in the wide set: a table with a tarp skirt, two poles and a tarp awning. `x0..x1` table span.
 * The vendor stands behind it (their legs hide behind the top), so draw the Stick BEFORE this and the goods after.
 */
export const PuwestoMesa: React.FC<{ x0: number; x1: number; tarp?: string; children?: React.ReactNode }> = ({ x0, x1, tarp = "#262c35", children }) => {
  const { back, front } = PK.table;
  const skirt = PK.floor;
  return (
    <g>
      {/* table top: back edge narrower (perspective) */}
      <path d={`M${x0 + 18},${back} L${x1 - 18},${back} L${x1},${front} L${x0},${front}Z`} fill="#3b3f45" {...ink} />
      <path d={`M${x0},${front} L${x1},${front} L${x1},${front + 16} L${x0},${front + 16}Z`} fill="#2a2d32" {...ink} strokeWidth={3} />
      {/* tarp skirt */}
      <rect x={x0 + 4} y={front + 16} width={x1 - x0 - 8} height={1920 - front - 16} fill="#1c1f24" />
      <rect x={x0 + 4} y={front + 90} width={x1 - x0 - 8} height={14} fill={tarp} opacity={0.8} />
      {/* poles */}
      <rect x={x0 + 2} y={PK.tarp.front - 10} width={12} height={skirt - PK.tarp.front + 10} fill="#3a3129" {...ink} strokeWidth={3} />
      <rect x={x1 - 14} y={PK.tarp.front - 10} width={12} height={skirt - PK.tarp.front + 10} fill="#3a3129" {...ink} strokeWidth={3} />
      {children}
    </g>
  );
};

/** The tarp awning over a foreground stall; drawn after the vendor so it can hang in front of nothing but the roof. */
export const Toldang: React.FC<{ x0: number; x1: number; tarp?: string }> = ({ x0, x1, tarp = "#262c35" }) => {
  const { top, front } = PK.tarp;
  const scallops = Array.from({ length: 7 }).map((_, i) => {
    const w = (x1 - x0 + 40) / 7;
    const sx = x0 - 20 + i * w;
    return `Q${sx + w / 2},${front + 26} ${sx + w},${front}`;
  }).join(" ");
  return (
    <g>
      <path d={`M${x0 - 20},${front} L${x0 + 30},${top} L${x1 - 30},${top} L${x1 + 20},${front}Z`} fill={tarp} {...ink} />
      <path d={`M${x0 - 20},${front} ${scallops} L${x1 + 20},${front + 10} L${x0 - 20},${front + 10}Z`} fill={tarp} {...ink} strokeWidth={3} />
      <line x1={x0 + 30} y1={top} x2={x1 - 30} y2={top} stroke="#3a4250" strokeWidth={3} />
    </g>
  );
};

/** Name and trait above a figure, centred at (x, y); `on` 0..1 fades it. Same type as every mindset video. */
export const Pangalan: React.FC<{ x: number; y: number; name: string; trait: string; on?: number }> = ({ x, y, name, trait, on = 1 }) => (
  <g opacity={Math.max(0, Math.min(1, on))}>
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} letterSpacing={8} fill="#e9e4d4">{name}</text>
    <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={22} letterSpacing={6} fill="#8d887a">{trait}</text>
    <line x1={x} y1={y + 58} x2={x} y2={y + 88} stroke="#8d887a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/**
 * Aling Nena's stall at the far end of the aisle (drawn at PK.nena.scale): an awning with a bright cool bulb, a wide
 * table heaped with bilao, and `crowd` grey backs in front of it. Nena herself is drawn by the shot (she acts).
 * `extra` 0..1 slides two more people in from the sides.
 */
export const PuwestoNena: React.FC<{ crowd?: number; slots?: number[]; extra?: number; children?: React.ReactNode }> = ({ crowd = 4, slots, extra = 0, children }) => {
  const { x, floor, scale: s, crowdFloor } = PK.nena;
  const tableW = 560 * s;
  const top = floor - 140 * s;
  const who = slots ?? Array.from({ length: crowd }).map((_, i) => i);
  return (
    <g>
      {/* light pool over the whole stall and onto the wet floor */}
      <ellipse cx={x} cy={floor - 120} rx={330} ry={300} fill="url(#pkPool)" opacity={0.4 + 0.6 * Math.min(1, who.length / 4)} />
      <ellipse cx={x} cy={crowdFloor + 50} rx={260} ry={60} fill="url(#pkPool)" opacity={0.7} />
      {/* poles and awning */}
      {[-1, 1].map((k) => <rect key={k} x={x + k * (tableW / 2 - 6) - 5} y={floor - 700 * s} width={10} height={700 * s} fill="#3a3129" {...ink} strokeWidth={2.5} />)}
      <path d={`M${x - tableW / 2 - 16},${floor - 620 * s} L${x - tableW / 2 + 20},${floor - 700 * s} L${x + tableW / 2 - 20},${floor - 700 * s} L${x + tableW / 2 + 16},${floor - 620 * s}Z`} fill="#30353d" {...ink} strokeWidth={3} />
      {/* the bulb under the awning, to the side of where Nena stands */}
      <line x1={x + 150 * s} y1={floor - 620 * s} x2={x + 150 * s} y2={floor - 580 * s} stroke="#2a2d31" strokeWidth={3} />
      <circle cx={x + 150 * s} cy={floor - 565 * s} r={90} fill="url(#pkBulb)" />
      <circle cx={x + 150 * s} cy={floor - 565 * s} r={9} fill="#f3eee0" />
      {/* Nena acts here, behind the table */}
      {children}
      {/* table and goods */}
      <path d={`M${x - tableW / 2 + 10},${top} L${x + tableW / 2 - 10},${top} L${x + tableW / 2},${top + 34 * s} L${x - tableW / 2},${top + 34 * s}Z`} fill="#4a4e55" {...ink} strokeWidth={3} />
      <rect x={x - tableW / 2 + 2} y={top + 34 * s} width={tableW - 4} height={crowdFloor - top - 34 * s} fill="#1f2227" />
      {[-200, -70, 60, 190].map((dx, i) => (
        <g key={i} transform={`translate(${x + dx * s},${top + 4})`}><Bilao scale={s * 0.9} fill={1} tone={i % 2 ? "#6a6f4e" : "#5d6a52"} /></g>
      ))}
      {/* the crowd: grey backs between us and the table */}
      {who.map((i) => {
        const dx = [-120, 60, -30, 130, -170, 160][i % 6];
        const dy = [0, 10, -8, 6, 14, -4][i % 6];
        return <g key={i} transform={`translate(${x + dx},${crowdFloor + dy})`}><Tao s={s * 1.05} seed={i} shade={i % 2 ? "#2b343a" : "#303a3e"} /></g>;
      })}
      {extra > 0 ? (
        <g>
          <g transform={`translate(${x - 300 + 90 * extra},${crowdFloor + 20})`}><Tao s={s * 1.1} seed={7} /></g>
          <g transform={`translate(${x + 310 - 100 * extra},${crowdFloor + 26})`}><Tao s={s * 1.1} seed={8} shade="#303a3e" /></g>
        </g>
      ) : null}
    </g>
  );
};

/**
 * Wide: the covered aisle at night. Roof and bulbs above, closed stalls at the far end, Nena's lit stall in the middle
 * distance, the two foreground tables left and right. Draw the vendors as `vendors` (behind the tables), goods and
 * props as `children` (in front of / on the tables). `gold` 0..1 warms the right stall for the last beat.
 */
export const PalengkeGabi: React.FC<{
  vendors?: React.ReactNode; children?: React.ReactNode; nena?: React.ReactNode; crowd?: number; slots?: number[]; extra?: number;
  gold?: number; lamp?: number; sign?: number; signSwing?: number; dimBulbs?: number;
}> = ({ vendors, children, nena, crowd = 4, slots, extra = 0, gold = 0, lamp = 0, sign = 0, signSwing = 0, dimBulbs = 0.25 }) => {
  const horizon = PK.vp[1];
  return (
    <g>
      <PalengkeDefs />
      <rect width={1080} height={1920} fill="url(#pkSky)" />
      <Sahig horizon={horizon} vp={PK.vp} />
      <SaradongPuwesto y={horizon} />
      <Bubong />
      <Bombilya y={530} sag={40} dim={dimBulbs} />
      <PuwestoNena crowd={crowd} slots={slots} extra={extra}>{nena}</PuwestoNena>
      {/* soft pools over the two foreground stalls */}
      <ellipse cx={215} cy={1200} rx={330} ry={420} fill="url(#pkPool)" opacity={0.55} />
      <ellipse cx={865} cy={1200} rx={330} ry={420} fill="url(#pkPool)" opacity={0.55} />
      {gold > 0 ? <ellipse cx={865} cy={1250} rx={520} ry={620} fill="url(#pkGold)" opacity={0.8 * gold} /> : null}
      {vendors}
      <PuwestoMesa x0={PK.left.x0} x1={PK.left.x1} />
      <PuwestoMesa x0={PK.right.x0} x1={PK.right.x1} tarp="#2b2f2a" />
      {children}
      <Toldang x0={PK.left.x0} x1={PK.left.x1} />
      <Toldang x0={PK.right.x0} x1={PK.right.x1} tarp="#2b2f2a" />
      {lamp > 0 ? <g transform={`translate(760,${PK.tarp.front + 6})`}><Lampara on={lamp} gold={gold} scale={0.8} pool={1} /></g> : null}
      {sign > 0 ? <g transform={`translate(930,${PK.tarp.front + 6})`}><Karatula text="Kay Tonton" sub="SARIWA GABI-GABI" w={230} swing={signSwing} scale={0.8} on={sign} /></g> : null}
      <line x1={0} y1={PK.floor} x2={1080} y2={PK.floor} stroke="#8d887a" strokeWidth={2} opacity={0.25} />
    </g>
  );
};

/**
 * Medium: one foreground stall fills the frame (side -1 = yours, 1 = Tonton's). The table runs across the lower
 * frame, the awning across the top, the aisle and the opposite closed stalls behind, and Nena's light leaks in
 * from the aisle side. Vendors stand on `PK.near.floor` behind the table (draw them as `vendor`); goods as children.
 */
export const PuwestoMalapit: React.FC<{
  side: -1 | 1; vendor?: React.ReactNode; children?: React.ReactNode; lamp?: number; gold?: number; sign?: number; signSwing?: number; glow?: number; warm?: number;
}> = ({ side, vendor, children, lamp = 0, gold = 0, sign = 0, signSwing = 0, glow = 1, warm = 0 }) => {
  const { floor, tableBack, tableFront, tarpFront } = PK.near;
  const aisleX = side < 0 ? 1180 : -100; // where Nena's light comes from
  const tarp = side < 0 ? "#262c35" : "#2b2f2a";
  return (
    <g>
      <PalengkeDefs />
      <rect width={1080} height={1920} fill="url(#pkSky)" />
      {/* the far side of the aisle, dim */}
      <rect x={0} y={1120} width={1080} height={800} fill="#121417" />
      <SaradongPuwesto y={1120} />
      <rect x={0} y={1120} width={1080} height={260} fill="url(#pkWet)" />
      <Bubong h={480} />
      <Bombilya y={520} sag={30} dim={0.45} seed="bn" n={5} />
      {glow > 0 ? <ellipse cx={aisleX} cy={1000} rx={560} ry={620} fill="url(#pkPool)" opacity={glow} /> : null}
      {warm > 0 ? <ellipse cx={aisleX} cy={1050} rx={620} ry={700} fill="url(#pkWarm)" opacity={warm} /> : null}
      {gold > 0 ? <ellipse cx={540} cy={1100} rx={640} ry={700} fill="url(#pkGold)" opacity={0.7 * gold} /> : null}
      {vendor}
      {/* table */}
      <path d={`M60,${tableBack} L1020,${tableBack} L1060,${tableFront} L20,${tableFront}Z`} fill="#3b3f45" {...ink} strokeWidth={5} />
      <rect x={20} y={tableFront} width={1040} height={22} fill="#2a2d32" {...ink} strokeWidth={4} />
      <rect x={28} y={tableFront + 22} width={1024} height={1920 - tableFront - 22} fill="#1c1f24" />
      <rect x={28} y={tableFront + 120} width={1024} height={18} fill="#23272d" />
      {children}
      {/* poles and awning */}
      <rect x={44} y={tarpFront - 10} width={16} height={tableBack - tarpFront + 10} fill="#3a3129" {...ink} strokeWidth={3} />
      <rect x={1020} y={tarpFront - 10} width={16} height={tableBack - tarpFront + 10} fill="#3a3129" {...ink} strokeWidth={3} />
      <path d={`M20,${tarpFront} L90,${tarpFront - 150} L990,${tarpFront - 150} L1060,${tarpFront}Z`} fill={tarp} {...ink} strokeWidth={5} />
      <path d={`M20,${tarpFront} ${Array.from({ length: 8 }).map((_, i) => `Q${20 + i * 130 + 65},${tarpFront + 34} ${20 + (i + 1) * 130},${tarpFront}`).join(" ")} L1060,${tarpFront + 12} L20,${tarpFront + 12}Z`} fill={tarp} {...ink} strokeWidth={4} />
      {lamp > 0 ? <g transform={`translate(${side < 0 ? 300 : 780},${tarpFront + 8})`}><Lampara on={lamp} gold={gold} scale={1.1} /></g> : null}
      {sign > 0 ? <g transform={`translate(${side < 0 ? 760 : 320},${tarpFront + 8})`}><Karatula text="Kay Tonton" sub="SARIWA GABI-GABI" w={300} swing={signSwing} on={sign} /></g> : null}
    </g>
  );
};
