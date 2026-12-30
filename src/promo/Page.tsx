import React from "react";
import { AbsoluteFill, random } from "remotion";
import { BIDA } from "../kit/Cast";
import { ATE, BUNSO, FOREIGNER, LOLA, TATAY } from "../kit/PinoyCast";
import { STAND, Stick, StickDefs } from "../kit/Stick";
import { BRAND_HEAD, BRAND_TAIL, brandSize, C, FONT } from "../kit/style";
import { jump } from "../kit/Trivia";
import { Fireworks, PinoyDefs } from "../sets/Pinoy";

/** Facebook page art for "Your Page": profile photo (1080 square, safe inside a circle) and cover (1640 x 624). */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLAGS = [C.amber, C.alertRed, "#7fd6ff", C.optionGreen, "#ff8ad0"];

const Mark: React.FC<{ text: string; size: number; color?: string }> = ({ text, size, color = C.capYellow }) => (
  <text textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={color} stroke={C.ink} strokeWidth={size * 0.09} paintOrder="stroke fill">{text}</text>
);

export const PageProfile: React.FC = () => (
  <AbsoluteFill style={{ background: "#1d1712" }}>
    <svg viewBox="0 0 1080 1080" width="100%" height="100%">
      <StickDefs />
      <PinoyDefs />
      <rect width={1080} height={1080} fill="#1b1420" />
      <circle cx={540} cy={470} r={620} fill="url(#phWarm)" opacity={0.75} />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <line key={i} x1={540 + Math.cos(a) * 290} y1={485 + Math.sin(a) * 290} x2={540 + Math.cos(a) * 900} y2={485 + Math.sin(a) * 900} stroke={C.capYellow} strokeWidth={i % 2 ? 26 : 54} opacity={0.13} />;
      })}
      {/* the host, shocked: brows up, small "o" mouth. Everything stays inside the circle Facebook crops to. */}
      <Stick x={540} floor={2075} scale={3} look={BIDA} pose={{ ...STAND, headTilt: -0.04 }} lookAt={0} brows={1} pout={0.32} hideLegs />
      <g transform="translate(790,330) rotate(-8)"><Mark text="?" size={190} /></g>
      <g transform="translate(900,470) rotate(14)"><Mark text="!" size={190} color={C.alertRed} /></g>
      {/* guide: <circle cx={540} cy={540} r={540} fill="none" stroke="red" /> */}
    </svg>
  </AbsoluteFill>
);

const CW = 1640;
const CH = 624;
export const PageCover: React.FC = () => {
  const floor = 560;
  const j1 = jump(11, 26, 150);
  const j2 = jump(13, 26, 120);
  const j3 = jump(9, 26, 135);
  return (
    <AbsoluteFill style={{ background: "#0d0b16" }}>
      <svg viewBox={`0 0 ${CW} ${CH}`} width="100%" height="100%">
        <StickDefs />
        <PinoyDefs />
        <rect width={CW} height={CH} fill="url(#phSky)" />
        {Array.from({ length: 70 }).map((_, i) => (
          <circle key={i} cx={random(`cx${i}`) * CW} cy={random(`cy${i}`) * 380} r={1.4 + random(`cr${i}`) * 2.2} fill="#fffbe8" opacity={0.3 + random(`co${i}`) * 0.5} />
        ))}
        <Fireworks count={3} every={70} x0={90} x1={420} y0={110} y1={300} seed="cvL" size={0.6} />
        <Fireworks count={3} every={70} x0={1220} x1={1560} y0={100} y1={280} seed="cvR" size={0.6} />
        {/* rooftops */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = -40 + i * 200;
          const h = 110 + random(`hh${i}`) * 90;
          const w = 190;
          return (
            <g key={i}>
              <rect x={x} y={floor - 40 - h} width={w} height={h + 40} fill={i % 2 ? "#2a2026" : "#33262a"} {...ink} />
              <path d={`M${x - 14},${floor - 40 - h} L${x + w / 2},${floor - 40 - h - 58} L${x + w + 14},${floor - 40 - h}Z`} fill="#3a2320" {...ink} />
              {[0.2, 0.6].map((p, k) => (
                <rect key={k} x={x + w * p} y={floor - 40 - h * 0.7} width={36} height={46} fill={random(`hw${i}${k}`) > 0.3 ? C.amber : "#1a1412"} {...ink} strokeWidth={3.5} />
              ))}
            </g>
          );
        })}
        {/* banderitas */}
        <path d={`M-20,60 Q${CW / 2},150 ${CW + 20},56`} stroke="#0c0908" strokeWidth={4} fill="none" />
        {Array.from({ length: 21 }).map((_, i) => {
          const x = 20 + i * 80;
          const y = 60 + 45 * (1 - ((x - CW / 2) / (CW / 2)) ** 2) + 2;
          return <path key={i} d={`M${x - 20},${y} L${x + 20},${y} L${x},${y + 46}Z`} fill={FLAGS[i % 5]} {...ink} strokeWidth={3.5} />;
        })}
        <rect x={0} y={floor - 40} width={CW} height={30} fill="#3b3130" {...ink} />
        <rect x={0} y={floor - 10} width={CW} height={CH} fill="#1a1517" />
        <rect x={CW / 2 - 490} y={140} width={980} height={320} rx={40} fill="#0d0b16" opacity={0.55} />
        {/* cast, left and right of the title */}
        <Stick x={70} floor={floor + j3.dy} scale={0.44} look={LOLA} pose={j3.pose} lookAt={0.6} brows={1} />
        <Stick x={170} floor={floor + 14} scale={0.32} look={BUNSO} pose={{ ...STAND, armF: [2.7, 0.3], armB: [2.5, 0.3] }} lookAt={0.7} brows={1} pout={0.3} />
        <Stick x={1480} floor={floor + 8} scale={0.44} facing={-1} look={FOREIGNER} pose={{ ...STAND, armF: [0.5, 2.1], armB: [0.4, 2.0] }} lookAt={0.7} brows={1} />
        <Stick x={1580} floor={floor + j2.dy} scale={0.44} facing={-1} look={TATAY} pose={j2.pose} lookAt={0.6} />
        <Stick x={275} floor={floor + 4} scale={0.44} look={ATE} pose={{ ...STAND, armF: [1.7, 0.9] }} lookAt={0.8} pout={0.9} />
        <Stick x={1345} floor={floor + 24} scale={0.66} facing={-1} look={BIDA} pose={{ ...STAND, armF: [2.7, 0.35], armB: [-0.2, 0.3] }} lookAt={0.35} brows={1} pout={0.3} />
        {/* title */}
        <g transform={`translate(${CW / 2},310) rotate(-3)`}>
          <text textAnchor="middle" fontFamily={FONT.title} fontSize={brandSize(172, 960)} fill="white" stroke={C.ink} strokeWidth={20} paintOrder="stroke fill" letterSpacing={4}>
            {BRAND_HEAD} <tspan fill={C.capYellow}>{BRAND_TAIL}</tspan>
          </text>
        </g>
        <g transform={`translate(${CW / 2},410)`}>
          <rect x={-380} y={-46} width={760} height={70} rx={14} fill={C.capYellow} {...ink} strokeWidth={6} />
          <text y={6} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} fill={C.ink} letterSpacing={4}>TRIVIA NA PINOY NA PINOY</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
