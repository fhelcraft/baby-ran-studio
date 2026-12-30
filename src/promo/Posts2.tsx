import React from "react";
import { AbsoluteFill } from "remotion";
import { lookOf } from "../kit/Cast";
import { Pose, STAND, Stick, StickDefs } from "../kit/Stick";
import { BRAND_HEAD, BRAND_TAIL, C, FONT } from "../kit/style";
import { Kaldero, PinoyDefs, Sandok } from "../sets/Pinoy";

/** More Facebook photo posts (1080 x 1350). PostResolution = comments, PostGC = tags, PostIngay = quick number answers. */
const W = 1080;
const H = 1350;
const ink = { stroke: C.ink, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const BG = "#17121b";

const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; children: React.ReactNode }> = ({ y, size, fill = "white", x = W / 2, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={fill} stroke={C.ink} strokeWidth={size * 0.11} paintOrder="stroke fill" letterSpacing={2}>{children}</text>
);
const Mono: React.FC<{ x: number; y: number; size: number; fill?: string; anchor?: "start" | "middle" | "end"; ls?: number; children: React.ReactNode }> = ({ x, y, size, fill = "white", anchor = "middle", ls = 2, children }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT.mono} fontWeight={800} fontSize={size} fill={fill} letterSpacing={ls}>{children}</text>
);
const Pill: React.FC<{ y: number; w: number; text: string; fill?: string; color?: string; rot?: number }> = ({ y, w, text, fill = C.capYellow, color = C.ink, rot = 0 }) => (
  <g transform={`translate(${W / 2},${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-44} width={w} height={84} rx={18} fill={fill} {...ink} strokeWidth={6} />
    <text y={14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={38} fill={color} letterSpacing={3}>{text}</text>
  </g>
);
const Footer: React.FC<{ text: string }> = ({ text }) => (
  <g>
    <rect x={0} y={1150} width={W} height={200} fill="#100c13" />
    <rect x={0} y={1146} width={W} height={8} fill={C.capYellow} />
    <Mono x={W / 2} y={1226} size={40} ls={2}>{text}</Mono>
    <text x={W / 2} y={H - 46} textAnchor="middle" fontFamily={FONT.title} fontSize={42} fill="white" stroke={C.ink} strokeWidth={8} paintOrder="stroke fill" letterSpacing={3}>
      {BRAND_HEAD} <tspan fill={C.capYellow}>{BRAND_TAIL}</tspan>
    </text>
  </g>
);
const Glow: React.FC<{ cy?: number }> = ({ cy = 760 }) => (
  <g>
    <rect width={W} height={H} fill={BG} />
    <circle cx={W / 2} cy={cy} r={760} fill="url(#phWarm)" opacity={0.55} />
  </g>
);

/* ---------- 1. Resolution na paulit-ulit ---------- */
const RES: [string, string][] = [["Mag-ipon", "SAME AS 2026"], ["Mag-gym", "SAME AS 2025"], ["Matulog nang maaga", "SAME AS 2019"], ["Hindi na magpapautang", "SAME AS LAGI"]];
export const PostResolution: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <StickDefs />
      <PinoyDefs />
      <Glow cy={700} />
      <Pill y={104} w={480} text="COPY + PASTE" fill={C.alertRed} color="white" rot={-2} />
      <Big y={250} size={98}>MGA RESOLUTION KO</Big>
      <Big y={356} size={104} fill={C.capYellow}>SA 2027</Big>
      <g transform="translate(610,730) rotate(2.5)">
        <rect x={-390} y={-320} width={780} height={640} rx={10} fill="#000" opacity={0.35} transform="translate(14,18)" />
        <rect x={-390} y={-320} width={780} height={640} rx={10} fill="#f6efdc" {...ink} />
        <rect x={-390} y={-320} width={780} height={64} rx={10} fill="#e0d5b8" />
        {[-150, 0, 150].map((x) => <circle key={x} cx={x} cy={-288} r={13} fill={BG} />)}
        {RES.map(([t, stamp], i) => {
          const y = -150 + i * 122;
          return (
            <g key={t}>
              <line x1={-350} y1={y + 26} x2={350} y2={y + 26} stroke="#c9bd9c" strokeWidth={3} />
              <text x={-345} y={y} fontFamily={FONT.title} fontSize={42} fill={C.ink}>{i + 1}. {t.toUpperCase()}</text>
              <g transform={`translate(240,${y - 14}) rotate(${i % 2 ? 3 : -4})`}>
                <rect x={-122} y={-26} width={244} height={46} rx={8} fill="none" stroke={C.alertRed} strokeWidth={5} />
                <text y={10} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={23} fill={C.alertRed} letterSpacing={2}>{stamp}</text>
              </g>
            </g>
          );
        })}
      </g>
      <Stick x={120} floor={1640} scale={1.3} look={lookOf("BIDA")} pose={{ ...STAND, armF: [0.9, 1.5], armB: [-0.2, 0.2], headTilt: 0.05 }} lookAt={0.8} brows={1} pout={0.3} hideLegs still />
      <Footer text="ANO ANG INUULIT MO TAON-TAON? 👇" />
    </svg>
  </AbsoluteFill>
);

/* ---------- 2. Mga tao sa GC tuwing ambagan ---------- */
const GC: { id: string; tag: string; say: string; pose?: Partial<Pose>; brows?: number; pout?: number; look?: number }[] = [
  { id: "TONTON", tag: "SI SEEN", say: "Seen 9:41 PM", look: -0.8 },
  { id: "BOYET", tag: "SI \"G AKO!\"", say: "(hindi sumipot)", pose: { armF: [2.6, 0.4] } },
  { id: "JOMAR", tag: "SI \"MAGKANO ULIT?\"", say: "panlimang tanong na", brows: 1, pout: 0.3 },
  { id: "TOL", tag: "SI ABONADO", say: "\"ako muna, bayaran n'yo na lang\"", brows: 0, pout: 0.6 },
];
export const PostGC: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <StickDefs />
      <PinoyDefs />
      <Glow cy={640} />
      <Big y={130} size={92}>4 NA TAO SA GC</Big>
      <Big y={236} size={98} fill={C.capYellow}>TUWING AMBAGAN</Big>
      <defs>
        {GC.map((_, i) => <clipPath key={i} id={`gc${i}`}><rect x={0} y={0} width={480} height={410} rx={22} /></clipPath>)}
      </defs>
      {GC.map((g, i) => {
        const x = 50 + (i % 2) * 500;
        const y = 290 + Math.floor(i / 2) * 430;
        return (
          <g key={g.id} transform={`translate(${x},${y})`}>
            <rect width={480} height={410} rx={22} fill="#231b28" {...ink} />
            <g clipPath={`url(#gc${i})`}>
              <circle cx={240} cy={190} r={230} fill="url(#phWarm)" opacity={0.5} />
              <Stick x={240} floor={515} scale={0.78} look={lookOf(g.id)} pose={{ ...STAND, ...g.pose }} lookAt={g.look ?? 0.3} brows={g.brows} pout={g.pout} hideLegs still />
              <rect x={0} y={296} width={480} height={114} fill="#120d15" />
            </g>
            <rect x={0} y={294} width={480} height={5} fill={C.capYellow} />
            <text x={240} y={346} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill="white" letterSpacing={1.5}>{g.tag}</text>
            <Mono x={240} y={386} size={22} fill="#cdbfa6" ls={1}>{g.say}</Mono>
            <g transform="translate(46,46)">
              <circle r={28} fill={C.capYellow} {...ink} strokeWidth={4} />
              <text y={13} textAnchor="middle" fontFamily={FONT.title} fontSize={36} fill={C.ink}>{i + 1}</text>
            </g>
          </g>
        );
      })}
      <Footer text="I-TAG KUNG SINO SILA SA INYO 👇" />
    </svg>
  </AbsoluteFill>
);

/* ---------- 3. Gaano ka kaingay sa Bagong Taon ---------- */
const LV: [string, string, string][] = [
  ["TOROTOT LANG", "mabait na kapitbahay", C.optionGreen],
  ["KALDERO AT SANDOK", "classic, walang gastos", C.capYellow],
  ["VIDEOKE HANGGANG 4AM", "kaaway ng buong kanto", "#ff8a3c"],
  ["TAMBUTSO NG MOTOR", "hinahanap na ng tanod", C.alertRed],
];
export const PostIngay: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <StickDefs />
      <PinoyDefs />
      <Glow cy={820} />
      <Pill y={100} w={520} text="BAGONG TAON CHECK" rot={-2} />
      <Big y={240} size={96}>GAANO KA KAINGAY</Big>
      <Big y={350} size={104} fill={C.capYellow}>SA DISYEMBRE 31?</Big>
      {LV.map(([t, sub, col], i) => {
        const y = 430 + i * 150;
        const w = 420 + i * 70;
        return (
          <g key={t} transform={`translate(50,${y})`}>
            <rect width={w} height={122} rx={18} fill="#231b28" {...ink} />
            <rect width={104} height={122} rx={18} fill={col} {...ink} />
            <text x={52} y={84} textAnchor="middle" fontFamily={FONT.title} fontSize={76} fill={C.ink}>{i + 1}</text>
            <text x={128} y={58} fontFamily={FONT.title} fontSize={i === 2 ? 38 : 42} fill="white" letterSpacing={1}>{t}</text>
            <Mono x={130} y={96} size={22} fill="#cdbfa6" anchor="start" ls={1}>{sub}</Mono>
          </g>
        );
      })}
      {/* the host banging a pot */}
      <g transform="translate(905,700)">
        {[-50, -20, 12, 44].map((a, i) => <line key={i} x1={Math.cos((a * Math.PI) / 180) * -120} y1={Math.sin((a * Math.PI) / 180) * 120 - 40} x2={Math.cos((a * Math.PI) / 180) * -175} y2={Math.sin((a * Math.PI) / 180) * 175 - 40} stroke={C.capYellow} strokeWidth={8} strokeLinecap="round" />)}
      </g>
      <Stick x={900} floor={1500} scale={1.05} facing={-1} look={lookOf("BIDA")} pose={{ ...STAND, armF: [1.3, 0.9], armB: [2.3, 0.6], headTilt: -0.05 }} lookAt={0.4} brows={1} pout={0.4} holdF={<g transform="scale(0.9)"><Kaldero /></g>} holdB={<g transform="scale(0.9)"><Sandok /></g>} hideLegs still />
      <Footer text="NUMBER LANG ANG SAGOT 👇" />
    </svg>
  </AbsoluteFill>
);
