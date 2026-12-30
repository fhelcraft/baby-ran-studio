import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { KasaysayanDefs } from "./Kasaysayan";
import { PF } from "./Pinoy";

/**
 * Indang and Maragondon, April-May 1897, for the Oryang series (Part 4 onward). Same flat ink style as Kasaysayan.tsx.
 * Sets: `KampoLimbon` (Bonifacio's camp in the woods of Limbon, Indang: tall trees, a lean-to of nipa, a cooking fire;
 *        `dawn` turns it into the grey morning of the attack with smoke),
 *       `Hukuman` (the room in Maragondon where the court-martial sat: plaster wall, crucifix, oil lamp, the judges'
 *        table with a `behind` slot for the seated judges, a stool for the accused),
 *       `SilidBantay` (a small guarded room at night: plank wall, barred window with moonlight, a banig),
 *       `BundokMaragondon` (the two peaks of Maragondon over layers of mist, a trail and cogon grass; `day` 0..1).
 * Props: `Kandila` (one candle), `Duyan` (a hammock slung from a bamboo pole, drawn over whoever lies in it).
 */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

/** Anchors other files need. */
export const K4 = {
  floor: FLOOR,
  /** Hukuman: judges' table top, and where a seated judge's hip goes. */
  tableTop: 1250,
  judgeHip: 1236,
  /** KampoLimbon: the fire. */
  fire: [560, FLOOR + 40] as [number, number],
};

const Stars: React.FC<{ n?: number; seed?: string; h?: number; o?: number }> = ({ n = 40, seed = "k4", h = 800, o = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={random(`${seed}x${i}`) * 1080} cy={random(`${seed}y${i}`) * h} r={1.5 + random(`${seed}r${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 22 + i))} />
      ))}
    </g>
  );
};

/** A tall forest tree: dark trunk with a lit side and a crown of leaf clumps. */
const Puno: React.FC<{ x: number; base: number; h: number; s?: number; seed: string; tone?: string }> = ({ x, base, h, s = 1, seed, tone = "#1f2a1c" }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 30 + random(seed) * 6) * 3;
  return (
    <g transform={`translate(${x},${base}) scale(${s})`}>
      <path d={`M-30,0 Q-22,${-h * 0.5} -14,${-h} L14,${-h} Q22,${-h * 0.5} 30,0Z`} fill="#2a1f17" {...ink} />
      <path d={`M10,0 Q16,${-h * 0.5} 8,${-h} L14,${-h} Q22,${-h * 0.5} 30,0Z`} fill="#3a2a1d" />
      <g transform={`rotate(${sway} 0 ${-h})`}>
        {[[-120, -h - 40, 120], [90, -h - 60, 130], [-20, -h - 170, 150], [-150, -h - 150, 90], [140, -h - 180, 95]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={tone} {...ink} strokeWidth={5} />
        ))}
        <circle cx={60} cy={-h - 120} r={70} fill="#2a3a24" opacity={0.6} />
      </g>
    </g>
  );
};

/** A cooking fire on three stones with a clay pot; `ember` 1 = full flames, 0 = only smoking embers. */
const Apoy: React.FC<{ x: number; y: number; ember?: number }> = ({ x, y, ember = 1 }) => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.22 * Math.sin(frame / 2.1) + 0.12 * random(`ap${Math.floor(frame / 3)}`);
  return (
    <g transform={`translate(${x},${y})`}>
      <circle cx={0} cy={-80} r={420} fill="url(#ksWarm)" opacity={0.6 * ember * fl} />
      {[-70, 0, 70].map((dx, i) => <ellipse key={i} cx={dx} cy={-6} rx={34} ry={22} fill="#4a4440" {...ink} />)}
      <path d="M-80,-14 L60,-40 M-60,-40 L80,-12" stroke="#3a2418" strokeWidth={16} strokeLinecap="round" />
      {ember > 0.05 ? (
        <g opacity={ember}>
          <path d={`M-50,-26 q20,${-90 * fl} 50,${-150 * fl} q30,${60 * fl} 50,${150 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={4} />
          <path d={`M-22,-30 q12,${-50 * fl} 22,${-86 * fl} q14,${36 * fl} 22,${86 * fl}Z`} fill="#fff1c4" />
        </g>
      ) : null}
      {ember < 0.95
        ? Array.from({ length: 4 }).map((_, i) => {
            const t = ((frame / 70 + i / 4) % 1);
            return <circle key={i} cx={Math.sin(t * 6 + i) * 30} cy={-40 - t * 420} r={30 + t * 60} fill="#8a8a90" opacity={(1 - ember) * 0.3 * (1 - t)} />;
          })
        : null}
      {/* clay pot on a tripod */}
      <path d="M-110,-20 L0,-250 L110,-20" stroke="#3a2418" strokeWidth={9} fill="none" strokeLinecap="round" />
      <line x1={0} y1={-250} x2={0} y2={-196} stroke={C.ink} strokeWidth={4} />
      <path d="M-56,-196 h112 q14,70 -26,104 h-60 q-40,-34 -26,-104Z" fill="#7a4a2e" {...ink} />
      <path d="M-56,-196 h112" stroke="#5a3420" strokeWidth={10} />
    </g>
  );
};

/**
 * Bonifacio's camp at Limbon, Indang: deep woods at night, a lean-to with a nipa roof on the left with a lit
 * lamp, bamboo on the right, the cooking fire in front. `dawn` 0..1 greys the sky and turns the fire to smoke;
 * `fire` false hides it (close shots that put it elsewhere).
 */
export const KampoLimbon: React.FC<{ dawn?: number; fire?: boolean; red?: number }> = ({ dawn = 0, fire = true, red = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <KasaysayanDefs />
      <defs>
        <linearGradient id="k4Dawn" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2c3442" />
          <stop offset="0.6" stopColor="#566070" />
          <stop offset="1" stopColor="#8a7f78" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      <rect width={1080} height={1920} fill="url(#k4Dawn)" opacity={dawn} />
      <Stars seed="kl" o={1 - dawn} />
      {/* far tree line */}
      <path d="M-40,1260 q60,-120 120,-40 q50,-140 130,-30 q70,-110 140,-10 q60,-150 150,-20 q60,-100 130,0 q70,-140 150,-30 q60,-90 140,10 L1120,1500 L-40,1500Z" fill="#11160f" stroke={C.ink} strokeWidth={5} />
      {/* mid trees */}
      <Puno x={300} base={1500} h={560} s={0.8} seed="p1" tone="#1a2318" />
      <Puno x={780} base={1500} h={600} s={0.85} seed="p2" tone="#1a2318" />
      {/* ground */}
      <rect x={0} y={1480} width={1080} height={440} fill="#1d1912" />
      <path d="M0,1480 H1080" stroke={C.ink} strokeWidth={5} />
      {Array.from({ length: 30 }).map((_, i) => {
        const gx = random(`klg${i}`) * 1080;
        const gy = 1500 + random(`klgy${i}`) * 300;
        return <path key={i} d={`M${gx},${gy} q6,-30 12,0 M${gx + 10},${gy} q8,-36 16,0`} stroke="#3d5a2e" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {/* lean-to on the left: two posts, slanted nipa roof, a hanging lamp, a banig on the floor */}
      <g>
        <rect x={40} y={1130} width={18} height={420} fill="#4a3324" {...ink} />
        <rect x={330} y={1230} width={18} height={320} fill="#4a3324" {...ink} />
        <path d="M-20,1110 L400,1210 L400,1250 L-20,1160Z" fill="#5a4a2a" {...ink} strokeWidth={6} />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-10 + i * 60} y1={1112 + i * 14} x2={-10 + i * 60} y2={1160 + i * 13} stroke="#3a2d1a" strokeWidth={4} />)}
        <line x1={200} y1={1172} x2={200} y2={1260} stroke={C.ink} strokeWidth={4} />
        <circle cx={200} cy={1290} r={170} fill="url(#ksWarm)" opacity={0.5 * (1 - 0.7 * dawn)} />
        <rect x={184} y={1260} width={32} height={46} rx={6} fill="#ffe3a0" opacity={0.9 - 0.5 * dawn} {...ink} strokeWidth={3} />
        <path d="M40,1550 L330,1550 L360,1580 L20,1580Z" fill="#8a7a4a" {...ink} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={40 + i * 80} y1={1552} x2={30 + i * 84} y2={1578} stroke="#6a5a34" strokeWidth={3} />)}
      </g>
      {/* bamboo clump on the right */}
      <g transform={`translate(1000,${FLOOR})`}>
        {[-40, 0, 40].map((dx, i) => (
          <g key={i}>
            <path d={`M${dx},0 Q${dx - 20 + i * 20},-500 ${dx - 80 + i * 60},-1000`} stroke="#3f5a32" strokeWidth={18} fill="none" strokeLinecap="round" />
            {[0.35, 0.6, 0.8].map((t, k) => (
              <path key={k} d={`M${dx - 20 * t + i * 10},${-1000 * t} q-90,-30 -130,0 q60,20 130,0Z`} fill="#33502a" stroke={C.ink} strokeWidth={3} transform={`rotate(${Math.sin(frame / 25 + k + i) * 4} ${dx} ${-1000 * t})`} />
            ))}
          </g>
        ))}
      </g>
      {/* near trunks framing the camp */}
      <rect x={-30} y={0} width={70} height={1920} fill="#0e0c0a" {...ink} />
      <rect x={1050} y={0} width={70} height={1920} fill="#0e0c0a" {...ink} />
      {fire ? <Apoy x={K4.fire[0]} y={K4.fire[1]} ember={1 - 0.85 * dawn} /> : null}
      {dawn > 0
        ? Array.from({ length: 3 }).map((_, i) => (
            <ellipse key={i} cx={200 + i * 340 + Math.sin(frame / 40 + i) * 40} cy={1300 - i * 120} rx={320} ry={90} fill="#9aa0a8" opacity={0.12 * dawn} />
          ))
        : null}
      {red > 0 ? <rect width={1080} height={1920} fill="#b3221a" opacity={0.32 * red} /> : null}
    </g>
  );
};

/**
 * The court-martial room in Maragondon: lime-plaster wall over a stone base, a crucifix, a capiz window with the
 * night, a hanging lamp, the judges' long table (draw the seated judges with `behind`), a low stool in front.
 */
export const Hukuman: React.FC<{ behind?: React.ReactNode; stool?: boolean; lamp?: number; red?: number }> = ({ behind, stool = true, lamp = 1, red = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 16) * 2;
  const fl = 1 + 0.1 * Math.sin(frame / 2.4);
  const wallBase = FLOOR - 180;
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#5a5044" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${random(`hk${i}`) * 1080},${random(`hky${i}`) * 1200} q40,${10 + random(`hkq${i}`) * 30} 90,0`} stroke="#4d453a" strokeWidth={5} fill="none" />
      ))}
      {/* stone base */}
      <rect x={0} y={wallBase - 260} width={1080} height={260} fill="#433b33" {...ink} />
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 7 }).map((_, c) => (
          <rect key={`${r}${c}`} x={-40 + c * 170 + (r % 2) * 85} y={wallBase - 250 + r * 84} width={160} height={76} fill="#4a4139" stroke="#38302a" strokeWidth={3} />
        )),
      )}
      {/* capiz window on the right with the night */}
      <rect x={700} y={480} width={300} height={420} fill="#1c1826" {...ink} strokeWidth={6} />
      <circle cx={900} cy={580} r={36} fill="#f3e9c8" opacity={0.8} />
      {Array.from({ length: 3 }).map((_, i) => <rect key={i} x={708 + i * 98} y={488} width={90} height={404} fill="#e9dcb8" opacity={0.14} />)}
      {[1, 2].map((i) => <line key={i} x1={700 + i * 100} y1={480} x2={700 + i * 100} y2={900} stroke={C.ink} strokeWidth={5} />)}
      {[1, 2, 3].map((i) => <line key={`h${i}`} x1={700} y1={480 + i * 105} x2={1000} y2={480 + i * 105} stroke={C.ink} strokeWidth={4} />)}
      <rect x={680} y={900} width={340} height={24} fill="#3a2a1d" {...ink} />
      {/* crucifix on the left wall */}
      <g transform="translate(250,560)">
        <rect x={-14} y={0} width={28} height={230} fill="#3a2418" {...ink} />
        <rect x={-80} y={56} width={160} height={26} fill="#3a2418" {...ink} />
        <circle cx={0} cy={120} r={160} fill="url(#ksCandle)" opacity={0.12} />
      </g>
      {/* hanging lamp */}
      <g transform={`translate(${520 + sway},0)`}>
        <line x1={0} y1={0} x2={0} y2={330} stroke={C.ink} strokeWidth={5} />
        <circle cx={0} cy={440} r={560} fill="url(#ksWarm)" opacity={0.55 * lamp * fl} />
        <path d="M-56,330 L56,330 L38,366 L-38,366Z" fill="#2a2a2a" {...ink} strokeWidth={4} />
        <rect x={-30} y={366} width={60} height={92} rx={10} fill="#ffe3a0" opacity={0.95 * lamp} {...ink} strokeWidth={4} />
        <path d={`M-9,442 q9,${-36 * fl} 9,${-48 * fl} q0,${12 * fl} 9,${48 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
      </g>
      {/* floor */}
      <rect x={0} y={wallBase} width={1080} height={24} fill="#2a2420" {...ink} />
      <rect x={0} y={wallBase + 24} width={1080} height={1920 - wallBase - 24} fill="#221c17" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={wallBase + 70 + i * 90} x2={1080} y2={wallBase + 70 + i * 90} stroke="#17120e" strokeWidth={5} />)}
      {behind}
      {/* the judges' table with a dark cloth and papers */}
      <rect x={110} y={K4.tableTop} width={860} height={30} fill="#4a3324" {...ink} strokeWidth={5} />
      <path d={`M110,${K4.tableTop + 30} h860 v120 h-860Z`} fill="#2a2420" {...ink} strokeWidth={5} />
      <path d={`M110,${K4.tableTop + 30} h860 v26 h-860Z`} fill="#3a2f28" />
      {[[260, -6], [540, 4], [790, -3]].map(([px, rot]) => (
        <g key={px} transform={`translate(${px},${K4.tableTop - 4}) rotate(${rot})`}>
          <rect x={-46} y={-10} width={92} height={14} fill="#efe6cf" {...ink} strokeWidth={3} />
        </g>
      ))}
      <rect x={640} y={K4.tableTop - 56} width={20} height={52} fill="#f3e9c8" {...ink} strokeWidth={3} />
      <path d={`M640,${K4.tableTop - 56} q10,${-26 * fl} 10,${-36 * fl} q0,${10 * fl} 10,${36 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={2.5} />
      <circle cx={650} cy={K4.tableTop - 80} r={150} fill="url(#ksCandle)" opacity={0.4} />
      {[150, 900].map((lx) => <rect key={lx} x={lx} y={K4.tableTop + 150} width={26} height={FLOOR - K4.tableTop - 150} fill="#3a2a1d" {...ink} />)}
      {stool ? (
        <g>
          <rect x={440} y={FLOOR - 120} width={200} height={24} rx={5} fill="#5a3a2a" {...ink} />
          <rect x={460} y={FLOOR - 96} width={18} height={96} fill="#4a3324" {...ink} />
          <rect x={602} y={FLOOR - 96} width={18} height={96} fill="#4a3324" {...ink} />
        </g>
      ) : null}
      {red > 0 ? <rect width={1080} height={1920} fill="#b3221a" opacity={0.3 * red} /> : null}
    </g>
  );
};

/** One candle on a clay dish, base centred at 0,0 (draw inside a translate). `lit` 0..1. */
export const Kandila: React.FC<{ lit?: number; scale?: number }> = ({ lit = 1, scale = 1 }) => {
  const frame = useCurrentFrame();
  const fl = 1 + 0.18 * Math.sin(frame / 2.2) + 0.08 * random(`kd${Math.floor(frame / 3)}`);
  return (
    <g transform={`scale(${scale})`}>
      <circle cx={0} cy={-90} r={260} fill="url(#ksCandle)" opacity={0.55 * lit * fl} />
      <ellipse cx={0} cy={0} rx={48} ry={14} fill="#7a4a2e" {...ink} strokeWidth={3.5} />
      <rect x={-13} y={-74} width={26} height={72} fill="#f3e9c8" {...ink} strokeWidth={3.5} />
      {lit > 0.02 ? (
        <g opacity={lit}>
          <path d={`M-11,-72 q11,${-34 * fl} 11,${-50 * fl} q0,${16 * fl} 11,${50 * fl}Z`} fill="#ffb347" stroke="#e2541f" strokeWidth={3} />
          <circle cx={0} cy={-90 - 6 * fl} r={4} fill="#fff6e3" />
        </g>
      ) : (
        <path d={`M0,-76 q-14,-40 6,-80 q-18,-40 0,-80`} stroke="#9a9aa0" strokeWidth={5} fill="none" opacity={0.5} />
      )}
    </g>
  );
};

/**
 * A small guarded room at night: rough planks, a high barred window with a shaft of moonlight across the floor,
 * a banig against the wall, the door edge with a guard's lantern light on the right.
 */
export const SilidBantay: React.FC<{ moon?: number; door?: boolean }> = ({ moon = 1, door = true }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <KasaysayanDefs />
      <rect width={1080} height={1920} fill="#2a2019" />
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 110} y={0} width={106} height={FLOOR - 140} fill={i % 2 ? "#2e231b" : "#2a2019"} />
          <line x1={i * 110} y1={0} x2={i * 110} y2={FLOOR - 140} stroke="#1a130e" strokeWidth={6} />
          <circle cx={i * 110 + 20} cy={300 + (i % 3) * 300} r={5} fill="#1a130e" />
        </g>
      ))}
      {/* barred window, high on the left */}
      <rect x={170} y={430} width={300} height={250} fill="#151a2a" {...ink} strokeWidth={7} />
      <circle cx={380} cy={510} r={34} fill="#f3e9c8" opacity={0.85 * moon} />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={196 + i * 60} y={430} width={14} height={250} fill="#2a2a2e" {...ink} strokeWidth={3} />)}
      <rect x={150} y={680} width={340} height={22} fill="#1f1712" {...ink} />
      <path d="M170,700 L470,700 L900,1660 L420,1660Z" fill="#cfd8e8" opacity={0.08 * moon} />
      {/* banig rolled against the wall, a jar */}
      <g transform={`translate(820,${FLOOR - 140})`}>
        <rect x={-30} y={-300} width={70} height={300} rx={30} fill="#8a7a4a" {...ink} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-28} y1={-250 + i * 70} x2={38} y2={-250 + i * 70} stroke="#6a5a34" strokeWidth={4} />)}
        <path d="M80,0 q-20,-60 0,-110 h60 q20,50 0,110Z" fill="#6b4a32" {...ink} />
      </g>
      {/* door edge on the right with lantern light leaking in */}
      {door ? (
        <g>
          <rect x={980} y={600} width={100} height={FLOOR - 740} fill="#120d0a" {...ink} />
          <rect x={970} y={600} width={14} height={FLOOR - 740} fill="#ffb347" opacity={0.3 + 0.08 * Math.sin(frame / 3)} />
          <circle cx={1060} cy={1100} r={260} fill="url(#ksCandle)" opacity={0.25} />
        </g>
      ) : null}
      {/* floor */}
      <rect x={0} y={FLOOR - 140} width={1080} height={24} fill="#17110c" {...ink} />
      <rect x={0} y={FLOOR - 116} width={1080} height={1920 - FLOOR + 116} fill="#1a140f" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={FLOOR - 80 + i * 90} x2={1080} y2={FLOOR - 80 + i * 90} stroke="#0f0b08" strokeWidth={5} />)}
    </g>
  );
};

/**
 * The mountains of Maragondon: two peaks side by side (the pair the 1953 marker sits under), mist in the
 * valleys, a trail climbing from the foreground, cogon grass. `day` 0 = before dawn, 1 = grey daylight.
 * `mist` 0..1 thickens the low fog.
 */
export const BundokMaragondon: React.FC<{ day?: number; mist?: number; trail?: boolean }> = ({ day = 0, mist = 0.6, trail = true }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <KasaysayanDefs />
      <defs>
        <linearGradient id="k4Day" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a4250" />
          <stop offset="0.65" stopColor="#6b6f78" />
          <stop offset="1" stopColor="#9a8f84" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ksSky)" />
      <rect width={1080} height={1920} fill="url(#k4Day)" opacity={day} />
      <Stars seed="bm" o={1 - day} h={600} />
      {/* the two peaks */}
      <path d="M-60,1300 L230,760 Q300,690 360,770 L520,1000 L640,900 Q760,700 840,820 L1140,1300Z" fill={day > 0.5 ? "#2c3330" : "#161a18"} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d="M300,720 L360,770 L420,860 L330,830Z M780,720 L840,820 L900,900 L800,860Z" fill="#3a4440" opacity={0.6} />
      {Array.from({ length: 22 }).map((_, i) => {
        const tx = 40 + random(`bmt${i}`) * 1000;
        const ty = 1000 + random(`bmty${i}`) * 260;
        return <path key={i} d={`M${tx},${ty} l-18,40 h36Z`} fill="#121614" stroke={C.ink} strokeWidth={2} />;
      })}
      <ellipse cx={540 + Math.sin(frame / 60) * 30} cy={1160} rx={700} ry={70} fill="#b9bec4" opacity={0.18 * mist} />
      {/* nearer ridge */}
      <path d="M-60,1500 Q200,1300 480,1420 Q760,1290 1140,1460 L1140,1920 L-60,1920Z" fill={day > 0.5 ? "#252a22" : "#14140f"} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={460 - Math.sin(frame / 50) * 40} cy={1420} rx={640} ry={80} fill="#b9bec4" opacity={0.2 * mist} />
      {/* the trail */}
      {trail ? (
        <path d="M640,1920 Q520,1780 620,1680 Q760,1570 560,1500 Q420,1450 520,1400" stroke="#3a3226" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.9} />
      ) : null}
      {/* cogon grass in front */}
      <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#1a1810" />
      {Array.from({ length: 60 }).map((_, i) => {
        const gx = random(`bmg${i}`) * 1100 - 10;
        const gy = FLOOR + 20 + random(`bmgy${i}`) * 220;
        const h = 60 + random(`bmgh${i}`) * 90;
        const sw = Math.sin(frame / 18 + i) * 8;
        return <path key={i} d={`M${gx},${gy} q${4 + sw},${-h * 0.6} ${10 + sw * 1.6},${-h} M${gx + 8},${gy} q${-6 + sw},${-h * 0.5} ${-14 + sw * 1.4},${-h * 0.85}`} stroke={day > 0.5 ? "#6b6a3a" : "#3d4a2a"} strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/**
 * A hammock of dark cloth hung from a bamboo pole between (x1,y) and (x2,y), sagging `sag` px. Draw it after the
 * person lying in it so the cloth covers the body; only the head (and a foot) should show past the ends.
 */
export const Duyan: React.FC<{ x1: number; x2: number; y: number; sag?: number; swing?: number }> = ({ x1, x2, y, sag = 150, swing = 0 }) => {
  const mid = (x1 + x2) / 2 + swing;
  const a = x1 + (x2 - x1) * 0.2;
  const b = x1 + (x2 - x1) * 0.8;
  return (
    <g>
      <line x1={x1 - 60} y1={y} x2={x2 + 60} y2={y} stroke="#8a7a3a" strokeWidth={20} strokeLinecap="round" />
      <line x1={x1 - 60} y1={y} x2={x2 + 60} y2={y} stroke={C.ink} strokeWidth={4} strokeDasharray="4 70" />
      <line x1={a} y1={y} x2={a + 10} y2={y + sag * 0.55} stroke={C.ink} strokeWidth={5} />
      <line x1={b} y1={y} x2={b - 10} y2={y + sag * 0.55} stroke={C.ink} strokeWidth={5} />
      <path d={`M${a + 10},${y + sag * 0.5} Q${mid},${y + sag * 1.5} ${b - 10},${y + sag * 0.5} L${b - 30},${y + sag * 0.75} Q${mid},${y + sag * 1.9} ${a + 30},${y + sag * 0.75}Z`} fill="#4a3f36" {...ink} strokeWidth={5} />
      <path d={`M${a + 40},${y + sag * 0.72} Q${mid},${y + sag * 1.75} ${b - 40},${y + sag * 0.72}`} stroke="#3a312a" strokeWidth={6} fill="none" />
    </g>
  );
};

/** A plain hand-lettered sign for an on-screen tally (used for the day count of the search). */
export const Tala: React.FC<{ text: string; w?: number }> = ({ text, w = 300 }) => (
  <g>
    <rect x={-w / 2} y={-60} width={w} height={120} rx={10} fill="#efe6cf" {...ink} strokeWidth={5} />
    <text x={0} y={22} textAnchor="middle" fontFamily={FONT.title} fontSize={64} fill={C.ink}>{text}</text>
  </g>
);
