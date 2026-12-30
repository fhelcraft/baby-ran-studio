import React from "react";
import { random, useCurrentFrame } from "remotion";
import { type Look, STAND, Stick } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { PF } from "./Pinoy";

/**
 * 1890s Manila for the history / true-story shorts. Same dark flat ink style as the rest of the engine.
 * Sets: `LumangMaynila` (night street of bahay na bato), `Simbahan` (stone church facade), `SilidLihim`
 * (candle-lit secret room with the Katipunan flag and a wooden chest). Props: `Kalesa`, `Papel`, `Lampara`.
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

export const KasaysayanDefs: React.FC = () => (
  <defs>
    <linearGradient id="ksSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0a0a14" />
      <stop offset="0.6" stopColor="#1c1826" />
      <stop offset="1" stopColor="#3a2626" />
    </linearGradient>
    <radialGradient id="ksWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.6} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="ksCandle">
      <stop offset="0" stopColor="#ffb347" stopOpacity={0.7} />
      <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** One bahay na bato: stone ground floor, wooden upper floor with a band of capiz windows, tiled roof. */
const BahayNaBato: React.FC<{ x: number; w: number; h: number; base: number; lit?: number[]; seed: string }> = ({ x, w, h, base, lit = [], seed }) => {
  const split = base - h * 0.5;
  const panes = Math.max(3, Math.floor((w - 40) / 70));
  return (
    <g>
      <rect x={x} y={split} width={w} height={base - split} fill="#4a4440" {...ink} />
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={i} x1={x} y1={split + 40 + i * 60} x2={x + w} y2={split + 40 + i * 60} stroke="#3a3531" strokeWidth={3} />
      ))}
      {/* ground floor door + barred window */}
      <path d={`M${x + w * 0.5 - 50},${base} v-150 a50,50 0 0 1 100,0 v150Z`} fill="#241a16" {...ink} />
      <rect x={x + 24} y={split + 60} width={70} height={90} fill="#1a1412" {...ink} />
      {[0, 1, 2].map((i) => <line key={i} x1={x + 40 + i * 20} y1={split + 60} x2={x + 40 + i * 20} y2={split + 150} stroke={C.ink} strokeWidth={4} />)}
      {/* upper floor overhangs (volada) */}
      <rect x={x - 18} y={base - h} width={w + 36} height={h * 0.5 - 30} fill="#5a3a2a" {...ink} />
      <rect x={x - 26} y={split - 44} width={w + 52} height={24} fill="#3f2a1f" {...ink} />
      {/* capiz window band */}
      {Array.from({ length: panes }).map((_, i) => {
        const px = x + 20 + i * ((w - 40) / panes);
        const pw = (w - 40) / panes - 10;
        const on = lit.includes(i);
        return (
          <g key={i}>
            <rect x={px} y={base - h + 50} width={pw} height={h * 0.5 - 140} fill={on ? "#f0d9a0" : "#d9cfb3"} opacity={on ? 0.95 : 0.35} {...ink} strokeWidth={4} />
            {[1, 2, 3].map((r) => <line key={`r${r}`} x1={px} y1={base - h + 50 + r * ((h * 0.5 - 140) / 4)} x2={px + pw} y2={base - h + 50 + r * ((h * 0.5 - 140) / 4)} stroke={C.ink} strokeWidth={3} />)}
            {[1, 2].map((c) => <line key={`c${c}`} x1={px + c * (pw / 3)} y1={base - h + 50} x2={px + c * (pw / 3)} y2={base - h + 50 + h * 0.5 - 140} stroke={C.ink} strokeWidth={3} />)}
            {on ? <rect x={px - 30} y={base - h + 20} width={pw + 60} height={h * 0.5 - 80} fill="url(#ksWarm)" opacity={0.5} /> : null}
          </g>
        );
      })}
      {/* roof */}
      <path d={`M${x - 40},${base - h} L${x + 60},${base - h - 110} L${x + w - 60},${base - h - 110} L${x + w + 40},${base - h}Z`} fill="#6b3a2c" {...ink} />
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={i} x1={x - 10 + i * 10} y1={base - h - 25 - i * 22} x2={x + w + 10 - i * 10} y2={base - h - 25 - i * 22} stroke="#4f2a20" strokeWidth={4} opacity={0.8 - random(`${seed}r${i}`) * 0.2} />
      ))}
    </g>
  );
};

/**
 * Night street of 1890s Manila: moon, a row of bahay na bato, one gas lamp post, cobblestones.
 * `lit`: which windows glow. `lamp`: 0..1 strength of the lamp pool. `moon`: show the moon.
 */
export const LumangMaynila: React.FC<{ lamp?: number; moon?: boolean; lit?: boolean }> = ({ lamp = 1, moon = true, lit = true }) => {
  const frame = useCurrentFrame();
  const base = 1500;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={random(`ksx${i}`) * 1080} cy={random(`ksy${i}`) * 800} r={1.5 + random(`ksr${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
      {moon ? (
        <g>
          <circle cx={860} cy={400} r={200} fill="#fff1c4" opacity={0.06} />
          <circle cx={860} cy={400} r={72} fill="#f3e9c8" {...ink} strokeWidth={5} />
          <circle cx={835} cy={380} r={12} fill="#dcd2b1" />
          <circle cx={880} cy={425} r={8} fill="#dcd2b1" />
        </g>
      ) : null}
      <BahayNaBato x={-60} w={360} h={560} base={base} lit={lit ? [1] : []} seed="b1" />
      <BahayNaBato x={340} w={400} h={620} base={base} lit={lit ? [2] : []} seed="b2" />
      <BahayNaBato x={780} w={380} h={580} base={base} lit={lit ? [0] : []} seed="b3" />
      {/* gas lamp post */}
      <rect x={918} y={980} width={18} height={base - 980} fill="#241a16" {...ink} />
      <rect x={896} y={900} width={62} height={90} rx={6} fill="#1a1412" {...ink} />
      <rect x={906} y={912} width={42} height={66} fill="#ffe3a0" opacity={0.85 * lamp} />
      <path d="M896,900 L927,860 L958,900Z" fill="#241a16" {...ink} />
      <circle cx={927} cy={950} r={360} fill="url(#ksWarm)" opacity={0.55 * lamp} />
      {/* road */}
      <rect x={0} y={base} width={1080} height={36} fill="#3b3130" {...ink} />
      <rect x={0} y={base + 36} width={1080} height={1920 - base - 36} fill="#1c1719" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-40 + c * 130 + (r % 2) * 65} y={base + 60 + r * 62} width={110} height={44} rx={14} fill="#24201f" opacity={0.9} />
        )),
      )}
    </g>
  );
};

/** Stone church facade (Binondo). `bell` = swing angle in degrees of the bell in the tower. */
export const Simbahan: React.FC<{ bell?: number; glow?: number }> = ({ bell = 0, glow = 1 }) => {
  const frame = useCurrentFrame();
  const base = 1500;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={random(`cx${i}`) * 1080} cy={random(`cy${i}`) * 500} r={1.5 + random(`cr${i}`) * 2} fill="#fffbe8" opacity={0.25 + 0.35 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {/* bell tower */}
      <rect x={90} y={520} width={220} height={base - 520} fill="#6e635a" {...ink} strokeWidth={6} />
      <path d="M70,520 L200,380 L330,520Z" fill="#5a3f33" {...ink} strokeWidth={6} />
      <line x1={200} y1={380} x2={200} y2={300} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <line x1={170} y1={325} x2={230} y2={325} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <path d="M140,760 v-120 a60,60 0 0 1 120,0 v120Z" fill="#1a1412" {...ink} />
      <g transform={`translate(200,650) rotate(${bell})`}>
        <path d="M-34,70 Q-40,0 0,-30 Q40,0 34,70Z" fill={C.amber} {...ink} />
        <circle cx={0} cy={78} r={10} fill={C.ink} />
      </g>
      {[0, 1, 2].map((i) => <line key={i} x1={110} y1={900 + i * 180} x2={290} y2={900 + i * 180} stroke="#5a504a" strokeWidth={5} />)}
      {/* main body */}
      <rect x={300} y={720} width={620} height={base - 720} fill="#6e635a" {...ink} strokeWidth={6} />
      <path d="M280,720 L610,540 L940,720Z" fill="#7a6e63" {...ink} strokeWidth={6} />
      <line x1={610} y1={540} x2={610} y2={470} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <line x1={580} y1={495} x2={640} y2={495} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={300} y1={820 + i * 160} x2={920} y2={820 + i * 160} stroke="#5a504a" strokeWidth={5} />)}
      {/* rose window + side windows */}
      <circle cx={610} cy={830} r={70} fill="#2a2140" {...ink} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={610} y1={830} x2={610 + Math.cos((i / 8) * Math.PI * 2) * 70} y2={830 + Math.sin((i / 8) * Math.PI * 2) * 70} stroke={C.ink} strokeWidth={4} />)}
      {[420, 800].map((x) => <path key={x} d={`M${x - 40},1120 v-110 a40,40 0 0 1 80,0 v110Z`} fill="#2a2140" {...ink} />)}
      {/* main door */}
      <path d={`M490,${base} v-220 a120,120 0 0 1 240,0 v220Z`} fill="#3a2418" {...ink} strokeWidth={7} />
      <path d={`M510,${base} v-210 a100,100 0 0 1 200,0 v210Z`} fill="#241a16" />
      <rect x={520} y={base - 300} width={180} height={300} fill="url(#ksWarm)" opacity={0.7 * glow} />
      <line x1={610} y1={base - 290} x2={610} y2={base} stroke={C.ink} strokeWidth={5} />
      {/* steps + plaza */}
      <rect x={440} y={base} width={340} height={28} fill="#55504a" {...ink} />
      <rect x={400} y={base + 28} width={420} height={28} fill="#4a4540" {...ink} />
      <rect x={0} y={base + 56} width={1080} height={1920 - base - 56} fill="#1c1719" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-40 + c * 130 + (r % 2) * 65} y={base + 80 + r * 62} width={110} height={44} rx={14} fill="#24201f" opacity={0.9} />
        )),
      )}
    </g>
  );
};

/** The Katipunan flag: red field, three white K's. Drawn at (x, y) with width w. */
export const BandilaKKK: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.55;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#b3221a" {...ink} strokeWidth={6} />
      <text x={x + w / 2} y={y + h * 0.72} textAnchor="middle" fontFamily={FONT.title} fontSize={h * 0.62} fill="#fff6e3" letterSpacing={w * 0.06}>KKK</text>
    </g>
  );
};

/** Wooden chest (baul). `lid` 0..1 open; `papers` shows documents inside. Drawn with its base at (x, floor). */
export const Baul: React.FC<{ x: number; floor: number; lid?: number; papers?: boolean; scale?: number }> = ({ x, floor, lid = 0, papers = true, scale = 1 }) => (
  <g transform={`translate(${x},${floor}) scale(${scale})`}>
    <rect x={-150} y={-170} width={300} height={170} rx={10} fill="#5a3a2a" {...ink} strokeWidth={6} />
    <rect x={-150} y={-110} width={300} height={14} fill="#3f2a1f" />
    <rect x={-150} y={-50} width={300} height={14} fill="#3f2a1f" />
    {papers && lid > 0.2 ? (
      <g opacity={Math.min(1, (lid - 0.2) / 0.4)}>
        <rect x={-120} y={-200} width={110} height={70} fill={C.paper} {...ink} strokeWidth={3.5} transform="rotate(-6 -65 -165)" />
        <rect x={-20} y={-205} width={120} height={70} fill="#efe3bd" {...ink} strokeWidth={3.5} transform="rotate(5 40 -170)" />
        <rect x={-80} y={-215} width={130} height={60} fill={C.paper} {...ink} strokeWidth={3.5} />
      </g>
    ) : null}
    <g transform={`translate(0,-170) rotate(${-lid * 105})`}>
      <path d="M-150,0 L-150,-30 Q-150,-70 -110,-70 L110,-70 Q150,-70 150,-30 L150,0Z" fill="#6b4a33" {...ink} strokeWidth={6} />
      <rect x={-20} y={-24} width={40} height={24} rx={5} fill={C.amber} {...ink} strokeWidth={3.5} />
    </g>
  </g>
);

/**
 * Secret candle-lit room: plank wall, the Katipunan flag, a table with candles, and a baul on the left.
 * `lid` opens the chest; `flag` shows the KKK flag; `candles` number of candles on the table.
 */
export const SilidLihim: React.FC<{ lid?: number; flag?: boolean; candles?: number; table?: boolean; baul?: boolean }> = ({ lid = 0, flag = true, candles = 3, table = true, baul = true }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#2a1d1a" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={i * 120 + 30} y1={0} x2={i * 120 + 30} y2={FLOOR - 160} stroke="#221613" strokeWidth={6} />
      ))}
      <rect x={0} y={FLOOR - 160} width={1080} height={26} fill="#1c1210" {...ink} />
      <rect x={0} y={FLOOR - 134} width={1080} height={1920 - FLOOR + 134} fill="#17100c" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={FLOOR - 100 + i * 90} x2={1080} y2={FLOOR - 100 + i * 90} stroke="#0f0a07" strokeWidth={5} />
      ))}
      {flag ? <BandilaKKK x={330} y={520} w={420} /> : null}
      {table ? (
        <g>
          <rect x={620} y={1300} width={380} height={30} fill="#5a3a2a" {...ink} />
          <rect x={650} y={1330} width={24} height={FLOOR - 1330} fill="#4a3324" {...ink} />
          <rect x={946} y={1330} width={24} height={FLOOR - 1330} fill="#4a3324" {...ink} />
          {Array.from({ length: candles }).map((_, i) => {
            const cx = 700 + i * 110;
            const fl = 1 + 0.25 * Math.sin(frame / 2.3 + i * 2) + 0.1 * random(`fl${i}${Math.floor(frame / 3)}`);
            return (
              <g key={i}>
                <circle cx={cx} cy={1200} r={260} fill="url(#ksCandle)" opacity={0.45 + 0.1 * fl} />
                <rect x={cx - 14} y={1230} width={28} height={70} fill="#f3e9c8" {...ink} strokeWidth={3.5} />
                <path d={`M${cx - 12},1232 q12,${-36 * fl} 12,${-56 * fl} q0,${20 * fl} 12,${56 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
                <circle cx={cx} cy={1232 - 24 * fl} r={6} fill="#fff6e3" />
              </g>
            );
          })}
        </g>
      ) : null}
      {baul ? <Baul x={230} floor={FLOOR} lid={lid} /> : null}
    </g>
  );
};

/** Hand prop: a document sheet (hand at the sheet's top centre). */
export const Papel: React.FC<{ tilt?: number }> = ({ tilt = -10 }) => (
  <g transform={`rotate(${tilt})`}>
    <rect x={-52} y={-10} width={104} height={136} fill={C.paper} {...ink} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-34} y1={22 + i * 26} x2={i === 3 ? 6 : 34} y2={22 + i * 26} stroke={C.ink} strokeWidth={4} />)}
    <circle cx={22} cy={104} r={11} fill="#b3221a" />
  </g>
);

/** Hand prop: an oil lantern hanging from the hand. */
export const Lampara: React.FC = () => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.15 * Math.sin(frame / 2);
  return (
    <g>
      <path d="M0,0 q0,20 0,30" stroke={C.ink} strokeWidth={5} fill="none" />
      <circle cx={0} cy={110} r={220} fill="url(#ksWarm)" opacity={0.6 * fl} />
      <rect x={-34} y={30} width={68} height={16} rx={4} fill="#2a2a2a" {...ink} strokeWidth={3.5} />
      <rect x={-28} y={46} width={56} height={90} rx={8} fill="#ffe3a0" {...ink} strokeWidth={4} />
      <rect x={-34} y={136} width={68} height={16} rx={4} fill="#2a2a2a" {...ink} strokeWidth={3.5} />
      <path d={`M-10,120 q10,${-40 * fl} 10,${-50 * fl} q0,${15 * fl} 10,${50 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
    </g>
  );
};

/**
 * Horse-drawn kalesa, drawn with the horse's hooves at (x, floor), facing +x (flip with `facing`).
 * `phase` advances the trot (0..1 per stride) and the wheel spin; `moving` = 0 stands still.
 * `passenger` sits under the canopy; `cochero` drives.
 */
export const Kalesa: React.FC<{ x: number; floor: number; phase?: number; moving?: number; facing?: 1 | -1; scale?: number; passenger?: Look; cochero?: Look; lantern?: boolean }> = ({
  x, floor, phase = 0, moving = 1, facing = 1, scale = 1, passenger, cochero, lantern = true,
}) => {
  const frame = useCurrentFrame();
  const t = phase * Math.PI * 2;
  const leg = (off: number, bx: number) => {
    const a = Math.sin(t + off) * 0.55 * moving;
    const kx = bx + Math.sin(a) * 70;
    const ky = -150 + Math.cos(a) * 70;
    const fx = kx + Math.sin(a * 0.6) * 60;
    return <path d={`M${bx},-200 L${kx},${ky} L${fx},${Math.max(-8, ky + 75 - Math.max(0, Math.sin(t + off)) * 30 * moving)}`} stroke="#3a2418" strokeWidth={22} strokeLinecap="round" fill="none" />;
  };
  const bob = Math.sin(t * 2) * 6 * moving;
  const wheelSpin = (phase * 360 * 1.6 * moving) % 360;
  return (
    <g transform={`translate(${x},${floor}) scale(${facing * scale},${scale})`}>
      <ellipse cx={-80} cy={-6} rx={480} ry={22} fill="#000" opacity={0.4} />
      {/* horse */}
      <g transform={`translate(0,${bob})`}>
        {leg(Math.PI, 90)}
        {leg(0, 300)}
        <ellipse cx={200} cy={-250} rx={170} ry={78} fill="#4a2e1e" {...ink} strokeWidth={6} />
        {leg(Math.PI * 0.5 + Math.PI, 130)}
        {leg(Math.PI * 0.5, 330)}
        <path d="M330,-290 L410,-430 Q420,-460 460,-460 L500,-420 L480,-380 L430,-392 L380,-300Z" fill="#4a2e1e" {...ink} strokeWidth={6} />
        <path d="M400,-440 L440,-470 L452,-440Z" fill="#4a2e1e" {...ink} strokeWidth={4} />
        <circle cx={462} cy={-425} r={6} fill={C.ink} />
        <path d="M60,-270 Q-30,-280 -10,-200" stroke="#2a1a10" strokeWidth={16} strokeLinecap="round" fill="none" />
        <path d="M340,-300 Q380,-380 420,-420" stroke="#2a1a10" strokeWidth={14} strokeLinecap="round" fill="none" />
        {/* reins + shafts */}
        <path d="M470,-400 Q200,-360 -120,-330" stroke={C.ink} strokeWidth={4} fill="none" />
        <line x1={-180} y1={-240} x2={330} y2={-280} stroke="#3f2a1f" strokeWidth={10} />
      </g>
      {/* carriage */}
      <g transform={`translate(0,${bob * 0.5})`}>
        <rect x={-400} y={-330} width={300} height={190} rx={18} fill="#8b2e25" {...ink} strokeWidth={6} />
        <path d="M-430,-330 L-400,-500 L-80,-500 L-100,-330Z" fill="#1f1a18" {...ink} strokeWidth={6} />
        <rect x={-400} y={-500} width={320} height={16} fill="#2a2420" />
        {passenger ? <Stick x={0} floor={0} hip={[-270, -260]} scale={0.62} look={passenger} pose={{ ...STAND, armF: [1.6, 1.2], armB: [1.3, 1.3], lean: 0.08 }} hideLegs lookAt={0.8} /> : null}
        <rect x={-400} y={-250} width={300} height={110} rx={10} fill="#8b2e25" stroke="none" />
        <path d="M-400,-250 L-100,-250" stroke={C.ink} strokeWidth={5} />
        <rect x={-400} y={-330} width={300} height={190} rx={18} fill="none" {...ink} strokeWidth={6} />
        <rect x={-120} y={-360} width={110} height={30} rx={8} fill="#5a3a2a" {...ink} strokeWidth={5} />
        {cochero ? <Stick x={0} floor={0} hip={[-60, -350]} scale={0.6} look={cochero} pose={{ ...STAND, armF: [1.3, 0.9], armB: [1.2, 1.0], lean: 0.15 }} hideLegs lookAt={0.9} /> : null}
        {lantern ? (
          <g>
            <circle cx={-90} cy={-430} r={160} fill="url(#ksWarm)" opacity={0.5 + 0.08 * Math.sin(frame / 3)} />
            <rect x={-104} y={-460} width={28} height={44} rx={5} fill="#ffe3a0" {...ink} strokeWidth={3.5} />
          </g>
        ) : null}
      </g>
      {/* wheel */}
      <g transform={`translate(-250,-120) rotate(${wheelSpin})`}>
        <circle r={120} fill="none" stroke={C.ink} strokeWidth={16} />
        <circle r={104} fill="none" stroke="#c9a15a" strokeWidth={10} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 10) * Math.PI * 2) * 104} y2={Math.sin((i / 10) * Math.PI * 2) * 104} stroke="#c9a15a" strokeWidth={7} />)}
        <circle r={16} fill={C.ink} />
      </g>
    </g>
  );
};
