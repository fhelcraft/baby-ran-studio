import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Set for the mindset race "Marathon ng ipon": a city avenue at night closed for a fun run, seen from the side.
 * World coordinates (y down): the runners' feet are on the road at y = 0; the far sidewalk with its lamp posts,
 * km markers, the 24-hour stall and the finish arch sits behind them (its surface at y = -200); the near curb is
 * below them (y = 100). Cool LED street lamps every `MR.lampEvery` px are the light idea (pools of light on the
 * road, dark between them); the stall has the only warm bulb; the finish arch turns the brand yellow with `gold`.
 * The episode moves a camera over the world: nothing here is screen-space except <MarathonSky>.
 */
export const MR = {
  start: 0, // the start line painted across the road
  km: 400, // px between km markers; marker k stands at k * km
  kms: 12,
  stall: 560, // left edge of the 24-hour stall (just past KM 1)
  stallW: 230,
  finish: 5100, // centre of the finish arch
  lampEvery: 540,
  lampH: 600,
  walk: -120, // the far sidewalk surface
  curb: 100, // the near curb
};
const ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

export const MarathonDefs: React.FC = () => (
  <defs>
    <linearGradient id="mrSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#04050a" />
      <stop offset="0.6" stopColor="#0a0d16" />
      <stop offset="1" stopColor="#1a1c26" />
    </linearGradient>
    <radialGradient id="mrCool">
      <stop offset="0" stopColor="#cfdcea" stopOpacity={0.34} />
      <stop offset="0.55" stopColor="#cfdcea" stopOpacity={0.09} />
      <stop offset="1" stopColor="#cfdcea" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mrCoolHead">
      <stop offset="0" stopColor="#eef3f8" stopOpacity={0.9} />
      <stop offset="1" stopColor="#eef3f8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mrWarm">
      <stop offset="0" stopColor="#ffd08a" stopOpacity={0.5} />
      <stop offset="0.5" stopColor="#ffd08a" stopOpacity={0.14} />
      <stop offset="1" stopColor="#ffd08a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mrGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.7} />
      <stop offset="0.4" stopColor={C.capYellow} stopOpacity={0.22} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="mrGoldRay" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.4} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </linearGradient>
    <linearGradient id="mrAsphalt" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1b1e27" />
      <stop offset="1" stopColor="#23262f" />
    </linearGradient>
    <linearGradient id="mrHaze" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#2a2418" stopOpacity={0} />
      <stop offset="1" stopColor="#2a2418" stopOpacity={0.55} />
    </linearGradient>
  </defs>
);

/** Screen-space sky: gradient, a few stars, the city's haze low down; the night warms at `gold`. */
export const MarathonSky: React.FC<{ gold?: number }> = ({ gold = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#mrSky)" />
    <g opacity={1 - 0.6 * gold}>
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={random(`ms${i}`) * 1080} cy={random(`my${i}`) * 700} r={1 + random(`mr${i}`) * 1.5} fill="#e9e4d4" opacity={0.15 + 0.35 * random(`mo${i}`)} />
      ))}
    </g>
    <rect x={-200} y={300} width={1480} height={700} fill="url(#mrHaze)" />
    <rect x={-200} y={-200} width={1480} height={2320} fill={C.capYellow} opacity={0.07 * gold} />
  </g>
);

/** The skyline behind the avenue (draw inside a parallax group): towers, a few lit windows, a radio mast. */
export const MarathonFar: React.FC<{ gold?: number }> = ({ gold = 0 }) => {
  const base = -250;
  return (
    <g>
      {Array.from({ length: 46 }).map((_, i) => {
        const x = -3200 + i * 300 + random(`bx${i}`) * 140;
        const w = 120 + random(`bw${i}`) * 170;
        const h = 240 + random(`bh${i}`) * 720;
        const lit = Math.floor(random(`bl${i}`) * 4);
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={w} height={h + 60} fill={i % 3 === 0 ? "#0c0f17" : "#10131c"} />
            {random(`bt${i}`) > 0.6 ? <rect x={x + w * 0.35} y={base - h - 50} width={w * 0.3} height={50} fill="#0c0f17" /> : null}
            {Array.from({ length: lit }).map((_, j) => (
              <rect key={j} x={x + 16 + random(`bwx${i}${j}`) * (w - 40)} y={base - h + 30 + random(`bwy${i}${j}`) * (h - 60)} width={14} height={18} fill="#3a3c45" opacity={0.9} />
            ))}
          </g>
        );
      })}
      {/* a radio mast with a slow red blink */}
      <rect x={1750} y={base - 1150} width={10} height={1150} fill="#0c0f17" />
      <circle cx={1755} cy={base - 1150} r={7} fill="#b3352b" opacity={0.6} />
      <rect x={-5000} y={base - 2000} width={14000} height={2000} fill="#ffb347" opacity={0.08 * gold} />
    </g>
  );
};

/** One LED lamp post on the far sidewalk, base at (x, MR.walk); `on` 0..1 cool. */
const Poste: React.FC<{ x: number; on?: number }> = ({ x, on = 1 }) => {
  const y = MR.walk;
  const top = y - MR.lampH;
  return (
    <g>
      {on > 0 ? <ellipse cx={x} cy={-30} rx={360} ry={210} fill="url(#mrCool)" opacity={on} /> : null}
      <rect x={x - 8} y={top} width={16} height={MR.lampH} fill="#2b2e38" {...ink} strokeWidth={2.5} />
      <rect x={x - 22} y={y - 26} width={44} height={26} rx={3} fill="#343743" {...ink} strokeWidth={2.5} />
      <path d={`M${x},${top + 4} L${x},${top - 30} L${x + 70},${top - 46}`} stroke="#2b2e38" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 40},${top - 58} L${x + 110},${top - 70} L${x + 108},${top - 50} L${x + 42},${top - 40}Z`} fill="#3d4150" {...ink} strokeWidth={2.5} />
      {on > 0 ? (
        <g opacity={on}>
          <path d={`M${x + 44},${top - 44} L${x + 106},${top - 54} L${x + 100},${top - 48} L${x + 48},${top - 38}Z`} fill="#eef3f8" />
          <circle cx={x + 76} cy={top - 44} r={60} fill="url(#mrCoolHead)" />
        </g>
      ) : null}
    </g>
  );
};

/** Banderitas strung between two lamp heads: a sagging string with small muted flags. */
const Banderitas: React.FC<{ x0: number; x1: number; y: number; seed: string }> = ({ x0, x1, y, seed }) => {
  const frame = useCurrentFrame();
  const sag = 70 + 6 * Math.sin(frame / 23 + random(seed) * 6);
  const n = Math.floor((x1 - x0) / 46);
  const pt = (t: number): [number, number] => [x0 + (x1 - x0) * t, y + 4 * sag * t * (1 - t)];
  const cols = ["#8d887a", "#5a5750", "#b9b4a6", "#6b6459"];
  return (
    <g>
      <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + 2 * sag} ${x1},${y}`} stroke="#3a3c44" strokeWidth={2} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const [px, py] = pt((i + 0.5) / n);
        const w = Math.sin(frame / 9 + i * 0.8) * 3;
        return <path key={i} d={`M${px - 13},${py} L${px + 13},${py} L${px + w},${py + 30}Z`} fill={cols[i % 4]} opacity={0.85} />;
      })}
    </g>
  );
};

/** A km marker on the far sidewalk: a short post with a plate. */
const Marker: React.FC<{ k: number }> = ({ k }) => {
  const x = k * MR.km;
  const y = MR.walk;
  return (
    <g>
      <rect x={x - 6} y={y - 150} width={12} height={150} fill="#3a3d47" {...ink} strokeWidth={2.5} />
      <rect x={x - 54} y={y - 212} width={108} height={64} rx={6} fill="#2a2d36" {...ink} strokeWidth={3} />
      <rect x={x - 54} y={y - 212} width={108} height={10} rx={3} fill="#4a4e5c" />
      <text x={x} y={y - 164} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} letterSpacing={3} fill="#dcd7c8">{`KM ${k}`}</text>
    </g>
  );
};

/** The start line: a checkered band across the road. */
const Simula: React.FC = () => (
  <g>
    {Array.from({ length: 15 }).map((_, i) => (
      <g key={i}>
        <rect x={MR.start - 18} y={-170 + i * 18} width={18} height={18} fill={i % 2 === 0 ? "#dcd7c8" : "#2a2d36"} />
        <rect x={MR.start} y={-170 + i * 18} width={18} height={18} fill={i % 2 === 0 ? "#2a2d36" : "#dcd7c8"} />
      </g>
    ))}
    <text x={MR.start - 90} y={MR.walk - 20} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} letterSpacing={6} fill="#8d887a">SIMULA</text>
  </g>
);

/**
 * The 24-hour stall on the far sidewalk: posts, a scalloped awning, a lit sign (MILK TEA · BAGONG PHONE), shelves
 * of sachets and a boxed phone, one warm bulb. The counter front is a separate export (<TindahanHarap>) so the
 * episode can stand a tindera behind it.
 */
export const Tindahan: React.FC = () => {
  const x = MR.stall;
  const y = MR.walk;
  const w = MR.stallW;
  const frame = useCurrentFrame();
  const flicker = 0.92 + 0.08 * Math.sin(frame / 3.1) * Math.sin(frame / 7.3);
  return (
    <g>
      {/* warm pool on the road and the glow under the awning */}
      <ellipse cx={x + w / 2} cy={-20} rx={300} ry={170} fill="url(#mrWarm)" opacity={0.75 * flicker} />
      <ellipse cx={x + w / 2} cy={y - 240} rx={240} ry={220} fill="url(#mrWarm)" opacity={0.9 * flicker} />
      {/* back wall and shelves */}
      <rect x={x + 8} y={y - 360} width={w - 16} height={360} fill="#1d1a16" {...ink} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={x + 18} y={y - 320 + r * 70} width={w - 36} height={6} fill="#5a4a36" />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={x + 26 + i * 32} y={y - 356 + r * 70 + 6} width={22} height={28} rx={3} fill={["#6b3b2e", "#2e5a6b", "#6b5a2e", "#4a3b6b"][(i + r) % 4]} {...ink} strokeWidth={2} />
          ))}
        </g>
      ))}
      {/* the boxed phone on the top shelf, lit */}
      <rect x={x + w - 70} y={y - 352} width={44} height={60} rx={4} fill="#e9e4d4" {...ink} strokeWidth={2.5} />
      <rect x={x + w - 62} y={y - 342} width={28} height={40} rx={3} fill="#2a2d36" />
      {/* hanging sachets */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i} transform={`translate(${x + 24 + i * 28},${y - 360}) rotate(${Math.sin(frame / 11 + i) * 2})`}>
          <line x1={0} y1={0} x2={0} y2={48} stroke="#3a3c44" strokeWidth={2} />
          {[0, 1, 2].map((j) => <rect key={j} x={-9} y={10 + j * 14} width={18} height={12} rx={2} fill={["#c9566b", "#3f8fa8", "#e2a748"][(i + j) % 3]} {...ink} strokeWidth={1.5} />)}
        </g>
      ))}
      {/* posts and awning */}
      <rect x={x} y={y - 410} width={10} height={410} fill="#3a3024" {...ink} strokeWidth={2.5} />
      <rect x={x + w - 10} y={y - 410} width={10} height={410} fill="#3a3024" {...ink} strokeWidth={2.5} />
      <path d={`M${x - 16},${y - 410} L${x + w + 16},${y - 410} L${x + w + 16},${y - 370} ${Array.from({ length: 7 }).map((_, i) => `Q${x + w + 16 - (i + 0.5) * ((w + 32) / 7)},${y - 346} ${x + w + 16 - (i + 1) * ((w + 32) / 7)},${y - 370}`).join(" ")}Z`} fill="#6b2f2a" {...ink} />
      {[1, 3, 5].map((i) => <rect key={i} x={x - 16 + i * ((w + 32) / 7)} y={y - 410} width={(w + 32) / 7} height={40} fill="#8d3a33" />)}
      {/* the sign */}
      <rect x={x + 4} y={y - 500} width={8} height={92} fill="#3a3024" {...ink} strokeWidth={2} />
      <rect x={x + w - 12} y={y - 500} width={8} height={92} fill="#3a3024" {...ink} strokeWidth={2} />
      <rect x={x - 10} y={y - 560} width={w + 20} height={72} rx={6} fill="#efe9d6" {...ink} />
      <text x={x + w / 2} y={y - 528} textAnchor="middle" fontFamily={FONT.title} fontSize={32} letterSpacing={3} fill="#1d1a16">MILK TEA · BAGONG PHONE</text>
      <text x={x + w / 2} y={y - 498} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={17} letterSpacing={6} fill="#8d3a33">24 ORAS · SALE</text>
      {/* the bulb */}
      <line x1={x + w / 2} y1={y - 370} x2={x + w / 2} y2={y - 336} stroke="#1d1a16" strokeWidth={3} />
      <circle cx={x + w / 2} cy={y - 326} r={11} fill="#ffe2a8" stroke={C.ink} strokeWidth={2.5} />
      <circle cx={x + w / 2} cy={y - 326} r={46} fill="url(#mrWarm)" opacity={flicker} />
    </g>
  );
};

/** The stall counter, drawn in front of the tindera: a plank top, a cloth skirt, cups and a price card. */
export const TindahanHarap: React.FC = () => {
  const x = MR.stall;
  const y = MR.walk;
  const w = MR.stallW;
  return (
    <g>
      <rect x={x + 6} y={y - 130} width={w - 12} height={130} fill="#3a3024" {...ink} />
      <rect x={x + 6} y={y - 130} width={w - 12} height={12} fill="#5a4a36" />
      {[0, 1, 2].map((i) => <rect key={i} x={x + 18 + i * 44} y={y - 100} width={30} height={46} rx={4} fill="#efe9d6" opacity={0.9} {...ink} strokeWidth={2} />)}
      <rect x={x + w - 80} y={y - 112} width={56} height={40} rx={3} fill="#efe9d6" {...ink} strokeWidth={2} />
      <text x={x + w - 52} y={y - 86} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={14} fill="#8d3a33">₱₱₱</text>
    </g>
  );
};

/** The finish arch: two inflatable pillars on the far sidewalk and a banner; `gold` lights it in the brand yellow. */
const Arko: React.FC<{ gold: number }> = ({ gold }) => {
  const x = MR.finish;
  const y = MR.walk;
  const top = y - 560;
  return (
    <g>
      {gold > 0 ? (
        <g opacity={gold}>
          <ellipse cx={x} cy={-40} rx={820} ry={520} fill="url(#mrGold)" />
          <polygon points={`${x - 150},${top + 60} ${x + 150},${top + 60} ${x + 760},${y + 900} ${x - 760},${y + 900}`} fill="url(#mrGoldRay)" />
        </g>
      ) : null}
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={x + s * 180 - 32} y={top + 40} width={64} height={y - top - 40} rx={30} fill="#2a2d36" {...ink} />
          <rect x={x + s * 180 - 10} y={top + 60} width={14} height={y - top - 80} rx={7} fill="#3d4150" opacity={0.7} />
        </g>
      ))}
      <rect x={x - 232} y={top - 30} width={464} height={120} rx={44} fill={gold > 0.5 ? C.capYellow : "#2a2d36"} {...ink} strokeWidth={4} />
      <rect x={x - 232} y={top - 30} width={464} height={120} rx={44} fill={C.capYellow} opacity={clamp01(gold) * 0.9} />
      <text x={x} y={top + 62} textAnchor="middle" fontFamily={FONT.title} fontSize={92} letterSpacing={8} fill={gold > 0.5 ? C.ink : "#dcd7c8"}>FINISH</text>
      {/* a small timer board on the left pillar */}
      <rect x={x - 240} y={top + 150} width={120} height={46} rx={4} fill="#0d0e13" {...ink} strokeWidth={2.5} />
      <text x={x - 180} y={top + 182} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill={gold > 0.5 ? C.capYellow : "#b3352b"}>12:00</text>
    </g>
  );
};

/**
 * The avenue in world coordinates: the far sidewalk and curb, the road with its lane dashes and lamp pools, the
 * start line, the stall, the km markers, the finish arch, the near curb. Children (runners, labels) draw on top.
 */
export const Marathon: React.FC<{ gold?: number; children?: React.ReactNode }> = ({ gold = 0, children }) => {
  const X0 = -2600;
  const X1 = 8200;
  const lamps: number[] = [];
  for (let x = -1620; x <= 7000; x += MR.lampEvery) lamps.push(x);
  return (
    <g>
      <MarathonDefs />
      {/* far sidewalk, its curb, the road, the near curb and sidewalk */}
      <rect x={X0} y={MR.walk - 60} width={X1 - X0} height={60} fill="#20232c" />
      <rect x={X0} y={MR.walk} width={X1 - X0} height={30} fill="#353947" />
      <rect x={X0} y={MR.walk + 30} width={X1 - X0} height={-MR.walk - 30 + MR.curb} fill="url(#mrAsphalt)" />
      <rect x={X0} y={MR.walk + 30} width={X1 - X0} height={-MR.walk - 30 + MR.curb} fill="#ffb347" opacity={0.06 * gold} />
      <rect x={X0} y={MR.curb} width={X1 - X0} height={28} fill="#3b3f4d" />
      <rect x={X0} y={MR.curb + 28} width={X1 - X0} height={300} fill="#15171e" />
      <rect x={X0} y={MR.curb + 328} width={X1 - X0} height={3000} fill="#0b0d12" />
      {/* lane dashes behind the runners */}
      {Array.from({ length: Math.ceil((X1 - X0) / 160) }).map((_, i) => (
        <rect key={i} x={X0 + i * 160} y={-62} width={90} height={9} fill="#8d887a" opacity={0.5} />
      ))}
      {/* a thin line where the road meets the far curb */}
      <line x1={X0} y1={MR.walk + 30} x2={X1} y2={MR.walk + 30} stroke="#4a4e5c" strokeWidth={2} />
      {/* lamps and their pools; banderitas between them */}
      {lamps.map((x) => <Poste key={x} x={x} on={0.9} />)}
      {lamps.slice(0, -1).map((x, i) => <Banderitas key={x} x0={x + 76} x1={lamps[i + 1] + 76} y={MR.walk - MR.lampH - 60} seed={`bd${i}`} />)}
      <Simula />
      {Array.from({ length: MR.kms }).map((_, i) => <Marker key={i} k={i + 1} />)}
      <Tindahan />
      <Arko gold={gold} />
      {children}
    </g>
  );
};

/** A jute sack of coins hanging from its tied neck at the origin; `k` 0..1 is how full it is. */
export const Sako: React.FC<{ k: number; tilt?: number }> = ({ k, tilt = 0 }) => {
  const kk = clamp01(k);
  if (kk <= 0.02) return null;
  const rx = 16 + 46 * kk;
  const ry = 22 + 60 * kk;
  return (
    <g transform={`rotate(${tilt})`}>
      <path d={`M-9,0 L9,0 Q${rx},${ry * 0.5} ${rx * 0.8},${ry * 1.5} Q0,${ry * 1.95} ${-rx * 0.8},${ry * 1.5} Q${-rx},${ry * 0.5} -9,0Z`} fill="#b9ab86" {...ink} strokeWidth={3.5} />
      <path d={`M${-rx * 0.4},${ry * 0.6} Q0,${ry * 0.95} ${rx * 0.4},${ry * 0.6}`} stroke="#8a7e5f" strokeWidth={2.5} fill="none" />
      <path d="M-12,-4 L12,-4 L10,8 L-10,8Z" fill="#6b5a36" {...ink} strokeWidth={2.5} />
      <line x1={-18} y1={4} x2={18} y2={0} stroke="#e9e4d4" strokeWidth={2.5} />
      {kk > 0.5 ? <text x={0} y={ry * 1.1} textAnchor="middle" fontFamily={FONT.title} fontSize={rx * 0.9} fill="#8a7e5f" opacity={0.8}>₱</text> : null}
    </g>
  );
};

/** A small coin lying on the road or in flight, centred at the origin. */
export const Barya: React.FC<{ r?: number; flat?: boolean }> = ({ r = 9, flat }) => (
  <g>
    <ellipse rx={r} ry={flat ? r * 0.45 : r} fill="#c59a3c" stroke={C.ink} strokeWidth={2} />
    {flat ? null : <circle r={r * 0.55} fill="none" stroke="#8a6a22" strokeWidth={1.5} />}
  </g>
);

/** The iron ball of debt: radius `r`, resting on the road with its centre at the origin; the word appears once it is big. */
export const Bola: React.FC<{ r: number }> = ({ r }) => (
  <g>
    <ellipse cx={0} cy={r - 2} rx={r * 1.1} ry={r * 0.22} fill="#000" opacity={0.45} />
    <circle r={r} fill="#2f3139" {...ink} strokeWidth={4} />
    <path d={`M${-r * 0.5},${-r * 0.35} q${r * 0.3},${-r * 0.35} ${r * 0.7},${-r * 0.1}`} stroke="#555966" strokeWidth={3} fill="none" strokeLinecap="round" />
    {r > 34 ? <text x={0} y={r * 0.22} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={r * 0.42} letterSpacing={2} fill="#b9b4a6">UTANG</text> : null}
  </g>
);

/** A chain between two points: links drawn as small ovals. */
export const Kadena: React.FC<{ a: [number, number]; b: [number, number] }> = ({ a, b }) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(d / 16));
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#3a3d47" strokeWidth={5} />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        return <ellipse key={i} cx={a[0] + (b[0] - a[0]) * t} cy={a[1] + (b[1] - a[1]) * t} rx={9} ry={5} transform={`rotate(${ang + (i % 2) * 90},${a[0] + (b[0] - a[0]) * t},${a[1] + (b[1] - a[1]) * t})`} fill="none" stroke="#6b6f7c" strokeWidth={2.5} />;
      })}
    </g>
  );
};

/** A milk tea cup with a straw, held at the origin (the hand). */
export const MilkTea: React.FC = () => (
  <g>
    <path d="M-16,-6 L16,-6 L12,44 L-12,44Z" fill="#d9b48a" {...ink} strokeWidth={2.5} />
    <rect x={-18} y={-12} width={36} height={8} rx={2} fill="#efe9d6" {...ink} strokeWidth={2} />
    <line x1={4} y1={-12} x2={10} y2={-40} stroke="#c9566b" strokeWidth={4} strokeLinecap="round" />
    {[-6, 0, 6].map((x) => <circle key={x} cx={x} cy={36} r={3} fill="#2a1c14" />)}
  </g>
);

/** A boxed phone held at the origin. */
export const KahonPhone: React.FC = () => (
  <g transform="rotate(-10)">
    <rect x={-24} y={-34} width={48} height={68} rx={5} fill="#e9e4d4" {...ink} strokeWidth={2.5} />
    <rect x={-16} y={-24} width={32} height={48} rx={4} fill="#2a2d36" />
    <circle cx={0} cy={-14} r={3} fill="#5a5d68" />
  </g>
);

/** Shopping bags on the ground, bottom centre at the origin. */
export const MgaSupot: React.FC = () => (
  <g>
    <path d="M-70,0 L-14,0 L-10,-70 L-74,-70Z" fill="#c9566b" {...ink} strokeWidth={2.5} />
    <path d="M-58,-70 q16,-30 32,0" stroke={C.ink} strokeWidth={3} fill="none" />
    <path d="M10,0 L72,0 L66,-56 L16,-56Z" fill="#efe9d6" {...ink} strokeWidth={2.5} />
    <path d="M26,-56 q15,-26 30,0" stroke={C.ink} strokeWidth={3} fill="none" />
    <text x={41} y={-22} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} fill="#8d3a33">SALE</text>
  </g>
);

/** A plastic crate to sit on, bottom centre at the origin. */
export const Krate: React.FC = () => (
  <g>
    <rect x={-50} y={-62} width={100} height={62} rx={4} fill="#2e5a6b" {...ink} strokeWidth={3} />
    {[0, 1, 2].map((i) => <rect key={i} x={-40 + i * 30} y={-50} width={20} height={38} rx={2} fill="#1d1a16" opacity={0.6} />)}
  </g>
);
