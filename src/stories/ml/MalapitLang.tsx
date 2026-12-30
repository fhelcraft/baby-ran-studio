import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { lookOf } from "../../kit/Cast";
import { type CamPos, Cine, Grade, move, Shadow } from "../../kit/Cine";
import { POP } from "../../kit/Looks";
import { Cam, Captions, Vignette } from "../../kit/Overlays";
import { STAND, Stick, StickDefs, walk, walkCycle, walkTo } from "../../kit/Stick";
import { Label, Pop, Sweat } from "../../kit/Story";
import { C, FONT } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, NumberBadge, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { FLOOR, Plato, PopKalye, PopKusina, PopKwarto } from "../../sets/Cinematic";
import voiceJson from "./voice.json";

/**
 * "Tatlong sinasabi ng Pinoy na hindi totoo, pero hindi rin kasinungalingan." - funny meme trivia in the pop style:
 * malapit lang, kain tayo, papunta na. Script: stories/malapit-lang/lines.tsv. Voice: ./voice.json (Liam).
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [8, 8, 8, 8, 8, 10, 10, 8, 8, 36];
const YELLOW = [
  ["TATLONG", "HINDI", "KASINUNGALINGAN"], ["UNA", "MALAPIT", "LIMANG", "TULAY"], ["MALAPIT", "LAHAT", "MAGLALAKAD"], ["PANGALAWA", "KAIN", "IMBITASYON"],
  ["SALAMAT", "BUSOG", "KUMAKALAM"], ["BOYET", "UMUPO", "NATAHIMIK"], ["ULTI", "AGAD", "MALIIT"], ["ARAY", "PANGATLO", "PAPUNTA", "KAMA"],
  ["PAPUNTA", "GIGISING", "SHEESH"], ["IKAW", "TROPA", "I-TAG"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const ML_TOTAL = T.TOTAL;
const { st, word } = T;

const BIDA = POP.BIDA;
const TROPA = POP.TROPA;
const NANAY = POP.NANAY;
const KUYA = POP.KUYA;
const BOYET = lookOf("BOYET", true);
const ink = { stroke: C.ink, strokeWidth: 5, strokeLinejoin: "round" as const };

/** Speech bubble on the subject plane: tail at the origin, text above. */
const Bubble: React.FC<{ text: string; w?: number; color?: string; flip?: boolean }> = ({ text, w, color = "#fffaf0", flip }) => {
  const width = w ?? text.length * 30 + 80;
  const dx = flip ? -width * 0.35 : width * 0.35;
  return (
    <g>
      <path d={`M0,0 L${dx * 0.3},-60 L${dx * 0.7},-60Z`} fill={color} {...ink} />
      <rect x={dx - width / 2} y={-150} width={width} height={100} rx={28} fill={color} {...ink} />
      <path d={`M0,0 L${dx * 0.3},-62 L${dx * 0.7},-62`} fill={color} stroke="none" />
      <text x={dx} y={-84} textAnchor="middle" fontFamily={FONT.title} fontSize={56} fill={C.ink}>{text}</text>
    </g>
  );
};

/** Growling-stomach squiggles. */
const Growl: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 8) % 24) / 24;
        return <path key={i} d={`M${x - 60 + t * 20},${y - 10 - i * 22} q14,-18 28,0 t28,0 t28,0`} stroke={C.capYellow} strokeWidth={9} fill="none" strokeLinecap="round" opacity={1 - t} transform={`translate(${t * 60},${-t * 40})`} />;
      })}
    </g>
  );
};

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Hook: Bida shrugs in the street while the three sayings pop up around him. */
const Hook: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const at1 = word(1, "sinasabi") - f0;
  const shrug = 1 + 0.4 * Math.sin(f / 9);
  return (
    <>
      <Cine cam={move.crane(dur, 1260, 1060, 1.08)} shake={2}>
        <StickDefs />
        <PopKalye>
          <Shadow x={200} floor={FLOOR + 20} />
          <Stick x={200} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [1.7, 0.1] }} lookAt={0.8} brows={0.7} />
          <Pop at={at1} x={230} y={1065}><Bubble text="MALAPIT LANG!" /></Pop>
          <Shadow x={540} floor={FLOOR + 40} />
          <Stick x={540} floor={FLOOR + 40} look={BIDA} pose={{ ...STAND, armF: [shrug, 1.6], armB: [shrug * 0.9, 1.5], headTilt: 0.1 * Math.sin(f / 11) }} lookAt={0} brows={1} />
          <Shadow x={880} floor={FLOOR + 10} />
          <Stick x={880} floor={FLOOR + 10} facing={-1} look={NANAY} pose={{ ...STAND, armF: [2.2, 0.6] }} lookAt={0.7} brows={0.6} />
          <Pop at={at1 + 14} x={900} y={955}><Bubble text="KAIN TAYO!" flip /></Pop>
        </PopKalye>
        <Grade tint="#fff3a0" strength={0.06} vignette={0.25} />
      </Cine>
      <HookTitle lines={["HINDI TOTOO,", "HINDI SINUNGALING"]} accent={["SINUNGALING"]} at={2} size={100} top={240} />
    </>
  );
};

/** 2. "Malapit lang": Tropa points, Bida walks and walks; a kanto counter climbs to 5, then a bridge. */
const Malapit: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const go = word(2, "daw") - f0;
  const d = Math.max(0, f - go) * 3.2;
  const limang = word(2, "limang") - f0;
  const tulay = word(2, "tulay") - f0;
  const putek = word(2, "Putek") - f0;
  const count = f < limang ? 0 : Math.min(5, Math.floor((f - limang) / 4) + 1);
  const bx = 300 + d;
  const pose = d > 0 ? walk(d / walkCycle(1), 1) : { ...STAND, armF: [0.3, 0.6] as const };
  return (
    <>
      <Cine cam={move.track(dur, 330, 820, 1120, 1.18)} shake={2}>
        <StickDefs />
        <PopKalye>
          <Shadow x={120} floor={FLOOR + 20} />
          <Stick x={120} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [1.65, 0.1], lean: 0.04 }} lookAt={0.9} brows={0.6} />
          <Pop at={word(2, "Malapit") - f0} x={170} y={1250} until={go + 30}><Bubble text="MALAPIT LANG" /></Pop>
          <Shadow x={bx} floor={FLOOR + 40} />
          <Stick x={bx} floor={FLOOR + 40} look={BIDA} pose={pose} lookAt={0.8} brows={f > putek ? 0 : 0.5} />
          {f > putek ? <Sweat x={bx + 40} y={1240} n={2} spread={70} /> : null}
          <Pop at={tulay} x={bx} y={1180}><Label text="+ TULAY" w={300} color="#7fd6ff" /></Pop>
          {/* a bridge rail appears ahead */}
          {f >= tulay ? (
            <g transform={`translate(${bx + 420},${FLOOR + 40})`}>
              <path d="M-260,0 q260,-120 520,0" stroke={C.ink} strokeWidth={14} fill="none" />
              {[-200, -100, 0, 100, 200].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={-60 - 50 * Math.cos((x / 260) * Math.PI / 2)} stroke={C.ink} strokeWidth={10} />)}
            </g>
          ) : null}
        </PopKalye>
        <Grade tint="#fff3a0" strength={0.06} vignette={0.25} />
      </Cine>
      <NumberBadge n={1} label="UNA" at={2} of={3} />
      {count > 0 ? (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: 420, right: 70, textAlign: "center", transform: `rotate(5deg) scale(${1 + 0.1 * Math.max(0, 1 - ((f - limang) % 4) / 2.5)})` }}>
            <div style={{ fontFamily: FONT.title, fontSize: 230, lineHeight: 1, color: C.capYellow, WebkitTextStroke: "12px #130f0b", paintOrder: "stroke fill", textShadow: "0 10px 0 #130f0b" }}>{count}</div>
            <div style={{ fontFamily: FONT.title, fontSize: 54, color: "white", WebkitTextStroke: "6px #130f0b", paintOrder: "stroke fill", marginTop: -14 }}>KANTO</div>
          </div>
        </AbsoluteFill>
      ) : null}
    </>
  );
};

/** 3. Insert: a map. "IKAW" pin, "DOON" pin, a long winding path between them, small Bida walking it. */
const WAY: [number, number][] = [[250, 1330], [420, 1240], [330, 1080], [560, 990], [780, 1060], [700, 860], [830, 720]];
const pathLen = WAY.slice(1).reduce((acc, p, i) => acc + Math.hypot(p[0] - WAY[i][0], p[1] - WAY[i][1]), 0);
const along = (t: number): [number, number] => {
  let left = t * pathLen;
  for (let i = 1; i < WAY.length; i++) {
    const seg = Math.hypot(WAY[i][0] - WAY[i - 1][0], WAY[i][1] - WAY[i - 1][1]);
    if (left <= seg) {
      const k = left / seg;
      return [WAY[i - 1][0] + (WAY[i][0] - WAY[i - 1][0]) * k, WAY[i - 1][1] + (WAY[i][1] - WAY[i - 1][1]) * k];
    }
    left -= seg;
  }
  return WAY[WAY.length - 1];
};
const Mapa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const stampAt = word(3, "malapit") - f0;
  const walkAt = word(3, "lahat") - f0;
  const t = ease(ramp(f, walkAt, dur - 6));
  const [px, py] = along(t);
  const draw = ramp(f, 4, stampAt + 6);
  return (
    <>
      <Cam dur={dur} from={1} to={1.09} origin="50% 55%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0, background: C.capYellow }}>
          <StickDefs />
          {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 8 }).map((__, c) => <circle key={`${r}${c}`} cx={c * 150 + (r % 2) * 75} cy={r * 170} r={6 + r * 1.4} fill="#fff" opacity={0.4} />))}
          <g transform="rotate(-3 540 1050)">
            <rect x={110} y={600} width={860} height={900} rx={22} fill="#fffaf0" {...ink} strokeWidth={8} />
            {/* blocks */}
            {[[160, 680, 220, 150], [430, 660, 200, 120], [700, 640, 220, 150], [160, 900, 160, 200], [410, 870, 260, 180], [740, 900, 180, 160], [160, 1170, 240, 230], [470, 1130, 200, 150], [740, 1140, 180, 280]].map(([x, y, w, h], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill={["#bdf0ff", "#ffd9e8", "#d6f5d6"][i % 3]} stroke="#8aa0a8" strokeWidth={3} />
            ))}
            <path d={`M${WAY.map((p) => p.join(",")).join(" L")}`} fill="none" stroke={C.alertRed} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${pathLen}`} strokeDashoffset={pathLen * (1 - draw)} />
            {/* pins */}
            <g transform={`translate(${WAY[0][0]},${WAY[0][1]})`}>
              <path d="M0,0 l-34,-60 a44,44 0 1 1 68,0Z" fill={POP.TROPA.body} {...ink} strokeWidth={6} />
              <circle cy={-70} r={16} fill="#fff" />
              <text y={60} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill={C.ink}>IKAW</text>
            </g>
            <g transform={`translate(${WAY[WAY.length - 1][0]},${WAY[WAY.length - 1][1]})`} opacity={draw > 0.95 ? 1 : 0.35}>
              <path d="M0,0 l-34,-60 a44,44 0 1 1 68,0Z" fill={C.alertRed} {...ink} strokeWidth={6} />
              <circle cy={-70} r={16} fill="#fff" />
              <text y={-110} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill={C.ink}>DOON</text>
            </g>
            {t > 0 ? (
              <g>
                <Shadow x={px} floor={py} w={60} />
                <Stick x={px} floor={py} scale={0.5} look={BIDA} pose={walk((t * pathLen) / walkCycle(1, 0.5), 1)} lookAt={0.6} brows={0.2} />
              </g>
            ) : null}
          </g>
        </svg>
      </Cam>
      <Stamp text={["MALAPIT", "LANG DAW"]} at={stampAt} top={300} />
    </>
  );
};

/** Shared kusina scene state: Tropa and Boyet left of the table, Nanay at the right end with a sandok. */
const Sandok: React.FC = () => (
  <g transform="rotate(-30)">
    <rect x={-8} y={-120} width={16} height={130} rx={6} fill="#5a3a26" {...ink} strokeWidth={4} />
    <ellipse cy={-130} rx={30} ry={22} fill="#c9ced3" {...ink} strokeWidth={4} />
  </g>
);

/** 4. "Kain tayo!": Nanay waves the sandok as the two walk in. */
const KainTayo: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const kain = word(4, "Kain") - f0;
  const wave = f >= kain - 4 ? 2.3 + 0.35 * Math.sin(f / 3) : 1.4;
  const a = walkTo(-120, 1, Math.min(300, f * 5.5), 300);
  const b = walkTo(-260, 1, Math.min(600, f * 5.5), 600);
  return (
    <>
      <Cine cam={move.pull(dur, [880, 1240], 1.42, 1)} shake={2}>
        <StickDefs />
        <PopKusina plant={false}>
          <Shadow x={a.x} floor={FLOOR + 20} />
          <Stick x={a.x} floor={FLOOR + 20} look={TROPA} pose={a.pose} lookAt={0.8} brows={0.6} />
          <Shadow x={b.x} floor={FLOOR + 30} />
          <Stick x={b.x} floor={FLOOR + 30} look={BOYET} pose={b.pose} lookAt={0.9} brows={0.8} />
          <Shadow x={960} floor={FLOOR + 20} />
          <Stick x={960} floor={FLOOR + 20} facing={-1} look={NANAY} pose={{ ...STAND, armF: [wave, 0.5], armB: [0.3, 0.4] }} lookAt={0.8} brows={0.8} holdF={<Sandok />} />
          <Pop at={kain} x={900} y={1180}><Bubble text="KAIN TAYO!" flip /></Pop>
        </PopKusina>
        <Grade tint="#ffe08a" strength={0.07} vignette={0.25} />
      </Cine>
      <NumberBadge n={2} label="PANGALAWA" at={2} of={3} />
    </>
  );
};

/** 5. The right answer: Tropa says busog na while his stomach growls. */
const BusogNa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const busog = word(5, "busog") - f0;
  const growl = word(5, "kumakalam") - f0;
  return (
    <>
      <Cine cam={move.push(dur, [280, 1220], 1.05, 1.32)} shake={2}>
        <StickDefs />
        <PopKusina plant={false}>
          <Shadow x={180} floor={FLOOR + 20} />
          <Stick x={180} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [0.6, 1.9], armB: [-0.2, 0.2], headTilt: 0.12 }} lookAt={0.9} brows={f >= growl ? 1 : 0.5} />
          {f >= growl ? <Growl x={200} y={1480} /> : null}
          {f >= growl ? <Sweat x={210} y={1230} n={2} spread={60} /> : null}
          <Shadow x={340} floor={FLOOR + 30} />
          <Stick x={340} floor={FLOOR + 30} look={BOYET} pose={{ ...STAND, armF: [0.5, 0.3] }} lookAt={0.9} brows={0.6} />
          <Shadow x={960} floor={FLOOR + 20} />
          <Stick x={960} floor={FLOOR + 20} facing={-1} look={NANAY} pose={{ ...STAND, armF: [1.4, 0.5] }} lookAt={0.8} brows={0.6} holdF={<Sandok />} />
          <Pop at={busog} x={230} y={1190}><Bubble text="BUSOG NA PO" /></Pop>
          <Pop at={busog + 18} x={150} y={1050}><Label text="EME" w={190} color={C.alertRed} /></Pop>
        </PopKusina>
        <Grade tint="#ffe08a" strength={0.07} vignette={0.25} />
      </Cine>
    </>
  );
};

/** 6. Boyet walks behind the table, sits, grabs a plate; the room goes quiet. */
const Umupo: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const upo = word(6, "umupo") - f0;
  const plato = word(6, "plato") - f0;
  const tahimik = word(6, "Natahimik") - f0;
  const walkT = ramp(f, 0, upo - 4);
  const sit = ease(ramp(f, upo - 2, upo + 10));
  const bx = 340 + (560 - 340) * ease(walkT);
  const hipStand = FLOOR + 30 - 252;
  const hipY = hipStand + (1432 - hipStand) * sit;
  const grab = ease(ramp(f, plato - 6, plato + 6));
  const quiet = f >= tahimik;
  const cam: [number, CamPos][] = [[0, { x: 600, y: 1000, z: 1.1 }], [dur, { x: 600, y: 1300, z: 1.22 }]];
  const walking = walkT < 1 ? walk(((560 - 340) * ease(walkT)) / walkCycle(1), 1 - sit) : STAND;
  return (
    <>
      <Cine cam={cam} shake={2}>
        <StickDefs />
        <PopKusina plant={false}
          plates={[[780, 1396]]}
          behind={
            <>
              <Shadow x={bx} floor={FLOOR + 30} opacity={0.2} />
              {sit < 1 ? (
                <Stick x={bx} floor={FLOOR + 30} look={BOYET} pose={walking} lookAt={0.8} brows={0.8} />
              ) : null}
              {sit >= 1 ? (
                <Stick x={bx} floor={FLOOR + 30} hip={[bx, hipY]} look={BOYET} lookAt={0.6} brows={quiet ? 1 : 0.8}
                  pose={{ ...STAND, lean: 0.1, armF: [0.5, 0.6], armB: [0.2, 0.4] }}
                  reach={{ footF: [bx + 90, FLOOR + 30], footB: [bx + 40, FLOOR + 30], ...(grab > 0 ? { handF: [bx + 10 + 60 * grab, 1430 - 60 * grab] } : {}) }} />
              ) : null}
              {sit > 0 && sit < 1 ? (
                <Stick x={bx} floor={FLOOR + 30} hip={[bx, hipY]} look={BOYET} lookAt={0.6} brows={0.8} pose={{ ...STAND, lean: 0.1 * sit }}
                  reach={{ footF: [bx + 90 * sit, FLOOR + 30], footB: [bx + 40 * sit, FLOOR + 30] }} />
              ) : null}
            </>
          }
        >
          {grab > 0 ? <g transform={`translate(${560 + 60 * grab},${1396 - 40 * grab})`}><Plato /></g> : <g transform="translate(540,1396)"><Plato /></g>}
          <Shadow x={180} floor={FLOOR + 20} />
          <Stick x={180} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [quiet ? 1.9 : 0.4, 0.8] }} lookAt={quiet ? 1 : 0.6} brows={quiet ? 1 : 0.4} />
          <Shadow x={960} floor={FLOOR + 20} />
          <Stick x={960} floor={FLOOR + 20} facing={-1} look={NANAY} pose={{ ...STAND, armF: [quiet ? 0.2 : 1.4, 0.5], armB: [0.3, 0.3] }} lookAt={quiet ? 1 : 0.8} brows={quiet ? 0 : 0.6} holdF={<Sandok />} />
          {quiet ? (
            <g>
              {[0, 1, 2].map((i) => <text key={i} x={400 + i * 80} y={1100 - ((f - tahimik + i * 10) % 30) * 2} fontFamily={FONT.title} fontSize={48 + i * 10} fill="#fff" stroke={C.ink} strokeWidth={5} paintOrder="stroke fill" opacity={0.9}>.</text>)}
            </g>
          ) : null}
        </PopKusina>
        <Grade tint="#ffe08a" strength={0.07} vignette={0.25} />
      </Cine>
    </>
  );
};

/** 7. Ulti agad: snap-zoom to Nanay, the stamp lands; the tiny plate arrives. */
const UltiAgad: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const ulti = word(7, "Ulti") - f0 + 2;
  const maliit = word(7, "maliit") - f0;
  const tiny = ease(ramp(f, maliit, maliit + 10));
  return (
    <>
      <Cine cam={move.snap(dur, ulti, [800, 1250], 1.5)}>
        <StickDefs />
        <PopKusina
          plates={[[780, 1396]]}
          behind={
            <Stick x={560} floor={FLOOR + 30} hip={[560, 1432]} look={BOYET} lookAt={1} brows={tiny > 0 ? 0 : 1} pose={{ ...STAND, lean: 0.1, armF: [0.6, 0.5], armB: [0.2, 0.4] }}
              reach={{ footF: [650, FLOOR + 30], footB: [600, FLOOR + 30], handF: [600, 1400] }} />
          }
        >
          <Shadow x={180} floor={FLOOR + 20} />
          <Stick x={180} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [1.9, 0.8] }} lookAt={1} brows={1} />
          <Shadow x={960} floor={FLOOR + 20} />
          <Stick x={960} floor={FLOOR + 20} facing={-1} look={NANAY} pose={{ ...STAND, armF: [1.5 + 0.1 * Math.sin(f / 4), 0.4], armB: [0.3, 0.3], headTilt: -0.1 }} lookAt={1} brows={0} holdF={<Sandok />} />
          {tiny > 0 ? <g transform={`translate(${900 - 300 * tiny},${1390 - 120 * Math.sin(tiny * Math.PI)}) scale(${0.6 + 0.4 * tiny})`}><Plato small /></g> : null}
          <Pop at={maliit + 10} x={620} y={1300}><Label text="'YUNG MALIIT" w={400} color={C.alertRed} /></Pop>
        </PopKusina>
        <Grade tint="#ffd27a" strength={0.1} vignette={0.3} />
      </Cine>
      <Stamp text={["ULTI", "AGAD"]} at={ulti + 5} top={430} />
    </>
  );
};

/** 8a. Aray ko po: Boyet with the tiny plate. */
const ArayKoPo: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const aray = word(8, "Aray") - f0;
  const cam: [number, CamPos][] = [[0, { x: 600, y: 1250, z: 1.4 }], [dur, { x: 600, y: 1240, z: 1.5 }]];
  return (
    <>
      <Cine cam={cam} shake={3}>
        <StickDefs />
        <PopKusina
          plates={[[780, 1396]]}
          behind={
            <Stick x={560} floor={FLOOR + 30} hip={[560, 1432]} look={BOYET} lookAt={0} brows={0} pose={{ ...STAND, lean: 0.05, armF: [0.9, 1.2], armB: [0.2, 0.4], headTilt: 0.12 * Math.sin(f / 5) }}
              reach={{ footF: [650, FLOOR + 30], footB: [600, FLOOR + 30] }} holdF={<Plato small />} />
          }
        >
          <Sweat x={600} y={1180} n={2} spread={80} />
          <Shadow x={960} floor={FLOOR + 20} />
          <Stick x={960} floor={FLOOR + 20} facing={-1} look={NANAY} pose={{ ...STAND, armF: [1.4, 0.5] }} lookAt={1} brows={0.3} holdF={<Sandok />} />
          <Pop at={aray} x={540} y={1080}><Label text="ARAY KO PO" w={380} /></Pop>
        </PopKusina>
        <Grade tint="#ffd27a" strength={0.1} vignette={0.3} />
      </Cine>
    </>
  );
};

/** 8b. "Papunta na ako": Kuya under a blanket on the sofa, phone up. */
const PapuntaNa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const papunta = word(8, "Papunta") - f0;
  const kumot = word(8, "kumot") - f0;
  const hip: [number, number] = [780, 1385];
  return (
    <>
      <Cine cam={move.pull(dur, [640, 1250], 1.5, 1.02)} shake={2}>
        <StickDefs />
        <PopKwarto wall="#9b5de5">
          <Stick x={hip[0]} floor={FLOOR} hip={hip} look={KUYA} lookAt={-0.2} brows={0.3} pose={{ ...STAND, lean: -1.2, legF: [1.5, 0.15], legB: [1.4, 0.05], armF: [0, 0], armB: [0, 0] }}
            reach={{ handF: [590, 1150], handB: [620, 1200] }}
            holdF={<g transform="rotate(-20)"><rect x={-24} y={-50} width={48} height={84} rx={8} fill="#1c1c1c" stroke={C.ink} strokeWidth={4} /><rect x={-18} y={-42} width={36} height={66} rx={4} fill="#bdf0ff" opacity={0.9} /></g>} />
          {/* the blanket */}
          <path d={`M600,${1330 + 4 * Math.sin(f / 9)} q120,-70 240,-30 q120,40 220,10 l0,120 l-460,0Z`} fill={C.alertRed} {...ink} strokeWidth={6} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${640 + i * 130},1360 q30,30 60,0`} stroke="#ffb3b3" strokeWidth={6} fill="none" />)}
          {f >= kumot ? <Pop at={kumot} x={900} y={1300}><Label text="NAKA-KUMOT" w={380} color={C.alertRed} /></Pop> : null}
          <Pop at={papunta} x={560} y={1100}><Bubble text="PAPUNTA NA AKO!" w={520} color={C.capYellow} /></Pop>
        </PopKwarto>
        <Grade tint="#ffe08a" strength={0.07} vignette={0.25} />
      </Cine>
      <NumberBadge n={3} label="PANGATLO" at={2} of={3} />
    </>
  );
};

/** 9. Insert: the group chat. "Nasaan ka na?" and three "papunta na" over an hour and a half. */
const CHAT: { me: boolean; text: string; time: string }[] = [
  { me: false, text: "Nasaan ka na?", time: "4:00 PM" },
  { me: true, text: "Papunta na!", time: "4:02 PM" },
  { me: false, text: "???", time: "4:45 PM" },
  { me: true, text: "Papunta na!!", time: "4:46 PM" },
  { me: false, text: "Hoy. Tapos na kami.", time: "5:30 PM" },
  { me: true, text: "Papunta na!!!", time: "5:31 PM" },
];
const Chat: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const from = word(9, "papunta") - f0 - 20;
  const to = word(9, "gigising") - f0;
  const sheesh = word(9, "Sheesh") - f0;
  const step = (to - from) / (CHAT.length - 1);
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 50%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0, background: "#27c9b8" }}>
          {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 8 }).map((__, c) => <circle key={`${r}${c}`} cx={c * 150 + (r % 2) * 75} cy={r * 170} r={6 + r * 1.4} fill="#fff" opacity={0.35} />))}
          <rect x={140} y={430} width={800} height={1000} rx={60} fill="#fffaf0" {...ink} strokeWidth={10} />
          <rect x={140} y={430} width={800} height={130} rx={60} fill={C.ink} />
          <rect x={140} y={500} width={800} height={60} fill={C.ink} />
          <text x={540} y={515} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill="#fff">TROPA GC</text>
          {CHAT.map((m, i) => {
            const at = from + i * step;
            if (f < at) return null;
            const s = Math.min(1, (f - at) / 5);
            const y = 620 + i * 130;
            const w = m.text.length * 26 + 70;
            const x = m.me ? 900 - w : 180;
            return (
              <g key={i} transform={`translate(${m.me ? 900 : 180},${y}) scale(${0.6 + 0.4 * s}) translate(${m.me ? -900 : -180},${-y})`} opacity={s}>
                <rect x={x} y={y} width={w} height={84} rx={30} fill={m.me ? "#1f9d55" : "#e5e5ea"} {...ink} strokeWidth={4} />
                <text x={x + w / 2} y={y + 56} textAnchor="middle" fontFamily={FONT.caption} fontWeight={900} fontSize={38} fill={m.me ? "#fff" : C.ink}>{m.text}</text>
                <text x={m.me ? 900 : 180} y={y + 112} textAnchor={m.me ? "end" : "start"} fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill="#6b6b6b">{m.time}</text>
              </g>
            );
          })}
        </svg>
      </Cam>
      {f >= sheesh ? <HookTitle lines={["SHEESH"]} accent={["SHEESH"]} at={sheesh} top={240} size={150} /> : null}
    </>
  );
};

/** 10. Bida waves in the street; the tag card. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const wave = 2.5 + 0.35 * Math.sin(f / 3.5);
  return (
    <>
      <Cine cam={move.push(dur, [540, 1280], 1.0, 1.2)} shake={2}>
        <StickDefs />
        <PopKalye>
          <Shadow x={540} floor={FLOOR + 40} />
          <Stick x={540} floor={FLOOR + 40} scale={1.05} look={BIDA} pose={{ ...STAND, armF: [wave, 0.5], headTilt: 0.06 * Math.sin(f / 7) }} lookAt={0} brows={0.8} />
          <Shadow x={200} floor={FLOOR + 20} />
          <Stick x={200} floor={FLOOR + 20} look={TROPA} pose={{ ...STAND, armF: [1.2, 1.6] }} lookAt={0.6} brows={0.6} />
          <Shadow x={880} floor={FLOOR + 10} />
          <Stick x={880} floor={FLOOR + 10} facing={-1} look={KUYA} pose={{ ...STAND, armF: [1.3, 1.6] }} lookAt={0.7} brows={0.5}
            holdF={<rect x={-18} y={-46} width={36} height={60} rx={7} fill="#1c1c1c" stroke={C.ink} strokeWidth={4} />} />
        </PopKalye>
        <Grade tint="#fff3a0" strength={0.06} vignette={0.25} />
      </Cine>
      <CommentCard question={["SINO SA TROPA MO", "ANG GANITO?"]} cta="I-TAG MO" at={word(10, "sino") - f0} ctaAt={word(10, "I-tag") - f0} top={250} />
    </>
  );
};

// ---------- timeline ----------
const PANGATLO = word(8, "Pangatlo") - 2;
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d, f0) => <Hook dur={d} f0={f0} /> },
  { at: st(2), render: (d, f0) => <Malapit dur={d} f0={f0} /> },
  { at: st(3), render: (d, f0) => <Mapa dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <KainTayo dur={d} f0={f0} /> },
  { at: st(5), render: (d, f0) => <BusogNa dur={d} f0={f0} /> },
  { at: st(6), render: (d, f0) => <Umupo dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <UltiAgad dur={d} f0={f0} /> },
  { at: st(8), render: (d, f0) => <ArayKoPo dur={d} f0={f0} /> },
  { at: PANGATLO, render: (d, f0) => <PapuntaNa dur={d} f0={f0} /> },
  { at: st(9), render: (d, f0) => <Chat dur={d} f0={f0} /> },
  { at: st(10), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
const ULTI = word(7, "Ulti") + 2;
const CHAT_FROM = word(9, "papunta") - 20;
const CHAT_STEP = (word(9, "gigising") - CHAT_FROM) / (CHAT.length - 1);
const SFX: [string, number, number, number][] = [
  ["ph-pop", word(1, "sinasabi"), 0.3, 8], ["ph-pop", word(1, "sinasabi") + 14, 0.3, 8],
  ["whoosh", st(2) - 3, 0.35, 20], ["card-slam", st(2) + 2, 0.5, 20], ["ph-pop", word(2, "Malapit"), 0.3, 8],
  ["footsteps", word(2, "daw") + 2, 0.3, 130],
  ...Array.from({ length: 5 }).map((_, i) => ["tick", word(2, "limang") + i * 4, 0.5, 6] as [string, number, number, number]),
  ["ph-boing", word(2, "tulay"), 0.25, 14],
  ["whoosh", st(3) - 3, 0.35, 20], ["ph-wrong", word(3, "malapit") - 1, 0.28, 20], ["card-slam", word(3, "malapit"), 0.5, 20], ["footsteps", word(3, "lahat"), 0.22, 80],
  ["whoosh", st(4) - 3, 0.35, 20], ["card-slam", st(4) + 2, 0.5, 20], ["ph-kaldero", word(4, "Kain") - 2, 0.3, 40], ["ph-pop", word(4, "Kain"), 0.3, 8],
  ["whoosh", st(5) - 3, 0.35, 20], ["ph-pop", word(5, "busog"), 0.3, 8], ["ph-boing", word(5, "busog") + 18, 0.22, 14], ["fc-growl", word(5, "kumakalam"), 0.3, 40],
  ["whoosh", st(6) - 3, 0.35, 20], ["ph-boing", word(6, "umupo") + 6, 0.3, 14], ["ph-coin", word(6, "plato"), 0.28, 22], ["ph-crickets", word(6, "Natahimik"), 0.4, 70],
  ["whoosh", st(7) - 3, 0.35, 20], ["ph-riser", ULTI - 14, 0.25, 28], ["sub-hit", ULTI, 0.6, 30], ["card-slam", ULTI + 5, 0.5, 20], ["ph-wrong", word(7, "maliit"), 0.3, 20], ["ph-coin", word(7, "maliit") + 8, 0.25, 22],
  ["whoosh", st(8) - 3, 0.35, 20], ["ph-sad-trombone", word(8, "Aray"), 0.3, 60],
  ["whoosh", PANGATLO - 3, 0.35, 20], ["card-slam", PANGATLO + 2, 0.5, 20], ["phone-buzz", word(8, "Papunta") - 2, 0.35, 30], ["ph-pop", word(8, "Papunta"), 0.3, 8], ["ph-boing", word(8, "kumot"), 0.22, 14],
  ["whoosh", st(9) - 3, 0.35, 20],
  ...CHAT.map((_, i) => ["phone-buzz", Math.round(CHAT_FROM + i * CHAT_STEP), 0.3, 14] as [string, number, number, number]),
  ["ph-horn", word(9, "Sheesh") - 2, 0.3, 30], ["card-slam", word(9, "Sheesh"), 0.45, 20],
  ["whoosh", st(10) - 3, 0.35, 20], ["ph-pop", word(10, "sino"), 0.4, 6], ["card-slam", word(10, "I-tag"), 0.45, 20], ["sparkle", word(10, "I-tag") + 3, 0.3, 40],
];
const LOOP = 300; // ph-curious.wav = 10.0 s
const QUIET_FROM = word(6, "Natahimik");
const QUIET_TO = ULTI;

export const MalapitLang: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? ML_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.35} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={ML_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/ml-${v.id}.wav`)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil(ML_TOTAL / LOOP) }).map((_, i) => (
      <Sequence key={`m${i}`} from={i * LOOP} durationInFrames={Math.min(LOOP, ML_TOTAL - i * LOOP)}>
        <Audio
          src={staticFile("audio/music/ph-curious.wav")}
          volume={(f) => {
            const g = f + i * LOOP;
            const quiet = g >= QUIET_FROM && g < QUIET_TO ? 0.25 : 1;
            return 0.34 * quiet * T.duck(g) * interpolate(g, [0, 12, ML_TOTAL - 30, ML_TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          }}
        />
      </Sequence>
    ))}
    {SFX.map(([name, at, vol, len], i) => (
      <Sequence key={`s${i}`} from={Math.max(0, at)} durationInFrames={len}>
        <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
