import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";

/**
 * Sets for "Sampung Push-up" (pu): his small room at night (the push-up floor), a piso net, the village street at
 * night, the front of Bea's house, and the dark road home with the rock. Plus a water bottle, the rock, and Bea's
 * story screen for `Selpon`. Same flat ink style as `MultongKamay.tsx`. New file: nothing shared changes.
 */
export const PU = {
  room: 1330, // floor line of his room (push-ups happen here, so the face stays above the captions)
  street: 1560, // street level outside
  desk: 1240, // piso net desk top
  road: 1320, // the dirt road home (high, so a man lying on it stays above the captions)
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

export const PUDefs: React.FC = () => (
  <defs>
    <radialGradient id="puWarm">
      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="puSodium">
      <stop offset="0" stopColor="#ffb25a" stopOpacity={0.6} />
      <stop offset="1" stopColor="#ffb25a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="puBlue">
      <stop offset="0" stopColor="#8fc4ff" stopOpacity={0.5} />
      <stop offset="1" stopColor="#8fc4ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="puMoon">
      <stop offset="0" stopColor="#c9d8ff" stopOpacity={0.4} />
      <stop offset="1" stopColor="#c9d8ff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="puGreen">
      <stop offset="0" stopColor="#5dff9a" stopOpacity={0.45} />
      <stop offset="1" stopColor="#5dff9a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="puSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0d1022" />
      <stop offset="0.7" stopColor="#1c1d34" />
      <stop offset="1" stopColor="#33263a" />
    </linearGradient>
    <linearGradient id="puStory" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#3a2346" />
      <stop offset="1" stopColor="#c2536a" />
    </linearGradient>
  </defs>
);

// ---------- 1. his room ----------
/** His small room at 11:58 PM, seen low from the floor: plywood walls, a jalousie window with the moon, a muscle
 *  poster he taped up, a wall calendar for December, a stand fan turning, a foam mattress on the floor, a red alarm
 *  clock. `days` = nights crossed off on the calendar; `moon` = moon x inside the window (time passing). */
export const KwartoBinata: React.FC<{ children?: React.ReactNode; days?: number; moon?: number; clock?: string; bulb?: number }> = ({ children, days = 0, moon = 0.6, clock = "11:58", bulb = 1 }) => {
  const frame = useCurrentFrame();
  const F = PU.room;
  const fan = frame * 38;
  return (
    <g>
      <PUDefs />
      {/* plywood wall: two tones per panel */}
      <rect width={1080} height={F} fill="#262c30" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 190 - 20} y={0} width={190} height={F} fill={i % 2 ? "#2a3034" : "#242a2e"} />
          <line x1={i * 190 - 20} y1={0} x2={i * 190 - 20} y2={F} stroke="#1a1f22" strokeWidth={6} />
        </g>
      ))}
      <rect y={F - 120} width={1080} height={120} fill="#1d2225" />
      <line x1={0} y1={F - 120} x2={1080} y2={F - 120} stroke={C.ink} strokeWidth={6} />
      {/* jalousie window with the moon */}
      <g>
        <rect x={640} y={600} width={340} height={420} fill="url(#puSky)" {...ink} strokeWidth={10} />
        <circle cx={660 + 300 * moon} cy={700} r={34} fill="#e9ecf2" />
        <circle cx={660 + 300 * moon} cy={700} r={180} fill="url(#puMoon)" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M648,${620 + i * 44} L972,${620 + i * 44} L972,${640 + i * 44} L648,${652 + i * 44}Z`} fill="#9fb4d4" opacity={0.16} stroke="#55607a" strokeWidth={2} />
        ))}
        <rect x={628} y={1014} width={364} height={20} fill="#3a3028" {...ink} />
      </g>
      {/* the muscle poster, taped */}
      <g transform="translate(110,640) rotate(-3)">
        <rect width={300} height={400} fill="#1a1618" {...ink} strokeWidth={6} />
        <rect x={16} y={16} width={268} height={300} fill="#3a2a22" />
        <circle cx={150} cy={120} r={34} fill="#d9a066" {...ink} strokeWidth={3} />
        <path d="M70,200 Q150,150 230,200 L210,300 L90,300Z" fill="#d9a066" {...ink} strokeWidth={3} />
        <path d="M70,200 q-50,-10 -40,-70 q20,-10 40,10" fill="#d9a066" {...ink} strokeWidth={3} />
        <path d="M230,200 q50,-10 40,-70 q-20,-10 -40,10" fill="#d9a066" {...ink} strokeWidth={3} />
        <text x={150} y={372} textAnchor="middle" fontFamily={FONT.title} fontSize={58} fill={C.capYellow} letterSpacing={3}>KAYA MO 'YAN</text>
        {[[0, 0], [300, 0], [0, 400], [300, 400]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 22} y={y - 10} width={44} height={20} fill="#d9cfae" opacity={0.7} transform={`rotate(${x ? 40 : -40} ${x} ${y})`} />)}
      </g>
      {/* calendar */}
      <g transform="translate(450,690)">
        <line x1={70} y1={-40} x2={70} y2={-6} stroke={C.ink} strokeWidth={4} />
        <circle cx={70} cy={-42} r={6} fill="#8f969b" />
        <rect width={140} height={190} fill="#e9e4d2" {...ink} strokeWidth={5} />
        <rect width={140} height={40} fill={C.alertRed} {...ink} strokeWidth={5} />
        <text x={70} y={29} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={20} fill="#fff">DISYEMBRE</text>
        {Array.from({ length: 28 }).map((_, i) => {
          const cx = 14 + (i % 7) * 19;
          const cy = 60 + Math.floor(i / 7) * 32;
          return (
            <g key={i}>
              <rect x={cx - 7} y={cy - 9} width={14} height={18} fill="#cfc8b0" />
              {i >= 14 && i < 14 + days ? <path d={`M${cx - 9},${cy - 11} L${cx + 9},${cy + 11} M${cx + 9},${cy - 11} L${cx - 9},${cy + 11}`} stroke={C.alertRed} strokeWidth={5} strokeLinecap="round" /> : null}
            </g>
          );
        })}
      </g>
      {/* bare bulb */}
      <line x1={420} y1={190} x2={420} y2={350} stroke={C.ink} strokeWidth={5} />
      <circle cx={420} cy={372} r={24} fill={bulb > 0.5 ? "#fff3c4" : "#5a5640"} {...ink} strokeWidth={4} />
      <circle cx={420} cy={372} r={640} fill="url(#puWarm)" opacity={0.5 * bulb} />
      {/* stand fan */}
      <g transform="translate(930,0)">
        <line x1={0} y1={F - 400} x2={0} y2={F - 6} stroke="#9aa2a8" strokeWidth={14} />
        <ellipse cx={0} cy={F - 4} rx={80} ry={16} fill="#6a7075" {...ink} />
        <circle cx={0} cy={F - 470} r={92} fill="#1d2428" {...ink} strokeWidth={6} />
        <g transform={`translate(0,${F - 470}) rotate(${fan})`}>
          {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-44} rx={26} ry={46} fill="#5d93c9" opacity={0.75} transform={`rotate(${a})`} />)}
        </g>
        <circle cx={0} cy={F - 470} r={92} fill="none" stroke="#8f969b" strokeWidth={4} />
        {[0, 30, 60, 90, 120, 150].map((a) => <line key={a} x1={Math.cos((a * Math.PI) / 180) * -90} y1={F - 470 + Math.sin((a * Math.PI) / 180) * -90} x2={Math.cos((a * Math.PI) / 180) * 90} y2={F - 470 + Math.sin((a * Math.PI) / 180) * 90} stroke="#6a7075" strokeWidth={2} />)}
        <circle cx={0} cy={F - 470} r={14} fill="#c9c3ae" {...ink} strokeWidth={3} />
      </g>
      {/* floor: vinyl tiles in perspective */}
      <rect y={F} width={1080} height={1920 - F} fill="#3a2c24" />
      {Array.from({ length: 7 }).map((_, i) => <line key={`fz${i}`} x1={0} y1={F + 40 + i * i * 22} x2={1080} y2={F + 40 + i * i * 22} stroke="#2c211b" strokeWidth={4} />)}
      {Array.from({ length: 13 }).map((_, i) => <line key={`fx${i}`} x1={540 + (i - 6) * 120} y1={F} x2={540 + (i - 6) * 420} y2={1920} stroke="#2c211b" strokeWidth={4} />)}
      <line x1={0} y1={F} x2={1080} y2={F} stroke={C.ink} strokeWidth={6} />
      {/* foam mattress and pillow, the alarm clock */}
      <path d={`M-20,${F - 60} L150,${F - 60} L210,${F + 60} L-20,${F + 60}Z`} fill="#3c4a6a" {...ink} strokeWidth={5} />
      <path d={`M-20,${F - 60} L150,${F - 60} L160,${F - 40} L-20,${F - 40}Z`} fill="#4f5f8a" />
      <rect x={10} y={F - 100} width={120} height={50} rx={20} fill="#cfd3dc" {...ink} strokeWidth={4} />
      <g transform={`translate(1000,${F + 40})`}>
        <rect x={-60} y={-46} width={120} height={60} rx={10} fill="#1a1a1e" {...ink} strokeWidth={4} />
        <text y={-4} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} fill="#ff4a3a">{clock}</text>
        <circle cy={-14} r={90} fill="url(#redPool)" opacity={0.35} />
      </g>
      {children}
    </g>
  );
};

// ---------- 2. the piso net ----------
/** A piso net at night: a row of PCs on a long desk, each with its yellow coin box, monitors throwing blue light,
 *  a green "PISO NET" sign, a price board, game posters, stools. `behind` sits behind the desk. */
export const PisoNet: React.FC<{ children?: React.ReactNode; behind?: React.ReactNode }> = ({ children, behind }) => {
  const frame = useCurrentFrame();
  const D = PU.desk;
  return (
    <g>
      <PUDefs />
      <rect width={1080} height={1920} fill="#1b2030" />
      <rect y={0} width={1080} height={300} fill="#161a28" />
      {/* neon sign */}
      <g transform="translate(540,410)">
        <rect x={-260} y={-70} width={520} height={130} rx={18} fill="#0f1218" {...ink} strokeWidth={6} />
        <circle r={300} fill="url(#puGreen)" opacity={0.6 + 0.1 * Math.sin(frame / 4)} />
        <text y={30} textAnchor="middle" fontFamily={FONT.title} fontSize={92} fill="#7dffb0" letterSpacing={6}>PISO NET</text>
      </g>
      {/* price board and posters */}
      <g transform="translate(70,560)">
        <rect width={250} height={200} fill="#e9e4d2" {...ink} strokeWidth={5} />
        <text x={125} y={58} textAnchor="middle" fontFamily={FONT.title} fontSize={52} fill={C.ink}>₱1 = 4 MIN</text>
        <text x={125} y={112} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill={C.alertRed}>BAWAL MAG-INGAY</text>
        <text x={125} y={156} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={22} fill="#5a5444">OPEN 24 HRS</text>
      </g>
      <g transform="translate(760,560)">
        <rect width={250} height={300} fill="#2a1f3a" {...ink} strokeWidth={5} />
        <path d="M30,270 L125,60 L220,270Z" fill="#5a3a7a" />
        <circle cx={125} cy={130} r={40} fill="#c9566b" />
        <text x={125} y={290} textAnchor="middle" fontFamily={FONT.title} fontSize={34} fill="#e9e2c8">LEVEL UP</text>
      </g>
      {behind}
      {/* desk with three PCs */}
      {[150, 540, 930].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={D - 160} r={300} fill="url(#puBlue)" opacity={0.55} />
          <rect x={x - 130} y={D - 260} width={260} height={180} rx={10} fill="#0c0e14" {...ink} strokeWidth={6} />
          <rect x={x - 116} y={D - 246} width={232} height={152} fill={["#2f6fb0", "#3a8a6a", "#6a3a8a"][i]} opacity={0.85} />
          <rect x={x - 116} y={D - 246} width={232} height={30} fill="#000" opacity={0.25} />
          <rect x={x - 12} y={D - 80} width={24} height={40} fill="#2a2d30" />
          <rect x={x - 70} y={D - 44} width={140} height={14} rx={4} fill="#2a2d30" />
          <rect x={x - 100} y={D - 26} width={170} height={20} rx={4} fill="#3a3d44" {...ink} strokeWidth={3} />
        </g>
      ))}
      <rect x={-10} y={D} width={1100} height={40} fill="#5a4632" {...ink} strokeWidth={6} />
      <rect x={-10} y={D + 40} width={1100} height={300} fill="#3a2d22" {...ink} strokeWidth={6} />
      {/* coin boxes under each PC */}
      {[150, 540, 930].map((x) => (
        <g key={`c${x}`} transform={`translate(${x},${D + 90})`}>
          <rect x={-50} y={0} width={100} height={130} rx={8} fill="#e2a748" {...ink} strokeWidth={5} />
          <rect x={-26} y={22} width={52} height={10} rx={4} fill={C.ink} />
          <rect x={-34} y={50} width={68} height={34} fill="#1a1a1e" />
          <text y={76} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill="#ff6a5a">{x === 540 ? "03:12" : "00:00"}</text>
          <text y={116} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={18} fill={C.ink}>₱1 · ₱5</text>
        </g>
      ))}
      <rect y={1580} width={1080} height={340} fill="#15171f" />
      <line x1={0} y1={1580} x2={1080} y2={1580} stroke={C.ink} strokeWidth={5} />
      {children}
    </g>
  );
};

// ---------- 3. the village street ----------
/** A quiet village street at night: concrete fences and steel gates, sodium lamps with orange pools, a "BLK 4" sign,
 *  a parked tricycle, the curb. `scroll` slides everything left (his walk); `far` dims the lamps. */
export const DaanVillage: React.FC<{ children?: React.ReactNode; scroll?: number }> = ({ children, scroll = 0 }) => {
  const S = PU.street;
  const wrap = (x: number, span: number) => ((x % span) + span) % span;
  return (
    <g>
      <PUDefs />
      <rect width={1080} height={1920} fill="url(#puSky)" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={random(`dvs${i}`) * 1080} cy={220 + random(`dvy${i}`) * 500} r={2 + random(`dvr${i}`) * 2} fill="#e9ecf2" opacity={0.5} />)}
      {/* houses behind the fence (slow parallax) */}
      {Array.from({ length: 5 }).map((_, i) => {
        const x = wrap(i * 330 - scroll * 0.5, 1650) - 300;
        const h = 360 + random(`dvh${i}`) * 140;
        return (
          <g key={i}>
            <rect x={x} y={S - 260 - h} width={300} height={h} fill={i % 2 ? "#2a2a3c" : "#30303f"} {...ink} strokeWidth={4} />
            <path d={`M${x - 20},${S - 260 - h} L${x + 150},${S - 360 - h} L${x + 320},${S - 260 - h}Z`} fill="#3c2a2e" {...ink} strokeWidth={4} />
            <rect x={x + 60} y={S - 200 - h} width={80} height={90} fill={i % 3 ? "#e2a748" : "#1a1a26"} opacity={i % 3 ? 0.75 : 1} {...ink} strokeWidth={3} />
            <rect x={x + 170} y={S - 200 - h} width={80} height={90} fill="#1a1a26" {...ink} strokeWidth={3} />
          </g>
        );
      })}
      {/* fence and gates */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = wrap(i * 260 - scroll, 1560) - 240;
        return (
          <g key={`f${i}`}>
            <rect x={x} y={S - 300} width={260} height={300} fill={i % 2 ? "#5a5650" : "#625e56"} {...ink} strokeWidth={4} />
            <rect x={x} y={S - 300} width={260} height={22} fill="#77726a" {...ink} strokeWidth={3} />
            {i % 2 ? (
              <g>
                <rect x={x + 40} y={S - 270} width={180} height={270} fill="#2c3440" {...ink} strokeWidth={4} />
                {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={x + 58 + k * 21} y1={S - 266} x2={x + 58 + k * 21} y2={S - 4} stroke="#4a5666" strokeWidth={5} />)}
              </g>
            ) : <path d={`M${x + 30},${S - 120} l40,-30 l30,40 l50,-60`} stroke="#4a4640" strokeWidth={4} fill="none" />}
          </g>
        );
      })}
      {/* sodium lamps */}
      {Array.from({ length: 3 }).map((_, i) => {
        const x = wrap(i * 520 + 200 - scroll, 1560) - 240;
        return (
          <g key={`l${i}`}>
            <line x1={x} y1={S + 10} x2={x} y2={S - 760} stroke="#4a4f55" strokeWidth={14} />
            <path d={`M${x},${S - 760} q0,-40 60,-40 L${x + 75},${S - 800}`} stroke="#4a4f55" strokeWidth={10} fill="none" />
            <rect x={x + 40} y={S - 812} width={70} height={22} rx={8} fill="#2a2d30" {...ink} strokeWidth={3} />
            <ellipse cx={x + 75} cy={S - 788} rx={28} ry={8} fill="#ffcf8a" />
            <circle cx={x + 75} cy={S - 560} r={520} fill="url(#puSodium)" opacity={0.55} />
            <ellipse cx={x + 75} cy={S + 70} rx={260} ry={40} fill="#ffb25a" opacity={0.14} />
          </g>
        );
      })}
      {/* street sign */}
      <g transform={`translate(${wrap(760 - scroll, 1560) - 240},0)`}>
        <line x1={0} y1={S} x2={0} y2={S - 420} stroke="#6a7075" strokeWidth={10} />
        <rect x={-90} y={S - 470} width={180} height={60} rx={6} fill="#2f7a4a" {...ink} strokeWidth={4} />
        <text y={S - 428} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill="#e9e6dc">BLK 4</text>
      </g>
      {/* road and curb */}
      <rect y={S} width={1080} height={1920 - S} fill="#24242c" />
      <rect y={S} width={1080} height={26} fill="#6a665e" {...ink} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={`d${i}`} x={wrap(i * 240 - scroll * 1.2, 1440) - 200} y={S + 200} width={120} height={12} fill="#c9c3ae" opacity={0.35} />)}
      {children}
    </g>
  );
};

// ---------- 4. Bea's house ----------
/** The front of Bea's house: a cream wall with bougainvillea spilling over, a pink steel gate, a porch light on the
 *  pillar (`porch` 0..1 turns it off), the house number, potted plants, a mailbox. Street level PU.street. */
export const BahayBea: React.FC<{ children?: React.ReactNode; porch?: number; front?: React.ReactNode }> = ({ children, porch = 1, front }) => {
  const S = PU.street;
  return (
    <g>
      <PUDefs />
      <rect width={1080} height={1920} fill="url(#puSky)" />
      {/* the house behind */}
      <rect x={120} y={500} width={900} height={S - 760} fill="#3a3440" {...ink} strokeWidth={5} />
      <path d="M80,520 L570,330 L1060,520Z" fill="#4a2a2e" {...ink} strokeWidth={5} />
      <rect x={640} y={600} width={220} height={180} fill={porch > 0.5 ? "#e2a748" : "#1d1a24"} opacity={porch > 0.5 ? 0.85 : 1} {...ink} strokeWidth={5} />
      <line x1={750} y1={600} x2={750} y2={780} stroke={C.ink} strokeWidth={5} />
      <path d="M650,610 q50,90 0,160 L650,610Z" fill="#c9566b" opacity={0.7} />
      {/* wall */}
      <rect x={0} y={S - 340} width={1080} height={340} fill="#bdb29a" {...ink} strokeWidth={5} />
      <rect x={0} y={S - 340} width={1080} height={26} fill="#d4cab0" {...ink} strokeWidth={4} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={i * 240 + 60} y1={S - 314} x2={i * 240 + 60} y2={S} stroke="#a89e86" strokeWidth={4} />)}
      {/* bougainvillea: the one saturated accent */}
      {Array.from({ length: 34 }).map((_, i) => (
        <circle key={`b${i}`} cx={random(`bbx${i}`) * 520} cy={S - 350 - random(`bby${i}`) * 120 + (random(`bbx${i}`) > 0.7 ? random(`bbz${i}`) * 140 : 0)} r={24 + random(`bbr${i}`) * 26} fill={i % 3 ? "#c23a7a" : "#8a2458"} stroke={C.ink} strokeWidth={3} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => <path key={`v${i}`} d={`M${40 + i * 60},${S - 330} q${10 - i * 3},60 ${-6 + i},120`} stroke="#3a5a2a" strokeWidth={6} fill="none" />)}
      {/* pink gate */}
      <rect x={600} y={S - 400} width={40} height={400} fill="#cfc4aa" {...ink} strokeWidth={5} />
      <rect x={1000} y={S - 400} width={40} height={400} fill="#cfc4aa" {...ink} strokeWidth={5} />
      <rect x={640} y={S - 330} width={360} height={330} fill="#e58aa8" opacity={0.25} />
      {Array.from({ length: 10 }).map((_, i) => <line key={`g${i}`} x1={660 + i * 36} y1={S - 326} x2={660 + i * 36} y2={S - 4} stroke="#d9668c" strokeWidth={8} />)}
      {[S - 320, S - 170, S - 20].map((y) => <line key={y} x1={640} y1={y} x2={1000} y2={y} stroke="#d9668c" strokeWidth={10} />)}
      <rect x={640} y={S - 330} width={360} height={330} fill="none" {...ink} strokeWidth={5} />
      {/* house number */}
      <rect x={300} y={S - 240} width={180} height={70} rx={8} fill="#2a2d30" {...ink} strokeWidth={4} />
      <text x={390} y={S - 194} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={26} fill="#e9e6dc">LOT 12</text>
      {/* porch light on the pillar */}
      <rect x={596} y={S - 470} width={48} height={60} rx={10} fill="#2a2d30" {...ink} strokeWidth={4} />
      <circle cx={620} cy={S - 440} r={16} fill={porch > 0.5 ? "#fff3c4" : "#4a4636"} />
      <circle cx={620} cy={S - 440} r={560} fill="url(#puWarm)" opacity={0.7 * porch} />
      {/* plants and mailbox */}
      {[540, 1050].map((x) => (
        <g key={x}>
          <path d={`M${x - 36},${S} L${x - 44},${S - 70} L${x + 44},${S - 70} L${x + 36},${S}Z`} fill="#8a4a32" {...ink} strokeWidth={4} />
          {[-24, 0, 24].map((d) => <path key={d} d={`M${x + d},${S - 70} q${d},-60 ${d * 1.6},-110`} stroke="#3a6a3a" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      <rect y={S} width={1080} height={1920 - S} fill="#24242c" />
      <rect y={S} width={1080} height={22} fill="#6a665e" {...ink} strokeWidth={4} />
      <rect width={1080} height={1920} fill="#05060c" opacity={0.45 * (1 - porch)} />
      {children}
      {front}
    </g>
  );
};

// ---------- 5. the road home ----------
/** The dark road home: no pavement, a vacant lot with cogon grass and a sagging wire fence, one cold lamp that
 *  flickers, a puddle with the moon in it, and the rock at `rock` (x). Ground at PU.road. */
export const DaanPauwi: React.FC<{ children?: React.ReactNode; rock?: number; scroll?: number }> = ({ children, rock = 560, scroll = 0 }) => {
  const frame = useCurrentFrame();
  const R = PU.road;
  const flick = random(`dpf${Math.floor(frame / 3)}`) > 0.88 ? 0.25 : 1;
  return (
    <g>
      <PUDefs />
      <rect width={1080} height={1920} fill="#0b0e1c" />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={random(`dps${i}`) * 1080} cy={200 + random(`dpy${i}`) * 700} r={1.5 + random(`dpr${i}`) * 2.5} fill="#e9ecf2" opacity={0.35 + 0.3 * random(`dpo${i}`)} />)}
      <circle cx={820} cy={420} r={50} fill="#e9ecf2" />
      <circle cx={820} cy={420} r={260} fill="url(#puMoon)" />
      {/* far tree line */}
      <path d={`M0,${R - 300} q80,-120 160,-30 q70,-140 170,-20 q90,-90 180,10 q100,-150 220,-10 q90,-100 180,-10 q80,-60 170,20 L1080,${R} L0,${R}Z`} fill="#121826" />
      {/* wire fence */}
      {Array.from({ length: 7 }).map((_, i) => {
        const x = ((i * 180 - scroll) % 1260 + 1260) % 1260 - 90;
        return <line key={i} x1={x} y1={R - 10} x2={x + 6} y2={R - 260} stroke="#3a3228" strokeWidth={12} />;
      })}
      {[R - 230, R - 160, R - 90].map((y, k) => <path key={y} d={`M-20,${y} q270,${30 + k * 6} 540,0 q270,${30 + k * 6} 560,0`} stroke="#4a4a50" strokeWidth={3} fill="none" />)}
      {/* cogon grass */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = random(`dpg${i}`) * 1100 - 10;
        const h = 90 + random(`dph${i}`) * 140;
        return <path key={`g${i}`} d={`M${x},${R} q${-10 + 20 * random(`dpq${i}`)},${-h / 2} ${-20 + 40 * random(`dpw${i}`)},${-h}`} stroke={i % 2 ? "#2a3424" : "#34402a"} strokeWidth={8} fill="none" strokeLinecap="round" />;
      })}
      {/* the cold lamp */}
      <line x1={180} y1={R} x2={180} y2={R - 780} stroke="#3a3f45" strokeWidth={14} />
      <path d={`M180,${R - 780} q0,-30 50,-30 L300,${R - 810}`} stroke="#3a3f45" strokeWidth={10} fill="none" />
      <rect x={270} y={R - 826} width={64} height={20} rx={6} fill="#2a2d30" {...ink} strokeWidth={3} />
      <ellipse cx={302} cy={R - 806} rx={24} ry={7} fill="#e9f2ff" opacity={flick} />
      <path d={`M280,${R - 800} L80,${R} L560,${R} L326,${R - 800}Z`} fill="#c9d8ff" opacity={0.07 * flick} />
      {/* ground */}
      <rect y={R} width={1080} height={1920 - R} fill="#2a2420" />
      <line x1={0} y1={R} x2={1080} y2={R} stroke={C.ink} strokeWidth={5} />
      {Array.from({ length: 18 }).map((_, i) => <ellipse key={`p${i}`} cx={random(`dpx${i}`) * 1080} cy={R + 30 + random(`dpz${i}`) * 300} rx={6 + random(`dpk${i}`) * 10} ry={4} fill="#3a322c" />)}
      <ellipse cx={860} cy={R + 120} rx={150} ry={26} fill="#1a2236" {...ink} strokeWidth={3} />
      <ellipse cx={850} cy={R + 118} rx={18} ry={6} fill="#c9d8ff" opacity={0.6} />
      {/* the rock */}
      <g transform={`translate(${rock},${R + 6})`}><Bato /></g>
      {children}
    </g>
  );
};

/** The rock he trips on, sitting on the ground line at (0, 0). */
export const Bato: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-54,0 Q-60,-38 -20,-50 Q20,-62 46,-34 Q64,-14 56,0Z" fill="#6a665e" {...ink} strokeWidth={5} />
    <path d="M-20,-40 Q6,-50 30,-34" stroke="#8a857a" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/** A clear water bottle with a blue cap, hand at (0, 0). */
export const Tubig: React.FC<{ glint?: number }> = ({ glint = 0 }) => (
  <g transform="translate(-6,-96)">
    <rect x={-20} y={20} width={40} height={96} rx={12} fill="#cfe6ee" opacity={0.8} {...ink} strokeWidth={4} />
    <rect x={-20} y={60} width={40} height={30} fill="#3d6fb0" opacity={0.8} />
    <rect x={-10} y={4} width={20} height={18} rx={4} fill="#2f6fd1" {...ink} strokeWidth={3} />
    <rect x={-14} y={30} width={6} height={60} rx={3} fill="#fff" opacity={0.6} />
    {glint > 0 ? <path d="M0,-30 L6,0 L36,6 L6,12 L0,42 L-6,12 L-36,6 L-6,0Z" fill="#fff" opacity={glint} transform="translate(14,20)" /> : null}
  </g>
);

/** Bea's story for `Selpon` (340 x 700): the progress bars, her name, "TYPE KO:" and the word ATHLETIC (lit by `hi`),
 *  a flexed-arm sticker, and a heart (`heart` 0..1). */
export const StoryScreen: React.FC<{ hi?: number; heart?: number; t?: number }> = ({ hi = 0, heart = 0, t = 0 }) => (
  <g>
    <rect width={340} height={700} fill="url(#puStory)" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={16 + i * 106} y={22} width={96} height={6} rx={3} fill="#fff" opacity={0.35} />
        <rect x={16 + i * 106} y={22} width={i === 0 ? 96 : i === 1 ? 96 * Math.min(1, t) : 0} height={6} rx={3} fill="#fff" />
      </g>
    ))}
    <circle cx={44} cy={70} r={22} fill="#e9785e" stroke="#fff" strokeWidth={4} />
    <circle cx={44} cy={52} r={9} fill="#3a2418" />
    <text x={78} y={78} fontFamily={FONT.caption} fontWeight={900} fontSize={22} fill="#fff">bea.ganda</text>
    <text x={226} y={78} fontFamily={FONT.caption} fontWeight={900} fontSize={18} fill="#fff" opacity={0.7}>2h</text>
    <text x={170} y={250} textAnchor="middle" fontFamily={FONT.title} fontSize={56} fill="#fff">TYPE KO:</text>
    <g transform={`translate(170,340) scale(${1 + 0.12 * hi})`}>
      <rect x={-150} y={-52} width={300} height={84} rx={12} fill={hi > 0.5 ? C.capYellow : "#fff"} stroke={C.ink} strokeWidth={5} />
      <text y={14} textAnchor="middle" fontFamily={FONT.title} fontSize={66} fill={C.ink} letterSpacing={2}>ATHLETIC</text>
    </g>
    {/* flexed arm sticker */}
    <g transform="translate(170,500)">
      <path d="M-70,40 L-10,40 Q30,40 30,0 L30,-50 Q30,-70 50,-70 Q70,-70 64,-46 L56,-6 Q50,60 -10,70 L-70,70Z" fill={C.skin} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-40,40 Q-20,-10 20,20" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
    </g>
    {heart > 0 ? (
      <g transform={`translate(270,610) scale(${heart})`}>
        <path d="M0,18 C-40,-10 -26,-44 0,-24 C26,-44 40,-10 0,18Z" fill="#ff6a8a" stroke={C.ink} strokeWidth={4} />
      </g>
    ) : null}
    <rect x={16} y={640} width={250} height={40} rx={20} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />
    <text x={36} y={667} fontFamily={FONT.caption} fontWeight={900} fontSize={18} fill="#fff" opacity={0.7}>Send message</text>
  </g>
);
