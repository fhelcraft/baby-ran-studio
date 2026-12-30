import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF } from "./Pinoy";

/**
 * Sets for the mindset comparison "Ganado o Disiplinado": two farm plots side by side at night, in the mindset
 * look (near-black, one soft moonlight pool per figure, a thin floor line, greys and off-white). The only accent
 * colour is the brand yellow, and it belongs to the ripe palay in the last beat. Anchors in `GD`.
 */
export const GD = {
  floor: PF.floor,
  horizon: 1250,
  /** the two plots (x range), where each figure stands, and where his row of plants goes */
  left: { x0: 70, x1: 470, stand: 330, row: [130, 290] as [number, number] },
  right: { x0: 610, x1: 1010, stand: 750, row: [820, 960] as [number, number] },
  post: 540,
  moon: [830, 430] as [number, number],
  /** the medium set: one plot fills the frame */
  near: { floor: 1700, row: [200, 880] as [number, number] },
};

const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const };

/** Hex colour lerp. */
export const mix = (a: string, b: string, t: number) => {
  const k = Math.max(0, Math.min(1, t));
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};

export const PitakDefs: React.FC = () => (
  <defs>
    <linearGradient id="gdSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#06070a" />
      <stop offset="0.7" stopColor="#0e1016" />
      <stop offset="1" stopColor="#181a1f" />
    </linearGradient>
    <radialGradient id="gdMoon">
      <stop offset="0" stopColor="#dcd7c8" stopOpacity={0.3} />
      <stop offset="1" stopColor="#dcd7c8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="gdPool">
      <stop offset="0" stopColor="#cfd3d8" stopOpacity={0.2} />
      <stop offset="1" stopColor="#cfd3d8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="gdGold">
      <stop offset="0" stopColor={C.capYellow} stopOpacity={0.42} />
      <stop offset="1" stopColor={C.capYellow} stopOpacity={0} />
    </radialGradient>
  </defs>
);

/**
 * One rice plant, base at (x, base). `growth` 0..1 from a two-leaf sprout to a tall stalk; `dry` 0..1 turns it
 * brown and bends it to the ground; `ripe` 0..1 adds the golden grain heads (the only yellow in the video).
 */
export const Palay: React.FC<{ x: number; base: number; growth: number; dry?: number; ripe?: number; seed?: number; scale?: number; wind?: number }> = ({ x, base, growth, dry = 0, ripe = 0, seed = 0, scale = 1, wind = 1 }) => {
  const frame = useCurrentFrame();
  const g = Math.max(0.03, Math.min(1, growth));
  const h = (34 + 250 * g) * scale;
  const sway = Math.sin(frame / 15 + seed * 1.7) * (2 + 8 * g) * scale * (1 - 0.8 * dry) * wind;
  const col = mix(mix("#8f9a87", "#b9ad72", ripe), "#4f463a", dry);
  const blades = g < 0.25 ? [-1, 1] : [-1, -0.45, 0.45, 1];
  const blade = (k: number) => {
    const len = h * (0.6 + 0.4 * (1 - Math.abs(k)));
    const droop = dry * (0.55 + 0.35 * Math.abs(k));
    const tipX = k * (16 + 44 * g) * scale + sway + k * droop * len * 0.9;
    const tipY = -len * (1 - droop * 0.8);
    const cx = k * 8 * scale + sway * 0.4 + k * droop * len * 0.2;
    const cy = -len * 0.6 * (1 - droop * 0.3);
    return { d: `M0,0 Q${cx},${cy} ${tipX},${tipY}`, tip: [tipX, tipY] as [number, number] };
  };
  const w = (5 + 4 * g) * scale;
  return (
    <g transform={`translate(${x},${base})`}>
      {g > 0.3 ? blades.map((k, i) => <path key={`i${i}`} d={blade(k).d} stroke={C.ink} strokeWidth={w + 4} fill="none" strokeLinecap="round" opacity={0.9} />) : null}
      {blades.map((k, i) => <path key={i} d={blade(k).d} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />)}
      {ripe > 0
        ? blades.slice(1, 3).concat(g > 0.9 ? [blades[0]] : []).map((k, i) => {
            const [tx, ty] = blade(k).tip;
            const head = mix("#b9ad72", C.capYellow, ripe);
            return (
              <g key={`h${i}`} transform={`translate(${tx},${ty}) rotate(${k * 28 + sway * 1.5})`} opacity={Math.min(1, ripe * 1.5)}>
                {[0, 1, 2, 3, 4, 5].map((j) => (
                  <ellipse key={j} cx={k * j * 5 * scale} cy={j * 11 * scale} rx={6 * scale} ry={9 * scale} fill={head} stroke={C.ink} strokeWidth={2} />
                ))}
              </g>
            );
          })
        : null}
    </g>
  );
};

/** Small mono trait label, centred at (x, y), with a short tick under it. `on` 0..1 fades it. */
export const Tatak: React.FC<{ x: number; y: number; text: string; on?: number }> = ({ x, y, text, on = 1 }) => (
  <g opacity={Math.max(0, Math.min(1, on))}>
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={28} letterSpacing={7} fill="#cfcabd">{text}</text>
    <line x1={x} y1={y + 18} x2={x} y2={y + 50} stroke="#8d887a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Galvanised bucket hanging from the hand at the origin. `tilt` in degrees (positive pours to the right). */
export const Timba: React.FC<{ tilt?: number; scale?: number }> = ({ tilt = 0, scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(${tilt})`}>
    <path d="M-40,48 Q0,-6 40,48" stroke={C.ink} strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M-40,48 Q0,-6 40,48" stroke="#8a8f96" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-50,48 L50,48 L40,152 L-40,152Z" fill="#6e7278" {...ink} strokeWidth={4.5} />
    <path d="M16,48 L50,48 L40,152 L16,152Z" fill="#565a61" />
    <rect x={-54} y={42} width={108} height={14} rx={4} fill="#8a8f96" {...ink} strokeWidth={3.5} />
  </g>
);

/** Where the lip of a tilted bucket is, relative to the hand (so a stream can start there). */
export const timbaLip = (tilt: number, scale = 1): [number, number] => {
  const a = (tilt * Math.PI) / 180;
  const px = (tilt >= 0 ? 50 : -50) * scale;
  const py = 48 * scale;
  return [px * Math.cos(a) - py * Math.sin(a), px * Math.sin(a) + py * Math.cos(a)];
};

/** A stream of water from `from` to `to`, moving; `on` 0..1 fades it. Small splash at the target. */
export const Agos: React.FC<{ from: [number, number]; to: [number, number]; on?: number }> = ({ from, to, on = 1 }) => {
  const frame = useCurrentFrame();
  if (on <= 0) return null;
  const cx = from[0] + (to[0] - from[0]) * 0.25;
  const cy = from[1] + (to[1] - from[1]) * 0.08;
  return (
    <g opacity={Math.min(1, on)}>
      <path d={`M${from[0]},${from[1]} Q${cx},${cy} ${to[0]},${to[1]}`} stroke="#a9bfd3" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={-frame * 9} />
      <path d={`M${from[0]},${from[1]} Q${cx},${cy} ${to[0]},${to[1]}`} stroke="#dbe6f0" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeDasharray="10 18" strokeDashoffset={-frame * 11} opacity={0.7} />
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 7) % 20) / 20;
        const dx = (i - 1) * 26 + Math.sin(i * 4) * 6;
        return <ellipse key={i} cx={to[0] + dx * (0.5 + t)} cy={to[1] - 6 - 24 * Math.sin(t * Math.PI)} rx={5} ry={4} fill="#a9bfd3" opacity={1 - t} />;
      })}
    </g>
  );
};

/** Seedling sack, bottom centre at the origin. `down` 0..1 topples it onto its side. */
export const Sako: React.FC<{ down?: number; scale?: number }> = ({ down = 0, scale = 1 }) => (
  <g transform={`scale(${scale}) rotate(${-82 * down}) translate(0,${8 * down})`}>
    <path d="M-60,0 L60,0 L52,-150 Q0,-172 -52,-150Z" fill="#5e5a50" {...ink} strokeWidth={4.5} />
    <path d="M-52,-150 Q0,-172 52,-150 L40,-178 L-40,-178Z" fill="#4a463e" {...ink} strokeWidth={3.5} />
    <rect x={-22} y={-196} width={44} height={22} rx={6} fill="#8d887a" {...ink} strokeWidth={3} />
    <line x1={-30} y1={-60} x2={30} y2={-60} stroke="#4a463e" strokeWidth={5} strokeLinecap="round" />
    <line x1={-26} y1={-100} x2={26} y2={-100} stroke="#4a463e" strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Stars: React.FC<{ n?: number; seed?: string }> = ({ n = 26, seed = "gd" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={40 + random(`${seed}x${i}`) * 1000} cy={120 + random(`${seed}y${i}`) * 900} r={1.4 + random(`${seed}r${i}`) * 1.6} fill="#e9e4d4" opacity={0.25 + 0.3 * Math.abs(Math.sin(frame / 40 + i))} />
      ))}
    </g>
  );
};

const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 40 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 9} fill="url(#gdMoon)" />
    <circle cx={x} cy={y} r={r} fill="#dcd7c8" />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#c4bfb0" />
    <circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 0.12} fill="#c4bfb0" />
  </g>
);

/** Distant treeline silhouette along `y`. */
const Gubat: React.FC<{ y: number; seed?: string }> = ({ y, seed = "tl" }) => (
  <path
    d={`M0,${y + 40} ${Array.from({ length: 28 }).map((_, i) => `L${i * 40},${y - 10 - random(`${seed}${i}`) * 46}`).join(" ")} L1120,${y + 40}Z`}
    fill="#0a0b0e"
  />
);

/**
 * Wide: the two plots at night. The left plot belongs to Ganado, the right to Disiplinado, a post between them,
 * one moonlight pool over each. `gold` 0..1 warms the right pool (the harvest). Children stand on `GD.floor`.
 */
export const Pitak: React.FC<{ gold?: number; children?: React.ReactNode }> = ({ gold = 0, children }) => {
  const floor = GD.floor;
  const plot = (x0: number, x1: number) => (
    <g>
      <rect x={x0} y={floor - 170} width={x1 - x0} height={190} rx={10} fill="#1c1812" stroke="#272219" strokeWidth={4} />
      {[0, 1, 2].map((i) => <line key={i} x1={x0 + 16} y1={floor - 130 + i * 44} x2={x1 - 16} y2={floor - 130 + i * 44} stroke="#120f0b" strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={x0 + 30 + random(`cl${x0}${i}`) * (x1 - x0 - 60)} cy={floor - 150 + random(`cy${x0}${i}`) * 150} rx={9} ry={5} fill="#262118" />)}
    </g>
  );
  return (
    <g>
      <PitakDefs />
      <rect width={1080} height={1920} fill="url(#gdSky)" />
      <Stars />
      <Moon x={GD.moon[0]} y={GD.moon[1]} />
      <Gubat y={GD.horizon} />
      {/* ground */}
      <rect x={0} y={GD.horizon + 30} width={1080} height={1920 - GD.horizon - 30} fill="#15130f" />
      <rect x={0} y={GD.horizon + 30} width={1080} height={10} fill="#201c16" />
      {/* light pools */}
      <ellipse cx={(GD.left.x0 + GD.left.x1) / 2} cy={floor - 120} rx={380} ry={420} fill="url(#gdPool)" />
      <ellipse cx={(GD.right.x0 + GD.right.x1) / 2} cy={floor - 120} rx={380} ry={420} fill="url(#gdPool)" />
      {gold > 0 ? <ellipse cx={(GD.right.x0 + GD.right.x1) / 2} cy={floor - 150} rx={420} ry={460} fill="url(#gdGold)" opacity={gold} /> : null}
      {plot(GD.left.x0, GD.left.x1)}
      {plot(GD.right.x0, GD.right.x1)}
      {/* the post between the plots */}
      <rect x={GD.post - 8} y={floor - 200} width={16} height={200} fill="#3a342b" {...ink} strokeWidth={3} />
      <rect x={GD.post - 26} y={floor - 190} width={52} height={10} rx={3} fill="#4a4336" {...ink} strokeWidth={3} />
      {/* the thin floor line */}
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke="#8d887a" strokeWidth={2} opacity={0.4} />
      {children}
    </g>
  );
};

/**
 * Medium: one plot fills the frame (side -1 = Ganado's left plot, 1 = Disiplinado's right plot). The boundary post
 * stands at the inner edge. Bigger clods and furrows than the wide set. Children stand on `GD.near.floor`.
 */
export const PitakMalapit: React.FC<{ side: -1 | 1; children?: React.ReactNode }> = ({ side, children }) => {
  const floor = GD.near.floor;
  const postX = side < 0 ? 1010 : 70;
  return (
    <g>
      <PitakDefs />
      <rect width={1080} height={1920} fill="url(#gdSky)" />
      <Stars n={18} seed="gdn" />
      {side < 0 ? <Moon x={880} y={380} r={34} /> : <Moon x={200} y={380} r={34} />}
      <Gubat y={1180} seed="tn" />
      <rect x={0} y={1210} width={1080} height={710} fill="#15130f" />
      <rect x={0} y={1210} width={1080} height={10} fill="#201c16" />
      <ellipse cx={540} cy={floor - 160} rx={520} ry={480} fill="url(#gdPool)" />
      {/* tilled strip */}
      <rect x={-20} y={floor - 230} width={1120} height={250} fill="#1c1812" stroke="#272219" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={floor - 190 + i * 50} x2={1080} y2={floor - 190 + i * 50} stroke="#120f0b" strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={random(`nc${i}`) * 1080} cy={floor - 210 + random(`ny${i}`) * 200} rx={12 + random(`nr${i}`) * 8} ry={6} fill="#262118" />)}
      {[0, 1, 2].map((i) => <ellipse key={`s${i}`} cx={120 + random(`st${i}`) * 840} cy={floor - 40 + random(`sy${i}`) * 20} rx={14} ry={8} fill="#3a352c" {...ink} strokeWidth={2.5} />)}
      {/* boundary post */}
      <rect x={postX - 10} y={floor - 260} width={20} height={260} fill="#3a342b" {...ink} strokeWidth={3} />
      <rect x={postX - 32} y={floor - 248} width={64} height={12} rx={3} fill="#4a4336" {...ink} strokeWidth={3} />
      <line x1={0} y1={floor} x2={1080} y2={floor} stroke="#8d887a" strokeWidth={2} opacity={0.4} />
      {children}
    </g>
  );
};

/**
 * Insert: one plant close, a bucket held from the upper left pouring on it, the soil mound below. Draw it over a
 * blurred `Pitak`. `growth` is the plant, `tilt` the bucket, `pour` 0..1 the stream.
 */
export const TimbaInsert: React.FC<{ growth: number; tilt?: number; pour?: number }> = ({ growth, tilt = 58, pour = 1 }) => {
  const frame = useCurrentFrame();
  const hand: [number, number] = [330, 820];
  const sc = 2.2;
  const lip = timbaLip(tilt, sc);
  const target: [number, number] = [560, 1500];
  const bob = Math.sin(frame / 9) * 3;
  return (
    <g>
      <PitakDefs />
      <ellipse cx={560} cy={1420} rx={520} ry={420} fill="url(#gdPool)" />
      {/* soil mound */}
      <path d="M-20,1920 L-20,1640 Q200,1540 560,1520 Q900,1540 1100,1640 L1100,1920Z" fill="#1c1812" {...ink} strokeWidth={5} />
      <path d="M60,1660 Q300,1600 560,1590 Q820,1600 1020,1660" stroke="#120f0b" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M160,1740 Q400,1700 560,1690 Q760,1700 960,1740" stroke="#120f0b" strokeWidth={7} fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={80 + random(`ic${i}`) * 920} cy={1600 + random(`iy${i}`) * 220} rx={16 + random(`ir${i}`) * 10} ry={8} fill="#262118" />)}
      {/* the wet patch */}
      <ellipse cx={560} cy={1530} rx={120 + 40 * pour} ry={26} fill="#0f0d0a" opacity={0.8 * pour} />
      <Palay x={560} base={1522} growth={growth} scale={sc} seed={3} />
      {/* the arm from off frame and the bucket */}
      <g transform={`translate(0,${bob})`}>
        <path d={`M-80,560 L${hand[0]},${hand[1]}`} stroke={C.ink} strokeWidth={80} strokeLinecap="round" />
        <path d={`M-80,560 L${hand[0]},${hand[1]}`} stroke="#f4f1e6" strokeWidth={62} strokeLinecap="round" />
        <g transform={`translate(${hand[0]},${hand[1]})`}><Timba tilt={tilt} scale={sc} /></g>
        <Agos from={[hand[0] + lip[0], hand[1] + lip[1]]} to={target} on={pour} />
      </g>
    </g>
  );
};
