import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { Lampara, PalengkeDefs } from "./Palengke";
import { PF } from "./Pinoy";

/**
 * Sets and props for the banana-ketchup trivia (ep ok): wartime Manila in the 1940s, at night.
 * `WarMarket` (empty tomato stall under searchlights), `FoodLab` (Maria Orosa's bench), `Bottling` (a conveyor
 * of bottles getting dyed red), `WarNight` (a blacked-out street with fires on the horizon).
 * Props: `Tomato`, `Saba`, `Bottle`, `Palayok`, `Pestle`, `SugarSack`, `Vinegar`, `Spices`, `Bamboo`.
 * Anchors in `KO`.
 */
export const KO = {
  floor: PF.floor,
  stall: { top: 1290, crates: [250, 540, 830] },
  bench: { top: 1300 },
  saba: [760, 1300] as [number, number],
  belt: { y: 1250, nozzle: 560 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const KetchupDefs: React.FC = () => (
  <defs>
    <linearGradient id="koSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#06070b" />
      <stop offset="0.7" stopColor="#141620" />
      <stop offset="1" stopColor="#2a1d1c" />
    </linearGradient>
    <linearGradient id="koBeam" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#dfe6ee" stopOpacity={0.34} />
      <stop offset="1" stopColor="#dfe6ee" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="koFire">
      <stop offset="0" stopColor="#ff7a2e" stopOpacity={0.75} />
      <stop offset="1" stopColor="#ff7a2e" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="koLamp">
      <stop offset="0" stopColor="#c9f0b8" stopOpacity={0.42} />
      <stop offset="1" stopColor="#c9f0b8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="koWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Sweeping anti-aircraft searchlights from the horizon. */
export const Searchlights: React.FC<{ base: number; n?: number; seed?: string; speed?: number }> = ({ base, n = 3, seed = "sl", speed = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = 120 + (i * 840) / Math.max(1, n - 1) + (random(`${seed}${i}`) - 0.5) * 80;
        const a = Math.sin(frame / (38 / speed) + i * 2.1) * 0.42;
        return <polygon key={i} points={`${x - 14},${base} ${x + 14},${base} ${x + 140 + Math.sin(a) * 1400},${base - 1500} ${x - 140 + Math.sin(a) * 1400},${base - 1500}`} fill="url(#koBeam)" />;
      })}
    </g>
  );
};

/** Low rooftops, a church tower and a water tank against the sky; `y` = the line they stand on. */
const Skyline: React.FC<{ y: number; tone?: string; broken?: boolean }> = ({ y, tone = "#0b0c10", broken }) => (
  <g fill={tone}>
    <path d={`M0,${y} L0,${y - 160} L90,${y - 220} L180,${y - 160} L180,${y - 120} L300,${y - 120} L300,${y - 260} L330,${y - 300} L360,${y - 260} L360,${y - 120} L470,${y - 120} L470,${y - 190} L610,${y - 190} L610,${y - 140} L700,${y - 140} L700,${y - 230} L800,${y - 230} L800,${y - 150} L900,${y - 150} L960,${y - 200} L1020,${y - 150} L1080,${y - 150} L1080,${y}Z`} />
    {/* church tower */}
    <rect x={540} y={y - 360} width={60} height={200} />
    <path d={`M534,${y - 360} L570,${y - 430} L606,${y - 360}Z`} />
    {broken ? <path d={`M700,${y - 230} L730,${y - 280} L755,${y - 240} L780,${y - 300} L800,${y - 230}Z`} fill={tone} /> : null}
    {/* a few blacked-out windows with a sliver of light */}
    {[[120, 120], [420, 90], [650, 110], [860, 100]].map(([x, d], i) => (
      <rect key={i} x={x} y={y - d} width={22} height={30} fill="#e2a748" opacity={0.25} />
    ))}
  </g>
);

// ---------- props ----------
export const Tomato: React.FC<{ r?: number }> = ({ r = 34 }) => (
  <g>
    <circle r={r} fill="#c8382c" {...ink} strokeWidth={4} />
    <path d={`M${-r * 0.4},${-r * 0.85} l${r * 0.4},${r * 0.3} l${r * 0.4},${-r * 0.3}`} stroke="#4f7a32" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-r * 0.35} cy={-r * 0.25} r={r * 0.18} fill="#ff8a6a" opacity={0.6} />
  </g>
);

/** Wooden crate, origin at the bottom centre. `left` 0..6 tomatoes still inside; `sign` writes on the front slat. */
const Crate: React.FC<{ left?: number; sign?: string; seed?: string }> = ({ left = 6, sign, seed = "cr" }) => (
  <g>
    {Array.from({ length: Math.max(0, Math.round(left)) }).map((_, i) => (
      <g key={i} transform={`translate(${-80 + (i % 3) * 80 + (random(`${seed}${i}`) - 0.5) * 16},${-112 - Math.floor(i / 3) * 34})`}><Tomato r={34} /></g>
    ))}
    <rect x={-120} y={-110} width={240} height={110} fill="#6b4a2e" {...ink} />
    <rect x={-120} y={-110} width={240} height={30} fill="#7d5836" {...ink} strokeWidth={3.5} />
    <line x1={-120} y1={-45} x2={120} y2={-45} stroke={C.ink} strokeWidth={3.5} />
    {sign ? <text y={-12} textAnchor="middle" fontFamily={FONT.hand} fontSize={30} fill="#efe6cc">{sign}</text> : null}
  </g>
);

/** A bunch of saba bananas lying on its side, origin at the bottom centre. `ripe` 0 green .. 1 yellow. */
export const Saba: React.FC<{ scale?: number; ripe?: number; peeled?: boolean }> = ({ scale = 1, ripe = 0.75, peeled }) => {
  const col = ripe > 0.5 ? "#e7c64a" : "#9bb54a";
  if (peeled) {
    return (
      <g transform={`scale(${scale})`}>
        <path d="M-70,-10 q70,-60 140,0 q-70,-30 -140,0Z" fill="#f3e6b0" {...ink} />
        <path d="M-70,-10 q-20,20 -40,30 M70,-10 q20,20 40,30" stroke={col} strokeWidth={16} strokeLinecap="round" fill="none" />
      </g>
    );
  }
  // five fat curved fingers from one crown, each drawn as an ink stroke under a colour stroke, with a dark tip
  const fingers = [0, 1, 2, 3, 4].map((i) => {
    const dy = -i * 22;
    const tipX = 120 - Math.abs(i - 2) * 14;
    return { d: `M-70,${-30 + dy * 0.4} Q20,${-10 + dy} ${tipX},${-80 + dy * 0.9}`, tip: [tipX, -80 + dy * 0.9] as [number, number], shade: i % 2 === 0 };
  });
  return (
    <g transform={`scale(${scale})`}>
      {fingers.map((f, i) => (
        <g key={i}>
          <path d={f.d} stroke={C.ink} strokeWidth={48} fill="none" strokeLinecap="round" />
          <path d={f.d} stroke={f.shade ? col : ripe > 0.5 ? "#d4ae38" : "#88a33e"} strokeWidth={36} fill="none" strokeLinecap="round" />
          <path d={f.d} stroke="#fff3b0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} transform="translate(0,-9)" />
          <circle cx={f.tip[0]} cy={f.tip[1]} r={9} fill="#3a2a14" />
        </g>
      ))}
      <path d="M-120,-40 L-70,-50 L-70,-90 L-120,-80Z" fill="#5e4a2a" {...ink} strokeWidth={4} />
      <rect x={-150} y={-74} width={36} height={22} rx={6} fill="#4a3a20" {...ink} strokeWidth={4} />
    </g>
  );
};

/** Glass bottle, origin at the bottom centre. `sauce` colour, `label` text on the paper band, `fill` 0..1. */
export const Bottle: React.FC<{ sauce?: string; label?: string; fill?: number; scale?: number }> = ({ sauce = "#a8742e", label, fill = 0.92, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <clipPath id={`koBottle${(label ?? "x").replace(/[^A-Za-z0-9]/g, "")}`}>
        <path d="M-46,0 L-46,-150 q0,-40 26,-60 L-20,-250 L20,-250 L20,-210 q26,20 26,60 L46,0Z" />
      </clipPath>
    </defs>
    <g clipPath={`url(#koBottle${(label ?? "x").replace(/[^A-Za-z0-9]/g, "")})`}>
      <rect x={-60} y={-270} width={120} height={270} fill="#c9d6d0" opacity={0.25} />
      <rect x={-60} y={-250 * fill} width={120} height={270} fill={sauce} />
      <rect x={-34} y={-200} width={12} height={180} fill="#fff" opacity={0.25} />
    </g>
    <path d="M-46,0 L-46,-150 q0,-40 26,-60 L-20,-250 L20,-250 L20,-210 q26,20 26,60 L46,0Z" fill="none" {...ink} strokeWidth={5} />
    <rect x={-24} y={-272} width={48} height={24} rx={4} fill="#b9a26a" {...ink} strokeWidth={4} />
    {label ? (
      <g>
        <rect x={-46} y={-120} width={92} height={70} fill={C.paper} {...ink} strokeWidth={4} />
        {label.split(" ").map((w, i, all) => (
          <text key={i} y={-85 + (i - (all.length - 1) / 2) * 24 + 8} textAnchor="middle" fontFamily={FONT.title} fontSize={22} fill={C.ink}>{w}</text>
        ))}
      </g>
    ) : null}
  </g>
);

/** Clay pot (palayok), origin at the bottom centre; the mouth is at about y = -230 * scale. */
export const Palayok: React.FC<{ scale?: number; inside?: string; level?: number }> = ({ scale = 1, inside = "#d9b24a", level = 0 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-200,-200 q-60,120 40,200 L160,0 q100,-80 40,-200Z" fill="#8a4a2c" {...ink} strokeWidth={6} />
    <path d="M-150,-180 q-40,90 20,160" stroke="#a8613c" strokeWidth={16} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-210} rx={210} ry={44} fill="#6d3a22" {...ink} strokeWidth={6} />
    <ellipse cx={0} cy={-206} rx={170} ry={30} fill={level > 0 ? inside : "#2a160d"} />
    <ellipse cx={0} cy={-216} rx={230} ry={30} fill="none" stroke={C.ink} strokeWidth={6} />
  </g>
);

/** Wooden pestle, origin at the grip. */
export const Pestle: React.FC = () => (
  <g transform="rotate(14)">
    <rect x={-12} y={-30} width={24} height={210} rx={10} fill="#9b6a3e" {...ink} />
    <ellipse cx={0} cy={186} rx={30} ry={24} fill="#8a5a32" {...ink} />
  </g>
);

export const SugarSack: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-60,0 q-20,-90 10,-130 l-12,-20 l124,0 l-12,20 q30,40 10,130Z" fill="#cbb48a" {...ink} />
    <path d="M-40,-150 q40,-30 80,0" fill="#8a5a2e" {...ink} strokeWidth={3.5} />
    <text y={-55} textAnchor="middle" fontFamily={FONT.title} fontSize={28} fill="#5a3a20">SUGAR</text>
  </g>
);

export const Vinegar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-34,0 L-34,-120 q0,-30 20,-44 L-14,-190 L14,-190 L14,-164 q20,14 20,44 L34,0Z" fill="#e8efe6" fillOpacity={0.55} {...ink} strokeWidth={4} />
    <rect x={-30} y={-110} width={60} height={106} fill="#efe9c8" opacity={0.65} />
    <rect x={-18} y={-206} width={36} height={18} rx={3} fill="#6b4a2e" {...ink} strokeWidth={3} />
    <text y={-46} textAnchor="middle" fontFamily={FONT.title} fontSize={16} fill="#4a3a20">VINEGAR</text>
  </g>
);

/** Garlic, two chillies and peppercorns. */
export const Spices: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-40,0 q-40,-10 -30,-50 q10,-30 30,-40 q20,10 30,40 q10,40 -30,50Z" fill="#efe9d8" {...ink} strokeWidth={4} />
    <path d="M-40,-90 l0,-20" stroke={C.ink} strokeWidth={4} />
    <path d="M10,-10 q40,-10 70,-60 q-20,50 -70,70Z" fill="#d23a2a" {...ink} strokeWidth={4} />
    <path d="M20,-40 q30,-30 60,-80 q-10,60 -60,90Z" fill="#b62a20" {...ink} strokeWidth={4} />
    {[[-80, -10], [-66, 4], [60, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#2a2018" stroke={C.ink} strokeWidth={2} />)}
  </g>
);

/**
 * A length of bamboo, horizontal, origin at its centre. `open` 0..1 pops the cap off the right end and lets the
 * glow out; `glow` colour of what is hidden inside.
 */
export const Bamboo: React.FC<{ len?: number; r?: number; open?: number; glow?: string }> = ({ len = 300, r = 34, open = 0, glow = C.capYellow }) => {
  const frame = useCurrentFrame();
  const end = len / 2;
  return (
    <g>
      {open > 0 ? (
        <g opacity={open}>
          <circle cx={end + 20} cy={0} r={140 + 10 * Math.sin(frame / 4)} fill="url(#koWarm)" />
          <polygon points={`${end},${-r} ${end + 260},${-120} ${end + 260},${120} ${end},${r}`} fill={glow} opacity={0.22} />
        </g>
      ) : null}
      <rect x={-end} y={-r} width={len} height={r * 2} rx={r * 0.5} fill="#a8a04a" {...ink} strokeWidth={5} />
      <rect x={-end} y={-r * 0.55} width={len} height={r * 0.35} fill="#c9c06a" opacity={0.6} />
      {[-end * 0.35, end * 0.35].map((x) => <rect key={x} x={x - 6} y={-r - 3} width={12} height={r * 2 + 6} rx={4} fill="#857e34" {...ink} strokeWidth={3} />)}
      <ellipse cx={-end} cy={0} rx={10} ry={r} fill="#857e34" {...ink} strokeWidth={4} />
      {open > 0 ? <ellipse cx={end} cy={0} rx={10} ry={r} fill="#1a140a" {...ink} strokeWidth={4} /> : null}
      <g transform={`translate(${end + 70 * open},${-90 * open * (1 - open) - 60 * open}) rotate(${200 * open})`}>
        <ellipse cx={0} cy={0} rx={12} ry={r + 2} fill="#857e34" {...ink} strokeWidth={4} />
      </g>
    </g>
  );
};

// ---------- sets ----------
/**
 * A market stall in wartime Manila, night: searchlights over a blacked-out skyline, a hanging lamp, three tomato
 * crates on the counter; `behind` draws between the back shelf and the counter (the vendor). `left` = tomatoes left per crate (0..6); `soldOut` 0..1 hangs the chalk board.
 */
export const WarMarket: React.FC<{ left?: [number, number, number]; soldOut?: number; plane?: number; behind?: React.ReactNode }> = ({ left = [6, 6, 6], soldOut = 0, plane = -1, behind }) => {
  const top = KO.stall.top;
  return (
    <g>
      <KetchupDefs />
      <PalengkeDefs />
      <rect width={1080} height={1920} fill="url(#koSky)" />
      <Searchlights base={1000} />
      {plane >= 0 && plane <= 1 ? (
        <g transform={`translate(${-200 + 1500 * plane},${420 - 80 * plane}) scale(1.1)`} fill="#05060a">
          <path d="M-90,0 L80,-6 q20,0 24,8 q-4,8 -24,8 L-90,10Z" />
          <path d="M-10,0 L-50,-70 L-20,-70 L30,0Z M-10,8 L-50,78 L-20,78 L30,8Z" />
          <path d="M-90,0 L-110,-30 L-96,-30 L-76,0Z" />
        </g>
      ) : null}
      <Skyline y={1000} />
      {/* street */}
      <rect x={0} y={1000} width={1080} height={920} fill="#15130f" />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1040 + i * 40} x2={1080} y2={1040 + i * 40} stroke="#1d1a15" strokeWidth={3} />)}
      {/* stall posts and awning */}
      {[90, 990].map((x) => <rect key={x} x={x - 16} y={640} width={32} height={KO.floor - 640} fill="#4a3322" {...ink} />)}
      <path d="M40,650 L1040,650 L1010,770 L70,770Z" fill="#3c3a2c" {...ink} />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M${40 + i * 125},650 L${40 + (i + 0.5) * 125},650 L${70 + (i + 0.5) * 117.5},770 L${70 + i * 117.5},770Z`} fill="#58533a" opacity={i % 2 ? 0 : 0.8} />
      ))}
      <path d="M70,770 q58,30 117,0 q58,30 117,0 q58,30 117,0 q58,30 117,0 q58,30 117,0 q58,30 117,0 q58,30 117,0 q58,30 117,0" fill="#3c3a2c" {...ink} strokeWidth={3.5} />
      <g transform="translate(540,800)"><Lampara on={1} scale={1.1} pool={1} /></g>
      {/* back shelf with empty baskets */}
      <rect x={110} y={1010} width={860} height={20} fill="#3a2a1c" {...ink} strokeWidth={3.5} />
      {[220, 400, 680, 860].map((x) => <path key={x} d={`M${x - 60},1010 q60,-50 120,0Z`} fill="#5a4a30" {...ink} strokeWidth={3.5} />)}
      {behind}
      {/* counter */}
      <rect x={60} y={top} width={960} height={KO.floor - top + 40} fill="#5a3d26" {...ink} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={60} y1={top + 70 + i * 72} x2={1020} y2={top + 70 + i * 72} stroke="#3e2a1a" strokeWidth={4} />)}
      <rect x={40} y={top - 20} width={1000} height={30} rx={6} fill="#7a5636" {...ink} />
      {KO.stall.crates.map((x, i) => <g key={x} transform={`translate(${x},${top - 20})`}><Crate left={left[i]} seed={`c${i}`} sign={i === 1 ? "TOMATOES" : undefined} /></g>)}
      {/* chalk board */}
      {soldOut > 0 ? (
        <g transform={`translate(250,${top - 90}) rotate(${-6 + 6 * (1 - soldOut)}) scale(${0.62 * soldOut})`}>
          <rect x={-200} y={-70} width={400} height={140} rx={8} fill="#1e2a22" stroke="#6b4a2e" strokeWidth={12} />
          <text y={22} textAnchor="middle" fontFamily={FONT.hand} fontSize={64} fill="#efe9d8">SOLD OUT</text>
        </g>
      ) : null}
    </g>
  );
};

/**
 * Maria Orosa's food lab at night: a chalkboard of notes, shelves of jars, a green desk lamp, a long wooden bench.
 * `saba` draws the banana bunch on the bench at KO.saba; `sabaGlow` 0..1 lifts a light under it.
 */
export const FoodLab: React.FC<{ saba?: boolean; sabaGlow?: number; children?: React.ReactNode }> = ({ saba = true, sabaGlow = 0, children }) => {
  const frame = useCurrentFrame();
  const top = KO.bench.top;
  return (
    <g>
      <KetchupDefs />
      <rect width={1080} height={1920} fill="#1d221f" />
      <rect x={0} y={0} width={1080} height={560} fill="#171b19" />
      {/* wainscot */}
      <rect x={0} y={1060} width={1080} height={240} fill="#262b27" />
      <line x1={0} y1={1060} x2={1080} y2={1060} stroke={C.ink} strokeWidth={5} />
      {/* chalkboard */}
      <rect x={60} y={620} width={460} height={330} fill="#4a3322" {...ink} />
      <rect x={80} y={640} width={420} height={290} fill="#1f2b24" />
      <g fontFamily={FONT.hand} fill="#d8ddd0" opacity={0.7}>
        <text x={110} y={710} fontSize={38}>SOY + RICE BRAN</text>
        <text x={110} y={780} fontSize={34}>pH 3.8 ?</text>
        <text x={110} y={850} fontSize={34}>saba x 12</text>
        <path d="M330,770 q40,-30 80,0 q30,30 60,0" stroke="#d8ddd0" strokeWidth={4} fill="none" />
        <circle cx={420} cy={860} r={36} stroke="#d8ddd0" strokeWidth={4} fill="none" />
      </g>
      {/* shelves of jars */}
      {[680, 860].map((y, r) => (
        <g key={y}>
          <rect x={600} y={y} width={440} height={16} fill="#3a2a1c" {...ink} strokeWidth={3.5} />
          {Array.from({ length: 6 }).map((_, i) => {
            const h = 70 + random(`jh${r}${i}`) * 50;
            const col = ["#a8742e", "#7d8a4a", "#c9a24a", "#8a4a3a", "#5e7a6a", "#b98a4a"][(i + r * 2) % 6];
            return (
              <g key={i}>
                <rect x={620 + i * 68} y={y - h} width={50} height={h} rx={6} fill={col} opacity={0.85} {...ink} strokeWidth={3} />
                <rect x={624 + i * 68} y={y - h - 12} width={42} height={14} rx={3} fill="#5a4a3a" {...ink} strokeWidth={2.5} />
              </g>
            );
          })}
        </g>
      ))}
      {/* blackout window, a crack of moonlight */}
      <rect x={640} y={940} width={360} height={100} fill="#0c0f0e" {...ink} />
      <rect x={812} y={944} width={8} height={92} fill="#9fb0c0" opacity={0.35} />
      {/* desk lamp on the bench */}
      <g transform={`translate(930,${top})`}>
        <rect x={-50} y={-16} width={100} height={16} rx={4} fill="#3b3428" {...ink} strokeWidth={3.5} />
        <rect x={-6} y={-150} width={12} height={136} fill="#8a7a50" {...ink} strokeWidth={3} />
        <path d="M-120,-150 q60,-60 130,0Z" fill="#2f6b4a" {...ink} strokeWidth={4} />
        <ellipse cx={-56} cy={-150} rx={70} ry={10} fill="#e9f5d6" opacity={0.8 + 0.1 * Math.sin(frame / 9)} />
      </g>
      <ellipse cx={850} cy={top + 10} rx={420} ry={300} fill="url(#koLamp)" />
      {/* floor */}
      <rect x={0} y={KO.floor - 60} width={1080} height={400} fill="#121410" />
      {/* bench */}
      <rect x={0} y={top + 26} width={1080} height={KO.floor - top} fill="#4a3322" {...ink} />
      {[200, 540, 880].map((x) => <rect key={x} x={x - 120} y={top + 70} width={240} height={KO.floor - top - 120} rx={8} fill="#3e2a1c" {...ink} strokeWidth={3.5} />)}
      <rect x={-10} y={top} width={1100} height={34} fill="#6b4a2e" {...ink} />
      {/* glassware */}
      <g transform={`translate(110,${top})`}>
        <path d="M-30,0 L-30,-60 L-12,-90 L-12,-150 L12,-150 L12,-90 L30,-60 L30,0Z" fill="#cfe0d8" fillOpacity={0.3} {...ink} strokeWidth={3.5} />
        <path d="M-28,-2 L-28,-40 L28,-40 L28,-2Z" fill="#c9a24a" opacity={0.7} />
      </g>
      <g transform={`translate(200,${top})`}>
        <rect x={-34} y={-110} width={68} height={110} fill="#cfe0d8" fillOpacity={0.3} {...ink} strokeWidth={3.5} />
        <rect x={-32} y={-50} width={64} height={48} fill="#8a4a3a" opacity={0.7} />
      </g>
      {saba ? (
        <g transform={`translate(${KO.saba[0]},${KO.saba[1]})`}>
          {sabaGlow > 0 ? <ellipse cx={0} cy={-60} rx={240} ry={160} fill="url(#koWarm)" opacity={sabaGlow} /> : null}
          <Saba scale={1.05} />
        </g>
      ) : null}
      {children}
    </g>
  );
};

/**
 * A small bottling line at night: brick wall, a vat, a red-dye tank with a nozzle over a moving belt of bottles.
 * `dyedAt` (local frame) is when the nozzle opens: bottles that pass under it after that come out red.
 */
export const Bottling: React.FC<{ dyedAt?: number; speed?: number }> = ({ dyedAt = Infinity, speed = 4 }) => {
  const frame = useCurrentFrame();
  const { y, nozzle } = KO.belt;
  const gap = 170;
  const shift = (frame * speed) % gap;
  const open = frame >= dyedAt;
  return (
    <g>
      <KetchupDefs />
      <rect width={1080} height={1920} fill="#231a17" />
      {/* bricks */}
      {Array.from({ length: 30 }).map((_, r) => (
        <g key={r}>
          {Array.from({ length: 10 }).map((__, i) => (
            <rect key={i} x={i * 120 - (r % 2) * 60} y={r * 44} width={116} height={40} fill={random(`br${r}-${i}`) > 0.8 ? "#2e221d" : "#291f1b"} />
          ))}
        </g>
      ))}
      <ellipse cx={nozzle} cy={900} rx={520} ry={520} fill="url(#koWarm)" opacity={0.55} />
      {/* hanging factory lamp */}
      <line x1={nozzle} y1={0} x2={nozzle} y2={560} stroke={C.ink} strokeWidth={5} />
      <path d={`M${nozzle - 70},610 L${nozzle + 70},610 L${nozzle + 30},560 L${nozzle - 30},560Z`} fill="#3a3e45" {...ink} strokeWidth={4} />
      <circle cx={nozzle} cy={612} r={14} fill="#ffe9bd" />
      {/* vat with the brown sauce on the left */}
      <rect x={40} y={760} width={240} height={360} rx={20} fill="#6d7378" {...ink} strokeWidth={6} />
      <rect x={60} y={800} width={20} height={280} rx={8} fill="#8f969b" opacity={0.6} />
      <text x={160} y={950} textAnchor="middle" fontFamily={FONT.title} fontSize={38} fill="#2a2a2a">SAUCE</text>
      <path d="M280,1060 L360,1060 L360,1120" stroke="#5c6166" strokeWidth={22} fill="none" />
      {/* dye tank */}
      <rect x={nozzle - 110} y={700} width={220} height={260} rx={18} fill="#7a3a32" {...ink} strokeWidth={6} />
      <rect x={nozzle - 90} y={720} width={22} height={220} rx={8} fill="#b85a4a" opacity={0.6} />
      <text x={nozzle} y={850} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#f2e6cc">RED DYE</text>
      <rect x={nozzle - 14} y={960} width={28} height={80} fill="#5c6166" {...ink} strokeWidth={4} />
      <path d={`M${nozzle - 26},1040 L${nozzle + 26},1040 L${nozzle + 12},1070 L${nozzle - 12},1070Z`} fill="#4a4e54" {...ink} strokeWidth={4} />
      {/* valve wheel */}
      <g transform={`translate(${nozzle + 60},1000) rotate(${open ? (frame - dyedAt) * 9 : 0})`}>
        <circle r={30} fill="none" stroke="#c43a2f" strokeWidth={8} />
        <line x1={-30} y1={0} x2={30} y2={0} stroke="#c43a2f" strokeWidth={6} />
        <line x1={0} y1={-30} x2={0} y2={30} stroke="#c43a2f" strokeWidth={6} />
      </g>
      {open ? Array.from({ length: 3 }).map((_, i) => {
        const t = ((frame - dyedAt + i * 6) % 18) / 18;
        return <path key={i} d={`M${nozzle},${1072 + t * 110} q-10,18 0,26 q10,-8 0,-26Z`} fill="#d3261f" opacity={1 - t * 0.3} />;
      }) : null}
      {/* belt */}
      <rect x={0} y={y} width={1080} height={40} fill="#2a2a2a" {...ink} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={((i * 90 + frame * speed) % 1260) - 90} y1={y + 4} x2={((i * 90 + frame * speed) % 1260) - 120} y2={y + 36} stroke="#3e3e3e" strokeWidth={5} />)}
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={70 + i * 135} cy={y + 64} r={22} fill="#3a3a3a" {...ink} strokeWidth={3.5} />)}
      <rect x={0} y={y + 90} width={1080} height={KO.floor - y} fill="#1a1412" />
      {/* bottles */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = -100 + i * gap + shift;
        const passedAt = frame - (x - nozzle) / speed; // frame this bottle was under the nozzle
        const red = open && x > nozzle && passedAt >= dyedAt;
        return <g key={i} transform={`translate(${x},${y})`}><Bottle sauce={red ? "#c8241c" : "#9a6a2a"} scale={0.62} /></g>;
      })}
    </g>
  );
};

/** Blacked-out Manila street in wartime: a broken skyline, fires on the horizon, searchlights, cobbles. */
export const WarNight: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <KetchupDefs />
      <rect width={1080} height={1920} fill="url(#koSky)" />
      {[[220, 1080, 300], [760, 1060, 380]].map(([x, yy, r], i) => (
        <ellipse key={i} cx={x} cy={yy} rx={r * (1 + 0.05 * Math.sin(frame / 6 + i))} ry={r * 0.6} fill="url(#koFire)" />
      ))}
      <Searchlights base={1100} n={2} seed="wn" speed={0.8} />
      {/* smoke */}
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 40) % 120) / 120;
        return <circle key={i} cx={760 + 40 * Math.sin(i + t * 3)} cy={980 - t * 500} r={60 + t * 90} fill="#2a2426" opacity={0.5 * (1 - t)} />;
      })}
      <Skyline y={1120} tone="#08090c" broken />
      {/* street wall, arched doorway in shadow */}
      <rect x={0} y={1120} width={1080} height={800} fill="#14120f" />
      <path d="M0,1180 L1080,1180" stroke="#201c17" strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={0} y1={KO.floor - 40 + i * 50} x2={1080} y2={KO.floor - 40 + i * 50} stroke="#1d1a15" strokeWidth={4} />
      ))}
      {Array.from({ length: 22 }).map((_, i) => (
        <ellipse key={i} cx={(i * 97) % 1080} cy={KO.floor + 20 + (i % 4) * 50} rx={34} ry={10} fill="#1d1a15" />
      ))}
      {/* sandbags */}
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={830 + (i % 3) * 80 + (i > 2 ? 40 : 0)} cy={KO.floor - 20 - (i > 2 ? 46 : 0)} rx={50} ry={26} fill="#4a4432" {...ink} strokeWidth={3.5} />)}
    </g>
  );
};
