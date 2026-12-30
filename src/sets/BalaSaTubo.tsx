import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Sets for "Bala sa Tubo" (bl): the pipe yard with the ring pipe, the pipe close-up, the ring alone in the dark,
 * a small apartment by its door, a jeepney waiting shed in the rain, a park at night, a milk tea shop, a rooftop,
 * and the phone screens. Same flat ink style as `Pinoy.tsx`; anchors in `TB`. New file: nothing shared changes.
 */
export const TB = {
  floor: 1660,
  ring: { cx: 670, cy: 1025, r: 265, w: 74 },
  mouth: [318, 1290] as [number, number],
  // apartment
  door: { x: 700, y: 820, w: 230 },
  sofa: { x: 70, y: 1330, w: 420 },
  // milk tea shop
  table: { x: 540, top: 1400, w: 420 },
  seatHip: 1450,
  // rooftop
  parapet: 1330,
};
const R = TB.ring;
/** Length of the straight spur from the mouth to the bottom of the ring. */
export const SPUR = R.cx - TB.mouth[0];
export const RING_LEN = 2 * Math.PI * R.r;

/** Point `d` px along the bullet's path: in through the spur, then round the ring (counter-clockwise on screen) forever. */
export const pathPt = (d: number): [number, number] => {
  if (d <= SPUR) return [TB.mouth[0] + d, TB.mouth[1]];
  const a = (((d - SPUR) % RING_LEN) / R.r);
  return [R.cx + R.r * Math.sin(a), R.cy + R.r * Math.cos(a)];
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const TBDefs: React.FC = () => (
  <defs>
    <linearGradient id="tbSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0d0f17" />
      <stop offset="0.6" stopColor="#1c1a28" />
      <stop offset="1" stopColor="#2e2430" />
    </linearGradient>
    <linearGradient id="tbCone" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3a8" stopOpacity={0.34} />
      <stop offset="1" stopColor="#ffe3a8" stopOpacity={0.02} />
    </linearGradient>
    <radialGradient id="tbWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tbAmber">
      <stop offset="0" stopColor="#ffb347" stopOpacity={0.9} />
      <stop offset="0.35" stopColor="#ff8a2a" stopOpacity={0.35} />
      <stop offset="1" stopColor="#ff8a2a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tbBlue">
      <stop offset="0" stopColor="#8fc4ff" stopOpacity={0.55} />
      <stop offset="1" stopColor="#8fc4ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tbPink">
      <stop offset="0" stopColor="#ff7ab8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#ff7ab8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tbTv">
      <stop offset="0" stopColor="#9fd0ff" stopOpacity={0.4} />
      <stop offset="1" stopColor="#9fd0ff" stopOpacity={0} />
    </radialGradient>
  </defs>
);

const Stars: React.FC<{ n?: number; h?: number; seed: string }> = ({ n = 36, h = 700, seed }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * h} r={1.4 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.35 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
    </g>
  );
};

// ---------- the bullet ----------
/** A glowing bullet with a fading trail; `pts` = positions, newest first. */
export const Spark: React.FC<{ pts: [number, number][]; size?: number }> = ({ pts, size = 1 }) => {
  if (!pts.length) return null;
  const [hx, hy] = pts[0];
  return (
    <g>
      <circle cx={hx} cy={hy} r={90 * size} fill="url(#tbAmber)" />
      {pts.slice(1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={(13 - i * 1.2) * size} fill="#ffb347" opacity={0.75 * (1 - i / pts.length)} />
      ))}
      <circle cx={hx} cy={hy} r={15 * size} fill="#fff1c4" stroke="#ff8a2a" strokeWidth={5 * size} />
    </g>
  );
};
/** Trail points for a bullet `d` px along the ring path. */
export const trail = (d: number, n = 9, step = 16): [number, number][] => Array.from({ length: n }).map((_, k) => pathPt(Math.max(0, d - k * step)));

/** A small dark pistol, grip at the hand (0,0), barrel pointing right (`dir` -1 = left). `kick` 0..1 tips it up. */
export const Baril: React.FC<{ dir?: number; kick?: number }> = ({ dir = 1, kick = 0 }) => (
  <g transform={`scale(${dir},1) rotate(${-24 * kick})`}>
    <path d="M-10,-4 L-20,44 L4,48 L12,-4Z" fill="#26262a" {...ink} strokeWidth={4} />
    <rect x={-16} y={-26} width={98} height={26} rx={5} fill="#3a3c42" {...ink} strokeWidth={4} />
    <line x1={-6} y1={-18} x2={70} y2={-18} stroke="#55585f" strokeWidth={4} />
    <path d="M6,0 q8,18 20,0" stroke={C.ink} strokeWidth={4} fill="none" />
  </g>
);

/** Muzzle flash at (x, y), `t` 0..1 (1 = just fired). */
export const Flash: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${0.6 + 0.6 * t})`} opacity={t}>
      <circle r={120} fill="url(#tbAmber)" />
      <path d="M0,-38 L14,-12 L46,-16 L20,4 L36,32 L4,16 L-18,40 L-12,8 L-44,-4 L-12,-14Z" fill="#fff1c4" stroke="#ff8a2a" strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

// ---------- the ring pipe ----------
const STEEL = "#4d555c";
const STEEL_LIT = "#6f7a82";
const RUST = "#7a4a2e";
/** The ring and its spur, with flanges, bolts and rust; supports to the floor unless `float`. */
export const RingPipe: React.FC<{ float?: boolean; glow?: number }> = ({ float, glow = 0 }) => {
  const [mx, my] = TB.mouth;
  const w = R.w;
  return (
    <g>
      {!float ? (
        <g>
          {[[555, 1250], [785, 1250], [410, my + w / 2]].map(([x, top], i) => (
            <g key={i}>
              <path d={`M${x - 26},${top} L${x - 46},${TB.floor - 30} L${x + 46},${TB.floor - 30} L${x + 26},${top}Z`} fill="#5b574f" {...ink} strokeWidth={5} />
              <line x1={x + 10} y1={top + 20} x2={x + 22} y2={TB.floor - 40} stroke="#47443e" strokeWidth={8} />
              <rect x={x - 66} y={TB.floor - 34} width={132} height={34} fill="#45423c" {...ink} strokeWidth={5} />
            </g>
          ))}
        </g>
      ) : null}
      {/* ring: ink edge, steel body, lit top edge, shadow underside */}
      <circle cx={R.cx} cy={R.cy} r={R.r} fill="none" stroke={C.ink} strokeWidth={w + 12} />
      <circle cx={R.cx} cy={R.cy} r={R.r} fill="none" stroke={STEEL} strokeWidth={w} />
      <circle cx={R.cx} cy={R.cy} r={R.r + w * 0.28} fill="none" stroke={STEEL_LIT} strokeWidth={10} strokeDasharray={`${RING_LEN * 0.4} ${RING_LEN}`} transform={`rotate(-160 ${R.cx} ${R.cy})`} />
      <circle cx={R.cx} cy={R.cy} r={R.r - w * 0.3} fill="none" stroke="#3a4046" strokeWidth={12} />
      {/* rust streaks */}
      {[0.4, 1.9, 3.3, 4.6].map((a, i) => (
        <circle key={i} cx={R.cx + R.r * Math.sin(a)} cy={R.cy + R.r * Math.cos(a)} r={22 + 6 * i} fill={RUST} opacity={0.45} />
      ))}
      {/* spur */}
      <rect x={mx} y={my - w / 2} width={R.cx - mx} height={w} fill={STEEL} stroke={C.ink} strokeWidth={6} />
      <line x1={mx + 4} y1={my - w * 0.28} x2={R.cx - 40} y2={my - w * 0.28} stroke={STEEL_LIT} strokeWidth={9} />
      <circle cx={R.cx} cy={my} r={w * 0.5} fill={STEEL} />
      {/* mouth flange: the open end, dark inside */}
      <rect x={mx - 14} y={my - w / 2 - 16} width={26} height={w + 32} rx={6} fill="#5d666d" {...ink} strokeWidth={5} />
      <ellipse cx={mx - 2} cy={my} rx={9} ry={w / 2 - 6} fill="#0a0a0c" />
      {/* flanges round the ring */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.39;
        const x = R.cx + R.r * Math.sin(a);
        const y = R.cy + R.r * Math.cos(a);
        const deg = (-a * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${deg})`}>
            <rect x={-w / 2 - 12} y={-11} width={w + 24} height={22} rx={5} fill="#5d666d" {...ink} strokeWidth={4} />
            <circle cx={-w / 2 - 2} cy={0} r={4} fill={C.ink} />
            <circle cx={w / 2 + 2} cy={0} r={4} fill={C.ink} />
          </g>
        );
      })}
      {glow > 0 ? <circle cx={R.cx} cy={R.cy} r={R.r + 60} fill="none" stroke="#ff8a2a" strokeWidth={30} opacity={0.12 * glow} /> : null}
    </g>
  );
};

/**
 * 1. The pipe yard at night: an empty lot behind an old factory, a chain-link fence, one floodlight on a pole,
 * puddles on cracked concrete, and the ring pipe on concrete stands. `inPipe` is drawn over the pipe (bullets),
 * `children` last (characters).
 */
export const Tubuhan: React.FC<{ inPipe?: React.ReactNode; children?: React.ReactNode; flood?: number }> = ({ inPipe, children, flood = 1 }) => {
  const frame = useCurrentFrame();
  const buzz = 0.92 + 0.08 * random(`tbf${Math.floor(frame / 3)}`);
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1920} fill="url(#tbSky)" />
      <Stars seed="tbs" h={640} />
      <circle cx={880} cy={300} r={54} fill="#e9e4cc" opacity={0.85} />
      <circle cx={880} cy={300} r={160} fill="url(#tbWarm)" opacity={0.25} />
      {/* factory silhouette */}
      <g fill="#15141b" stroke={C.ink} strokeWidth={4}>
        <rect x={-20} y={820} width={380} height={460} />
        <path d="M-20,820 L60,760 L140,820 L220,760 L300,820 L360,780 L360,820Z" />
        <rect x={60} y={560} width={46} height={260} />
        <rect x={150} y={620} width={38} height={200} />
        <rect x={820} y={900} width={300} height={380} />
        <rect x={900} y={700} width={52} height={200} />
      </g>
      {[[40, 900], [120, 900], [200, 900], [40, 990], [280, 990], [860, 960], [940, 960], [1020, 1040]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={36} height={44} fill={i % 3 === 0 ? C.amber : "#2a2833"} opacity={0.8} {...ink} strokeWidth={3} />
      ))}
      <path d={`M60,560 q-30,-60 10,-120 q40,-50 0,-110`} stroke="#3a3744" strokeWidth={26} fill="none" opacity={0.5} strokeLinecap="round" />
      {/* ground */}
      <rect x={0} y={1280} width={1080} height={640} fill="#26242a" />
      <line x1={0} y1={1280} x2={1080} y2={1280} {...ink} strokeWidth={5} />
      {/* fence */}
      <g opacity={0.8}>
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={1080} x2={i * 100} y2={1290} stroke="#4a4852" strokeWidth={7} />)}
        <line x1={0} y1={1086} x2={1080} y2={1086} stroke="#4a4852" strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, i) => (
          <g key={`m${i}`} stroke="#3c3a44" strokeWidth={2.5}>
            <line x1={i * 50} y1={1090} x2={i * 50 + 200} y2={1290} />
            <line x1={i * 50 + 200} y1={1090} x2={i * 50} y2={1290} />
          </g>
        ))}
        <rect x={830} y={1130} width={170} height={70} fill="#b8b2a0" {...ink} strokeWidth={4} />
        <text x={915} y={1176} textAnchor="middle" fontFamily={FONT.title} fontSize={30} fill={C.alertRed}>BAWAL PUMASOK</text>
      </g>
      {/* cracks and puddles */}
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${random(`tbc${i}`) * 1080},${1320 + random(`tbd${i}`) * 560} l${30 + random(`tbe${i}`) * 50},${10} l${20},${-14} l${30},${8}`} stroke="#1a191e" strokeWidth={4} fill="none" />
      ))}
      <ellipse cx={820} cy={1780} rx={210} ry={34} fill="#3a3d4c" opacity={0.8} />
      <ellipse cx={820} cy={1780} rx={120} ry={14} fill="#e9e4cc" opacity={0.12 + 0.04 * Math.sin(frame / 9)} />
      <ellipse cx={180} cy={1840} rx={150} ry={26} fill="#34374a" opacity={0.7} />
      {/* floodlight */}
      <rect x={1000} y={360} width={18} height={1300} fill="#2a2830" {...ink} strokeWidth={4} />
      <rect x={950} y={340} width={90} height={44} rx={6} fill="#3a3842" {...ink} strokeWidth={4} />
      <rect x={958} y={378} width={74} height={10} fill="#fff1c4" opacity={buzz * flood} />
      <path d={`M960,386 L1030,386 L1080,1660 L360,1660Z`} fill="url(#tbCone)" opacity={0.75 * buzz * flood} />
      <ellipse cx={700} cy={1620} rx={420} ry={90} fill="url(#tbWarm)" opacity={0.35 * flood} />
      <RingPipe />
      {inPipe}
      {children}
    </g>
  );
};

/** Bullets as seen through the pipe wall: a warm patch of the pipe lights up where each one is. */
export const PipeGlow: React.FC<{ at: [number, number][] }> = ({ at }) => (
  <g>{at.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={70} fill="url(#tbAmber)" opacity={0.7} />)}</g>
);

/**
 * 2. Close on the pipe: a fat section of the ring arcs across the frame with flanges and bolts, over the dark,
 * soft yard. `sparks` = positions 0..1 along the visible arc (left to right).
 */
export const CLOSE = { cx: 540, cy: 1980, r: 1260, w: 250 };
export const closePt = (t: number): [number, number] => {
  const a = -0.62 + 1.24 * t;
  return [CLOSE.cx + CLOSE.r * Math.sin(a), CLOSE.cy - CLOSE.r * Math.cos(a)];
};
export const TuboClose: React.FC<{ sparks?: number[]; children?: React.ReactNode }> = ({ sparks = [], children }) => {
  const frame = useCurrentFrame();
  const { cx, cy, r, w } = CLOSE;
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1920} fill="#121219" />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={random(`tcb${i}`) * 1080} cy={1100 + random(`tcy${i}`) * 700} r={30 + random(`tcr${i}`) * 60} fill={i % 3 ? "#ffe3a8" : "#8fa0c8"} opacity={0.06 + 0.04 * Math.sin(frame / 20 + i)} />
      ))}
      <circle cx={980} cy={300} r={520} fill="url(#tbWarm)" opacity={0.25} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.ink} strokeWidth={w + 16} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={STEEL} strokeWidth={w} />
      <circle cx={cx} cy={cy} r={r + w * 0.3} fill="none" stroke={STEEL_LIT} strokeWidth={24} />
      <circle cx={cx} cy={cy} r={r - w * 0.32} fill="none" stroke="#3a4046" strokeWidth={34} />
      {[0.12, 0.3, 0.7, 0.86].map((t, i) => {
        const [x, y] = closePt(t);
        return <ellipse key={i} cx={x} cy={y + 20} rx={60 + i * 10} ry={34} fill={RUST} opacity={0.4} />;
      })}
      {[0.02, 0.5, 0.98].map((t, i) => {
        const [x, y] = closePt(t);
        const deg = (-0.62 + 1.24 * t) * (180 / Math.PI);
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${deg})`}>
            <rect x={-28} y={-w / 2 - 30} width={56} height={w + 60} rx={8} fill="#5d666d" {...ink} strokeWidth={6} />
            {[-1, -0.33, 0.33, 1].map((k) => <circle key={k} cx={0} cy={k * (w / 2 + 12)} r={9} fill="#2a2e33" {...ink} strokeWidth={3} />)}
          </g>
        );
      })}
      {sparks.map((t, i) => {
        const pts = Array.from({ length: 10 }).map((_, k) => closePt(t - k * 0.018));
        return <Spark key={i} pts={pts} size={2} />;
      })}
      {children}
    </g>
  );
};

/** 3. The ring alone in the dark, floating, fog under it: the insert for "they go round, month after month". */
export const TuboDilim: React.FC<{ children?: React.ReactNode; inPipe?: React.ReactNode }> = ({ children, inPipe }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1920} fill="#0b0b10" />
      <circle cx={R.cx} cy={R.cy} r={620} fill="url(#tbAmber)" opacity={0.12} />
      {Array.from({ length: 7 }).map((_, i) => (
        <ellipse key={i} cx={(random(`tdx${i}`) * 1300 + frame * (0.6 + i * 0.1)) % 1300 - 110} cy={1260 + i * 22} rx={260} ry={40} fill="#2a2a36" opacity={0.35} />
      ))}
      <RingPipe float />
      {inPipe}
      {children}
    </g>
  );
};

// ---------- 4. the apartment by the door ----------
/**
 * A small rented apartment at night: the front door on the right (open 0..1, hallway light spilling in), a sofa on
 * the left lit blue by a TV off-frame, a framed photo of the couple on the wall, a shoe rack. `bag` draws the packed
 * duffel by the door when the character does not hold it.
 */
export const Apartment: React.FC<{ open?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ open = 0, children, front }) => {
  const frame = useCurrentFrame();
  const D = TB.door;
  const S = TB.sofa;
  const tv = 0.8 + 0.2 * random(`aptv${Math.floor(frame / 4)}`);
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1400} fill="#3a3038" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={i * 40} y1={0} x2={i * 40} y2={1400} stroke="#33292f" strokeWidth={3} />)}
      <rect y={1320} width={1080} height={40} fill="#2a2228" {...ink} strokeWidth={4} />
      <rect y={1360} width={1080} height={560} fill="#4a3a2e" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={1400 + i * 110} x2={1080} y2={1400 + i * 110} stroke="#3a2c22" strokeWidth={5} />)}
      {/* window with blinds */}
      <rect x={120} y={520} width={300} height={360} fill="#141826" {...ink} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={124} y={528 + i * 34} width={292} height={16} fill="#5a5560" opacity={0.85} />)}
      {/* framed photo of the two of them */}
      <g transform="translate(500,600)">
        <rect width={160} height={130} fill="#d9cfb0" {...ink} strokeWidth={7} />
        <rect x={14} y={14} width={132} height={102} fill="#6c8aa8" />
        <circle cx={60} cy={56} r={16} fill={C.skin} {...ink} strokeWidth={3} />
        <circle cx={100} cy={56} r={16} fill={C.skin} {...ink} strokeWidth={3} />
        <path d="M40,116 q20,-40 40,0 M80,116 q20,-40 40,0" fill="#c9566b" />
        <path d="M80,30 c-6,-8 -16,-2 0,10 c16,-12 6,-18 0,-10Z" fill="#ff6a8a" />
      </g>
      {/* TV glow on the left wall and sofa */}
      <circle cx={-40} cy={1100} r={560} fill="url(#tbTv)" opacity={tv} />
      {/* door */}
      <rect x={D.x - 14} y={D.y - 14} width={D.w + 28} height={1360 - D.y + 14} fill="#2a2026" {...ink} strokeWidth={5} />
      {open > 0 ? (
        <g>
          <rect x={D.x} y={D.y} width={D.w} height={1360 - D.y} fill="#e9dcb0" />
          <path d={`M${D.x},1360 L${D.x + D.w},1360 L${D.x + D.w - 60},1920 L${D.x - 260},1920Z`} fill="#ffe3a8" opacity={0.18 * open} />
        </g>
      ) : null}
      <g transform={`translate(${D.x},0) scale(${1 - 0.82 * open},1)`}>
        <rect x={0} y={D.y} width={D.w} height={1360 - D.y} fill="#5a3a26" {...ink} strokeWidth={6} />
        <rect x={30} y={D.y + 40} width={D.w - 60} height={200} fill="#4a2f1f" {...ink} strokeWidth={4} />
        <rect x={30} y={D.y + 290} width={D.w - 60} height={200} fill="#4a2f1f" {...ink} strokeWidth={4} />
        <circle cx={D.w - 34} cy={D.y + 280} r={12} fill={C.amber} {...ink} strokeWidth={3} />
      </g>
      {/* shoe rack */}
      <rect x={490} y={1250} width={170} height={110} fill="#3a2a20" {...ink} strokeWidth={4} />
      <line x1={490} y1={1305} x2={660} y2={1305} {...ink} />
      {[510, 570, 620].map((x, i) => <path key={i} d={`M${x},1300 q16,-22 34,0Z`} fill={["#c9566b", "#e9e2c8", "#3d6fb0"][i]} {...ink} strokeWidth={3} />)}
      {/* sofa */}
      <rect x={S.x} y={S.y - 170} width={S.w} height={170} rx={30} fill="#3f5a6a" {...ink} strokeWidth={6} />
      {children}
      <rect x={S.x - 10} y={S.y - 40} width={S.w + 20} height={110} rx={24} fill="#4a6878" {...ink} strokeWidth={6} />
      <rect x={S.x - 30} y={S.y - 110} width={60} height={180} rx={24} fill="#3f5a6a" {...ink} strokeWidth={6} />
      <rect x={S.x + S.w - 30} y={S.y - 110} width={60} height={180} rx={24} fill="#3f5a6a" {...ink} strokeWidth={6} />
      <circle cx={-40} cy={1260} r={380} fill="url(#tbTv)" opacity={0.6 * tv} />
      {front}
    </g>
  );
};

/** The packed duffel bag, base centred at (0,0). */
export const Duffel: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-40,-66 q40,-50 80,0" fill="none" stroke={C.ink} strokeWidth={9} />
    <rect x={-80} y={-70} width={160} height={70} rx={30} fill="#7a3a4a" {...ink} strokeWidth={6} />
    <line x1={-60} y1={-42} x2={60} y2={-42} stroke="#5a2a36" strokeWidth={5} />
    <path d="M-80,-44 q-14,10 0,26" fill="none" stroke={C.ink} strokeWidth={5} />
    <rect x={-20} y={-64} width={40} height={14} rx={6} fill="#e9e2c8" {...ink} strokeWidth={3} />
  </g>
);

// ---------- 5. the waiting shed in the rain ----------
/** A jeepney waiting shed on a wet road at night: tin roof, bench, a SAKAYAN sign, a streetlamp, rain and ripples. */
export const Silungan: React.FC<{ children?: React.ReactNode; rain?: number }> = ({ children, rain = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1920} fill="url(#tbSky)" />
      {/* far buildings, blurred lights */}
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 160 - 30} y={760 - random(`slh${i}`) * 240} width={150} height={700} fill="#1a1a24" {...ink} strokeWidth={3} />
      ))}
      {Array.from({ length: 26 }).map((_, i) => (
        <rect key={`w${i}`} x={random(`slx${i}`) * 1040} y={620 + random(`sly${i}`) * 500} width={22} height={28} fill={random(`slc${i}`) > 0.5 ? C.amber : "#3a3a4a"} opacity={0.6} />
      ))}
      {/* wet road */}
      <rect y={1300} width={1080} height={620} fill="#1f2026" />
      <line x1={0} y1={1300} x2={1080} y2={1300} {...ink} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 260 + 40} y={1800} width={150} height={16} fill="#e9e2c8" opacity={0.35} />)}
      <rect x={0} y={1640} width={1080} height={30} fill="#36353c" {...ink} strokeWidth={4} />
      {/* streetlamp */}
      <rect x={930} y={420} width={16} height={1230} fill="#2a2a32" {...ink} strokeWidth={4} />
      <path d="M938,430 q-60,-30 -120,0" fill="none" stroke="#2a2a32" strokeWidth={14} />
      <rect x={790} y={424} width={64} height={22} rx={8} fill="#3a3a42" {...ink} strokeWidth={4} />
      <circle cx={822} cy={460} r={340} fill="url(#tbWarm)" opacity={0.45} />
      <ellipse cx={822} cy={1760} rx={220} ry={40} fill="#ffe3a8" opacity={0.12} />
      {/* the shed */}
      <rect x={140} y={760} width={22} height={890} fill="#3a3e46" {...ink} strokeWidth={4} />
      <rect x={720} y={760} width={22} height={890} fill="#3a3e46" {...ink} strokeWidth={4} />
      <rect x={162} y={800} width={558} height={520} fill="#262a34" opacity={0.85} />
      <path d="M90,770 L800,770 L770,720 L120,720Z" fill="#4a5058" {...ink} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={140 + i * 66} y1={724} x2={130 + i * 66} y2={768} stroke="#3a4048" strokeWidth={4} />)}
      <rect x={300} y={830} width={280} height={70} rx={8} fill="#2f6a4a" {...ink} strokeWidth={5} />
      <text x={440} y={880} textAnchor="middle" fontFamily={FONT.title} fontSize={46} fill="#f3efe2">SAKAYAN</text>
      <rect x={210} y={1440} width={470} height={26} fill="#5a4a3a" {...ink} strokeWidth={4} />
      <rect x={230} y={1466} width={16} height={184} fill="#3a3e46" />
      <rect x={644} y={1466} width={16} height={184} fill="#3a3e46" />
      {/* drips off the roof */}
      {Array.from({ length: 9 }).map((_, i) => {
        const t = ((frame + i * 11) % 30) / 30;
        return <line key={i} x1={110 + i * 80} y1={772 + t * 860} x2={110 + i * 80} y2={800 + t * 860} stroke="#9fb8d8" strokeWidth={4} opacity={0.5 * (1 - t) * rain} />;
      })}
      {children}
      {/* rain over everything */}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = random(`rx${i}`) * 1180 - 50;
        const y = (random(`ry${i}`) * 1920 + frame * 46) % 1920;
        return <line key={`r${i}`} x1={x} y1={y} x2={x - 8} y2={y + 44} stroke="#a9c2e0" strokeWidth={2.5} opacity={0.35 * rain} />;
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const t = ((frame + i * 7) % 24) / 24;
        return <ellipse key={`p${i}`} cx={random(`px${i}`) * 1080} cy={1700 + random(`py${i}`) * 180} rx={10 + 30 * t} ry={3 + 7 * t} fill="none" stroke="#a9c2e0" strokeWidth={2} opacity={0.5 * (1 - t) * rain} />;
      })}
    </g>
  );
};

// ---------- 6. the park ----------
/** A park at night: three lamp posts with pools of light, trees, a curving path, a bench, buildings beyond. */
export const Parke: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <TBDefs />
    <rect width={1080} height={1920} fill="url(#tbSky)" />
    <Stars seed="pks" h={600} n={28} />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={i * 140 - 20} y={620 + random(`pkh${i}`) * 200} width={130} height={500} fill="#171722" {...ink} strokeWidth={3} />
    ))}
    {Array.from({ length: 18 }).map((_, i) => (
      <rect key={`w${i}`} x={random(`pkx${i}`) * 1040} y={680 + random(`pky${i}`) * 300} width={18} height={24} fill={C.amber} opacity={0.5} />
    ))}
    {/* trees */}
    {[[90, 980, 180], [980, 960, 200], [560, 930, 150]].map(([x, y, r], i) => (
      <g key={i}>
        <rect x={x - 14} y={y} width={28} height={220} fill="#2a2020" {...ink} strokeWidth={4} />
        <circle cx={x} cy={y - 20} r={r} fill="#1d2a24" {...ink} strokeWidth={5} />
        <circle cx={x - r * 0.4} cy={y - r * 0.5} r={r * 0.55} fill="#22322a" />
      </g>
    ))}
    <rect y={1150} width={1080} height={770} fill="#1f2a22" />
    <line x1={0} y1={1150} x2={1080} y2={1150} {...ink} strokeWidth={5} />
    <path d="M300,1150 C420,1300 160,1500 380,1920 L760,1920 C560,1500 760,1300 620,1150Z" fill="#3a3630" {...ink} strokeWidth={4} />
    {[[200, 1180], [880, 1180], [540, 1150]].map(([x, base], i) => (
      <g key={i}>
        <rect x={x - 7} y={base - 420} width={14} height={420} fill="#2a2a32" {...ink} strokeWidth={3} />
        <circle cx={x} cy={base - 430} r={20} fill="#fff1c4" {...ink} strokeWidth={4} />
        <circle cx={x} cy={base - 420} r={300} fill="url(#tbWarm)" opacity={0.4} />
        <ellipse cx={x} cy={base + 120} rx={260} ry={60} fill="#ffe3a8" opacity={0.08} />
      </g>
    ))}
    {children}
  </g>
);

// ---------- 7. the milk tea shop ----------
/**
 * A small milk tea shop at night: menu board and a pink neon "TEA TIME" on the back wall, a window onto the dark
 * street, string lights; a round table front-centre with two cups. `behind` = seated characters (drawn behind the
 * table), `children` = anything in front.
 */
export const MilkTea: React.FC<{ behind?: React.ReactNode; children?: React.ReactNode; neon?: number }> = ({ behind, children, neon = 1 }) => {
  const frame = useCurrentFrame();
  const T = TB.table;
  const bulbs = ["#ffd98a", "#ff8ad0", "#fff1c4"];
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1420} fill="#3a2a30" />
      <rect y={1000} width={1080} height={420} fill="#4a3236" />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={1000} width={46} height={420} fill="none" stroke="#3a262a" strokeWidth={3} />)}
      {/* window */}
      <rect x={60} y={520} width={360} height={420} fill="#12141e" {...ink} strokeWidth={7} />
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={100 + random(`mtx${i}`) * 280} cy={600 + random(`mty${i}`) * 300} r={14 + random(`mtr${i}`) * 20} fill={i % 2 ? C.amber : "#8fa0c8"} opacity={0.35} />)}
      <line x1={240} y1={520} x2={240} y2={940} {...ink} strokeWidth={8} />
      {/* menu board */}
      <rect x={520} y={540} width={480} height={300} rx={10} fill="#1d1a1c" {...ink} strokeWidth={7} />
      {["WINTERMELON  ₱99", "OKINAWA  ₱109", "TARO  ₱99", "MATCHA  ₱119"].map((t, i) => (
        <text key={t} x={550} y={610 + i * 62} fontFamily={FONT.mono} fontWeight={700} fontSize={30} fill="#e9e2c8" opacity={0.85}>{t}</text>
      ))}
      {/* neon */}
      <g opacity={neon * (0.9 + 0.1 * Math.sin(frame / 3))}>
        <circle cx={760} cy={430} r={300} fill="url(#tbPink)" />
        <text x={760} y={460} textAnchor="middle" fontFamily={FONT.hand} fontSize={82} fill="#ffd0e8" stroke="#ff5aa8" strokeWidth={3}>Tea Time</text>
      </g>
      {/* string lights */}
      <path d="M0,300 Q270,380 540,300 Q810,380 1080,300" fill="none" stroke={C.ink} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 45 + i * 90;
        const t = (x % 540) / 540;
        const y = 300 + 80 * 4 * t * (1 - t) * 0.5 + 12;
        return <circle key={i} cx={x} cy={y} r={9} fill={bulbs[i % 3]} opacity={Math.floor(frame / 12 + i) % 4 === 0 ? 0.5 : 1} />;
      })}
      <rect y={1420} width={1080} height={500} fill="#2e2226" />
      <line x1={0} y1={1420} x2={1080} y2={1420} {...ink} strokeWidth={5} />
      {behind}
      {/* table */}
      <ellipse cx={T.x} cy={T.top + 14} rx={T.w / 2} ry={40} fill="#d9cfb0" {...ink} strokeWidth={6} />
      <rect x={T.x - 18} y={T.top + 40} width={36} height={220} fill="#3a2a20" {...ink} strokeWidth={4} />
      <ellipse cx={T.x} cy={T.top + 262} rx={110} ry={20} fill="#3a2a20" {...ink} strokeWidth={4} />
      {[-90, 90].map((dx, i) => (
        <g key={i} transform={`translate(${T.x + dx},${T.top + 6})`}>
          <path d="M-30,-110 L30,-110 L22,0 L-22,0Z" fill={i ? "#c9a06a" : "#9b7ac0"} {...ink} strokeWidth={5} />
          <rect x={-34} y={-124} width={68} height={16} rx={6} fill="#f3efe2" {...ink} strokeWidth={4} />
          <line x1={6} y1={-124} x2={18} y2={-180} stroke={C.ink} strokeWidth={9} />
          {[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={-16} r={6} fill="#2a1a14" />)}
        </g>
      ))}
      {children}
    </g>
  );
};

// ---------- 8. the rooftop ----------
/** A rooftop at night: moon, the city below the parapet, a water tank on stilts, a laundry line. */
export const Bubong: React.FC<{ children?: React.ReactNode; front?: React.ReactNode }> = ({ children, front }) => {
  const frame = useCurrentFrame();
  const P = TB.parapet;
  return (
    <g>
      <TBDefs />
      <rect width={1080} height={1920} fill="url(#tbSky)" />
      <Stars seed="bbs" h={760} n={44} />
      <circle cx={260} cy={360} r={60} fill="#efe9d6" opacity={0.9} />
      <circle cx={240} cy={350} r={14} fill="#d8d1bb" />
      <circle cx={260} cy={360} r={220} fill="url(#tbWarm)" opacity={0.2} />
      {/* city below */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={i * 95 - 20} y={P - 260 - random(`bbh${i}`) * 260} width={90} height={600} fill="#191924" {...ink} strokeWidth={3} />
      ))}
      {Array.from({ length: 60 }).map((_, i) => (
        <rect key={`w${i}`} x={random(`bbx${i}`) * 1070} y={P - 480 + random(`bby${i}`) * 460} width={14} height={18} fill={random(`bbc${i}`) > 0.4 ? C.amber : "#8fa0c8"} opacity={0.35 + 0.3 * (Math.floor(frame / 40 + i) % 5 === 0 ? 0 : 1)} />
      ))}
      {/* water tank */}
      <g transform="translate(860,0)">
        {[-70, 70].map((x) => <line key={x} x1={x} y1={P - 200} x2={x * 1.2} y2={P + 10} stroke="#2a2830" strokeWidth={14} />)}
        <rect x={-110} y={P - 470} width={220} height={280} rx={30} fill="#3d6f8f" {...ink} strokeWidth={6} />
        <ellipse cx={0} cy={P - 470} rx={110} ry={26} fill="#4f84a6" {...ink} strokeWidth={5} />
        <line x1={-110} y1={P - 330} x2={110} y2={P - 330} stroke="#2f5a76" strokeWidth={6} />
      </g>
      {/* laundry line */}
      <path d={`M0,${P - 360} Q300,${P - 300} 640,${P - 350}`} fill="none" stroke={C.ink} strokeWidth={3} />
      {[[90, "#c9566b"], [250, "#e9e2c8"], [430, "#3d6fb0"]].map(([x, col], i) => {
        const sway = Math.sin(frame / 18 + i) * 4;
        return <path key={i} d={`M${Number(x) - 50},${P - 335 + i * 6} L${Number(x) + 50},${P - 330 + i * 6} L${Number(x) + 44 + sway},${P - 210} L${Number(x) - 44 + sway},${P - 214}Z`} fill={String(col)} {...ink} strokeWidth={4} />;
      })}
      {/* parapet and roof deck */}
      <rect y={P} width={1080} height={90} fill="#5a5650" {...ink} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 190 + 60} y1={P} x2={i * 190 + 60} y2={P + 90} stroke="#4a4640" strokeWidth={4} />)}
      <rect y={P + 90} width={1080} height={1920 - P - 90} fill="#34322e" />
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={random(`bbp${i}`) * 1080} cy={1500 + random(`bbq${i}`) * 380} rx={60} ry={10} fill="#2a2824" />)}
      <circle cx={540} cy={1500} r={520} fill="url(#tbWarm)" opacity={0.12} />
      {children}
      {front}
    </g>
  );
};

// ---------- phone screens (340 x 700 boxes for `Selpon`) ----------
/** A profile page: name, photo grid scrolled by `scroll` px, a red BLOCK button that lights up with `press` 0..1. */
export const ProfileScreen: React.FC<{ scroll?: number; press?: number; name?: string; couple?: boolean }> = ({ scroll = 0, press = 0, name = "Migs", couple }) => (
  <g>
    <rect width={340} height={700} fill="#14161c" />
    <g transform={`translate(0,${-scroll})`}>
      <circle cx={170} cy={120} r={56} fill="#6c8aa8" stroke="#e9e2c8" strokeWidth={5} />
      {couple ? <circle cx={170} cy={86} r={14} fill="#2a1c14" /> : null}
      <circle cx={170} cy={110} r={22} fill={C.skin} />
      <path d="M130,170 q40,-50 80,0" fill={couple ? "#2f6f6a" : "#3a4a5a"} />
      <text x={170} y={210} textAnchor="middle" fontFamily={FONT.caption} fontSize={30} fill="#f3efe2">{name}</text>
      <text x={170} y={240} textAnchor="middle" fontFamily={FONT.mono} fontSize={18} fill="#9aa3b0">aktibo 2 min ang nakalipas</text>
      <rect x={40} y={262} width={260} height={56} rx={14} fill={press > 0.5 ? "#ff5a4a" : C.alertRed} stroke={press > 0.1 ? "#fff1c4" : "none"} strokeWidth={5 * press} />
      <text x={170} y={300} textAnchor="middle" fontFamily={FONT.caption} fontSize={28} fill="#fff">BLOCK</text>
      {Array.from({ length: 15 }).map((_, i) => (
        <rect key={i} x={10 + (i % 3) * 110} y={340 + Math.floor(i / 3) * 110} width={100} height={100} fill={["#3d6f8f", "#7a4a5a", "#5a6a4a", "#8a6a3a", "#4a4a6a"][(i * 2) % 5]} />
      ))}
      {Array.from({ length: 15 }).map((_, i) => {
        const cx = 60 + (i % 3) * 110;
        const cy = 385 + Math.floor(i / 3) * 110;
        if (!couple) return <circle key={`h${i}`} cx={cx} cy={cy} r={16} fill={C.skin} opacity={0.8} />;
        // the two of them in every photo: him with the red bandana, her with the dark bun
        return (
          <g key={`h${i}`}>
            <path d={`M${cx - 42},${cy + 45} q20,-34 40,0Z`} fill="#f4f1e6" />
            <path d={`M${cx + 2},${cy + 45} q20,-34 40,0Z`} fill="#2f6f6a" />
            <circle cx={cx - 22} cy={cy} r={17} fill={C.skin} stroke={C.ink} strokeWidth={2} />
            <rect x={cx - 39} y={cy - 12} width={34} height={8} fill="#d3261f" />
            <circle cx={cx + 22} cy={cy - 19} r={8} fill="#2a1c14" />
            <circle cx={cx + 22} cy={cy} r={17} fill={C.skin} stroke={C.ink} strokeWidth={2} />
            {i % 3 === 1 ? <path d={`M${cx},${cy - 26} c-6,-8 -16,-2 0,10 c16,-12 6,-18 0,-10Z`} fill="#ff6a8a" /> : null}
          </g>
        );
      })}
    </g>
  </g>
);

/** A chat bubble in world space: `me` = right, green-blue; otherwise left, grey. Pops with `s` 0..1. */
export const Bubble: React.FC<{ x: number; y: number; text: string; me?: boolean; s?: number; w?: number }> = ({ x, y, text, me, s = 1, w = 560 }) => {
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={me ? -w : 0} y={-60} width={w} height={120} rx={44} fill={me ? "#2f7fd8" : "#e9e6dc"} stroke={C.ink} strokeWidth={6} />
      <path d={me ? `M-30,58 l40,26 l-6,-34Z` : `M30,58 l-40,26 l6,-34Z`} fill={me ? "#2f7fd8" : "#e9e6dc"} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <text x={me ? -w / 2 : w / 2} y={20} textAnchor="middle" fontFamily={FONT.caption} fontWeight={900} fontSize={52} fill={me ? "#fff" : C.ink}>{text}</text>
    </g>
  );
};

/** A phone in the hand, seen from the side (for a character holding it): screen glow toward the face. */
export const HawakPhone: React.FC<{ glow?: number; dir?: number }> = ({ glow = 1, dir = 1 }) => (
  <g transform={`scale(${dir},1)`}>
    <circle cx={10} cy={-30} r={160} fill="url(#tbBlue)" opacity={glow} />
    <rect x={-8} y={-62} width={34} height={64} rx={7} fill="#16181c" stroke={C.ink} strokeWidth={4} />
    <rect x={-3} y={-56} width={24} height={50} rx={4} fill="#8fc4ff" opacity={0.4 + 0.6 * glow} />
  </g>
);
