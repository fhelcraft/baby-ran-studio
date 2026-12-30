import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { KasaysayanDefs } from "./Kasaysayan";
import { PF } from "./Pinoy";

/**
 * Cavite, 1896-1897, for the Oryang series (Part 3 onward). Same flat ink style as Kasaysayan.tsx.
 * Sets: `KampoCavite` (night camp on a dirt road: two tents, the MAGDIWANG and MAGDALO banners, torches),
 *       `SalaCavite` (sala of a bahay na bato: capiz window band, hanging oil lamp, bench, santo niche),
 *       `Bulwagan` (the hall of the friar estate at Tejeros: stone walls, arched windows, the long table with the
 *        ballot box and candles, benches), `Kapilya` (small chapel: altar niche, cross, candles, side door),
 *       `HasyendaLabas` (the estate house at night from outside: arcade, capiz upper floor, torches, gate).
 * Props: `KahonBalota` (ballot box), `Upuan` (the president's chair with a placard), hand props `Balota`, `Liham`,
 *        `Pistola`.
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

/** Anchors other files need. */
export const K3 = {
  floor: FLOOR,
  /** Bulwagan: table top, bench seat (pin a seated Stick's hip at `seatHip`). */
  tableTop: 1300,
  benchTop: 1512,
  seatHip: 1500,
  /** Bulwagan: where the ballot box sits. */
  box: [540, 1300] as [number, number],
  /** SalaCavite: bench seat. */
  salaBenchHip: 1498,
};

const Stars: React.FC<{ n?: number; seed?: string; h?: number }> = ({ n = 40, seed = "k3", h = 800 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * h} r={1.5 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
    </g>
  );
};

const Moon: React.FC<{ x?: number; y?: number }> = ({ x = 540, y = 380 }) => (
  <g>
    <circle cx={x} cy={y} r={200} fill="#fff1c4" opacity={0.06} />
    <circle cx={x} cy={y} r={72} fill="#f3e9c8" {...ink} strokeWidth={5} />
    <circle cx={x - 25} cy={y - 20} r={12} fill="#dcd2b1" />
    <circle cx={x + 20} cy={y + 25} r={8} fill="#dcd2b1" />
  </g>
);

/** Torch on a pole (flame flickers). */
const TorchPole: React.FC<{ x: number; floor?: number; h?: number; seed?: string }> = ({ x, floor = FLOOR, h = 400, seed = "t" }) => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.25 * Math.sin(frame / 2.3 + random(seed) * 5) + 0.1 * random(`${seed}${Math.floor(frame / 3)}`);
  return (
    <g transform={`translate(${x},${floor})`}>
      <circle cx={0} cy={-h - 20} r={300} fill="url(#ksWarm)" opacity={0.42 * fl} />
      <rect x={-10} y={-h} width={20} height={h} rx={4} fill="#5a3a2a" {...ink} />
      <rect x={-20} y={-h - 30} width={40} height={44} rx={4} fill="#3a2a1a" {...ink} />
      <path d={`M-26,${-h - 30} q26,${-70 * fl} 26,${-110 * fl} q0,${40 * fl} 26,${110 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
      <circle cx={0} cy={-h - 30 - 44 * fl} r={10} fill="#fff6e3" />
    </g>
  );
};

/** A canvas tent, base centred at (x, floor), `w` wide. `shade` side faces away from the light. */
const Tent: React.FC<{ x: number; floor?: number; w?: number; h?: number; flip?: boolean }> = ({ x, floor = FLOOR, w = 420, h = 300, flip = false }) => {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x},${floor}) scale(${s},1)`}>
      <path d={`M${-w / 2},0 L0,${-h} L${w / 2},0Z`} fill="#6b5f4a" {...ink} strokeWidth={6} />
      <path d={`M0,${-h} L${w / 2},0 L${w * 0.1},0Z`} fill="#4f4636" />
      <path d={`M${-w * 0.08},0 L0,${-h * 0.62} L${w * 0.08},0Z`} fill="#1a1412" {...ink} />
      <line x1={0} y1={-h} x2={0} y2={-h - 50} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <line x1={-w / 2 - 30} y1={0} x2={-w / 2 + 10} y2={-h * 0.15} stroke={C.ink} strokeWidth={4} />
      <line x1={w / 2 + 30} y1={0} x2={w / 2 - 10} y2={-h * 0.15} stroke={C.ink} strokeWidth={4} />
    </g>
  );
};

/** Red faction banner on a pole with the name in white. `facing` -1 flips the cloth to the left. */
export const BannerPole: React.FC<{ x: number; floor?: number; text: string; h?: number; facing?: 1 | -1 }> = ({ x, floor = FLOOR, text, h = 620, facing = 1 }) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 9) * 10;
  const w = 300;
  return (
    <g transform={`translate(${x},${floor})`}>
      <rect x={-8} y={-h} width={16} height={h} fill="#3a2418" {...ink} />
      <circle cx={0} cy={-h - 8} r={12} fill={C.amber} {...ink} strokeWidth={3.5} />
      <g transform={`scale(${facing},1)`}>
        <path d={`M8,${-h + 10} L${w + 8},${-h + 10 + wave} L${w - 20 + 8},${-h + 180 + wave * 0.5} L8,${-h + 190}Z`} fill="#b3221a" {...ink} strokeWidth={5} />
        <text x={(w / 2 + 8) * facing} y={-h + 118} textAnchor="middle" fontFamily={FONT.title} fontSize={48} fill="#fff6e3" letterSpacing={3} transform={`scale(${facing},1)`}>{text}</text>
      </g>
    </g>
  );
};

/**
 * Night camp on a Cavite road: a far town with a church, two tents facing each other, the MAGDIWANG banner on
 * the left and MAGDALO on the right, a torch by each tent. `banners` hides the two flags, `tents` the canvas.
 */
export const KampoCavite: React.FC<{ banners?: boolean; tents?: boolean; moon?: boolean; torches?: boolean }> = ({ banners = true, tents = true, moon = true, torches = true }) => {
  const base = 1500;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      <Stars seed="kc" />
      {moon ? <Moon x={540} y={360} /> : null}
      {/* far town on a ridge: church with a bell tower and a few roofs */}
      <path d="M-50,1290 Q250,1200 520,1270 Q800,1180 1130,1280 L1130,1500 L-50,1500Z" fill="#141418" stroke={C.ink} strokeWidth={5} />
      <g fill="#1b1a22" stroke={C.ink} strokeWidth={4}>
        <rect x={470} y={1120} width={60} height={160} />
        <path d="M460,1120 L500,1060 L540,1120Z" />
        <rect x={530} y={1170} width={150} height={110} />
        <path d="M520,1170 L605,1110 L690,1170Z" />
        <rect x={300} y={1210} width={110} height={70} />
        <rect x={720} y={1200} width={120} height={80} />
      </g>
      <line x1={500} y1={1060} x2={500} y2={1030} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <line x1={488} y1={1042} x2={512} y2={1042} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <rect x={552} y={1200} width={22} height={34} fill="#f0d9a0" opacity={0.7} />
      {/* dirt road */}
      <rect x={0} y={base} width={1080} height={1920 - base} fill="#2a2219" />
      <path d={`M0,${base} L1080,${base}`} stroke={C.ink} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-20 + i * 30},${base + 90 + i * 70} q300,${-30 + i * 10} 560,0 t560,${-20}`} stroke="#1c1712" strokeWidth={8} fill="none" opacity={0.8} />
      ))}
      {Array.from({ length: 28 }).map((_, i) => {
        const gx = random(`kcg${i}`) * 1080;
        const gy = base + 10 + random(`kcgy${i}`) * 100;
        return <path key={i} d={`M${gx},${gy} q6,-30 12,0 M${gx + 10},${gy} q8,-36 16,0`} stroke="#3d5a2e" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {/* camps */}
      {tents ? <Tent x={190} floor={FLOOR - 30} w={380} h={280} /> : null}
      {tents ? <Tent x={900} floor={FLOOR - 30} w={380} h={280} flip /> : null}
      {torches ? <TorchPole x={380} h={380} seed="kcl" /> : null}
      {torches ? <TorchPole x={700} h={380} seed="kcr" /> : null}
      {banners ? <BannerPole x={70} text="MAGDIWANG" h={860} /> : null}
      {banners ? <BannerPole x={1010} text="MAGDALO" h={860} facing={-1} /> : null}
    </g>
  );
};

/**
 * Sala of a bahay na bato in Cavite: plank wall, a band of capiz windows with the night outside, a hanging oil
 * lamp, a santo niche on the left and a long wooden bench on the right.
 */
export const SalaCavite: React.FC<{ lamp?: number; bench?: boolean }> = ({ lamp = 1, bench = true }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 14) * 2;
  const fl = 1 + 0.12 * Math.sin(frame / 2.6);
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#3a2a22" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={i * 110 + 20} y1={0} x2={i * 110 + 20} y2={FLOOR - 160} stroke="#2f211b" strokeWidth={6} />
      ))}
      {/* capiz window band */}
      <rect x={60} y={520} width={960} height={400} fill="#1c1826" {...ink} strokeWidth={6} />
      <circle cx={760} cy={640} r={46} fill="#f3e9c8" opacity={0.8} />
      <circle cx={760} cy={640} r={140} fill="#fff1c4" opacity={0.05} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={70 + i * 120} y={530} width={110} height={380} fill="#e9dcb8" opacity={0.18} />
      ))}
      {Array.from({ length: 9 }).map((_, i) => <line key={`v${i}`} x1={60 + i * 120} y1={520} x2={60 + i * 120} y2={920} stroke={C.ink} strokeWidth={5} />)}
      {[1, 2, 3].map((r) => <line key={`h${r}`} x1={60} y1={520 + r * 100} x2={1020} y2={520 + r * 100} stroke={C.ink} strokeWidth={4} />)}
      {Array.from({ length: 8 }).map((_, i) =>
        [0, 1, 2, 3].map((r) => (
          <line key={`c${i}${r}`} x1={70 + i * 120} y1={530 + r * 100 + 50} x2={180 + i * 120} y2={530 + r * 100 + 50} stroke="#2a2430" strokeWidth={2} />
        )),
      )}
      <rect x={40} y={916} width={1000} height={26} fill="#2a1d16" {...ink} />
      {/* hanging oil lamp */}
      <g transform={`translate(${540 + sway},0)`}>
        <line x1={0} y1={0} x2={0} y2={300} stroke={C.ink} strokeWidth={5} />
        <circle cx={0} cy={420} r={520} fill="url(#ksWarm)" opacity={0.55 * lamp * fl} />
        <path d="M-60,300 L60,300 L40,340 L-40,340Z" fill="#2a2a2a" {...ink} strokeWidth={4} />
        <rect x={-32} y={340} width={64} height={100} rx={10} fill="#ffe3a0" opacity={0.95 * lamp} {...ink} strokeWidth={4} />
        <path d={`M-10,420 q10,${-40 * fl} 10,${-54 * fl} q0,${14 * fl} 10,${54 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} opacity={lamp} />
        <rect x={-40} y={440} width={80} height={16} rx={4} fill="#2a2a2a" {...ink} strokeWidth={4} />
      </g>
      {/* santo niche with a small candle */}
      <g transform="translate(150,1000)">
        <path d="M-70,210 v-150 a70,70 0 0 1 140,0 v150Z" fill="#241a16" {...ink} strokeWidth={5} />
        <rect x={-90} y={210} width={180} height={22} fill="#5a3a2a" {...ink} />
        <path d="M0,170 L0,60 M-30,90 L30,90" stroke="#c9a15a" strokeWidth={10} strokeLinecap="round" />
        <rect x={40} y={176} width={14} height={34} fill="#f3e9c8" {...ink} strokeWidth={3} />
        <path d={`M34,178 q13,${-24 * fl} 13,${-30 * fl} q0,${8 * fl} 13,${30 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={2.5} />
        <circle cx={47} cy={160} r={90} fill="url(#ksCandle)" opacity={0.35} />
      </g>
      {/* floor */}
      <rect x={0} y={FLOOR - 160} width={1080} height={26} fill="#1c1210" {...ink} />
      <rect x={0} y={FLOOR - 134} width={1080} height={1920 - FLOOR + 134} fill="#17100c" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={FLOOR - 100 + i * 90} x2={1080} y2={FLOOR - 100 + i * 90} stroke="#0f0a07" strokeWidth={5} />
      ))}
      {/* long bench on the right */}
      {bench ? (
        <g>
          <rect x={660} y={K3.salaBenchHip + 10} width={380} height={26} rx={6} fill="#5a3a2a" {...ink} strokeWidth={5} />
          <rect x={680} y={K3.salaBenchHip + 36} width={22} height={FLOOR - K3.salaBenchHip - 36} fill="#4a3324" {...ink} />
          <rect x={1000} y={K3.salaBenchHip + 36} width={22} height={FLOOR - K3.salaBenchHip - 36} fill="#4a3324" {...ink} />
          <rect x={690} y={K3.salaBenchHip + 80} width={320} height={12} fill="#4a3324" {...ink} strokeWidth={3} />
        </g>
      ) : null}
    </g>
  );
};

/** Wooden ballot box with a slot and a brass plate; base centred at (x, y). `lift` 0..1 raises the lid a little. */
export const KahonBalota: React.FC<{ x: number; y: number; scale?: number; glow?: number }> = ({ x, y, scale = 1, glow = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {glow > 0 ? <circle cx={0} cy={-80} r={260} fill="url(#ksWarm)" opacity={0.5 * glow} /> : null}
    <rect x={-95} y={-150} width={190} height={150} rx={8} fill="#5a3a2a" {...ink} strokeWidth={6} />
    <rect x={-95} y={-150} width={60} height={150} rx={8} fill="#6b4a33" />
    <rect x={-95} y={-150} width={190} height={150} rx={8} fill="none" {...ink} strokeWidth={6} />
    <rect x={-104} y={-166} width={208} height={24} rx={6} fill="#6b4a33" {...ink} strokeWidth={5} />
    <rect x={-50} y={-160} width={100} height={10} rx={4} fill={C.ink} />
    <rect x={-40} y={-100} width={80} height={44} rx={5} fill={C.amber} {...ink} strokeWidth={3.5} />
    <text x={0} y={-69} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill={C.ink} letterSpacing={2}>BOTO</text>
    <rect x={-95} y={-40} width={190} height={12} fill="#3f2a1f" />
  </g>
);

/** Hand prop: a folded ballot slip (hand at the top centre). */
export const Balota: React.FC<{ tilt?: number; scale?: number }> = ({ tilt = -8, scale = 1 }) => (
  <g transform={`rotate(${tilt}) scale(${scale})`}>
    <rect x={-34} y={-6} width={68} height={92} fill={C.paper} {...ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => <line key={i} x1={-20} y1={20 + i * 20} x2={i === 2 ? 4 : 20} y2={20 + i * 20} stroke={C.ink} strokeWidth={4} />)}
  </g>
);

/** Hand prop: an anonymous letter (hand at the top centre); scribbled lines and a dark wax seal. */
export const Liham: React.FC<{ tilt?: number; scale?: number }> = ({ tilt = -10, scale = 1 }) => (
  <g transform={`rotate(${tilt}) scale(${scale})`}>
    <rect x={-56} y={-8} width={112} height={146} fill="#efe3bd" {...ink} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M-38,${18 + i * 24} q14,-8 28,0 t28,0 ${i === 4 ? "" : "t20,0"}`} stroke={C.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    ))}
    <circle cx={30} cy={118} r={12} fill="#6b1f1a" {...ink} strokeWidth={3} />
  </g>
);

/** Hand prop: a revolver held at the grip, barrel forward-up. `dir` -1 mirrors it. */
export const Pistola: React.FC<{ dir?: number; raise?: number }> = ({ dir = 1, raise = 0 }) => (
  <g transform={`scale(${dir},1) rotate(${-20 - 50 * raise})`}>
    <path d="M-14,-6 L-24,54 L4,58 L12,-6Z" fill="#3a2418" {...ink} strokeWidth={4} />
    <rect x={-16} y={-34} width={120} height={28} rx={6} fill="#2a2a2e" {...ink} strokeWidth={4} />
    <rect x={10} y={-50} width={44} height={40} rx={10} fill="#2a2a2e" {...ink} strokeWidth={4} />
    <path d="M18,-6 q10,26 24,0" stroke={C.ink} strokeWidth={4} fill="none" />
    <rect x={-20} y={-46} width={14} height={20} rx={4} fill="#2a2a2e" {...ink} strokeWidth={3.5} />
  </g>
);

/** Carved chair (sillon) seen from the front, base centred at (x, floor). `placard` writes a card on the seat back. */
export const Upuan: React.FC<{ x: number; floor: number; scale?: number; placard?: string; spot?: number }> = ({ x, floor, scale = 1, placard, spot = 0 }) => (
  <g transform={`translate(${x},${floor}) scale(${scale})`}>
    {spot > 0 ? <ellipse cx={0} cy={-200} rx={320} ry={420} fill="url(#ksWarm)" opacity={0.55 * spot} /> : null}
    <ellipse cx={0} cy={0} rx={190} ry={22} fill="#000" opacity={0.4} />
    {/* legs */}
    {[-120, 120].map((dx) => <rect key={dx} x={dx - 14} y={-190} width={28} height={190} fill="#4a3324" {...ink} strokeWidth={5} />)}
    {[-150, 150].map((dx) => <rect key={dx} x={dx - 14} y={-250} width={28} height={70} fill="#4a3324" {...ink} strokeWidth={5} />)}
    {/* seat */}
    <rect x={-170} y={-210} width={340} height={40} rx={8} fill="#6b4a33" {...ink} strokeWidth={5} />
    <rect x={-150} y={-204} width={300} height={22} rx={6} fill="#8b2e25" />
    {/* arm rests */}
    <rect x={-176} y={-262} width={60} height={22} rx={8} fill="#5a3a2a" {...ink} strokeWidth={4} />
    <rect x={116} y={-262} width={60} height={22} rx={8} fill="#5a3a2a" {...ink} strokeWidth={4} />
    {/* tall back with carving */}
    <path d="M-130,-210 L-130,-520 Q-130,-600 -60,-600 L60,-600 Q130,-600 130,-520 L130,-210Z" fill="#5a3a2a" {...ink} strokeWidth={6} />
    <path d="M-100,-240 L-100,-500 Q-100,-560 -40,-560 L40,-560 Q100,-560 100,-500 L100,-240Z" fill="#8b2e25" {...ink} strokeWidth={4} />
    <path d="M-30,-640 Q0,-700 30,-640 Q60,-610 0,-600 Q-60,-610 -30,-640Z" fill="#c9a15a" {...ink} strokeWidth={4} />
    {placard ? (
      <g transform="translate(0,-400) rotate(-3)">
        <rect x={-120} y={-44} width={240} height={88} fill={C.paper} {...ink} strokeWidth={4} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={C.ink} letterSpacing={3}>{placard}</text>
      </g>
    ) : null}
  </g>
);

/**
 * The hall of the friar estate at Tejeros: pale stone walls, two tall arched windows with the night outside, a
 * small Katipunan flag between them, the long table with cloth, candles and the ballot box, and two benches.
 * `benches` draws the benches (seat Sticks with hip pinned at K3.seatHip). `box` draws the ballot box.
 */
export const Bulwagan: React.FC<{ candles?: number; box?: boolean; benches?: boolean; flag?: boolean; red?: number; behind?: React.ReactNode }> = ({ candles = 3, box = true, benches = true, flag = true, red = 0, behind }) => {
  const frame = useCurrentFrame();
  const wallTop = FLOOR - 160;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#4a4139" />
      {/* stone courses */}
      {Array.from({ length: 12 }).map((_, r) => (
        <g key={r}>
          <line x1={0} y1={120 + r * 115} x2={1080} y2={120 + r * 115} stroke="#3e3630" strokeWidth={4} />
          {Array.from({ length: 5 }).map((_, c) => (
            <line key={c} x1={(r % 2) * 110 + c * 220 + 40} y1={120 + r * 115} x2={(r % 2) * 110 + c * 220 + 40} y2={235 + r * 115} stroke="#3e3630" strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* two arched windows with the night and moonlight */}
      {[250, 830].map((wx, i) => (
        <g key={wx}>
          <path d={`M${wx - 110},1040 v-440 a110,110 0 0 1 220,0 v440Z`} fill="#1c1826" {...ink} strokeWidth={6} />
          {i === 1 ? <circle cx={wx + 30} cy={640} r={40} fill="#f3e9c8" opacity={0.85} /> : null}
          <line x1={wx} y1={490} x2={wx} y2={1040} stroke={C.ink} strokeWidth={5} />
          <line x1={wx - 110} y1={760} x2={wx + 110} y2={760} stroke={C.ink} strokeWidth={5} />
          <rect x={wx - 130} y={1040} width={260} height={24} fill="#5a5048" {...ink} />
          <rect x={wx - 150} y={1064} width={300} height={600} fill="#cfd8e8" opacity={0.08} />
        </g>
      ))}
      {flag ? (
        <g>
          <rect x={445} y={560} width={190} height={105} fill="#b3221a" {...ink} strokeWidth={5} />
          <text x={540} y={636} textAnchor="middle" fontFamily={FONT.title} fontSize={64} fill="#fff6e3" letterSpacing={6}>KKK</text>
        </g>
      ) : null}
      {/* floor */}
      <rect x={0} y={wallTop} width={1080} height={26} fill="#2a2420" {...ink} />
      <rect x={0} y={wallTop + 26} width={1080} height={1920 - wallTop - 26} fill="#201b17" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-60 + c * 150 + (r % 2) * 75} y={wallTop + 50 + r * 95} width={140} height={80} fill="#241f1a" stroke="#1a1512" strokeWidth={3} />
        )),
      )}
      {/* whoever stands behind the table (the chairman) */}
      {behind}
      {/* the long table */}
      <rect x={120} y={K3.tableTop} width={840} height={34} fill="#5a3a2a" {...ink} strokeWidth={5} />
      <path d={`M120,${K3.tableTop} h840 v60 l-30,30 h-780 l-30,-30Z`} fill="#d9cfb3" {...ink} strokeWidth={5} />
      <rect x={120} y={K3.tableTop + 60} width={840} height={30} fill="#bfb496" opacity={0.6} />
      {[180, 880].map((lx) => <rect key={lx} x={lx} y={K3.tableTop + 90} width={26} height={FLOOR - K3.tableTop - 90} fill="#4a3324" {...ink} />)}
      {Array.from({ length: candles }).map((_, i) => {
        const cx = 260 + i * (560 / Math.max(1, candles - 1));
        const fl = 1 + 0.25 * Math.sin(frame / 2.3 + i * 2) + 0.1 * random(`bfl${i}${Math.floor(frame / 3)}`);
        return (
          <g key={i}>
            <circle cx={cx} cy={K3.tableTop - 90} r={240} fill="url(#ksCandle)" opacity={0.4 + 0.1 * fl} />
            <rect x={cx - 22} y={K3.tableTop - 6} width={44} height={10} rx={3} fill={C.amber} {...ink} strokeWidth={3} />
            <rect x={cx - 12} y={K3.tableTop - 70} width={24} height={66} fill="#f3e9c8" {...ink} strokeWidth={3.5} />
            <path d={`M${cx - 11},${K3.tableTop - 68} q11,${-34 * fl} 11,${-52 * fl} q0,${18 * fl} 11,${52 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
            <circle cx={cx} cy={K3.tableTop - 68 - 22 * fl} r={5} fill="#fff6e3" />
          </g>
        );
      })}
      {box ? <KahonBalota x={K3.box[0]} y={K3.box[1]} /> : null}
      {/* benches in front of the table */}
      {benches ? (
        <g>
          {[[60, 440], [640, 1020]].map(([a, b]) => (
            <g key={a}>
              <rect x={a} y={K3.benchTop} width={b - a} height={26} rx={6} fill="#5a3a2a" {...ink} strokeWidth={5} />
              <rect x={a + 24} y={K3.benchTop + 26} width={22} height={FLOOR - K3.benchTop - 26} fill="#4a3324" {...ink} />
              <rect x={b - 46} y={K3.benchTop + 26} width={22} height={FLOOR - K3.benchTop - 26} fill="#4a3324" {...ink} />
            </g>
          ))}
        </g>
      ) : null}
      {red > 0 ? <rect width={1080} height={1920} fill="#b3221a" opacity={0.35 * red} /> : null}
    </g>
  );
};

/**
 * Small chapel: plaster walls, a deep arched niche with a cross and two candles, an altar with a white cloth,
 * a side door on the right with the night outside, tiled floor.
 */
export const Kapilya: React.FC<{ door?: boolean; candles?: boolean }> = ({ door = true, candles = true }) => {
  const frame = useCurrentFrame();
  const wallTop = FLOOR - 160;
  const fl = 1 + 0.2 * Math.sin(frame / 2.4);
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#6e635a" />
      <rect x={0} y={0} width={1080} height={wallTop} fill="url(#ksWarm)" opacity={0.08} />
      {Array.from({ length: 10 }).map((_, r) => <line key={r} x1={0} y1={130 + r * 130} x2={1080} y2={130 + r * 130} stroke="#5f554c" strokeWidth={3} />)}
      {/* niche */}
      <path d="M360,1100 v-480 a180,180 0 0 1 360,0 v480Z" fill="#2a2140" {...ink} strokeWidth={6} />
      <path d="M390,1100 v-470 a150,150 0 0 1 300,0 v470Z" fill="#3a2d4a" />
      <circle cx={540} cy={820} r={300} fill="url(#ksCandle)" opacity={0.35 * fl} />
      <path d="M540,960 L540,700 M470,770 L610,770" stroke="#c9a15a" strokeWidth={18} strokeLinecap="round" />
      <path d="M540,960 L540,700 M470,770 L610,770" stroke={C.ink} strokeWidth={26} strokeLinecap="round" opacity={0} />
      {/* altar */}
      <rect x={300} y={1160} width={480} height={40} fill="#5a3a2a" {...ink} strokeWidth={5} />
      <path d="M300,1160 h480 v300 h-480Z" fill="#e9dcb8" {...ink} strokeWidth={5} />
      <rect x={300} y={1400} width={480} height={60} fill="#c9bb94" opacity={0.6} />
      <path d="M330,1300 q105,-40 210,0 t210,0" stroke="#b3221a" strokeWidth={6} fill="none" />
      {candles
        ? [380, 700].map((cx, i) => {
            const f2 = 1 + 0.25 * Math.sin(frame / 2.3 + i * 2) + 0.1 * random(`kp${i}${Math.floor(frame / 3)}`);
            return (
              <g key={cx}>
                <circle cx={cx} cy={1060} r={230} fill="url(#ksCandle)" opacity={0.4} />
                <rect x={cx - 24} y={1150} width={48} height={12} rx={3} fill={C.amber} {...ink} strokeWidth={3} />
                <rect x={cx - 13} y={1060} width={26} height={90} fill="#f3e9c8" {...ink} strokeWidth={3.5} />
                <path d={`M${cx - 12},1062 q12,${-36 * f2} 12,${-56 * f2} q0,${20 * f2} 12,${56 * f2}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
                <circle cx={cx} cy={1062 - 24 * f2} r={6} fill="#fff6e3" />
              </g>
            );
          })
        : null}
      {/* side door with the night */}
      {door ? (
        <g>
          <path d={`M860,${wallTop} v-380 a90,90 0 0 1 180,0 v380Z`} fill="#1c1826" {...ink} strokeWidth={6} />
          <path d={`M875,${wallTop} v-370 a75,75 0 0 1 150,0 v370Z`} fill="#241a16" opacity={0.6} />
          <rect x={845} y={wallTop - 12} width={210} height={14} fill="#5a3a2a" {...ink} />
        </g>
      ) : null}
      {/* tiled floor */}
      <rect x={0} y={wallTop} width={1080} height={26} fill="#3a332e" {...ink} />
      <rect x={0} y={wallTop + 26} width={1080} height={1920 - wallTop - 26} fill="#2a2420" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-40 + c * 130 + (r % 2) * 65} y={wallTop + 50 + r * 95} width={120} height={80} fill={(r + c) % 2 ? "#2f2924" : "#241f1b"} stroke="#1a1512" strokeWidth={3} />
        )),
      )}
    </g>
  );
};

/**
 * The estate house from outside at night: stone arcade of three arches on the ground floor, a wooden upper
 * floor with a band of capiz windows, a tiled roof, torches by the gate. `gateLit` lights the middle arch.
 */
export const HasyendaLabas: React.FC<{ gateLit?: number; moon?: boolean; torches?: boolean }> = ({ gateLit = 1, moon = true, torches = true }) => {
  const base = 1500;
  const x = 60;
  const w = 960;
  const split = 1000;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      <Stars seed="hl" h={500} />
      {moon ? <Moon x={160} y={330} /> : null}
      {/* ground floor: stone with three arches */}
      <rect x={x} y={split} width={w} height={base - split} fill="#4a4440" {...ink} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={x} y1={split + 60 + i * 110} x2={x + w} y2={split + 60 + i * 110} stroke="#3a3531" strokeWidth={3} />)}
      {[220, 540, 860].map((ax, i) => (
        <g key={ax}>
          <path d={`M${ax - 120},${base} v-300 a120,120 0 0 1 240,0 v300Z`} fill={i === 1 ? "#1a1412" : "#241a16"} {...ink} strokeWidth={6} />
          {i === 1 ? <rect x={ax - 100} y={base - 290} width={200} height={290} fill="url(#ksWarm)" opacity={0.7 * gateLit} /> : null}
          {i !== 1 ? <line x1={ax} y1={base - 290} x2={ax} y2={base} stroke={C.ink} strokeWidth={5} /> : null}
        </g>
      ))}
      {/* upper floor: wood with capiz band */}
      <rect x={x - 24} y={split - 30} width={w + 48} height={30} fill="#3f2a1f" {...ink} />
      <rect x={x - 16} y={620} width={w + 32} height={split - 650} fill="#5a3a2a" {...ink} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => {
        const px = x + 10 + i * 94;
        return (
          <g key={i}>
            <rect x={px} y={690} width={78} height={220} fill={i === 3 || i === 7 ? "#f0d9a0" : "#d9cfb3"} opacity={i === 3 || i === 7 ? 0.9 : 0.35} {...ink} strokeWidth={4} />
            {[1, 2, 3].map((r) => <line key={r} x1={px} y1={690 + r * 55} x2={px + 78} y2={690 + r * 55} stroke={C.ink} strokeWidth={3} />)}
            <line x1={px + 39} y1={690} x2={px + 39} y2={910} stroke={C.ink} strokeWidth={3} />
            {i === 3 || i === 7 ? <rect x={px - 30} y={660} width={138} height={280} fill="url(#ksWarm)" opacity={0.45} /> : null}
          </g>
        );
      })}
      {/* roof */}
      <path d={`M${x - 60},620 L${x + 80},470 L${x + w - 80},470 L${x + w + 60},620Z`} fill="#6b3a2c" {...ink} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={x - 30 + i * 14} y1={595 - i * 30} x2={x + w + 30 - i * 14} y2={595 - i * 30} stroke="#4f2a20" strokeWidth={4} opacity={0.8} />)}
      {/* ground */}
      <rect x={0} y={base} width={1080} height={36} fill="#3b3130" {...ink} />
      <rect x={0} y={base + 36} width={1080} height={1920 - base - 36} fill="#1c1719" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-40 + c * 130 + (r % 2) * 65} y={base + 60 + r * 62} width={110} height={44} rx={14} fill="#24201f" opacity={0.9} />
        )),
      )}
      {torches ? <TorchPole x={380} h={360} seed="hll" /> : null}
      {torches ? <TorchPole x={700} h={360} seed="hlr" /> : null}
    </g>
  );
};
