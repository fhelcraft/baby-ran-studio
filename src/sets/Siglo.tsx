import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PinoyDefs } from "./Pinoy";

/**
 * Sets for "Isang Daang Taon" (dt), a reflection on being forgotten in a hundred years: an old Filipino cemetery
 * with a nitso wall, Manila in 2126, the dream house with someone else's name on the gate, a stage seen from the
 * seats and the seats seen from the stage, a hill at dawn, and four inserts (the hourglass, the cassette player,
 * the photo album, a firefly in cupped hands). Same flat ink style as `Pinoy.tsx`; anchors in `SG`.
 * New file: nothing in the shared sets changes.
 */
export const SG = {
  floor: 1660,
  stage: 1500, // performer's floor on the Entablado
  hill: 1600, // BIDA's floor on the dawn hill
  gate: { x: 610, w: 400, top: 1250 }, // BahayPangarap gate; the nameplate hangs at its centre
  window: { x: 520, y: 640, w: 420, h: 300 }, // BahayPangarap upstairs window (inside drawn in a 420 x 300 box)
  glass: { cx: 540, top: 620, mid: 1000, bottom: 1380, w: 300 }, // hourglass
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const TEAL = "#6fe3d6";

export const SigloDefs: React.FC = () => (
  <defs>
    <linearGradient id="sgSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0b0d1a" />
      <stop offset="0.6" stopColor="#1c1d33" />
      <stop offset="1" stopColor="#3a2a3c" />
    </linearGradient>
    <linearGradient id="sgFuture" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#060d17" />
      <stop offset="0.55" stopColor="#0f2230" />
      <stop offset="1" stopColor="#1d3a44" />
    </linearGradient>
    <linearGradient id="sgDawn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1a1d3a" />
      <stop offset="0.45" stopColor="#5a3d5c" />
      <stop offset="0.75" stopColor="#d0714a" />
      <stop offset="1" stopColor="#f2b35a" />
    </linearGradient>
    <radialGradient id="sgMoon">
      <stop offset="0" stopColor="#f2ecd0" stopOpacity={0.5} />
      <stop offset="1" stopColor="#f2ecd0" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="sgCandle">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.75} />
      <stop offset="0.45" stopColor="#ffb860" stopOpacity={0.22} />
      <stop offset="1" stopColor="#ffb860" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="sgTeal">
      <stop offset="0" stopColor={TEAL} stopOpacity={0.45} />
      <stop offset="1" stopColor={TEAL} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="sgSun">
      <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.9} />
      <stop offset="0.35" stopColor="#ffc070" stopOpacity={0.35} />
      <stop offset="1" stopColor="#ffc070" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="sgFly">
      <stop offset="0" stopColor="#f4ffb0" stopOpacity={1} />
      <stop offset="0.3" stopColor="#d8ff70" stopOpacity={0.45} />
      <stop offset="1" stopColor="#d8ff70" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="sgSpot" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3cf" stopOpacity={0.55} />
      <stop offset="1" stopColor="#fff3cf" stopOpacity={0.08} />
    </linearGradient>
    <linearGradient id="sgWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4a3424" />
      <stop offset="1" stopColor="#2a1c13" />
    </linearGradient>
  </defs>
);

/** Twinkling stars in the top `h` px. */
const Stars: React.FC<{ n?: number; h?: number; seed: string }> = ({ n = 46, h = 800, seed }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * h} r={1.4 + random(`${seed}r${i}`) * 2.2} fill="#fffbe8" opacity={0.2 + 0.45 * Math.abs(Math.sin(frame / 23 + i * 1.7))} />
      ))}
    </g>
  );
};

/** A small votive candle with a flickering flame and its warm pool. (x, y) = base centre. */
export const Kandela: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => {
  const frame = useCurrentFrame();
  const fl = 0.85 + 0.15 * Math.sin(frame / 3 + x);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {lit > 0 ? <circle cx={0} cy={-40} r={150} fill="url(#sgCandle)" opacity={lit * fl} /> : null}
      <rect x={-12} y={-34} width={24} height={34} rx={3} fill="#e9e2c8" {...ink} strokeWidth={3} />
      {lit > 0 ? <path d={`M0,${-38 - 22 * fl} Q9,-44 0,-36 Q-9,-44 0,${-38 - 22 * fl}Z`} fill="#ffd36a" stroke="#ff9a3a" strokeWidth={2} opacity={lit} /> : null}
    </g>
  );
};

/**
 * A headstone. (x, floor) = base centre. `name` fades away with `erode` 0..1 (moss creeps up as it does).
 * `photo` puts an oval portrait of the host above the name; `cross` draws a concrete cross instead of a slab.
 */
export const Lapida: React.FC<{ x: number; floor: number; w?: number; h?: number; name?: string; years?: string; erode?: number; photo?: boolean; cross?: boolean; tone?: string }> = ({
  x, floor, w = 170, h = 230, name, years, erode = 0, photo, cross, tone = "#77756d",
}) => {
  if (cross) {
    return (
      <g>
        <rect x={x - 18} y={floor - h} width={36} height={h} fill={tone} {...ink} />
        <rect x={x - w / 3} y={floor - h + 50} width={(w * 2) / 3} height={34} fill={tone} {...ink} />
        <rect x={x - w / 2} y={floor - 30} width={w} height={30} fill="#5d5b55" {...ink} />
      </g>
    );
  }
  const top = floor - h;
  const fs = Math.min(34, (w * 0.8) / Math.max(4, (name ?? "").length) * 1.6);
  return (
    <g>
      <path d={`M${x - w / 2},${floor} L${x - w / 2},${top + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${top + w / 2} L${x + w / 2},${floor}Z`} fill={tone} {...ink} strokeWidth={5} />
      <path d={`M${x + w / 2 - 22},${floor} L${x + w / 2 - 22},${top + w / 2} A${w / 2 - 22},${w / 2 - 22} 0 0 0 ${x + w / 2 - 50},${top + 34}`} fill="none" stroke="#5f5d57" strokeWidth={10} opacity={0.7} />
      {photo ? (
        <g>
          <ellipse cx={x} cy={top + w * 0.5} rx={w * 0.24} ry={w * 0.3} fill="#d9c9a0" stroke="#b08a3a" strokeWidth={6} />
          <g opacity={1 - erode * 0.92}>
            <ellipse cx={x} cy={top + w * 0.5 + w * 0.26} rx={w * 0.2} ry={w * 0.08} fill="#ece8d3" />
            <circle cx={x} cy={top + w * 0.46} r={w * 0.13} fill="#ece8d3" stroke={C.ink} strokeWidth={3} />
            <rect x={x - w * 0.135} y={top + w * 0.37} width={w * 0.27} height={w * 0.05} fill="#d23a2e" />
            <circle cx={x - w * 0.045} cy={top + w * 0.47} r={2.6} fill={C.ink} />
            <circle cx={x + w * 0.045} cy={top + w * 0.47} r={2.6} fill={C.ink} />
          </g>
          {erode > 0 ? <ellipse cx={x} cy={top + w * 0.5} rx={w * 0.24} ry={w * 0.3} fill="#a89a78" opacity={erode * 0.55} /> : null}
        </g>
      ) : null}
      {name ? (
        <g opacity={1 - erode}>
          <text x={x} y={top + (photo ? w * 0.98 : w * 0.62)} textAnchor="middle" fontFamily={FONT.title} fontSize={fs} fill="#2e2c28" letterSpacing={2}>{name}</text>
          {years ? <text x={x} y={top + (photo ? w * 0.98 : w * 0.62) + fs * 0.95} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={fs * 0.6} fill="#2e2c28">{years}</text> : null}
        </g>
      ) : (
        [0, 1].map((k) => <line key={k} x1={x - w * 0.28} y1={top + w * 0.62 + k * 26} x2={x + w * 0.28} y2={top + w * 0.62 + k * 26} stroke="#5f5d57" strokeWidth={6} opacity={0.8} />)
      )}
      {/* moss from the base */}
      <path d={`M${x - w / 2 + 3},${floor} Q${x - w / 4},${floor - 30 - 90 * erode} ${x},${floor - 14 - 40 * erode} Q${x + w / 4},${floor - 40 - 70 * erode} ${x + w / 2 - 3},${floor}Z`} fill="#4f5a3a" opacity={0.85} />
      <ellipse cx={x} cy={floor + 4} rx={w * 0.62} ry={12} fill="#141210" opacity={0.6} />
    </g>
  );
};

// ---------- 1. the cemetery at midnight ----------
/**
 * An old Filipino cemetery: a nitso wall (stacked apartment tombs) under the moon, a balete at the left with
 * hanging roots, a gravel path, mist low on the ground, a few candles on the cells. `children` stand on SG.floor;
 * `front` draws after the mist (foreground headstones). `cells` lists nitso cells [col, row] that carry a candle.
 */
export const Sementeryo: React.FC<{ children?: React.ReactNode; front?: React.ReactNode; mist?: number; moonX?: number }> = ({ children, front, mist = 0.6, moonX = 820 }) => {
  const frame = useCurrentFrame();
  const wallTop = 900;
  const wallBottom = 1330;
  const cols = 8;
  const rows = 4;
  const cw = 1000 / cols;
  const ch = (wallBottom - wallTop - 40) / rows;
  const lit = new Set(["1-2", "4-1", "6-3", "2-0", "5-2"]);
  return (
    <g>
      <PinoyDefs />
      <SigloDefs />
      <rect width={1080} height={1920} fill="url(#sgSky)" />
      <Stars seed="sgc" h={820} />
      <circle cx={moonX} cy={340} r={300} fill="url(#sgMoon)" />
      <circle cx={moonX} cy={340} r={72} fill="#efe8c8" {...ink} strokeWidth={4} />
      <circle cx={moonX - 22} cy={322} r={14} fill="#d9d1ae" />
      <circle cx={moonX + 20} cy={360} r={9} fill="#d9d1ae" />
      {/* far cypress silhouettes */}
      {[140, 360, 610, 960].map((x, i) => <path key={i} d={`M${x},${wallTop + 10} Q${x - 34},${wallTop - 120} ${x},${wallTop - 230 - (i % 2) * 60} Q${x + 34},${wallTop - 120} ${x},${wallTop + 10}Z`} fill="#141826" />)}
      {/* the nitso wall */}
      <rect x={40} y={wallTop} width={1000} height={wallBottom - wallTop} fill="#5e5c57" {...ink} strokeWidth={6} />
      <rect x={30} y={wallTop - 26} width={1020} height={30} fill="#6d6b65" {...ink} strokeWidth={5} />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const x = 40 + c * cw + 10;
          const y = wallTop + 20 + r * ch;
          const key = `${c}-${r}`;
          const old = random(`sgn${key}`);
          return (
            <g key={key}>
              <rect x={x} y={y} width={cw - 20} height={ch - 14} fill={old > 0.6 ? "#7b7870" : "#6c6a63"} stroke="#3e3c38" strokeWidth={4} />
              <rect x={x + 18} y={y + 16} width={cw - 56} height={ch * 0.34} fill="#4e4c47" opacity={old > 0.25 ? 0.8 : 0.3} />
              {old > 0.4 ? [0, 1].map((k) => <line key={k} x1={x + 26} y1={y + 30 + k * 14} x2={x + cw - 46} y2={y + 30 + k * 14} stroke="#8a877e" strokeWidth={3} opacity={0.6} />) : null}
              {old > 0.7 ? <path d={`M${x + 6},${y + ch - 16} q20,-26 40,-8 q20,-30 44,0`} fill="#4b5537" /> : null}
              {lit.has(key) ? <Kandela x={x + cw / 2 - 10} y={y + ch - 16} s={0.75} /> : null}
            </g>
          );
        }),
      )}
      {/* balete at the left */}
      <path d="M-40,1360 C40,1200 10,980 70,760 C90,660 40,560 -40,520 L-40,1360Z" fill="#14120f" {...ink} strokeWidth={5} />
      <path d="M-40,560 C80,470 260,460 380,520 C300,500 180,520 70,600Z" fill="#14120f" />
      <ellipse cx={150} cy={470} rx={260} ry={110} fill="#101417" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 40 + i * 36;
        const sway = Math.sin(frame / 28 + i) * 6;
        return <path key={i} d={`M${x},${500 + (i % 3) * 20} q${sway},180 ${sway * 1.6},${320 + (i % 4) * 70}`} stroke="#14120f" strokeWidth={4} fill="none" />;
      })}
      {/* ground and path */}
      <rect x={0} y={wallBottom} width={1080} height={1920 - wallBottom} fill="#2a2823" />
      <line x1={0} y1={wallBottom} x2={1080} y2={wallBottom} {...ink} strokeWidth={5} />
      <path d={`M420,${wallBottom} L660,${wallBottom} L900,1920 L180,1920Z`} fill="#3a3730" />
      {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={220 + random(`sgp${i}`) * 640} cy={wallBottom + 40 + random(`sgq${i}`) * 560} rx={6 + random(`sgr${i}`) * 8} ry={3} fill="#4a463d" />)}
      {Array.from({ length: 16 }).map((_, i) => <path key={`g${i}`} d={`M${random(`sgg${i}`) * 1080},${1400 + random(`sgh${i}`) * 500} l-6,-22 l6,10 l6,-18 l4,24`} stroke="#3e4a30" strokeWidth={4} fill="none" />)}
      {children}
      {/* mist */}
      {[0, 1, 2].map((k) => (
        <ellipse key={k} cx={((frame * (0.6 + k * 0.3) + k * 400) % 1600) - 260} cy={1560 + k * 50} rx={520} ry={70} fill="#c9d0de" opacity={0.07 * mist} />
      ))}
      <rect x={0} y={1500} width={1080} height={420} fill="#c9d0de" opacity={0.04 * mist} />
      {front}
    </g>
  );
};

// ---------- 2. Manila, 2126 ----------
/**
 * The same city a hundred years on: slim towers with light strips, a sky rail with a pod gliding along it, a
 * hologram board showing `year`, planters with round trees, a lit kerb. `children` walk on SG.floor; `wall`
 * draws the memorial wall of names at the right (used in the close framing). `holo` 0..1 brings the board up.
 */
export const Lungsod2126: React.FC<{ children?: React.ReactNode; year?: string; holo?: number; podAt?: number; wall?: React.ReactNode }> = ({ children, year = "2126", holo = 1, podAt = 0, wall }) => {
  const frame = useCurrentFrame();
  const podX = -500 + ((frame - podAt) * 14) % 2200;
  return (
    <g>
      <SigloDefs />
      <rect width={1080} height={1920} fill="url(#sgFuture)" />
      <Stars seed="sgf" n={30} h={600} />
      {/* far towers */}
      {[[-20, 240, 520], [200, 160, 380], [330, 200, 600], [560, 150, 300], [700, 220, 460], [900, 200, 340]].map(([x, w, top], i) => (
        <g key={i}>
          <path d={`M${x},1500 L${x},${top + 40} Q${x + w / 2},${top - 40} ${x + w},${top + 40} L${x + w},1500Z`} fill="#0d1a26" />
          {Array.from({ length: 14 }).map((_, k) => (
            <rect key={k} x={x + 20 + (k % 4) * ((w - 40) / 4)} y={top + 90 + Math.floor(k / 4) * 70 + (i % 2) * 30} width={12} height={20} fill={random(`sgw${i}${k}`) > 0.55 ? "#cfe7e3" : "#24384a"} opacity={0.55} />
          ))}
        </g>
      ))}
      {/* near towers with light strips */}
      <path d="M-20,1500 L-20,560 L180,500 L240,540 L240,1500Z" fill="#162636" {...ink} strokeWidth={5} />
      {[40, 110, 180].map((x, i) => <rect key={i} x={x} y={560 + i * 10} width={10} height={900 - i * 10} fill={TEAL} opacity={0.5 + 0.3 * Math.sin(frame / 15 + i)} />)}
      <path d="M840,1500 L840,620 Q960,520 1100,620 L1100,1500Z" fill="#1a2a3a" {...ink} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={870} y={680 + i * 80} width={230} height={14} fill="#f2c46a" opacity={0.25 + 0.2 * Math.sin(frame / 20 + i)} />)}
      {/* sky rail and the pod */}
      <rect x={0} y={880} width={1080} height={26} fill="#22374a" {...ink} strokeWidth={4} />
      {[200, 540, 880].map((x) => <rect key={x} x={x - 14} y={906} width={28} height={600} fill="#1b2d3e" {...ink} strokeWidth={4} />)}
      <g transform={`translate(${podX},836)`}>
        <rect x={0} y={0} width={300} height={56} rx={28} fill="#d6e4e6" {...ink} strokeWidth={4} />
        {[30, 90, 150, 210].map((x) => <rect key={x} x={x} y={12} width={44} height={22} rx={6} fill="#f2e3b0" />)}
        <rect x={0} y={40} width={300} height={6} fill={TEAL} />
      </g>
      {/* hologram board */}
      <g opacity={holo * (0.88 + 0.12 * Math.sin(frame / 2.3))}>
        <circle cx={540} cy={560} r={260} fill="url(#sgTeal)" />
        <rect x={330} y={450} width={420} height={210} rx={16} fill="#0b2a30" fillOpacity={0.55} stroke={TEAL} strokeWidth={5} />
        <text x={540} y={600} textAnchor="middle" fontFamily={FONT.title} fontSize={132} fill={TEAL} letterSpacing={8}>{year}</text>
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={336} y1={470 + i * 28} x2={744} y2={470 + i * 28} stroke={TEAL} strokeWidth={2} opacity={0.18} />)}
        <path d="M480,660 L440,760 M600,660 L640,760" stroke={TEAL} strokeWidth={3} opacity={0.35} />
      </g>
      {wall}
      {/* street */}
      <rect x={0} y={1500} width={1080} height={420} fill="#14212b" />
      <rect x={0} y={1496} width={1080} height={10} fill={TEAL} opacity={0.65} />
      <rect x={0} y={SG.floor} width={1080} height={260} fill="#0f1a22" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150 + ((frame * 2) % 150)} y1={1720} x2={i * 150 + 70 + ((frame * 2) % 150)} y2={1720} stroke="#3f6a72" strokeWidth={6} opacity={0.5} />)}
      {/* planters */}
      {[120, 960].map((x) => (
        <g key={x}>
          <rect x={x - 60} y={1420} width={120} height={80} rx={10} fill="#2a3a44" {...ink} strokeWidth={4} />
          <rect x={x - 6} y={1300} width={12} height={130} fill="#2a2018" />
          <circle cx={x} cy={1270} r={78} fill="#2f5a4a" {...ink} strokeWidth={4} />
          <circle cx={x - 26} cy={1250} r={30} fill="#3c6e5a" />
        </g>
      ))}
      {children}
    </g>
  );
};

/** The memorial wall of names for the close framing of Lungsod2126 (right side). `fade` takes BIDA's line away. */
export const PaderNgPangalan: React.FC<{ fade?: number; glitch?: number; y?: number }> = ({ fade = 0, glitch = 0, y = 980 }) => {
  const names = ["A. REYES", "M. CRUZ", "BIDA", "R. SANTOS", "L. GARCIA"];
  return (
    <g transform={`translate(0,${y - 980})`}>
      <rect x={560} y={980} width={420} height={380} fill="#1c2c36" {...ink} strokeWidth={5} />
      <rect x={580} y={1000} width={380} height={56} fill="#0b2a30" stroke={TEAL} strokeWidth={3} />
      <text x={770} y={1040} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={28} fill={TEAL} letterSpacing={4}>MGA NAUNA</text>
      {names.map((n, i) => {
        const me = n === "BIDA";
        const o = me ? 1 - fade : 0.75;
        const dx = me ? glitch * (Math.sin(i * 99 + fade * 40) * 14) : 0;
        return <text key={n} x={600 + dx} y={1100 + i * 52} fontFamily={FONT.mono} fontWeight={700} fontSize={me ? 34 : 30} fill={me ? "#e9fbf8" : "#7fa9a8"} opacity={o}>{n}</text>;
      })}
    </g>
  );
};

// ---------- 3. the dream house ----------
/**
 * A two-storey modern house at night: flat roof, a wide lit window upstairs (`inside` is drawn in a 420 x 300 box
 * at SG.window), a garage, a slatted gate with a brass nameplate reading `plate` (the gate spans SG.gate), a
 * street lamp at the left. `swap` 0..1 flips the nameplate from `plate` to `plate2`.
 */
export const BahayPangarap: React.FC<{ children?: React.ReactNode; inside?: React.ReactNode; plate?: string; plate2?: string; swap?: number; lit?: number }> = ({
  children, inside, plate = "BAHAY NI BIDA", plate2 = "PAMILYA SANTOS", swap = 0, lit = 1,
}) => {
  const W = SG.window;
  const G = SG.gate;
  const flip = Math.abs(Math.cos(swap * Math.PI));
  const text = swap < 0.5 ? plate : plate2;
  return (
    <g>
      <PinoyDefs />
      <SigloDefs />
      <rect width={1080} height={1920} fill="url(#sgSky)" />
      <Stars seed="sgh" h={560} />
      {/* house */}
      <rect x={380} y={560} width={680} height={1100} fill="#4c4a50" {...ink} strokeWidth={6} />
      <rect x={380} y={560} width={680} height={40} fill="#3a383e" />
      <rect x={350} y={530} width={740} height={40} fill="#2e2c32" {...ink} strokeWidth={5} />
      <rect x={380} y={1000} width={680} height={30} fill="#3a383e" {...ink} strokeWidth={4} />
      {/* wood cladding on the left block */}
      <rect x={140} y={820} width={240} height={840} fill="#5a4030" {...ink} strokeWidth={6} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={140} y1={860 + i * 72} x2={380} y2={860 + i * 72} stroke="#4a3426" strokeWidth={5} />)}
      <rect x={120} y={790} width={280} height={36} fill="#2e2c32" {...ink} strokeWidth={5} />
      {/* upstairs window */}
      <rect x={W.x - 14} y={W.y - 14} width={W.w + 28} height={W.h + 28} fill="#2a2420" {...ink} strokeWidth={6} />
      <svg x={W.x} y={W.y} width={W.w} height={W.h} viewBox={`0 0 ${W.w} ${W.h}`}>
        <rect width={W.w} height={W.h} fill={lit > 0.5 ? "#d39a4a" : "#2b2a33"} />
        <rect width={W.w} height={W.h} fill="url(#phWarm)" opacity={lit} />
        <rect x={20} y={40} width={90} height={70} fill="#8a5a3a" opacity={0.6 * lit} />
        <circle cx={W.w - 60} cy={30} r={18} fill="#fff1c4" opacity={lit} />
        {inside}
      </svg>
      <line x1={W.x + W.w / 2} y1={W.y} x2={W.x + W.w / 2} y2={W.y + W.h} stroke="#2a2420" strokeWidth={10} />
      <ellipse cx={W.x + W.w / 2} cy={W.y + W.h + 60} rx={300} ry={60} fill="url(#phWarm)" opacity={0.35 * lit} />
      {/* garage door */}
      <rect x={420} y={1150} width={170} height={510} fill="#36343a" {...ink} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={420} y1={1220 + i * 76} x2={590} y2={1220 + i * 76} stroke="#2a282e" strokeWidth={4} />)}
      {/* plants */}
      {[170, 260, 340].map((x, i) => <ellipse key={i} cx={x} cy={1600} rx={60} ry={70 + i * 10} fill={i % 2 ? "#2f4a34" : "#3a5a3e"} {...ink} strokeWidth={4} />)}
      {/* gate */}
      <rect x={G.x - 20} y={G.top - 40} width={24} height={SG.floor - G.top + 40} fill="#2a2a2e" {...ink} strokeWidth={4} />
      <rect x={G.x + G.w - 4} y={G.top - 40} width={24} height={SG.floor - G.top + 40} fill="#2a2a2e" {...ink} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={G.x + 4} y={G.top + i * 46} width={G.w - 8} height={26} fill="#1c1c20" {...ink} strokeWidth={3} />)}
      {/* nameplate */}
      <g transform={`translate(${G.x + G.w / 2},${G.top - 90}) scale(1,${Math.max(0.04, flip)})`}>
        <rect x={-190} y={-38} width={380} height={76} rx={8} fill="#c9a24a" {...ink} strokeWidth={5} />
        <text y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={text.length > 13 ? 40 : 44} fill="#2a1e10" letterSpacing={3}>{text}</text>
      </g>
      {/* street lamp at the left */}
      <rect x={52} y={520} width={16} height={1140} fill="#1c1a1a" {...ink} strokeWidth={3} />
      <path d="M60,530 Q60,480 130,480 L150,480" stroke={C.ink} strokeWidth={10} fill="none" />
      <rect x={130} y={470} width={70} height={26} rx={6} fill="#f6e7b0" {...ink} strokeWidth={3} />
      <path d="M140,496 L20,1660 L420,1660 L190,496Z" fill="#fff1c4" opacity={0.06} />
      <rect x={0} y={SG.floor} width={1080} height={260} fill="#1e1c1a" />
      <line x1={0} y1={SG.floor} x2={1080} y2={SG.floor} {...ink} strokeWidth={5} />
      <ellipse cx={170} cy={SG.floor + 30} rx={300} ry={50} fill="url(#phWarm)" opacity={0.35} />
      {children}
    </g>
  );
};

// ---------- 4. the seats, seen from the stage ----------
/**
 * The audience seen from the stage: five curved rows of seats going back into the dark, an EXIT sign, the stage
 * lip and footlights at the bottom. Each seat holds a head and shoulders. `present` 0..1 = how many are still
 * there (they leave from the back rows first); `judge` 0..1 narrows every brow into a frown aimed at you;
 * `clap` 0..1 brings hands up and clapping.
 */
export const Awditoryum: React.FC<{ present?: number; judge?: number; clap?: number; children?: React.ReactNode }> = ({ present = 1, judge = 0, clap = 0, children }) => {
  const frame = useCurrentFrame();
  const rows = [
    { y: 790, s: 0.4, n: 11 },
    { y: 880, s: 0.5, n: 10 },
    { y: 985, s: 0.62, n: 8 },
    { y: 1110, s: 0.76, n: 7 },
    { y: 1255, s: 0.92, n: 6 },
  ];
  const tones = ["#6a5a4a", "#4f5f6a", "#6a4f5a", "#5a6a4f", "#7a6a50", "#4a4f66"];
  return (
    <g>
      <PinoyDefs />
      <SigloDefs />
      <rect width={1080} height={1920} fill="#0f0d10" />
      {/* back wall, balcony and the projection window */}
      <rect x={0} y={420} width={1080} height={420} fill="#1c1418" />
      <path d="M0,700 Q540,640 1080,700 L1080,760 Q540,700 0,760Z" fill="#2a1c20" {...ink} strokeWidth={4} />
      <rect x={480} y={500} width={120} height={70} fill="#e9dcb0" opacity={0.75} {...ink} strokeWidth={4} />
      <path d="M480,540 L120,1500 L960,1500 L600,540Z" fill="#fff1c4" opacity={0.025} />
      <rect x={880} y={560} width={120} height={50} rx={6} fill="#123a24" {...ink} strokeWidth={3} />
      <text x={940} y={596} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={28} fill="#3ecf6e">EXIT</text>
      {[120, 960].map((x) => <circle key={x} cx={x} cy={470} r={160} fill="url(#phWarm)" opacity={0.25} />)}
      {/* rows */}
      {rows.map((r, ri) => {
        const span = 1080 + 200 * r.s;
        const gap = span / r.n;
        const leaveAt = 1 - (rows.length - ri) / (rows.length + 1);
        return (
          <g key={ri}>
            {Array.from({ length: r.n }).map((_, i) => {
              const x = -100 * r.s + gap * (i + 0.5);
              const y = r.y + 0.00006 * (x - 540) ** 2 * r.s * 3;
              const here = present >= 1 || random(`aw${ri}-${i}`) * 0.25 + leaveAt * 0.75 < present;
              const tone = tones[(ri * 3 + i) % tones.length];
              const hs = 46 * r.s;
              const clapT = clap > 0 ? Math.abs(Math.sin(frame / 3 + i * 1.3 + ri)) : 0;
              return (
                <g key={i}>
                  {here ? (
                    <g>
                      <path d={`M${x - hs * 1.5},${y + hs * 2.4} Q${x - hs * 1.4},${y + hs * 0.9} ${x},${y + hs * 0.9} Q${x + hs * 1.4},${y + hs * 0.9} ${x + hs * 1.5},${y + hs * 2.4}Z`} fill={tone} {...ink} strokeWidth={4 * r.s + 1} />
                      <circle cx={x} cy={y} r={hs} fill={C.skin} {...ink} strokeWidth={4 * r.s + 1.5} />
                      <circle cx={x - hs * 0.34} cy={y + hs * 0.02} r={hs * 0.11} fill={C.ink} />
                      <circle cx={x + hs * 0.34} cy={y + hs * 0.02} r={hs * 0.11} fill={C.ink} />
                      {judge > 0 ? (
                        <g opacity={judge}>
                          <line x1={x - hs * 0.55} y1={y - hs * 0.3} x2={x - hs * 0.15} y2={y - hs * 0.16} stroke={C.ink} strokeWidth={hs * 0.12} strokeLinecap="round" />
                          <line x1={x + hs * 0.55} y1={y - hs * 0.3} x2={x + hs * 0.15} y2={y - hs * 0.16} stroke={C.ink} strokeWidth={hs * 0.12} strokeLinecap="round" />
                        </g>
                      ) : null}
                      {clap > 0 ? (
                        <g opacity={clap}>
                          <circle cx={x - hs * (0.25 + 0.35 * clapT)} cy={y + hs * 1.5} r={hs * 0.24} fill={C.skin} {...ink} strokeWidth={3 * r.s + 1} />
                          <circle cx={x + hs * (0.25 + 0.35 * clapT)} cy={y + hs * 1.5} r={hs * 0.24} fill={C.skin} {...ink} strokeWidth={3 * r.s + 1} />
                        </g>
                      ) : null}
                    </g>
                  ) : null}
                </g>
              );
            })}
            {/* the seat backs of this row, drawn over the shoulders */}
            {Array.from({ length: r.n }).map((_, i) => {
              const x = -100 * r.s + gap * (i + 0.5);
              const y = r.y + 0.00006 * (x - 540) ** 2 * r.s * 3;
              const hs = 46 * r.s;
              return <rect key={`s${i}`} x={x - hs * 1.7} y={y + hs * 1.9} width={hs * 3.4} height={hs * 1.6} rx={hs * 0.4} fill="#4a1f22" {...ink} strokeWidth={4 * r.s + 1} />;
            })}
          </g>
        );
      })}
      {/* stage lip and footlights */}
      <rect x={0} y={1600} width={1080} height={320} fill="url(#sgWood)" />
      <line x1={0} y1={1600} x2={1080} y2={1600} {...ink} strokeWidth={6} />
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <circle cx={80 + i * 155} cy={1600} r={120} fill="url(#phWarm)" opacity={0.3} />
          <rect x={60 + i * 155} y={1588} width={40} height={20} rx={6} fill="#f6e7b0" {...ink} strokeWidth={3} />
        </g>
      ))}
      {children}
    </g>
  );
};

// ---------- 5. the stage, seen from the seats ----------
/**
 * The stage from the house: heavy curtains both sides and a scalloped valance, plank floor (performer on
 * SG.stage), one spotlight cone at `spotX` (`spot` 0..1), dust in the beam, and a row of audience heads in
 * silhouette at the bottom (`crowd` 0..1 = how many are still seated; they leave from the right).
 */
export const Entablado: React.FC<{ spot?: number; spotX?: number; crowd?: number; children?: React.ReactNode; above?: React.ReactNode }> = ({ spot = 1, spotX = 540, crowd = 1, children, above }) => {
  const frame = useCurrentFrame();
  const S = SG.stage;
  return (
    <g>
      <PinoyDefs />
      <SigloDefs />
      <rect width={1080} height={1920} fill="#0c0a0c" />
      {/* back wall */}
      <rect x={0} y={300} width={1080} height={S - 300} fill="#1a1416" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 96} y1={300} x2={i * 96} y2={S} stroke="#141012" strokeWidth={10} />)}
      {/* floor */}
      <path d={`M0,${S} L1080,${S} L1080,1760 L0,1760Z`} fill="#3a2a1e" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={S + 14 + i * 44} x2={1080} y2={S + 14 + i * 44} stroke="#2a1d14" strokeWidth={4} />)}
      <line x1={0} y1={S} x2={1080} y2={S} {...ink} strokeWidth={5} />
      <rect x={0} y={1740} width={1080} height={30} fill="#22170f" {...ink} strokeWidth={4} />
      {/* spotlight */}
      <g opacity={spot}>
        <path d={`M${spotX - 70},250 L${spotX - 280},${S + 30} L${spotX + 280},${S + 30} L${spotX + 70},250Z`} fill="url(#sgSpot)" />
        <ellipse cx={spotX} cy={S + 10} rx={300} ry={56} fill="#fff3cf" opacity={0.28} />
        {Array.from({ length: 14 }).map((_, i) => {
          const t = ((frame * 0.004 + random(`sgd${i}`)) % 1);
          const y = 300 + t * (S - 300);
          const x = spotX + (random(`sge${i}`) - 0.5) * (140 + (y - 250) * 0.38);
          return <circle key={i} cx={x} cy={y} r={2.5} fill="#fff8e0" opacity={0.5 * Math.sin(t * Math.PI)} />;
        })}
      </g>
      {children}
      {/* curtains */}
      {[-1, 1].map((side) => {
        const x0 = side < 0 ? 0 : 1080;
        const w = 210;
        return (
          <g key={side}>
            <path d={`M${x0},200 L${x0 + side * w},200 Q${x0 + side * (w - 40)},900 ${x0 + side * (w + 20)},${S + 40} L${x0},${S + 40}Z`} fill="#5a1e24" {...ink} strokeWidth={5} />
            {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x0 + side * w * k},210 Q${x0 + side * (w * k - 20)},900 ${x0 + side * (w * k + 10)},${S + 30}`} stroke="#3e1418" strokeWidth={8} fill="none" />)}
          </g>
        );
      })}
      <rect x={0} y={170} width={1080} height={70} fill="#4a181e" {...ink} strokeWidth={5} />
      <path d={Array.from({ length: 9 }).reduce<string>((d, _, i) => `${d} Q${i * 120 + 60},330 ${(i + 1) * 120},240`, "M0,240")} fill="#4a181e" {...ink} strokeWidth={5} />
      {above}
      {/* audience heads */}
      {Array.from({ length: 7 }).map((_, i) => {
        const x = 70 + i * 160;
        const gone = (6 - i) / 7 >= crowd;
        const rise = gone ? 1 : 0;
        return rise ? null : (
          <g key={i}>
            <path d={`M${x - 90},1920 Q${x - 80},1800 ${x},1800 Q${x + 80},1800 ${x + 90},1920Z`} fill="#070608" />
            <circle cx={x} cy={1750} r={58} fill="#070608" />
          </g>
        );
      })}
    </g>
  );
};

// ---------- 6. the hill at dawn ----------
/**
 * A grassy hill above the town at first light: sky from night blue to orange, the sun coming up behind the far
 * ridge (`sun` 0..1 = how high), a lone acacia at the right, the town's last street lights below. BIDA stands on
 * SG.hill.
 */
export const Bukang: React.FC<{ sun?: number; children?: React.ReactNode }> = ({ sun = 0.5, children }) => {
  const frame = useCurrentFrame();
  const sy = 1160 - 260 * sun;
  return (
    <g>
      <SigloDefs />
      <rect width={1080} height={1920} fill="url(#sgDawn)" />
      <Stars seed="sgb" n={20} h={420} />
      <circle cx={420} cy={sy} r={520} fill="url(#sgSun)" />
      <circle cx={420} cy={sy} r={96} fill="#ffe7b0" />
      {/* ridges */}
      <path d="M0,1180 Q200,1080 380,1140 Q560,1200 760,1100 Q920,1030 1080,1120 L1080,1920 L0,1920Z" fill="#5a3a48" />
      <path d="M0,1300 Q260,1220 520,1280 Q780,1340 1080,1250 L1080,1920 L0,1920Z" fill="#3a2838" />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={60 + i * 58 + (i % 3) * 9} cy={1330 + (i % 4) * 12} r={4} fill="#ffd98a" opacity={0.5 * (1 - sun * 0.7) * (0.6 + 0.4 * Math.sin(frame / 9 + i))} />)}
      {/* the hill */}
      <path d={`M-40,${SG.hill + 40} Q300,${SG.hill - 70} 640,${SG.hill - 20} Q900,${SG.hill + 10} 1120,${SG.hill - 60} L1120,1920 L-40,1920Z`} fill="#24202a" {...ink} strokeWidth={5} />
      {Array.from({ length: 22 }).map((_, i) => {
        const x = random(`sgk${i}`) * 1080;
        const sway = Math.sin(frame / 14 + i) * 5;
        return <path key={i} d={`M${x},${SG.hill + 30 + random(`sgl${i}`) * 220} q${sway},-30 ${sway + 4},-46`} stroke="#3a3446" strokeWidth={5} fill="none" />;
      })}
      {/* acacia */}
      <path d={`M880,${SG.hill - 30} C870,1300 900,1180 860,1080 M870,1200 C820,1140 760,1120 700,1110 M880,1150 C940,1100 1000,1090 1060,1080`} stroke="#141018" strokeWidth={22} fill="none" strokeLinecap="round" />
      <ellipse cx={880} cy={1040} rx={250} ry={70} fill="#141018" />
      <ellipse cx={760} cy={1080} rx={110} ry={40} fill="#141018" />
      <ellipse cx={1010} cy={1060} rx={110} ry={40} fill="#141018" />
      {children}
    </g>
  );
};

// ---------- inserts (draw over a Blurred set) ----------
/**
 * The hourglass on a wooden table. `sand` 0..1 = how much has run down; `tilt` = rotation in degrees (a flip is
 * 0 -> 180); a thin stream falls while there is sand on top.
 */
export const Orasan: React.FC<{ sand?: number; tilt?: number; table?: boolean }> = ({ sand = 0, tilt = 0, table = true }) => {
  const frame = useCurrentFrame();
  const g = SG.glass;
  const hw = g.w / 2;
  const topAmt = Math.max(0, 1 - sand);
  const running = topAmt > 0.01 && sand > 0.001;
  const bulb = (dir: 1 | -1) => `M${g.cx - hw},${g.mid - dir * 360} C${g.cx - hw},${g.mid - dir * 200} ${g.cx - 26},${g.mid - dir * 90} ${g.cx - 14},${g.mid} L${g.cx + 14},${g.mid} C${g.cx + 26},${g.mid - dir * 90} ${g.cx + hw},${g.mid - dir * 200} ${g.cx + hw},${g.mid - dir * 360}Z`;
  const topY = g.mid - 60 - 270 * topAmt;
  const pileH = 280 * sand;
  return (
    <g>
      <SigloDefs />
      {table ? (
        <g>
          <rect x={0} y={1400} width={1080} height={520} fill="url(#sgWood)" />
          <line x1={0} y1={1400} x2={1080} y2={1400} {...ink} strokeWidth={6} />
          {[1470, 1560, 1690].map((y) => <path key={y} d={`M0,${y} Q540,${y - 16} 1080,${y + 6}`} stroke="#22170f" strokeWidth={4} fill="none" />)}
          <ellipse cx={540} cy={1410} rx={300} ry={40} fill="#000" opacity={0.4} />
        </g>
      ) : null}
      <circle cx={540} cy={1000} r={460} fill="url(#phWarm)" opacity={0.35} />
      <g transform={`rotate(${tilt},${g.cx},${g.mid})`}>
        <clipPath id="sgTopBulb"><path d={bulb(1)} /></clipPath>
        <clipPath id="sgBotBulb"><path d={bulb(-1)} /></clipPath>
        <path d={bulb(1)} fill="#d8e6ea" fillOpacity={0.14} />
        <path d={bulb(-1)} fill="#d8e6ea" fillOpacity={0.14} />
        <g clipPath="url(#sgTopBulb)">
          <path d={`M${g.cx - hw},${topY} Q${g.cx},${topY + 36} ${g.cx + hw},${topY} L${g.cx + hw},${g.mid} L${g.cx - hw},${g.mid}Z`} fill="#e2b35a" />
        </g>
        <g clipPath="url(#sgBotBulb)">
          <path d={`M${g.cx - hw},${g.mid + 362} L${g.cx - hw},${g.mid + 362 - pileH * 0.55} Q${g.cx},${g.mid + 362 - pileH * 1.3} ${g.cx + hw},${g.mid + 362 - pileH * 0.55} L${g.cx + hw},${g.mid + 362}Z`} fill="#e2b35a" />
        </g>
        {running && Math.abs(tilt % 360) < 1 ? <line x1={g.cx} y1={g.mid} x2={g.cx} y2={g.mid + 362 - pileH * 1.1} stroke="#e2b35a" strokeWidth={5} strokeDasharray="10 6" strokeDashoffset={-frame * 4} /> : null}
        <path d={bulb(1)} fill="none" {...ink} strokeWidth={6} />
        <path d={bulb(-1)} fill="none" {...ink} strokeWidth={6} />
        <path d={`M${g.cx - hw + 30},${g.mid - 330} C${g.cx - hw + 30},${g.mid - 220} ${g.cx - 50},${g.mid - 120} ${g.cx - 30},${g.mid - 60}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-1, 1].map((d) => (
          <g key={d}>
            <rect x={g.cx - hw - 50} y={d < 0 ? g.mid - 400 : g.mid + 362} width={g.w + 100} height={38} rx={10} fill="#6a4426" {...ink} strokeWidth={5} />
            {[-1, 1].map((s) => <rect key={s} x={g.cx + s * (hw + 22) - 9} y={g.mid - 362} width={18} height={724} fill="#5a3820" {...ink} strokeWidth={4} />)}
          </g>
        ))}
      </g>
    </g>
  );
};

/**
 * An old cassette player on a shelf, close. Its two reels turn while `play` > 0; above it a glowing waveform whose
 * height follows `wave` 0..1. The label on the cassette reads `label`.
 */
export const Kaset: React.FC<{ play?: number; wave?: number; label?: string }> = ({ play = 1, wave = 1, label = "BOSES KO" }) => {
  const frame = useCurrentFrame();
  const rot = frame * 6 * play;
  return (
    <g>
      <rect x={0} y={1330} width={1080} height={590} fill="url(#sgWood)" />
      <line x1={0} y1={1330} x2={1080} y2={1330} {...ink} strokeWidth={6} />
      <circle cx={540} cy={1100} r={520} fill="url(#phWarm)" opacity={0.3} />
      {/* waveform */}
      <g opacity={0.35 + 0.65 * wave}>
        <path d={Array.from({ length: 61 }).reduce<string>((d, _, i) => {
          const x = 140 + i * 13.3;
          const env = Math.sin((i / 60) * Math.PI);
          const y = 700 + Math.sin(i * 0.9 + frame / 2.5) * Math.sin(i * 0.31 + frame / 7) * 120 * env * wave;
          return `${d}${i ? "L" : "M"}${x},${y}`;
        }, "")} stroke="#ffc338" strokeWidth={7} fill="none" strokeLinejoin="round" />
        <line x1={140} y1={700} x2={940} y2={700} stroke="#ffc338" strokeWidth={2} opacity={0.3} />
      </g>
      {/* the player */}
      <rect x={130} y={900} width={820} height={440} rx={34} fill="#3a3a3e" {...ink} strokeWidth={7} />
      <rect x={130} y={900} width={820} height={60} rx={30} fill="#2c2c30" />
      <rect x={690} y={860} width={200} height={44} rx={10} fill="#2c2c30" {...ink} strokeWidth={5} />
      {[0, 1].map((k) => (
        <g key={k}>
          <circle cx={240 + k * 600} cy={1150} r={84} fill="#262628" {...ink} strokeWidth={6} />
          {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={240 + k * 600 + Math.cos(i) * 48} cy={1150 + Math.sin(i) * 48} r={8} fill="#1a1a1c" />)}
        </g>
      ))}
      {/* the cassette window */}
      <rect x={360} y={1010} width={360} height={250} rx={14} fill="#1c1c1e" {...ink} strokeWidth={5} />
      <rect x={380} y={1030} width={320} height={210} rx={10} fill="#e4d4a8" {...ink} strokeWidth={4} />
      <rect x={380} y={1030} width={320} height={50} fill="#db483b" />
      <text x={540} y={1066} textAnchor="middle" fontFamily={FONT.hand} fontSize={34} fill="#fffbe8">{label}</text>
      <rect x={420} y={1110} width={240} height={86} rx={40} fill="#2a2420" {...ink} strokeWidth={4} />
      {[460, 620].map((cx) => (
        <g key={cx} transform={`rotate(${rot},${cx},1153)`}>
          <circle cx={cx} cy={1153} r={32} fill="#f2ead2" {...ink} strokeWidth={3} />
          {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={cx - 4} y={1153 - 30} width={8} height={14} fill="#2a2420" transform={`rotate(${a},${cx},1153)`} />)}
        </g>
      ))}
      {[0, 1, 2, 3].map((k) => <rect key={k} x={410 + k * 70} y={1280} width={52} height={36} rx={6} fill={k === 1 && play > 0 ? "#db483b" : "#5a5a5e"} {...ink} strokeWidth={4} />)}
    </g>
  );
};

/**
 * The photo album open on a table: four snapshots of the host's life. `fade` gives each photo's fade 0..1 (a faded
 * photo is a pale blank square). Captions under each photo are written by hand.
 */
export const Album: React.FC<{ fade?: number[] }> = ({ fade = [0, 0, 0, 0] }) => {
  const shots: { x: number; y: number; r: number; cap: string; kind: number }[] = [
    { x: 150, y: 760, r: -4, cap: "binyag", kind: 0 },
    { x: 590, y: 720, r: 3, cap: "grad", kind: 1 },
    { x: 170, y: 1100, r: 2, cap: "tropa", kind: 2 },
    { x: 600, y: 1080, r: -3, cap: "pamilya", kind: 3 },
  ];
  const head = (x: number, y: number, r: number, band: boolean, body: string) => (
    <g>
      <rect x={x - r * 0.9} y={y + r * 0.9} width={r * 1.8} height={r * 2.2} rx={r * 0.6} fill={body} stroke={C.ink} strokeWidth={3} />
      <circle cx={x} cy={y} r={r} fill={C.skin} stroke={C.ink} strokeWidth={3} />
      {band ? <rect x={x - r} y={y - r * 0.55} width={r * 2} height={r * 0.36} fill="#d23a2e" /> : null}
      <circle cx={x - r * 0.35} cy={y + r * 0.05} r={r * 0.12} fill={C.ink} />
      <circle cx={x + r * 0.35} cy={y + r * 0.05} r={r * 0.12} fill={C.ink} />
    </g>
  );
  return (
    <g>
      <rect x={0} y={1380} width={1080} height={540} fill="url(#sgWood)" />
      <circle cx={540} cy={1000} r={520} fill="url(#phWarm)" opacity={0.3} />
      {/* the album */}
      <rect x={70} y={600} width={940} height={860} rx={20} fill="#3a2a22" {...ink} strokeWidth={7} />
      <rect x={100} y={620} width={430} height={820} fill="#e9e0c8" {...ink} strokeWidth={4} />
      <rect x={550} y={620} width={430} height={820} fill="#e4dac0" {...ink} strokeWidth={4} />
      <line x1={540} y1={620} x2={540} y2={1440} stroke="#b8ab8a" strokeWidth={10} />
      {shots.map((s, i) => {
        const f = fade[i] ?? 0;
        return (
          <g key={i} transform={`rotate(${s.r},${s.x + 160},${s.y + 150})`}>
            <rect x={s.x} y={s.y} width={320} height={300} fill="#fbf8ee" {...ink} strokeWidth={4} />
            <svg x={s.x + 20} y={s.y + 20} width={280} height={210} viewBox="0 0 280 210">
              <rect width={280} height={210} fill={["#7a8f9a", "#8a6a4a", "#5a6a4a", "#7a5a6a"][s.kind]} />
              {s.kind === 0 ? <g>{head(110, 80, 34, false, "#c9a86a")}{head(190, 130, 18, false, "#f2ecd8")}</g> : null}
              {s.kind === 1 ? <g><rect x={110} y={20} width={70} height={12} fill={C.ink} />{head(145, 70, 30, true, "#2a2a30")}</g> : null}
              {s.kind === 2 ? <g>{head(70, 90, 26, false, "#6a5a8a")}{head(140, 80, 28, true, "#ece8d3")}{head(210, 92, 26, false, "#a8743a")}</g> : null}
              {s.kind === 3 ? <g>{head(60, 86, 26, false, "#8a5bb5")}{head(125, 76, 28, true, "#ece8d3")}{head(190, 90, 24, false, "#7a8f9a")}{head(245, 110, 18, false, "#c9a86a")}</g> : null}
              <rect width={280} height={210} fill="#f6f0dc" opacity={f} />
            </svg>
            <text x={s.x + 160} y={s.y + 278} textAnchor="middle" fontFamily={FONT.hand} fontSize={34} fill="#3a2a22" opacity={1 - f}>{s.cap}</text>
          </g>
        );
      })}
    </g>
  );
};

/**
 * Two cupped hands rising from the bottom holding a firefly. `open` 0..1 parts the hands; `rise` 0..1 lifts the
 * firefly out and up. `skin` = hand colour.
 */
export const Alitaptap: React.FC<{ open?: number; rise?: number; skin?: string }> = ({ open = 0, rise = 0, skin = C.skin }) => {
  const frame = useCurrentFrame();
  const cx = 540;
  const cy = 1020;
  const fx = cx + Math.sin(frame / 9) * 14 * rise;
  const fy = cy - 40 - 420 * rise + Math.sin(frame / 6) * 6;
  const glow = 0.8 + 0.2 * Math.sin(frame / 5);
  const hand = (side: 1 | -1) => {
    const rot = side * 34 * open;
    const S = side;
    return (
      <g transform={`translate(${S * 40 * open},${20 * open}) rotate(${rot},${cx + S * 90},${cy + 360})`}>
        {/* sleeve, forearm, then the cupped palm with curled fingers */}
        <path d={`M${cx + S * 30},${cy + 330} L${cx + S * 160},${cy + 330} L${cx + S * 190},1940 L${cx + S * 10},1940Z`} fill="#d9d5c2" {...ink} strokeWidth={7} />
        <line x1={cx + S * 32} y1={cy + 380} x2={cx + S * 162} y2={cy + 380} stroke="#b8b4a2" strokeWidth={6} />
        <path d={`M${cx + S * 18},${cy + 50} L${cx + S * 160},${cy + 30} L${cx + S * 150},${cy + 340} L${cx + S * 40},${cy + 340}Z`} fill={skin} {...ink} strokeWidth={7} />
        <path d={`M${cx},${cy + 64} C${cx + S * 90},${cy + 84} ${cx + S * 190},${cy + 24} ${cx + S * 200},${cy - 66} C${cx + S * 206},${cy - 120} ${cx + S * 172},${cy - 142} ${cx + S * 150},${cy - 112} C${cx + S * 132},${cy - 62} ${cx + S * 80},${cy - 24} ${cx + S * 8},${cy - 14}Z`} fill={skin} {...ink} strokeWidth={7} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${cx + S * (110 + k * 26)},${cy - 40 - k * 16} q${S * 18},6 ${S * 30},-14`} stroke="#bdb79e" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      </g>
    );
  };
  return (
    <g>
      <SigloDefs />
      <circle cx={fx} cy={fy} r={320} fill="url(#sgFly)" opacity={glow} />
      {hand(-1)}
      {hand(1)}
      <g transform={`translate(${fx},${fy})`}>
        <ellipse cx={0} cy={0} rx={14} ry={9} fill="#2a2420" {...ink} strokeWidth={3} />
        <ellipse cx={-4} cy={10} rx={10} ry={8} fill="#f4ffb0" opacity={glow} />
        <ellipse cx={-6} cy={-12} rx={14} ry={6} fill="#e9f2f2" opacity={0.5} transform={`rotate(${-20 + Math.sin(frame) * 20})`} />
        <ellipse cx={8} cy={-12} rx={14} ry={6} fill="#e9f2f2" opacity={0.5} transform={`rotate(${20 - Math.sin(frame) * 20})`} />
      </g>
    </g>
  );
};

/** An umbrella held at the hand (local px, hand at 0,0). `open` 0..1 spreads the canopy; `tilt` in degrees. */
export const Payong: React.FC<{ open?: number; tilt?: number; color?: string }> = ({ open = 1, tilt = 0, color = "#2f4f7a" }) => {
  const r = 40 + 150 * open;
  return (
    <g transform={`rotate(${tilt})`}>
      <line x1={0} y1={20} x2={0} y2={-280} stroke="#2a2420" strokeWidth={8} />
      <path d="M0,20 q0,22 -18,22" stroke="#2a2420" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M${-r},-270 Q${-r},${-270 - r * 0.9} 0,${-280 - r * 0.95} Q${r},${-270 - r * 0.9} ${r},-270 Q${r * 0.5},-292 0,-270 Q${-r * 0.5},-292 ${-r},-270Z`} fill={color} {...ink} strokeWidth={5} />
      {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M0,${-280 - r * 0.95} Q${k * r * 0.7},${-270 - r * 0.6} ${k * r},-276`} stroke="#203858" strokeWidth={4} fill="none" />)}
    </g>
  );
};

/** A tall family mausoleum: stepped base, a column with an angel on top, a big bronze plaque. (x, floor) = base centre. */
export const Monumento: React.FC<{ x: number; floor: number; moss?: number }> = ({ x, floor, moss = 0.6 }) => (
  <g>
    <rect x={x - 200} y={floor - 90} width={400} height={90} fill="#8a877e" {...ink} strokeWidth={5} />
    <rect x={x - 160} y={floor - 330} width={320} height={240} fill="#9a968c" {...ink} strokeWidth={5} />
    <rect x={x - 110} y={floor - 290} width={220} height={150} fill="#8a6a3a" stroke="#5a421f" strokeWidth={6} />
    {[0, 1, 2].map((k) => <line key={k} x1={x - 80} y1={floor - 250 + k * 36} x2={x + 80} y2={floor - 250 + k * 36} stroke="#5a421f" strokeWidth={6} opacity={0.6} />)}
    <rect x={x - 46} y={floor - 760} width={92} height={430} fill="#a29e93" {...ink} strokeWidth={5} />
    {[0, 1, 2].map((k) => <line key={k} x1={x - 24 + k * 24} y1={floor - 750} x2={x - 24 + k * 24} y2={floor - 340} stroke="#86827a" strokeWidth={4} />)}
    <rect x={x - 70} y={floor - 790} width={140} height={34} fill="#8a877e" {...ink} strokeWidth={5} />
    {/* the angel */}
    <path d={`M${x - 30},${floor - 790} L${x - 20},${floor - 900} L${x + 20},${floor - 900} L${x + 30},${floor - 790}Z`} fill="#b8b4a8" {...ink} strokeWidth={4} />
    <circle cx={x} cy={floor - 925} r={24} fill="#b8b4a8" {...ink} strokeWidth={4} />
    <path d={`M${x - 16},${floor - 880} Q${x - 110},${floor - 950} ${x - 90},${floor - 830} Q${x - 50},${floor - 850} ${x - 16},${floor - 840}Z`} fill="#a8a498" {...ink} strokeWidth={4} />
    <path d={`M${x + 16},${floor - 880} Q${x + 110},${floor - 950} ${x + 90},${floor - 830} Q${x + 50},${floor - 850} ${x + 16},${floor - 840}Z`} fill="#a8a498" {...ink} strokeWidth={4} />
    {/* moss and vines, nobody has cleaned it in years */}
    <path d={`M${x - 200},${floor} Q${x - 120},${floor - 160 * moss} ${x - 40},${floor - 60} Q${x + 60},${floor - 200 * moss} ${x + 200},${floor}Z`} fill="#4f5a3a" opacity={0.9} />
    <path d={`M${x + 40},${floor - 330} q30,120 -10,240 M${x - 30},${floor - 600} q-40,140 10,270`} stroke="#3e4a30" strokeWidth={8} fill="none" opacity={moss} />
  </g>
);

/**
 * Marionette strings: a wooden control bar at (x, y) with strings to each point in `to` (head, hands...).
 * `o` 0..1 fades them in; `jerk` moves the bar.
 */
export const Tali: React.FC<{ x: number; y: number; to: [number, number][]; o?: number; jerk?: number }> = ({ x, y, to, o = 1, jerk = 0 }) => (
  <g opacity={o}>
    {to.map(([tx, ty], i) => <line key={i} x1={x + (i - (to.length - 1) / 2) * 70} y1={y + jerk + 16} x2={tx} y2={ty} stroke="#e9e2c8" strokeWidth={3} opacity={0.85} />)}
    <g transform={`translate(${x},${y + jerk}) rotate(${jerk * 0.4})`}>
      <rect x={-140} y={-12} width={280} height={24} rx={8} fill="#7a5230" {...ink} strokeWidth={4} />
      <rect x={-12} y={-70} width={24} height={110} rx={8} fill="#7a5230" {...ink} strokeWidth={4} />
    </g>
  </g>
);
