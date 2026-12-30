import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Clouds, Dust, Layer, LightRays } from "../kit/Cine";
import { FONT } from "../kit/style";
import { FLOOR } from "./Cinematic";

/**
 * Layered 2.5D barangay basketball court for the pop style (use inside <Cine>, like the sets in Cinematic.tsx).
 * Made for the "Dodong MVP" kwento; reusable for any liga, awarding or court story.
 */
const INK = "#1b1410";
const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
const WIDE = { x: -500, w: 2080 };
const P = { sky1: "#3fb9f5", sky2: "#bdf0ff", red: "#ff5d5d", yellow: "#ffd23f", teal: "#27c9b8", violet: "#9b5de5", pink: "#ff8ad0", orange: "#ff9f1c", white: "#fffaf0" };

/** Top of the awarding platform in `PopLiga stage`; characters on the stage stand on STAGE_FLOOR. */
export const STAGE_FLOOR = 1500;
/** Height of the hoop in `Ring` (the hoop centre is at (x - 80, HOOP_Y)). */
export const HOOP_Y = 880;
/** Where the default ring's hoop centre is. */
export const HOOP: [number, number] = [850, HOOP_Y];

const Halftone: React.FC<{ x: number; y: number; w: number; h: number; color?: string; gap?: number }> = ({ x, y, w, h, color = "#ffffff", gap = 46 }) => (
  <g opacity={0.35}>
    {Array.from({ length: Math.ceil(h / gap) }).map((_, r) => Array.from({ length: Math.ceil(w / gap) }).map((__, c) => {
      const t = r / Math.ceil(h / gap);
      return <circle key={`${r}-${c}`} cx={x + c * gap + (r % 2) * (gap / 2)} cy={y + r * gap} r={3 + 11 * t} fill={color} />;
    }))}
  </g>
);

/** Basketball at the origin. `spin` in degrees. */
export const Bola: React.FC<{ r?: number; spin?: number }> = ({ r = 44, spin = 0 }) => (
  <g transform={`rotate(${spin})`}>
    <circle r={r} fill={P.orange} {...ink} strokeWidth={5} />
    <path d={`M${-r},0 h${2 * r} M0,${-r} v${2 * r}`} stroke={INK} strokeWidth={4} />
    <path d={`M${-r * 0.7},${-r * 0.7} q${r * 0.7},${r * 0.7} 0,${r * 1.4} M${r * 0.7},${-r * 0.7} q${-r * 0.7},${r * 0.7} 0,${r * 1.4}`} stroke={INK} strokeWidth={4} fill="none" />
  </g>
);

/** Backboard, hoop and net on a pole standing at `x`. Draw on the subject plane before the characters. */
export const Ring: React.FC<{ x?: number; floor?: number; shake?: number }> = ({ x = 930, floor = FLOOR, shake = 0 }) => (
  <g>
    <rect x={x - 12} y={HOOP_Y - 150} width={24} height={floor - HOOP_Y + 150} fill="#4a4a5a" {...ink} strokeWidth={4} />
    <rect x={x - 44} y={floor - 28} width={88} height={28} rx={6} fill="#4a4a5a" {...ink} strokeWidth={4} />
    <g transform={`translate(${shake},0)`}>
      <rect x={x - 190} y={HOOP_Y - 210} width={210} height={180} rx={8} fill={P.white} {...ink} strokeWidth={6} />
      <rect x={x - 128} y={HOOP_Y - 116} width={96} height={74} fill="none" stroke={P.red} strokeWidth={6} />
      <ellipse cx={x - 80} cy={HOOP_Y} rx={52} ry={13} fill="none" stroke={P.orange} strokeWidth={9} />
      {[-40, -20, 0, 20, 40].map((dx) => <path key={dx} d={`M${x - 80 + dx},${HOOP_Y + 8} q${-dx * 0.3},50 ${-dx * 0.55},92`} stroke="#fff" strokeWidth={3} fill="none" />)}
      <path d={`M${x - 120},${HOOP_Y + 100} q40,14 80,0`} stroke="#fff" strokeWidth={3} fill="none" />
    </g>
  </g>
);

const CROWD_COLORS = [P.red, P.yellow, P.teal, P.violet, P.pink, P.orange, "#3fb9f5", "#1f9d55"];

interface LigaProps {
  children?: React.ReactNode;
  front?: React.ReactNode;
  night?: boolean; // evening light, court lamps on
  crowd?: boolean; // fills the bleachers with bobbing heads
  stage?: boolean; // the awarding platform (stand on STAGE_FLOOR)
  ring?: boolean; // draw the hoop (default true)
  banner?: string; // text on the tarpaulin
  sub?: string; // the small line under it
}

/**
 * Barangay basketball court: sunburst or night sky, pastel skyline, chain-link fence with a tarpaulin, bleachers on
 * the left, two light poles, a painted court on the subject plane with the ring on the right.
 */
export const PopLiga: React.FC<LigaProps> = ({ children, front, night, crowd, stage, ring = true, banner = "BARANGAY LIGA", sub = "BRGY. MALIGAYA · 2027" }) => {
  const frame = useCurrentFrame();
  const bld = night ? "#3a3570" : "#8ed8ff";
  const bld2 = night ? "#2d2a5c" : "#a9e4ff";
  const win = night ? P.yellow : "#e9faff";
  const courtTop = night ? "#3b7a58" : "#5aa87a";
  const apron = night ? "#6e6a7a" : "#b9b4a6";
  const rows = [0, 1, 2, 3];
  const buildings: [number, number, number, string][] = [[-420, 260, 520, bld], [-120, 220, 680, bld2], [140, 240, 440, bld], [420, 200, 620, bld2], [660, 260, 500, bld], [960, 240, 700, bld2], [1240, 300, 560, bld]];
  return (
    <>
      <defs>
        <linearGradient id="lgSkyDay" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={P.sky1} /><stop offset="0.8" stopColor={P.sky2} /></linearGradient>
        <linearGradient id="lgSkyNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1a1740" /><stop offset="0.85" stopColor="#4b3f8f" /></linearGradient>
        <radialGradient id="lgGlow"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.55} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient>
      </defs>
      <Layer depth={0.03}>
        <rect x={WIDE.x} y={-300} width={WIDE.w} height={2500} fill={night ? "url(#lgSkyNight)" : "url(#lgSkyDay)"} />
        {night ? (
          <g>
            {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={-480 + random(`lgsx${i}`) * 2040} cy={-200 + random(`lgsy${i}`) * 1100} r={2 + random(`lgsr${i}`) * 4} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 20 + i))} />)}
            <circle cx={820} cy={430} r={74} fill="#fff6cf" />
            <circle cx={790} cy={412} r={14} fill="#e9e0b8" opacity={0.6} />
            <circle cx={846} cy={460} r={9} fill="#e9e0b8" opacity={0.6} />
          </g>
        ) : (
          <g transform={`translate(540,900) rotate(${frame * 0.12})`} opacity={0.2}>
            {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0,0 L${Math.cos((i / 14) * Math.PI * 2 - 0.1) * 1800},${Math.sin((i / 14) * Math.PI * 2 - 0.1) * 1800} L${Math.cos((i / 14) * Math.PI * 2 + 0.1) * 1800},${Math.sin((i / 14) * Math.PI * 2 + 0.1) * 1800}Z`} fill="#fff" />)}
          </g>
        )}
        <Halftone x={-400} y={620} w={1900} h={760} color={night ? "#8a7fd0" : "#ffffff"} />
      </Layer>
      {night ? null : <Layer depth={0.08}><Clouds y={430} n={5} speed={0.3} seed="lg" /></Layer>}
      <Layer depth={0.26}>
        {buildings.map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x} y={1500 - h} width={w} height={h} fill={c} />
            {Array.from({ length: Math.floor(h / 90) }).map((_, r) => [0.2, 0.6].map((p) => <rect key={`${r}${p}`} x={x + w * p} y={1500 - h + 40 + r * 90} width={w * 0.2} height={44} fill={win} opacity={night ? 0.4 + 0.5 * random(`lgw${i}${r}${p}`) : 0.8} />))}
          </g>
        ))}
      </Layer>
      <Layer depth={0.5}>
        {/* chain-link fence */}
        <g opacity={0.45}>
          {Array.from({ length: 44 }).map((_, i) => <line key={`a${i}`} x1={-520 + i * 50} y1={1060} x2={-520 + i * 50 + 480} y2={1540} stroke="#4a4a5a" strokeWidth={2} />)}
          {Array.from({ length: 44 }).map((_, i) => <line key={`b${i}`} x1={-520 + i * 50 + 480} y1={1060} x2={-520 + i * 50} y2={1540} stroke="#4a4a5a" strokeWidth={2} />)}
        </g>
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-500 + i * 190} y={1040} width={18} height={520} fill="#4a4a5a" {...ink} strokeWidth={3} />)}
        <rect x={WIDE.x} y={1050} width={WIDE.w} height={14} fill="#4a4a5a" />
        <rect x={WIDE.x} y={1530} width={WIDE.w} height={14} fill="#4a4a5a" />
        {/* tarpaulin on the fence */}
        <rect x={150} y={1100} width={780} height={210} rx={10} fill={P.white} stroke={P.red} strokeWidth={12} />
        {[[172, 1122], [908, 1122], [172, 1288], [908, 1288]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={9} fill="#9aa3ab" {...ink} strokeWidth={3} />)}
        <text x={540} y={1210} textAnchor="middle" fontFamily={FONT.title} fontSize={Math.min(84, 700 / (banner.length * 0.52))} fill={INK}>{banner}</text>
        <text x={540} y={1272} textAnchor="middle" fontFamily={FONT.title} fontSize={38} fill={P.red} letterSpacing={3}>{sub}</text>
        {/* light poles */}
        {[-170, 1250].map((x) => (
          <g key={x}>
            <rect x={x - 11} y={620} width={22} height={940} fill="#4a4a5a" {...ink} strokeWidth={3} />
            <rect x={x - 70} y={590} width={140} height={44} rx={8} fill="#2a2540" {...ink} strokeWidth={4} />
            <rect x={x - 56} y={626} width={112} height={14} fill={night ? "#fff6cf" : "#c9ced3"} />
            {night ? <circle cx={x} cy={660} r={420} fill="url(#lgGlow)" /> : null}
          </g>
        ))}
      </Layer>
      {night ? <Layer depth={0.52}><LightRays x={1250} color="#fff3c4" opacity={0.12} n={4} spread={120} /></Layer> : null}
      <Layer depth={0.62}>
        {/* bleachers, rising to the left */}
        {[...rows].reverse().map((i) => (
          <rect key={i} x={-700} y={1560 - 72 * (i + 1)} width={1000 - i * 180} height={72 * (i + 1)} fill={i % 2 ? "#3fb9f5" : "#2f8fc8"} {...ink} strokeWidth={5} />
        ))}
        {crowd
          ? rows.map((i) =>
              Array.from({ length: 10 - i }).map((_, k) => {
                const cx = -560 + k * 86 + (i % 2) * 40;
                if (cx > 300 - i * 180 - 70) return null;
                const bob = Math.sin(frame / 6 + k * 1.3 + i) * 5;
                const c = CROWD_COLORS[(k + i * 3) % CROWD_COLORS.length];
                const top = 1560 - 72 * (i + 1);
                return (
                  <g key={`${i}-${k}`} transform={`translate(${cx},${top + bob})`}>
                    <rect x={-28} y={-80} width={56} height={84} rx={14} fill={c} {...ink} strokeWidth={4} />
                    <circle cy={-104} r={26} fill="#fbf8ee" {...ink} strokeWidth={4} />
                    <circle cx={-8} cy={-108} r={3} fill={INK} />
                    <circle cx={8} cy={-108} r={3} fill={INK} />
                  </g>
                );
              }),
            )
          : null}
      </Layer>
      <Layer depth={1}>
        <rect x={WIDE.x} y={1540} width={WIDE.w} height={900} fill={apron} />
        <rect x={WIDE.x} y={1580} width={WIDE.w} height={900} fill={courtTop} />
        <rect x={WIDE.x} y={1580} width={WIDE.w} height={12} fill="#fff" opacity={0.9} />
        {/* key under the ring and the three-point arc */}
        <path d="M700,1592 L1180,1592 L1320,1840 L600,1840Z" fill="none" stroke="#fff" strokeWidth={8} opacity={0.85} />
        <path d="M-200,1592 Q300,2150 1000,2000" fill="none" stroke="#fff" strokeWidth={8} opacity={0.75} />
        <path d="M600,1840 q180,80 360,0" fill="none" stroke="#fff" strokeWidth={8} opacity={0.85} />
        {ring ? <Ring /> : null}
        {stage ? (
          <g>
            <rect x={160} y={STAGE_FLOOR} width={760} height={FLOOR - STAGE_FLOOR + 10} fill={P.red} {...ink} strokeWidth={6} />
            <rect x={160} y={STAGE_FLOOR} width={760} height={16} fill="#ff8a8a" />
            {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${175 + i * 82},${STAGE_FLOOR + 22} l40,56 l40,-56Z`} fill={i % 2 ? P.yellow : P.white} opacity={0.9} />)}
            <rect x={920} y={STAGE_FLOOR + 30} width={90} height={FLOOR - STAGE_FLOOR - 20} fill="#c94848" {...ink} strokeWidth={5} />
          </g>
        ) : null}
        {children}
      </Layer>
      <Layer depth={1.55} blur={7} dim={night ? 0.3 : 0.12}>
        <g transform="translate(-10,1930)"><Bola r={170} /></g>
        {front}
      </Layer>
      {night ? <Layer depth={1.3}><Dust n={14} rise={0.3} seed="lgd" color="#fff1c4" /></Layer> : null}
    </>
  );
};
