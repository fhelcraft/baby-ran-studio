import React from "react";
import { random } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Sets for the mindset comparison "Gastador o Mapag-ipon": a two-unit apartment seen as a cutaway (dollhouse
 * cross-section) at night, one hanging bulb per room, payday after payday. The left room is yours (boxes pile up
 * in the corner), the right room is Tonton's (a glass alkansiya on a small table fills with coins). The only accent
 * colour is the brand yellow and it belongs to the coins when the jar breaks. A hallway with the two doors is the
 * last set. Anchors in `SH`. Mindset look: near-black, greys and off-white, lots of empty space.
 */
export const SH = {
  floor: 1380,
  ceiling: 640,
  left: { x0: 20, x1: 527, bulb: 272, stand: 330, work: 420 },
  right: { x0: 553, x1: 1060, bulb: 806, stand: 770 },
  table: { x: 850, w: 190, top: 1200 },
  jar: { cx: 945, slot: [945, 962] as [number, number], top: 958, bottom: 1200 },
  pile: { cols: [30, 148, 266], w: 112, h: 72, rows: 6 },
  calendar: { x: 610, y: 760, w: 92, h: 110 },
};
const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const };
export const BUWAN = ["ENE", "PEB", "MAR", "ABR", "MAY", "HUN", "HUL", "AGO", "SET", "OKT", "NOB", "DIS"];
/** What the boxes say, in buying order. */
export const KAHON_LABELS = ["PHONE", "SAPATOS", "HEADSET", "SPEAKER", "RELO", "JACKET", "GAMEPAD", "PABANGO", "SHADES", "POWERBANK", "SNEAKERS", "TUMBLER", "KEYBOARD", "LAMP", "BAG", "MOUSE", "CAP", "FIGURE"];

export const SahodDefs: React.FC = () => (
  <defs>
    <linearGradient id="shSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#04050a" />
      <stop offset="1" stopColor="#0f1118" />
    </linearGradient>
    <radialGradient id="shWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.3} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="shCool">
      <stop offset="0" stopColor="#9fb8d8" stopOpacity={0.26} />
      <stop offset="1" stopColor="#9fb8d8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="shPhone">
      <stop offset="0" stopColor="#cfe6ff" stopOpacity={0.55} />
      <stop offset="1" stopColor="#cfe6ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="shGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.55} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="shGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity={0.16} />
      <stop offset="0.35" stopColor="#ffffff" stopOpacity={0.03} />
      <stop offset="0.8" stopColor="#ffffff" stopOpacity={0.05} />
      <stop offset="1" stopColor="#ffffff" stopOpacity={0.14} />
    </linearGradient>
    <linearGradient id="shSpill" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0.28} />
    </linearGradient>
    <linearGradient id="shExit" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9fb8d8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#9fb8d8" stopOpacity={0.15} />
    </linearGradient>
    <clipPath id="shJarClip">
      <path d={JAR_PATH} />
    </clipPath>
  </defs>
);

/** The jar outline in set coordinates (body with rounded bottom, shoulders, short neck). */
const JAR_PATH = "M870,1180 Q870,1200 890,1200 L1000,1200 Q1020,1200 1020,1180 L1020,1032 Q1020,1006 996,1001 L986,974 L904,974 L894,1001 Q870,1006 870,1032 Z";
const JAR_W = 150;
const JAR_H = 226;

/**
 * The glass alkansiya on Tonton's table: `fill` 0..1 is how high the coins stand. Intact at its place, or drawn
 * at the origin with `atOrigin` (to be held in a hand). The coins are dull brass until the break.
 */
export const Alkansiya: React.FC<{ fill: number; atOrigin?: boolean; scale?: number }> = ({ fill, atOrigin, scale = 1 }) => {
  const f = Math.max(0, Math.min(1, fill));
  const h = 195 * f;
  const y = SH.jar.bottom - h;
  const inner = (
    <g>
      <path d={JAR_PATH} fill="#1d2027" opacity={0.85} />
      {h > 0 ? (
        <g clipPath="url(#shJarClip)">
          <rect x={870} y={y} width={JAR_W} height={h + 4} fill="#8a7746" />
          {Array.from({ length: Math.floor(h / 9) }).map((_, i) => (
            <line key={i} x1={870} y1={SH.jar.bottom - 4 - i * 9} x2={1020} y2={SH.jar.bottom - 4 - i * 9} stroke="#5e5030" strokeWidth={2} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <ellipse key={`c${i}`} cx={884 + random(`jc${i}`) * 122} cy={y + 6 + random(`jy${i}`) * Math.max(1, h - 10)} rx={11} ry={4} fill="#a08a50" opacity={0.7} />
          ))}
          <ellipse cx={945} cy={y + 2} rx={74} ry={7} fill="#a39055" />
        </g>
      ) : null}
      <path d={JAR_PATH} fill="url(#shGlass)" stroke="#c9ced6" strokeWidth={4} strokeLinejoin="round" />
      <path d="M886,1040 L886,1160" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.18} />
      {/* lid with the coin slot */}
      <rect x={898} y={958} width={94} height={18} rx={5} fill="#3b3d44" {...ink} strokeWidth={3} />
      <rect x={926} y={964} width={38} height={6} rx={3} fill="#0a0a0c" />
    </g>
  );
  if (!atOrigin) return inner;
  return <g transform={`scale(${scale}) translate(${-945},${-(SH.jar.bottom - JAR_H / 2 - 20)})`}>{inner}</g>;
};

/**
 * The jar breaking on the table: `t` is frames since the hit. Shards and coins fly out and settle on the table and
 * the floor; the coins are the first brand yellow in the video, with a gold pool under them.
 */
export const Basag: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 945, cy = 1190 }) => {
  if (t < 0) return null;
  const G = 1.9; // px per frame^2
  const particle = (seed: string, i: number, speed: number, ground: number) => {
    const a = -Math.PI * (0.15 + 0.7 * random(`${seed}a${i}`));
    const sp = speed * (0.5 + random(`${seed}s${i}`));
    const vx = Math.cos(a) * sp;
    const vy = Math.sin(a) * sp;
    const tHit = (-vy + Math.sqrt(vy * vy + 4 * G * (ground - cy))) / (2 * G);
    const tt = Math.min(t, tHit);
    return { x: cx + vx * tt, y: cy + vy * tt + G * tt * tt, landed: t >= tHit, rot: tt * (random(`${seed}r${i}`) - 0.5) * 40 };
  };
  const glow = Math.min(1, t / 10);
  return (
    <g>
      <ellipse cx={cx} cy={SH.table.top - 20} rx={260 * glow} ry={120 * glow} fill="url(#shGold)" />
      <ellipse cx={cx} cy={SH.table.top + 2} rx={200 * glow} ry={30} fill="url(#shGold)" />
      <ellipse cx={cx - 40} cy={SH.floor - 2} rx={240 * glow} ry={36} fill="url(#shGold)" opacity={0.8} />
      {Array.from({ length: 10 }).map((_, i) => {
        const p = particle("sh", i, 14, i % 3 === 0 ? SH.floor : SH.table.top);
        return (
          <polygon key={`s${i}`} points="-16,0 10,-22 18,6" transform={`translate(${p.x},${p.y}) rotate(${p.rot}) scale(${0.7 + random(`shz${i}`) * 0.6})`}
            fill="#c9ced6" stroke="#eef1f5" strokeWidth={2} opacity={0.9} />
        );
      })}
      {Array.from({ length: 26 }).map((_, i) => {
        const p = particle("co", i, 17, i % 4 === 0 ? SH.floor : SH.table.top);
        return (
          <g key={`c${i}`} transform={`translate(${p.x},${p.y})`}>
            <ellipse rx={15} ry={p.landed ? 6 : 15 * Math.abs(Math.cos(p.rot / 20)) + 2} fill={C.capYellow} stroke="#8a6a12" strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/** A sealed cardboard box with its label, top-left at (x, y). `dust` 0..1 greys it and adds specks. */
export const Kahon: React.FC<{ x: number; y: number; w?: number; h?: number; label?: string; tilt?: number; dust?: number }> = ({ x, y, w = SH.pile.w, h = SH.pile.h, label, tilt = 0, dust = 0 }) => (
  <g transform={`translate(${x + w / 2},${y + h}) rotate(${tilt}) translate(${-(x + w / 2)},${-(y + h)})`}>
    <rect x={x} y={y} width={w} height={h} fill={dust > 0 ? "#4e4741" : "#5b5147"} {...ink} strokeWidth={3} />
    <rect x={x + w * 0.74} y={y} width={w * 0.26} height={h} fill={dust > 0 ? "#3c3632" : "#463e36"} />
    <line x1={x + w * 0.37} y1={y} x2={x + w * 0.37} y2={y + h} stroke="#7a7066" strokeWidth={5} opacity={0.7} />
    {label ? <text x={x + w * 0.37} y={y + h * 0.62} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={13} letterSpacing={1.5} fill="#d8d2c4" opacity={0.85 - 0.3 * dust}>{label}</text> : null}
    {dust > 0 ? (
      <g opacity={dust}>
        {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={x + 8 + random(`kd${x}${y}${i}`) * (w - 16)} cy={y + 3 + random(`ke${x}${y}${i}`) * 6} r={2} fill="#8d887a" />)}
        <rect x={x} y={y - 3} width={w} height={4} fill="#8d887a" opacity={0.35} />
      </g>
    ) : null}
  </g>
);

/** Where box number i (0-based) sits in your corner: filled row by row, three columns. */
export const kahonPos = (i: number) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const jx = (random(`kx${i}`) - 0.5) * 8;
  return { x: SH.pile.cols[col] + jx, y: SH.floor - (row + 1) * SH.pile.h, tilt: (random(`kt${i}`) - 0.5) * 3 };
};

/** The pile in your corner: the first `n` boxes. */
export const Tumpok: React.FC<{ n: number; dust?: number }> = ({ n, dust = 0 }) => (
  <g>
    {Array.from({ length: Math.max(0, Math.min(KAHON_LABELS.length, Math.floor(n))) }).map((_, i) => {
      const p = kahonPos(i);
      const top = i + 3 >= n; // the topmost boxes collect the dust
      return <Kahon key={i} x={p.x} y={p.y} label={KAHON_LABELS[i]} tilt={p.tilt} dust={top ? dust : dust * 0.4} />;
    })}
  </g>
);

/** A box held in the hands at the origin: the lid opens (`open` 0..1) and the phone rises out (`rise` 0..1), its screen lighting up (`glow`). */
export const KahonBukas: React.FC<{ open: number; rise: number; glow: number }> = ({ open, rise, glow }) => {
  const w = 150;
  const h = 96;
  return (
    <g>
      {glow > 0 ? <circle cx={0} cy={-h / 2 - 60 * rise} r={190} fill="url(#shPhone)" opacity={glow} /> : null}
      {/* the phone, rising from inside the box */}
      <g transform={`translate(0,${-h / 2 - 56 * rise})`} opacity={rise > 0.02 ? 1 : 0}>
        <rect x={-26} y={-52} width={52} height={104} rx={8} fill="#16181c" {...ink} strokeWidth={3} />
        <rect x={-21} y={-46} width={42} height={92} rx={5} fill={glow > 0 ? "#dfeeff" : "#2b2f36"} opacity={0.5 + 0.5 * glow} />
      </g>
      {/* box body (front) */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5b5147" {...ink} strokeWidth={3} />
      <rect x={w * 0.24} y={-h / 2} width={w * 0.26} height={h} fill="#463e36" />
      <text x={-w * 0.13} y={h * 0.14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={16} letterSpacing={2} fill="#d8d2c4">PHONE</text>
      {/* lid, hinged at the back edge */}
      <g transform={`translate(0,${-h / 2}) rotate(${-150 * open})`}>
        <rect x={-w / 2} y={-14} width={w} height={14} fill="#6a6056" {...ink} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Pay envelope at the origin (held in a hand). */
export const Sobre: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(-8)`}>
    <rect x={-48} y={-30} width={96} height={60} rx={4} fill="#d9d4c4" {...ink} strokeWidth={3} />
    <path d="M-48,-30 L0,6 L48,-30" fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-30} y={10} width={44} height={6} fill="#8d887a" />
    <rect x={-30} y={20} width={28} height={5} fill="#8d887a" />
  </g>
);

/** A phone at the origin, screen lit by `glow` 0..1; `buzz` shakes it. */
export const Selpon: React.FC<{ glow?: number; buzz?: number }> = ({ glow = 0, buzz = 0 }) => (
  <g transform={`translate(${buzz},0) rotate(-12)`}>
    {glow > 0 ? <circle cx={0} cy={-30} r={170} fill="url(#shPhone)" opacity={glow} /> : null}
    <rect x={-22} y={-44} width={44} height={88} rx={7} fill="#16181c" {...ink} strokeWidth={3} />
    <rect x={-18} y={-38} width={36} height={76} rx={4} fill={glow > 0 ? "#dfeeff" : "#2b2f36"} opacity={0.45 + 0.55 * glow} />
  </g>
);

/** The text that arrives, as a phone screen floating above a figure, centred at (x, y), scaled by `s`. */
export const Mensahe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-118} width={300} height={236} rx={20} fill="#0f1216" stroke="#cfe6ff" strokeWidth={3} />
    <rect x={-150} y={-118} width={300} height={236} rx={20} fill="#cfe6ff" opacity={0.06} />
    <text x={-124} y={-78} fontFamily={FONT.mono} fontWeight={700} fontSize={17} letterSpacing={2} fill="#9fb8d8">NANAY · 11:48 PM</text>
    <line x1={-124} y1={-62} x2={124} y2={-62} stroke="#2a3340" strokeWidth={2} />
    <text x={0} y={-8} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#f4f1e6">NASA OSPITAL</text>
    <text x={0} y={42} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill="#f4f1e6">SI NANAY.</text>
    <text x={0} y={94} textAnchor="middle" fontFamily={FONT.title} fontSize={44} fill={C.hudRed}>KAILANGAN ₱8,000.</text>
  </g>
);

/** Wall calendar showing a month, top-left at the anchor. `flip` 0..1 is a page mid-turn. */
const Kalendaryo: React.FC<{ month: number; flip?: number }> = ({ month, flip = 0 }) => {
  const { x, y, w, h } = SH.calendar;
  return (
    <g>
      <line x1={x + w / 2} y1={y - 16} x2={x + w / 2} y2={y} stroke="#8d887a" strokeWidth={3} />
      <rect x={x} y={y} width={w} height={h} fill="#dcd7c8" {...ink} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={26} fill={C.hudRed} />
      <text x={x + w / 2} y={y + 19} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={15} letterSpacing={2} fill="#fff">{BUWAN[((month % 12) + 12) % 12]}</text>
      <g transform={`translate(${x + w / 2},${y + 26}) scale(1,${1 - 0.9 * flip}) translate(${-(x + w / 2)},${-(y + 26)})`}>
        {Array.from({ length: 4 }).map((_, r) => (
          <g key={r}>
            {Array.from({ length: 6 }).map((_, c) => <rect key={c} x={x + 8 + c * 13} y={y + 36 + r * 17} width={8} height={9} fill={r === 3 && c > 3 ? "#dcd7c8" : "#8d887a"} opacity={0.7} />)}
          </g>
        ))}
      </g>
    </g>
  );
};

const Bumbilya: React.FC<{ x: number; on: boolean }> = ({ x, on }) => (
  <g>
    <line x1={x} y1={SH.ceiling} x2={x} y2={SH.ceiling + 62} stroke="#1a1a1c" strokeWidth={4} />
    <rect x={x - 11} y={SH.ceiling + 60} width={22} height={20} rx={3} fill="#2a2a2e" {...ink} strokeWidth={2.5} />
    {on ? <polygon points={`${x - 16},${SH.ceiling + 96} ${x + 16},${SH.ceiling + 96} ${x + 330},${SH.floor} ${x - 330},${SH.floor}`} fill="url(#bulbCone)" opacity={0.75} /> : null}
    <circle cx={x} cy={SH.ceiling + 98} r={19} fill={on ? "#fff1c4" : "#3a3a3f"} {...ink} strokeWidth={3} />
    {on ? <circle cx={x} cy={SH.ceiling + 98} r={60} fill="url(#shWarm)" /> : null}
  </g>
);

const Bintana: React.FC<{ x: number; moon?: number; dark?: boolean }> = ({ x, moon = -1, dark }) => (
  <g>
    <rect x={x} y={720} width={130} height={140} fill={dark ? "#15223a" : "#0a1020"} {...ink} strokeWidth={5} />
    {moon >= 0 ? <circle cx={x + 18 + 94 * moon} cy={760} r={14} fill="#dfe6ee" /> : null}
    <line x1={x + 65} y1={720} x2={x + 65} y2={860} stroke={C.ink} strokeWidth={6} />
    <line x1={x} y1={790} x2={x + 130} y2={790} stroke={C.ink} strokeWidth={6} />
    {dark ? <polygon points={`${x},${860} ${x + 130},${860} ${x + 230},${SH.floor} ${x - 100},${SH.floor}`} fill="url(#shCool)" opacity={0.7} /> : null}
  </g>
);

const Stars: React.FC = () => (
  <g>
    {Array.from({ length: 18 }).map((_, i) => (
      <circle key={i} cx={30 + random(`sx${i}`) * 1020} cy={40 + random(`sy${i}`) * 520} r={1.3 + random(`sr${i}`) * 1.4} fill="#e9e4d4" opacity={0.25 + 0.3 * random(`so${i}`)} />
    ))}
  </g>
);

/**
 * The cutaway: two rooms side by side under one roof, the street level below. `boxes` fills your corner,
 * `fill` fills Tonton's jar (`broken` >= 0 replaces the jar by the burst at that frame count), `dark` turns the
 * bulbs off (moonlight only; `bulbL` / `bulbR` turn one back on), `dust` greys the pile, `moon` 0..1 moves the moon
 * across the right window, `month` 0..11 sets the calendar. Children stand on `SH.floor`.
 */
export const Apartment: React.FC<{
  boxes?: number; fill?: number; broken?: number; dark?: boolean; bulbL?: boolean; bulbR?: boolean; dust?: number; moon?: number; month?: number; noJar?: boolean; children?: React.ReactNode;
}> = ({ boxes = 0, fill = 0, broken = -1, dark = false, bulbL, bulbR, dust = 0, moon = -1, month = 0, noJar, children }) => {
  const onL = bulbL ?? !dark;
  const onR = bulbR ?? !dark;
  const wall = (on: boolean) => (on ? "#23232a" : "#121318");
  const { left: L, right: R } = SH;
  return (
    <g>
      <SahodDefs />
      <rect width={1080} height={1920} fill="url(#shSky)" />
      <Stars />
      {/* roof slab and parapet */}
      <rect x={0} y={SH.ceiling - 46} width={1080} height={46} fill="#1d1b18" {...ink} strokeWidth={3} />
      <rect x={0} y={SH.ceiling - 62} width={1080} height={16} fill="#2a2824" />
      {/* rooms: back walls */}
      <rect x={L.x0} y={SH.ceiling} width={L.x1 - L.x0} height={SH.floor - SH.ceiling} fill={wall(onL)} />
      <rect x={R.x0} y={SH.ceiling} width={R.x1 - R.x0} height={SH.floor - SH.ceiling} fill={wall(onR)} />
      {/* skirting */}
      <rect x={L.x0} y={SH.floor - 22} width={L.x1 - L.x0} height={22} fill={onL ? "#1a1a1e" : "#0e0e12"} />
      <rect x={R.x0} y={SH.floor - 22} width={R.x1 - R.x0} height={22} fill={onR ? "#1a1a1e" : "#0e0e12"} />
      {/* wall pools from the bulbs */}
      {onL ? <ellipse cx={L.bulb} cy={1020} rx={270} ry={380} fill="url(#shWarm)" opacity={0.55} /> : null}
      {onR ? <ellipse cx={R.bulb} cy={1020} rx={270} ry={380} fill="url(#shWarm)" opacity={0.55} /> : null}
      <Bintana x={70} dark={dark && !onL} />
      <Bintana x={880} moon={moon} dark={dark && !onR} />
      {/* your wall: a small frame; Tonton's wall: the calendar */}
      <rect x={392} y={770} width={88} height={108} fill="#15161a" {...ink} strokeWidth={4} />
      <rect x={404} y={782} width={64} height={84} fill="#2a2f3a" />
      <path d="M404,850 L430,816 L446,836 L468,806 L468,866 L404,866Z" fill="#3a4250" />
      <Kalendaryo month={month} />
      {/* Tonton's table and the jar */}
      <rect x={SH.table.x} y={SH.table.top} width={SH.table.w} height={16} fill="#4a3f33" {...ink} strokeWidth={3} />
      <rect x={SH.table.x + 14} y={SH.table.top + 16} width={14} height={SH.floor - SH.table.top - 16} fill="#3a3128" {...ink} strokeWidth={2.5} />
      <rect x={SH.table.x + SH.table.w - 28} y={SH.table.top + 16} width={14} height={SH.floor - SH.table.top - 16} fill="#3a3128" {...ink} strokeWidth={2.5} />
      {broken >= 0 ? <Basag t={broken} /> : noJar ? null : <Alkansiya fill={fill} />}
      {/* your corner */}
      <ellipse cx={L.stand + 40} cy={SH.floor - 6} rx={150} ry={14} fill="#1b1a1f" opacity={onL ? 1 : 0.4} />
      <Tumpok n={boxes} dust={dust} />
      {/* bulbs */}
      <Bumbilya x={L.bulb} on={onL} />
      <Bumbilya x={R.bulb} on={onR} />
      {/* outer walls and the divider */}
      <rect x={0} y={SH.ceiling} width={L.x0} height={SH.floor - SH.ceiling + 32} fill="#2a2824" {...ink} strokeWidth={3} />
      <rect x={R.x1} y={SH.ceiling} width={1080 - R.x1} height={SH.floor - SH.ceiling + 32} fill="#2a2824" {...ink} strokeWidth={3} />
      <rect x={L.x1} y={SH.ceiling} width={R.x0 - L.x1} height={SH.floor - SH.ceiling} fill="#2a2824" {...ink} strokeWidth={3} />
      {/* floor slab and the street level below */}
      <rect x={0} y={SH.floor} width={1080} height={32} fill="#2a2824" {...ink} strokeWidth={3} />
      <rect x={0} y={SH.floor + 32} width={1080} height={1920 - SH.floor - 32} fill="#0c0d10" />
      {[L, R].map((room, i) => (
        <g key={i}>
          <rect x={room.x0 + 110} y={SH.floor + 70} width={room.x1 - room.x0 - 220} height={300} fill="#15161a" {...ink} strokeWidth={3} />
          {Array.from({ length: 11 }).map((_, k) => <line key={k} x1={room.x0 + 110} y1={SH.floor + 96 + k * 26} x2={room.x1 - 110} y2={SH.floor + 96 + k * 26} stroke="#0a0a0c" strokeWidth={3} />)}
        </g>
      ))}
      <rect x={0} y={1760} width={1080} height={8} fill="#2a2824" />
      {/* the thin floor line of the rooms */}
      <line x1={L.x0} y1={SH.floor} x2={R.x1} y2={SH.floor} stroke="#8d887a" strokeWidth={2} opacity={0.4} />
      {children}
    </g>
  );
};

/* ---------- the hallway ---------- */
/** Depth helpers for the hallway: d = 0 at the camera, 1 at the far opening. */
export const PAS = {
  floor: (d: number) => 1560 - 460 * d,
  ceiling: (d: number) => 560 + 340 * d,
  xL: (d: number) => 470 * d,
  xR: (d: number) => 1080 - 470 * d,
  scale: (d: number) => 1 - 0.6 * d,
};

/**
 * The hallway outside the two rooms, in deep perspective: your door on the left wall, Tonton's on the right (open,
 * warm light spilling out), a bare bulb above, the cool opening to the street at the far end. Characters are
 * placed with `PAS` (floor, scale by depth).
 */
export const Pasilyo: React.FC<{ spill?: number; children?: React.ReactNode }> = ({ spill = 1, children }) => {
  const d1 = 0.2;
  const d2 = 0.42;
  const doorTop = (d: number, side: -1 | 1) => ({ x: side < 0 ? PAS.xL(d) : PAS.xR(d), y: PAS.floor(d) - 0.78 * (PAS.floor(d) - PAS.ceiling(d)) });
  const door = (side: -1 | 1) => {
    const a = doorTop(d1, side);
    const b = doorTop(d2, side);
    return `${a.x},${a.y} ${b.x},${b.y} ${b.x},${PAS.floor(d2)} ${a.x},${PAS.floor(d1)}`;
  };
  return (
    <g>
      <SahodDefs />
      <rect width={1080} height={1920} fill="#07080b" />
      {/* ceiling, floor, walls */}
      <polygon points={`0,${PAS.ceiling(0)} 1080,${PAS.ceiling(0)} ${PAS.xR(1)},${PAS.ceiling(1)} ${PAS.xL(1)},${PAS.ceiling(1)}`} fill="#121317" />
      <polygon points={`0,${PAS.floor(0)} 1080,${PAS.floor(0)} ${PAS.xR(1)},${PAS.floor(1)} ${PAS.xL(1)},${PAS.floor(1)}`} fill="#1b1a1f" />
      <polygon points={`0,${PAS.ceiling(0)} ${PAS.xL(1)},${PAS.ceiling(1)} ${PAS.xL(1)},${PAS.floor(1)} 0,${PAS.floor(0)}`} fill="#1e1e24" />
      <polygon points={`1080,${PAS.ceiling(0)} ${PAS.xR(1)},${PAS.ceiling(1)} ${PAS.xR(1)},${PAS.floor(1)} 1080,${PAS.floor(0)}`} fill="#232329" />
      {/* floor tiles */}
      {[0.08, 0.18, 0.3, 0.44, 0.6, 0.78].map((d) => <line key={d} x1={PAS.xL(d)} y1={PAS.floor(d)} x2={PAS.xR(d)} y2={PAS.floor(d)} stroke="#0e0e12" strokeWidth={3} />)}
      <line x1={540} y1={PAS.floor(0)} x2={540} y2={PAS.floor(1)} stroke="#0e0e12" strokeWidth={3} />
      {/* skirting */}
      <polygon points={`0,${PAS.floor(0)} ${PAS.xL(1)},${PAS.floor(1)} ${PAS.xL(1)},${PAS.floor(1) - 8} 0,${PAS.floor(0) - 22}`} fill="#0e0e12" />
      <polygon points={`1080,${PAS.floor(0)} ${PAS.xR(1)},${PAS.floor(1)} ${PAS.xR(1)},${PAS.floor(1) - 8} 1080,${PAS.floor(0) - 22}`} fill="#0e0e12" />
      {/* the far opening */}
      <rect x={PAS.xL(1)} y={PAS.ceiling(1)} width={PAS.xR(1) - PAS.xL(1)} height={PAS.floor(1) - PAS.ceiling(1)} fill="url(#shExit)" />
      <rect x={PAS.xL(1) + 50} y={PAS.ceiling(1) + 30} width={PAS.xR(1) - PAS.xL(1) - 100} height={PAS.floor(1) - PAS.ceiling(1) - 30} fill="#0c1a2c" />
      <ellipse cx={540} cy={PAS.floor(1)} rx={160} ry={40} fill="url(#shCool)" />
      {/* your door (closed) */}
      <polygon points={door(-1)} fill="#2d241c" {...ink} strokeWidth={4} />
      <circle cx={PAS.xL(d2) - 18} cy={PAS.floor(d2) - 150} r={6} fill="#8d887a" />
      <text x={(PAS.xL(d1) + PAS.xL(d2)) / 2} y={(doorTop(d1, -1).y + doorTop(d2, -1).y) / 2 + 40} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={18} letterSpacing={3} fill="#8d887a">1-A</text>
      {/* Tonton's door, ajar, light inside */}
      <polygon points={door(1)} fill="#f0d9a0" opacity={0.9 * spill} />
      <polygon points={`${PAS.xR(d1)},${doorTop(d1, 1).y} ${PAS.xR(d1) - 60},${doorTop(d1, 1).y + 20} ${PAS.xR(d1) - 60},${PAS.floor(d1) - 10} ${PAS.xR(d1)},${PAS.floor(d1)}`} fill="#2d241c" {...ink} strokeWidth={4} />
      <polygon points={`${PAS.xR(d1)},${PAS.floor(d1)} ${PAS.xR(d2)},${PAS.floor(d2)} ${PAS.xR(d2) - 300},${PAS.floor(d2) + 70} ${PAS.xR(d1) - 420},${PAS.floor(d1) + 10}`} fill="url(#shSpill)" opacity={spill} />
      {/* the bulb */}
      <line x1={520} y1={PAS.ceiling(0.3)} x2={520} y2={PAS.ceiling(0.3) + 40} stroke="#1a1a1c" strokeWidth={3} />
      <circle cx={520} cy={PAS.ceiling(0.3) + 52} r={13} fill="#fff1c4" {...ink} strokeWidth={2.5} />
      <circle cx={520} cy={PAS.ceiling(0.3) + 52} r={70} fill="url(#shWarm)" />
      <ellipse cx={520} cy={PAS.floor(0.3) - 10} rx={300} ry={60} fill="url(#shWarm)" opacity={0.5} />
      {children}
    </g>
  );
};

/** A small plastic bag of coins at the origin: the yellow accent leaving the room with Tonton. */
export const Supot: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-6,0 L6,0 L10,14 L30,70 Q0,86 -30,70 L-10,14Z" fill="#e9e4d4" {...ink} strokeWidth={3} opacity={0.9} />
    <circle cx={-8} cy={60} r={8} fill={C.capYellow} stroke="#8a6a12" strokeWidth={2} />
    <circle cx={8} cy={64} r={8} fill={C.capYellow} stroke="#8a6a12" strokeWidth={2} />
    <circle cx={0} cy={50} r={8} fill={C.capYellow} stroke="#8a6a12" strokeWidth={2} />
  </g>
);
