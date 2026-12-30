import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Clouds, Dust, Layer, LightRays } from "../kit/Cine";
import { FONT } from "../kit/style";
import { FLOOR } from "./Cinematic";

/**
 * Layered 2.5D sets for "Tomboy at Bakla" (ep tb), makasaysayan palette: a 90s Pinoy house with a staircase, a 90s
 * barangay corner with a basketball ring, a 1982 cinema front, a 90s beauty parlor, and a barangay stage at dusk.
 * Built like PlazaLuma in Cinematic.tsx: far layers wider than the frame, children on the subject plane (depth 1).
 */
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };
const M = { skyTop: "#6fc3e6", skyLow: "#fde9b8", hill: "#8fb7b0" };
const H90 = { wall: "#bfd8c8", rail: "#8fb3a1", wainscot: "#a86a3c", wood: "#8a5a36", woodDark: "#5f3c24", tile: "#e9e2cf", tileDark: "#cfc5aa", pink: "#f4b6c9", pinkDark: "#d98aa3", concrete: "#c9c2b0", concreteDark: "#a69e8c", tin: "#8d8a80", dusk1: "#2b1d4a", dusk2: "#c2553e", dusk3: "#f2a65a" };

interface SetProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
}

/** Stair treads of `Hagdan`: tread i (0 = the ground) -> centre x and top y. A character on tread i stands at x with floor = y. */
export const HAGDAN_STEPS = Array.from({ length: 7 }, (_, i) => ({ x: 300 + i * 110, y: FLOOR - i * 72 }));
/** The step game, as chalked on the risers (riser i carries word (i - 1) % 4). */
export const HAGDAN_WORDS = ["GIRL", "BOY", "BAKLA", "TOMBOY"];

/** Pinoy house interior, dekada 90: mint wall with a wood wainscot, jalousie window, 1996 calendar, and a wooden
 * staircase rising to the right on the subject plane (HAGDAN_STEPS), its risers chalked GIRL / BOY / BAKLA / TOMBOY. */
export const Hagdan: React.FC<SetProps & { chalk?: boolean }> = ({ children, front, chalk = true }) => {
  const frame = useCurrentFrame();
  const S = HAGDAN_STEPS;
  const side = `M${S[0].x - 55},${FLOOR} ${S.slice(1).map((s, i) => `L${s.x - 55},${S[i].y} L${s.x - 55},${s.y}`).join(" ")} L${S[6].x + 55},${S[6].y} L1600,${S[6].y} L1600,${FLOOR} Z`;
  const rail = `M${S[1].x},${S[1].y - 172} ${S.slice(2).map((s) => `L${s.x},${s.y - 172}`).join(" ")} L${S[6].x + 60},${S[6].y - 172}`;
  return (
    <>
      <Layer depth={0.12}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={H90.wall} />
        <rect x={WIDE.x} y={1120} width={WIDE.w} height={600} fill={H90.wainscot} />
        <rect x={WIDE.x} y={1106} width={WIDE.w} height={26} fill={H90.rail} {...ink} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-480 + i * 180} y1={1132} x2={-480 + i * 180} y2={1720} stroke={H90.woodDark} strokeWidth={4} opacity={0.35} />)}
      </Layer>
      <Layer depth={0.4}>
        {/* jalousie window, left */}
        <rect x={40} y={520} width={400} height={480} rx={8} fill="#cfe9f5" {...ink} strokeWidth={7} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M48,${560 + i * 50} h384 l-12,22 h-372Z`} fill="#eaf7fc" stroke={INK} strokeWidth={3} />)}
        <path d="M30,500 q30,250 10,520 h-24 v-520Z" fill="#c9566b" {...ink} strokeWidth={4} />
        {/* framed graduation photo */}
        <rect x={560} y={560} width={220} height={270} rx={6} fill={H90.woodDark} {...ink} strokeWidth={6} />
        <rect x={580} y={580} width={180} height={230} fill="#fde9b8" />
        <circle cx={670} cy={660} r={40} fill="#fbf8ee" stroke={INK} strokeWidth={4} />
        <path d="M620,660 h100 l-50,-40Z" fill={INK} />
        <rect x={610} y={700} width={120} height={90} rx={10} fill="#2f4f7f" />
        {/* calendar 1996 */}
        <rect x={860} y={560} width={210} height={300} rx={6} fill="#fffaf0" {...ink} strokeWidth={5} />
        <rect x={860} y={560} width={210} height={70} rx={6} fill="#b3352b" {...ink} strokeWidth={5} />
        <text x={965} y={612} textAnchor="middle" fontFamily={FONT.title} fontSize={48} fill="#fff3d6">1996</text>
        {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 7 }).map((__, c) => <rect key={`${r}${c}`} x={876 + c * 26} y={650 + r * 38} width={18} height={24} fill={r === 2 && c === 3 ? "#b3352b" : "#e0d8c4"} />))}
        {/* wall clock */}
        <circle cx={1180} cy={700} r={70} fill="#fffaf0" {...ink} strokeWidth={6} />
        <path d={`M1180,700 l0,-46 M1180,700 l${Math.sin(frame / 15) * 30},${-Math.cos(frame / 15) * 30}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </Layer>
      <Layer depth={0.3}><LightRays x={200} opacity={0.08} n={3} spread={200} /></Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={FLOOR} width={WIDE.w} height={900} fill={H90.tile} />
        {Array.from({ length: 8 }).map((_, r) => <line key={r} x1={WIDE.x} y1={FLOOR + 40 + r * 90} x2={WIDE.x + WIDE.w} y2={FLOOR + 40 + r * 90} stroke={H90.tileDark} strokeWidth={3} />)}
        {Array.from({ length: 18 }).map((_, c) => <line key={c} x1={-460 + c * 130} y1={FLOOR} x2={-700 + c * 160} y2={FLOOR + 800} stroke={H90.tileDark} strokeWidth={3} />)}
        {/* the staircase */}
        <path d={side} fill={H90.wood} {...ink} strokeWidth={6} />
        {S.slice(1).map((s, i) => (
          <g key={i}>
            <rect x={s.x - 58} y={s.y - 10} width={120} height={16} rx={4} fill="#c9a66a" {...ink} strokeWidth={4} />
            {chalk ? <text x={s.x} y={s.y + 54} textAnchor="middle" fontFamily={FONT.hand} fontSize={34} fill="#fff3d6" opacity={0.9}>{HAGDAN_WORDS[i % 4]}</text> : null}
          </g>
        ))}
        {/* landing door, top right */}
        <rect x={1180} y={S[6].y - 440} width={200} height={440} rx={6} fill={H90.woodDark} {...ink} strokeWidth={5} />
        <circle cx={1210} cy={S[6].y - 210} r={9} fill="#c9a23a" />
        {/* balusters and handrail */}
        {S.slice(1).map((s, i) => <rect key={i} x={s.x - 6} y={s.y - 170} width={12} height={170} fill={H90.woodDark} {...ink} strokeWidth={3} />)}
        <path d={rail} stroke={H90.woodDark} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={rail} stroke="#c9a66a" strokeWidth={8} fill="none" strokeLinecap="round" />
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.3}>
        {/* electric fan, bottom left */}
        <g transform="translate(-10,1900)">
          <rect x={-16} y={-420} width={32} height={420} fill="#3a3a3a" />
          <ellipse cx={0} cy={0} rx={150} ry={34} fill="#3a3a3a" />
          <circle cx={0} cy={-560} r={170} fill="none" stroke="#3a3a3a" strokeWidth={28} />
          <g transform={`translate(0,-560) rotate(${frame * 22})`}>{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-80} rx={40} ry={90} fill="#cfd6d8" transform={`rotate(${i * 120})`} />)}</g>
        </g>
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.2} seed="hg" /></Layer>
    </>
  );
};

/** Basketball ring of `KantoRing`, on the subject plane: the hoop's centre. */
export const RING = { x: 820, y: 1040 };

/** Barangay corner, dekada 90, by day: concrete houses with tin roofs, antennas and a water tank, a long wall
 * painted BAWAL UMIHI DITO, a VIDEO RENTAL shop, and a basketball ring on a wooden post on the court. */
export const KantoRing: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  const houses: [number, number, number, string][] = [[-480, 320, 380, "#e9d7c3"], [-130, 280, 300, "#d6e3cf"], [180, 340, 420, "#f0e4cf"], [550, 300, 340, "#d2dfe6"], [880, 360, 400, "#e9d7c3"], [1270, 320, 330, "#d6e3cf"]];
  return (
    <>
      <defs>
        <linearGradient id="krSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={M.skyTop} /><stop offset="0.8" stopColor={M.skyLow} /></linearGradient>
        <radialGradient id="krSun"><stop offset="0" stopColor="#fffbe0" stopOpacity={0.9} /><stop offset="1" stopColor="#fffbe0" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#krSky)" />
        <circle cx={820} cy={420} r={360} fill="url(#krSun)" />
        <circle cx={820} cy={420} r={74} fill="#fff7cf" />
      </Layer>
      <Layer depth={0.08}><Clouds y={430} n={5} speed={0.24} seed="kr" /></Layer>
      <Layer depth={0.16} dim={0.04}>
        <path d="M-500,1340 Q-100,1140 300,1270 T900,1210 T1600,1250 L1600,1700 L-500,1700Z" fill={M.hill} />
      </Layer>
      <Layer depth={0.34}>
        {houses.map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x} y={1540 - h} width={w} height={h} fill={c} {...ink} />
            <path d={`M${x - 24},${1540 - h} h${w + 48} l-30,-64 h-${w - 12}Z`} fill={H90.tin} {...ink} />
            {Array.from({ length: Math.floor(w / 120) }).map((_, k) => <rect key={k} x={x + 30 + k * 120} y={1540 - h + 100} width={64} height={84} rx={6} fill="#7fb6d6" {...ink} strokeWidth={3.5} />)}
            <path d={`M${x + w - 70},${1540 - h - 64} v-130 M${x + w - 130},${1540 - h - 170} h120 M${x + w - 110},${1540 - h - 140} h80`} stroke="#2a2018" strokeWidth={5} fill="none" />
            {i === 2 ? <rect x={x + 40} y={1540 - h - 200} width={110} height={136} rx={16} fill="#2f6f9e" {...ink} /> : null}
          </g>
        ))}
      </Layer>
      <Layer depth={0.36}><LightRays x={820} opacity={0.1} /></Layer>
      <Layer depth={0.62}>
        {/* video rental shop, left */}
        <rect x={-360} y={1060} width={520} height={500} fill="#fde9b8" {...ink} />
        <rect x={-220} y={1200} width={300} height={200} fill="#2a2540" {...ink} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-200 + i * 72} y={1230 + (i % 2) * 60} width={50} height={70} rx={4} fill={["#b3352b", "#2f8f5a", "#f2c12e", "#2f4f7f"][i]} {...ink} strokeWidth={3} />)}
        <rect x={-380} y={1110} width={560} height={80} rx={10} fill="#b3352b" {...ink} />
        <text x={-100} y={1168} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill="#fff3d6" letterSpacing={3}>VIDEO RENTAL</text>
        {/* long concrete wall with painted warning */}
        <rect x={200} y={1240} width={1400} height={320} fill={H90.concrete} {...ink} />
        <rect x={200} y={1240} width={1400} height={26} fill={H90.concreteDark} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={240 + i * 140} y1={1290} x2={240 + i * 140} y2={1540} stroke={H90.concreteDark} strokeWidth={3} opacity={0.6} />)}
        <text x={720} y={1335} textAnchor="middle" fontFamily={FONT.hand} fontSize={74} fill="#b3352b" opacity={0.85}>BAWAL UMIHI DITO</text>
        <text x={1250} y={1320} textAnchor="middle" fontFamily={FONT.hand} fontSize={40} fill="#2f4f7f" opacity={0.8}>BRGY. MALIGAYA</text>
        {/* electric post with wires */}
        <rect x={1098} y={700} width={22} height={860} fill="#6b5a44" {...ink} strokeWidth={4} />
        <rect x={1020} y={730} width={180} height={16} fill="#6b5a44" {...ink} strokeWidth={4} />
        <path d="M1030,746 Q500,840 -500,820 M1190,746 Q1400,800 1600,790 M1030,746 Q500,900 -500,870" stroke="#2a2018" strokeWidth={4} fill="none" />
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={900} fill="#8d8a80" />
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={44} fill="#d8cfb8" {...ink} strokeWidth={4} />
        {/* court lines */}
        <path d={`M${RING.x - 360},1700 h720 M${RING.x},1700 v600`} stroke="#fff3d6" strokeWidth={10} opacity={0.75} fill="none" />
        <path d={`M${RING.x - 260},1700 a260,120 0 0 0 520,0`} stroke="#fff3d6" strokeWidth={10} opacity={0.75} fill="none" />
        {/* the ring on a wooden post */}
        <rect x={RING.x + 60} y={RING.y - 200} width={22} height={FLOOR - RING.y + 200} fill="#5f3c24" {...ink} strokeWidth={4} />
        <rect x={RING.x - 110} y={RING.y - 210} width={260} height={190} rx={6} fill="#fffaf0" {...ink} strokeWidth={5} />
        <rect x={RING.x - 60} y={RING.y - 150} width={120} height={90} fill="none" stroke="#b3352b" strokeWidth={6} />
        <ellipse cx={RING.x} cy={RING.y} rx={64} ry={16} fill="none" stroke="#e8632b" strokeWidth={10} />
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${RING.x - 60 + i * 20},${RING.y + 6} q${10 - i * 3},60 ${30 - i * 10},${110 + Math.sin(frame / 9 + i) * 4}`} stroke="#fffaf0" strokeWidth={3} fill="none" opacity={0.8} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={0.3}>
        {/* laundry line across the top */}
        <path d="M-200,300 Q540,420 1300,280" stroke="#2a2018" strokeWidth={6} fill="none" />
        {[-40, 220, 500, 790, 1060].map((x, i) => <path key={x} d={`M${x},${330 + i * 8 - Math.abs(i - 2) * 20} h120 l-10,170 h-100Z`} fill={["#b3352b", "#fffaf0", "#2f8f5a", "#f2c12e", "#7fb6d6"][i]} transform={`rotate(${Math.sin(frame / 20 + i) * 4} ${x + 60} 330)`} />)}
        {/* monobloc chair, bottom left */}
        <g transform="translate(-20,1900)">
          <rect x={-120} y={-260} width={240} height={40} rx={12} fill="#fffaf0" />
          <rect x={-120} y={-520} width={240} height={260} rx={30} fill="#fffaf0" />
          <path d="M-110,-220 l-20,220 M110,-220 l20,220" stroke="#fffaf0" strokeWidth={22} />
        </g>
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={12} rise={0.3} seed="krd" /></Layer>
    </>
  );
};

/** Sinehan, 1982: a cinema front in Manila with a bulb marquee (`marquee` lines), two poster frames, glass doors and
 * a TAKILYA booth. The façade sits one plane behind the queue so a crane shows depth. */
export const Sinehan: React.FC<SetProps & { marquee?: string[]; posters?: [string, string] }> = ({ children, front, marquee = ["T-BIRD AT AKO"], posters = ["NORA", "VILMA"] }) => {
  const frame = useCurrentFrame();
  const blocks: [number, number, number, string][] = [[-480, 300, 700, "#c9c2b0"], [-150, 260, 560, "#d9d2bf"], [140, 220, 820, "#bfb8a6"], [400, 300, 620, "#d9d2bf"], [740, 260, 760, "#c9c2b0"], [1040, 340, 580, "#d9d2bf"], [1400, 240, 680, "#bfb8a6"]];
  return (
    <>
      <defs>
        <linearGradient id="snSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fb8d9" /><stop offset="0.8" stopColor="#f3e3bd" /></linearGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#snSky)" />
      </Layer>
      <Layer depth={0.08}><Clouds y={380} n={4} speed={0.2} seed="sn" /></Layer>
      <Layer depth={0.3} dim={0.05}>
        {blocks.map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x} y={1500 - h} width={w} height={h} fill={c} {...ink} strokeWidth={4} />
            {Array.from({ length: Math.floor(h / 100) }).map((_, r) => [0.18, 0.58].map((p) => <rect key={`${r}${p}`} x={x + w * p} y={1500 - h + 40 + r * 100} width={w * 0.22} height={50} fill="#5d7f99" opacity={0.7} />))}
          </g>
        ))}
      </Layer>
      <Layer depth={0.62}>
        {/* façade */}
        <rect x={-260} y={540} width={1600} height={1020} fill="#f1dcc0" {...ink} strokeWidth={6} />
        <rect x={-260} y={540} width={1600} height={60} fill="#b3352b" {...ink} strokeWidth={5} />
        {/* marquee */}
        <rect x={60} y={680} width={960} height={70 + marquee.length * 120} rx={12} fill="#1b1410" {...ink} strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, i) => <circle key={`t${i}`} cx={90 + i * 42} cy={700} r={9} fill={(i + Math.floor(frame / 6)) % 3 === 0 ? "#fff1a8" : "#c9a23a"} />)}
        {Array.from({ length: 22 }).map((_, i) => <circle key={`b${i}`} cx={90 + i * 42} cy={730 + marquee.length * 120} r={9} fill={(i + Math.floor(frame / 6) + 1) % 3 === 0 ? "#fff1a8" : "#c9a23a"} />)}
        {marquee.map((m, i) => <text key={m} x={540} y={820 + i * 120} textAnchor="middle" fontFamily={FONT.title} fontSize={104} fill="#fff3d6" letterSpacing={4}>{m}</text>)}
        {/* poster frames */}
        {posters.map((p, i) => {
          const x = i === 0 ? 80 : 800;
          return (
            <g key={p}>
              <rect x={x} y={980} width={200} height={300} rx={6} fill="#5f3c24" {...ink} strokeWidth={5} />
              <rect x={x + 16} y={996} width={168} height={268} fill={i === 0 ? "#c9566b" : "#2f4f7f"} />
              <circle cx={x + 100} cy={1090} r={44} fill="#fbf8ee" stroke={INK} strokeWidth={4} />
              <path d={`M${x + 50},1090 h100 l-50,-48Z`} fill={INK} />
              <rect x={x + 30} y={1200} width={140} height={44} rx={6} fill="#fff3d6" />
              <text x={x + 100} y={1234} textAnchor="middle" fontFamily={FONT.title} fontSize={34} fill={INK}>{p}</text>
            </g>
          );
        })}
        {/* doors */}
        {[330, 470, 610].map((x) => <rect key={x} x={x} y={1140} width={120} height={420} rx={4} fill="#8fd0ee" {...ink} strokeWidth={5} />)}
        {[330, 470, 610].map((x) => <rect key={`h${x}`} x={x + 90} y={1330} width={14} height={60} rx={6} fill="#c9a23a" />)}
        {/* ticket booth */}
        <rect x={1080} y={1120} width={220} height={440} fill="#b3352b" {...ink} strokeWidth={5} />
        <rect x={1110} y={1180} width={160} height={150} fill="#8fd0ee" {...ink} strokeWidth={4} />
        <rect x={1080} y={1060} width={220} height={60} rx={8} fill="#f2c12e" {...ink} strokeWidth={4} />
        <text x={1190} y={1104} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={INK}>TAKILYA</text>
      </Layer>
      <Layer depth={0.5}><LightRays x={900} opacity={0.08} n={3} /></Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={900} fill="#9a958a" />
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={70} fill="#d8cfb8" {...ink} strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-460 + i * 140} y1={1540} x2={-460 + i * 140} y2={1610} stroke="#b9ae92" strokeWidth={3} />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.3}>
        {/* an 80s sedan roof crossing the bottom */}
        <g transform={`translate(${((frame * 9) % 2400) - 900},1960)`}>
          <path d="M-320,-120 h640 l-60,-120 h-520Z" fill="#8a2b22" />
          <rect x={-360} y={-130} width={720} height={110} rx={20} fill="#b3352b" />
        </g>
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={10} rise={0.25} seed="snd" /></Layer>
    </>
  );
};

/** The salon chair of `Parlor`: a seated character stands at PARLOR_CHAIR.x with floor FLOOR (hip lands on the seat). */
export const PARLOR_CHAIR = { x: 600, seat: FLOOR - 150 };

/** Beauty parlor, dekada 90: pink walls, two mirrors with bulbs, a service board, hairstyle posters, a hood dryer, a
 * cassette radio on the counter, checkered floor and the salon chair on the subject plane. */
export const Parlor: React.FC<SetProps> = ({ children, front }) => {
  const frame = useCurrentFrame();
  const mirror = (x: number) => (
    <g key={x}>
      <rect x={x} y={520} width={300} height={440} rx={14} fill="#cfe9f5" {...ink} strokeWidth={7} />
      <path d={`M${x + 20},920 L${x + 260},560`} stroke="#ffffff" strokeWidth={14} opacity={0.5} strokeLinecap="round" />
      {Array.from({ length: 6 }).map((_, i) => <circle key={`l${i}`} cx={x - 10} cy={560 + i * 76} r={12} fill={(i + Math.floor(frame / 10)) % 4 === 0 ? "#fff1a8" : "#f2c12e"} stroke={INK} strokeWidth={3} />)}
      {Array.from({ length: 6 }).map((_, i) => <circle key={`r${i}`} cx={x + 310} cy={560 + i * 76} r={12} fill={(i + Math.floor(frame / 10) + 2) % 4 === 0 ? "#fff1a8" : "#f2c12e"} stroke={INK} strokeWidth={3} />)}
      <rect x={x - 20} y={960} width={340} height={40} rx={8} fill="#fffaf0" {...ink} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={`b${i}`} x={x + 30 + i * 70} y={910} width={30} height={50} rx={8} fill={["#9b5de5", "#ff8ad0", "#27c9b8"][i]} {...ink} strokeWidth={3} />)}
    </g>
  );
  return (
    <>
      <Layer depth={0.12}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={H90.pink} />
        <rect x={WIDE.x} y={1080} width={WIDE.w} height={640} fill={H90.pinkDark} />
        <rect x={WIDE.x} y={1068} width={WIDE.w} height={24} fill="#fffaf0" {...ink} strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-440 + i * 160} cy={400 + (i % 2) * 300} r={34} fill="#ffffff" opacity={0.25} />)}
      </Layer>
      <Layer depth={0.4}>
        {mirror(-140)}
        {mirror(760)}
        {/* service board between the mirrors */}
        <rect x={250} y={540} width={440} height={300} rx={10} fill="#1b1410" {...ink} strokeWidth={6} />
        {["GUPIT", "KULAY", "REBOND", "MANICURE"].map((s, i) => <text key={s} x={470} y={610 + i * 64} textAnchor="middle" fontFamily={FONT.title} fontSize={48} fill={i % 2 ? "#fff3d6" : "#f2c12e"} letterSpacing={3}>{s}</text>)}
        {/* hairstyle posters */}
        {[270, 400, 530].map((x, i) => (
          <g key={x}>
            <rect x={x} y={880} width={110} height={150} rx={6} fill="#fffaf0" {...ink} strokeWidth={4} />
            <circle cx={x + 55} cy={960} r={30} fill="#fbf8ee" stroke={INK} strokeWidth={3} />
            <path d={`M${x + 20},960 q35,-70 70,0 v-20 h-70Z`} fill={["#2a1c14", "#8a2b22", "#c9a23a"][i]} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.72}>
        {/* hood dryer, right */}
        <g transform="translate(1000,1560)">
          <rect x={-120} y={-260} width={240} height={60} rx={12} fill="#7fb6d6" {...ink} strokeWidth={5} />
          <rect x={-90} y={-200} width={180} height={200} rx={16} fill="#5d93c9" {...ink} strokeWidth={5} />
          <rect x={-14} y={-560} width={28} height={300} fill="#8f969b" {...ink} strokeWidth={4} />
          <path d="M-130,-560 a130,110 0 0 1 260,0 v60 h-260Z" fill="#fffaf0" {...ink} strokeWidth={5} />
          <ellipse cx={0} cy={-500} rx={80} ry={30} fill="#cfe9f5" stroke={INK} strokeWidth={3} />
        </g>
        {/* counter with cassette radio, left */}
        <rect x={-200} y={1300} width={360} height={260} rx={8} fill="#fffaf0" {...ink} strokeWidth={5} />
        <g transform="translate(-20,1300)">
          <rect x={-120} y={-110} width={240} height={110} rx={10} fill="#3a3a3a" {...ink} strokeWidth={4} />
          <circle cx={-70} cy={-55} r={30} fill="#8f969b" stroke={INK} strokeWidth={3} />
          <circle cx={70} cy={-55} r={30} fill="#8f969b" stroke={INK} strokeWidth={3} />
          <rect x={-30} y={-80} width={60} height={30} rx={4} fill="#8fd0ee" />
          <rect x={-100} y={-180} width={8} height={70} fill="#8f969b" transform="rotate(-20 -100 -110)" />
        </g>
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={FLOOR} width={WIDE.w} height={900} fill="#fffaf0" />
        {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 20 }).map((__, c) => ((r + c) % 2 ? <rect key={`${r}${c}`} x={-480 + c * 130} y={FLOOR + r * 90} width={130} height={90} fill="#2a2540" opacity={0.85} /> : null)))}
        {/* the salon chair */}
        <g transform={`translate(${PARLOR_CHAIR.x},${FLOOR})`}>
          <ellipse rx={110} ry={22} fill="#8f969b" {...ink} strokeWidth={4} />
          <rect x={-18} y={-150} width={36} height={150} fill="#8f969b" {...ink} strokeWidth={4} />
          <rect x={-120} y={-170} width={240} height={46} rx={14} fill="#b3352b" {...ink} strokeWidth={5} />
          <rect x={60} y={-420} width={60} height={270} rx={14} fill="#b3352b" {...ink} strokeWidth={5} />
        </g>
        {children}
      </Layer>
      <Layer depth={1.55} blur={8} dim={0.2}>
        <path d="M-120,1500 q160,-240 360,-60 l-30,180 h-280Z" fill="#2f8f5a" />
        <path d="M-60,1700 q-30,-120 40,-220" stroke="#2a2540" strokeWidth={24} fill="none" />
        <rect x={960} y={200} width={300} height={70} rx={10} fill="#fffaf0" />
        {[0, 1, 2].map((i) => <rect key={i} x={980 + i * 100} y={270} width={80} height={200} rx={6} fill={["#ff8ad0", "#27c9b8", "#f2c12e"][i]} />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={10} rise={0.2} seed="pr" /></Layer>
    </>
  );
};

/** Barangay stage at dusk: a cloth backdrop reading `title`, speakers, a string of bulbs, palms against an orange
 * and violet sky. The stage top is the subject plane (FLOOR); the crowd is a blurred foreground. */
export const Entablado: React.FC<SetProps & { title?: string; sub?: string }> = ({ children, front, title = "MISS GAY", sub = "GABI NG PARANGAL" }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="enSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={H90.dusk1} /><stop offset="0.55" stopColor={H90.dusk2} /><stop offset="0.9" stopColor={H90.dusk3} /></linearGradient>
        <radialGradient id="enSpot"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.55} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill="url(#enSky)" />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={random(`st${i}`) * 2000 - 500} cy={random(`sy${i}`) * 700 - 200} r={2 + random(`sr${i}`) * 3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(frame / 10 + i)} />)}
      </Layer>
      <Layer depth={0.16} dim={0.1}>
        <path d="M-500,1320 Q-100,1160 300,1280 T900,1220 T1600,1260 L1600,1700 L-500,1700Z" fill="#3a2a4a" />
        {[-400, -100, 250, 700, 1050, 1350].map((x, i) => (
          <g key={x}>
            <rect x={x} y={1200 - (i % 2) * 40} width={200} height={160} fill="#2a1f38" />
            <rect x={x + 40} y={1240 - (i % 2) * 40} width={40} height={40} fill="#ffd27a" opacity={0.9} />
            <rect x={x + 120} y={1240 - (i % 2) * 40} width={40} height={40} fill="#ffd27a" opacity={0.7} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.35}>
        {[-200, 1240].map((x, k) => (
          <g key={x}>
            <path d={`M${x},1500 q${-20 + k * 40},-300 30,-640`} stroke="#1f1526" strokeWidth={24} fill="none" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = -Math.PI * 0.95 + (i / 5) * Math.PI * 0.9;
              const sway = Math.sin(frame / 28 + i + k) * 0.05;
              return <path key={i} d={`M${x + 30},860 q${Math.cos(a + sway) * 110},${Math.sin(a + sway) * 110 - 30} ${Math.cos(a + sway) * 230},${Math.sin(a + sway) * 150 + 40}`} stroke="#1f1526" strokeWidth={24} fill="none" strokeLinecap="round" />;
            })}
          </g>
        ))}
        {/* string of bulbs */}
        <path d="M-300,460 Q540,640 1400,440" stroke="#1f1526" strokeWidth={5} fill="none" />
        {Array.from({ length: 16 }).map((_, i) => {
          const t = i / 15;
          const x = -300 + t * 1700;
          const y = (1 - t) * (1 - t) * 460 + 2 * (1 - t) * t * 640 + t * t * 440;
          return <circle key={i} cx={x} cy={y + 18} r={13} fill={["#ffd23f", "#ff5d5d", "#27c9b8", "#ff8ad0"][i % 4]} stroke={INK} strokeWidth={3} opacity={0.75 + 0.25 * Math.sin(frame / 7 + i)} />;
        })}
      </Layer>
      <Layer depth={0.62}>
        {/* backdrop frame and curtain */}
        <rect x={60} y={620} width={960} height={960} fill="#8a2b22" {...ink} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${60 + i * 80},620 q40,120 80,0`} fill="#c9a23a" stroke={INK} strokeWidth={4} />)}
        <rect x={140} y={760} width={800} height={420} rx={14} fill="#fffaf0" {...ink} strokeWidth={6} />
        <text x={540} y={930} textAnchor="middle" fontFamily={FONT.title} fontSize={170} fill="#c9566b" letterSpacing={6}>{title}</text>
        <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill={INK} letterSpacing={4}>{sub}</text>
        <path d="M200,1120 q340,-40 680,0" stroke="#c9a23a" strokeWidth={6} fill="none" />
        {/* speakers */}
        {[-200, 1080].map((x) => (
          <g key={x}>
            <rect x={x} y={1180} width={200} height={380} rx={10} fill="#1b1410" {...ink} strokeWidth={5} />
            <circle cx={x + 100} cy={1300} r={60} fill="#3a3a3a" stroke="#8f969b" strokeWidth={5} />
            <circle cx={x + 100} cy={1460} r={40} fill="#3a3a3a" stroke="#8f969b" strokeWidth={5} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.7}><ellipse cx={540} cy={1620} rx={620} ry={360} fill="url(#enSpot)" /></Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={FLOOR} width={WIDE.w} height={60} fill="#c9a66a" {...ink} strokeWidth={5} />
        <rect x={WIDE.x} y={FLOOR + 60} width={WIDE.w} height={900} fill="#8a2b22" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-460 + i * 160},${FLOOR + 60} q40,200 0,400 q-40,200 0,400`} stroke="#5e1c16" strokeWidth={10} fill="none" />)}
        {children}
      </Layer>
      <Layer depth={1.55} blur={9} dim={0.75}>
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-100 + i * 160 + Math.sin(frame / 20 + i) * 8} cy={1860 + (i % 2) * 60} r={86} fill="#2a1f38" />)}
        {Array.from({ length: 9 }).map((_, i) => <rect key={`b${i}`} x={-180 + i * 160} y={1930 + (i % 2) * 60} width={160} height={300} rx={40} fill="#2a1f38" />)}
        {front}
      </Layer>
      <Layer depth={1.3}><Dust n={16} rise={0.35} color="#ffe9a8" seed="end" /></Layer>
    </>
  );
};
