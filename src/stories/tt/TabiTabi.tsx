import React from "react";
import { useCurrentFrame } from "remotion";
import { BIDA, lookOf } from "../../kit/Cast";
import { type Bed, cut, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { Blurred, Cam } from "../../kit/Overlays";
import { type Look, type Pose, STAND, Stick, walk, walkCycle } from "../../kit/Stick";
import { Svg } from "../../sets/Sets";
import { Label, Mark, Pop, Sweat } from "../../kit/Story";
import { C } from "../../kit/style";
import { buildTimeline, CommentCard, ease, HookTitle, PaperTag, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Sigaw } from "../../sets/Jeep";
import { BahayAlbularyo, BaleteBuwan, Flashlight, KwartoBata, LightCone, LoteGabi, LoteTanghali, LT, Manok, NunoSilhouette, PunsoClose, TawasInsert } from "../../sets/Punso";
import voiceJson from "./voice.json";

/**
 * "Bakit tayo nagsasabi ng tabi-tabi po sa punso?" Tradisyon at pamahiin: the nuno sa punso, the curse, the
 * albularyo and the pagtatawas, the apology at the mound, and the honest catch: the whole line is just
 * "excuse me po". Style: dark. Script + sources: stories/tabi-tabi-po/.
 * Scaffolded by scripts/new-episode.mjs: the wrapper, audio, HUD and captions come from <Episode>.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [10, 10, 12, 10, 10, 10, 10, 10, 12, 12, 40]; // silent frames after each line; longer after the turn
const YELLOW: string[][] = [
  ["tabi-tabi", "po", "punso"], // 01: Bakit tayo nagsasabi ng tabi-tabi po sa punso?
  ["nuno", "punso"], // 02: Sinasabing may nakatira doon: ang nuno sa punso.
  ["espiritu", "Nuno", "ninuno"], // 03: Matandang espiritu daw ito. Nuno, ibig sabihin, ninuno.
  ["naapakan", "magagalit"], // 04: Kapag naapakan mo ang punso niya, magagalit daw siya.
  ["Lagnat", "pamamaga", "parusa"], // 05: Lagnat, sakit ng katawan, at pamamaga raw ang parusa.
  ["hindi", "doktor", "Albularyo"], // 06: Kaya ang tinatakbuhan nila, hindi doktor. Albularyo.
  ["Magtatawas", "nagalit"], // 07: Magtatawas daw siya, para malaman kung sino ang nagalit.
  ["punso", "tawad"], // 08: Tapos babalik sila sa punso para humingi ng tawad.
  ["alay", "Puting", "manok"], // 09: Minsan, may alay pa. Puting manok.
  ["tabi-tabi", "po", "mabunggo"], // 10: Ang buong linya pala: tabi-tabi po, baka kayo mabunggo.
  ["libre", "magpaalam"], // 11: Maniwala ka man o hindi, libre naman ang magpaalam.
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const TT_TOTAL = T.TOTAL;
const { st, word } = T;

const FLOOR = LT.floor;
const [PX, PY] = LT.punso;
const TATAY = lookOf("TATAY");
const BUNSO = lookOf("BUNSO");
/** One-off character for this story: the albularyo (dark green, white bun). Not recurring, so she stays local. */
const ALBULARYO: Look = { body: "#4f6b4a", bun: true, hair: "#d8d2c0" };
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

/** Small candle, held at its base (hand at 0,0). */
const Kandila: React.FC = () => {
  const frame = useCurrentFrame();
  const fl = 0.8 + 0.2 * Math.abs(Math.sin(frame / 2.6));
  return (
    <g>
      <rect x={-12} y={-100} width={24} height={100} rx={5} fill="#f4efe0" {...ink} strokeWidth={3.5} />
      <path d={`M-9,-102 q9,-${34 * fl} 18,0Z`} fill="#ffd36a" />
      <circle cx={0} cy={-110} r={120} fill="url(#phWarm)" opacity={0.5 * fl} />
    </g>
  );
};
/** Swollen foot with a bandage, drawn over the figure's front foot. `s` scales the swelling. */
const PaaNamaga: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={10} cy={-22} rx={54} ry={38} fill="#d98a7a" {...ink} strokeWidth={5} />
    <ellipse cx={-10} cy={-30} rx={30} ry={22} fill="#e8a090" opacity={0.6} />
    <path d="M-44,-40 L54,-10 M-40,-18 L58,-30" stroke="#f4f6ec" strokeWidth={10} strokeLinecap="round" />
    <path d="M-44,-40 L54,-10 M-40,-18 L58,-30" stroke={C.ink} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
  </g>
);
/** Impact star. */
const Bunggo: React.FC<{ r?: number }> = ({ r = 90 }) => (
  <polygon points={Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; const rr = i % 2 ? r * 0.5 : r; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(" ")} fill={C.capYellow} {...ink} strokeWidth={6} />
);

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start, so use word(n, "x") - f0) ----------
/** 01 Hook. The lot at night: BIDA walks in with a flashlight, stops at the mound and bows on "tabi-tabi";
 *  the bubble says it; on "punso" the mound takes the light. Hook title in the top third. */
const Shot01: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tabi = word(1, "tabi") - f0;
  const punso = word(1, "punso") - f0;
  const walkEnd = tabi - 6;
  const d = 260 * ease(ramp(frame, 0, walkEnd));
  const x = -90 + d;
  const moving = frame < walkEnd;
  const bow = ease(ramp(frame, tabi, tabi + 8)) * (1 - ease(ramp(frame, tabi + 34, tabi + 48)));
  const lit = ease(ramp(frame, punso, punso + 10));
  const hand: [number, number] = [x + 125, 1300 + 30 * bow];
  const target: [number, number] = moving ? [x + 760, 1540] : [PX - 60 + 100 * lit, PY - 120 + 40 * lit];
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="40% 70%">
        <Svg>
          <LoteGabi punsoGlow={0.35 * lit}>
            <LightCone from={[hand[0] + 70, hand[1]]} to={target} spread={moving ? 260 : 200} opacity={0.9} />
            <Stick x={x} floor={FLOOR} facing={1} look={BIDA} lookAt={0.9} brows={bow > 0.3 ? 0.2 : 0.6}
              pose={moving ? walk(d / walkCycle(0.9), 0.9) : { ...STAND, lean: 0.22 * bow, headTilt: 0.18 * bow, armB: [-0.2, 0.1] }}
              reach={{ handF: hand }} holdF={<Flashlight />} />
            <Pop at={tabi} x={x + 250} y={890}><Sigaw text="TABI-TABI PO" soft size={60} /></Pop>
          </LoteGabi>
        </Svg>
      </Cam>
      <HookTitle lines={["BAKIT", "TABI-TABI PO?"]} accent={["TABI-TABI", "PO?"]} at={2} size={122} />
    </>
  );
};

/** 02 The mound in close-up: the opening warms on "nakatira", two amber eyes open on "nuno", the name pops. */
const Shot02: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const nakatira = word(2, "nakatira") - f0;
  const nuno = word(2, "nuno") - f0;
  const glow = 0.5 * ease(ramp(frame, nakatira, nakatira + 14));
  const eyes = ease(ramp(frame, nuno, nuno + 10));
  return (
    <Cam dur={dur} from={1.04} to={1.14} origin="50% 70%">
      <Svg>
        <PunsoClose eyes={eyes} glow={glow}>
          <Pop at={nuno} x={540} y={1060}><Label text="NUNO SA PUNSO" /></Pop>
        </PunsoClose>
      </Svg>
    </Cam>
  );
};

/** 03 Low angle: the moon through the balete roots; on "Nuno" a small hunched silhouette with a cane sits on the
 *  mound against the moon; on "ibig sabihin" the paper tag gives the meaning. */
const Shot03: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const nuno = word(3, "Nuno") - f0;
  const ibig = word(3, "ibig") - f0;
  const show = ease(ramp(frame, nuno, nuno + 16));
  return (
    <>
      <Cam dur={dur} from={1.1} to={1} origin="50% 55%">
        <Svg>
          <BaleteBuwan>
            {show > 0 ? (
              <g transform={`translate(560,${1300 + 30 * (1 - show)})`}>
                <NunoSilhouette scale={0.95} facing={-1} opacity={show} />
              </g>
            ) : null}
          </BaleteBuwan>
        </Svg>
      </Cam>
      <PaperTag label="NUNO" text={["IBIG SABIHIN:", "NINUNO"]} at={ibig} top={250} />
    </>
  );
};

/** 04 Noon. Bunso runs in, hops onto the mound on "naapakan" and stomps; on "magagalit" the opening flares red,
 *  the mound shakes and he leaps off. */
const Shot04: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const apak = word(4, "naapakan") - f0;
  const galit = word(4, "magagalit") - f0;
  const run = ease(ramp(frame, 0, apak - 2));
  const hop = ramp(frame, apak - 2, apak + 5);
  const off = ramp(frame, galit, galit + 10);
  const MX = 380;
  const MY = 1495;
  let x: number;
  let floor: number;
  let pose = STAND;
  if (frame < apak - 2) {
    x = -60 + 360 * run;
    floor = FLOOR;
    pose = walk((x + 60) / walkCycle(1, 0.7), 1);
  } else if (frame < galit) {
    x = 300 + (MX - 300) * hop;
    floor = FLOOR + (MY - FLOOR) * hop - 130 * Math.sin(Math.PI * hop);
    const stomp = hop >= 1 ? Math.abs(Math.sin(frame / 5)) : 0;
    pose = { ...STAND, legF: [0.5 * stomp + 0.2 * (1 - hop), 0.9 * stomp + 0.6 * (1 - hop)], legB: [-0.1, 0.3 * (1 - hop)], armF: [0.9 + 0.3 * stomp, 0.4], armB: [-0.6, 0.3], lean: 0.08 };
  } else {
    x = MX - 160 * off;
    floor = MY + (FLOOR - MY) * off - 170 * Math.sin(Math.PI * off);
    pose = { ...STAND, armF: [2.6, 0.2], armB: [-2.5, 0.2], legF: [0.5 * (1 - off), 0.9 * (1 - off)], legB: [-0.3 * (1 - off), 0.6 * (1 - off)], lean: -0.12 };
  }
  const stompShake = frame >= apak + 5 && frame < galit ? 4 * Math.max(0, Math.sin(frame / 5)) : 0;
  const angry = ease(ramp(frame, galit, galit + 8));
  return (
    <Cam dur={dur} from={1.04} to={1.14} origin="40% 70%">
      <Svg>
        <LoteTanghali punsoAngry={angry} punsoEyes={angry} punsoShake={frame >= galit && frame < galit + 14 ? 12 : stompShake}>
          <Stick x={x} floor={floor} scale={0.7} facing={1} look={BUNSO} pose={pose} lookAt={frame < galit ? 0.4 : -0.6} brows={frame >= galit ? 1 : 0.5} />
          {frame >= apak + 5 && frame < galit && Math.sin(frame / 5) > 0.9 ? (
            <g>
              {[-1, 1].map((s) => <path key={s} d={`M${MX + s * 40},${MY + 6} q${s * 30},-14 ${s * 56},-6`} fill="none" stroke="#c9b58a" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}
            </g>
          ) : null}
          <Pop at={galit + 2} x={600} y={1330}><g transform="rotate(-8)"><Mark text="GRR!" color={C.alertRed} size={100} /></g></Pop>
          <Pop at={galit + 6} x={200} y={1150}><Mark text="AY!" size={84} /></Pop>
          {frame >= galit + 8 ? <Sweat x={x} y={FLOOR - 560} n={2} spread={60} /> : null}
        </LoteTanghali>
      </Svg>
    </Cam>
  );
};

/** 05 The child's room: Bunso on the papag with a wet towel, Tatay's hand on his forehead; sweat on "Lagnat",
 *  a hand to the head on "sakit", the foot swells on "pamamaga", the stamp on "parusa". */
const Shot05: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const lagnat = word(5, "Lagnat") - f0;
  const sakit = word(5, "sakit") - f0;
  const maga = word(5, "pamamaga") - f0;
  const parusa = word(5, "parusa") - f0;
  const hold = ease(ramp(frame, sakit, sakit + 10));
  const swell = 0.45 + 0.55 * ease(ramp(frame, maga, maga + 12));
  const pulse = frame >= maga ? 1 + 0.1 * Math.abs(Math.sin((frame - maga) / 5)) : 1;
  const HIP: [number, number] = [330, 1462];
  const FOOT: [number, number] = [440, 1562];
  const HEAD: [number, number] = [334, 1270];
  const feel = ease(ramp(frame, 2, 14));
  return (
    <>
      <Cam dur={dur} from={1.06} to={1.16} origin="35% 68%">
        <Svg>
          <KwartoBata>
            {/* footstool */}
            <rect x={400} y={1562} width={90} height={14} rx={4} fill="#5a3b26" {...ink} />
            {[410, 470].map((lx) => <rect key={lx} x={lx} y={1576} width={12} height={FLOOR - 1576} fill="#4a3324" {...ink} strokeWidth={3} />)}
            <Stick x={HIP[0]} floor={FLOOR} hip={HIP} scale={0.7} facing={1} look={BUNSO} lookAt={0.2} brows={0.05} eyesClosed={frame % 90 > 60 && frame % 90 < 70}
              pose={{ ...STAND, lean: 0.1, headTilt: 0.12 + 0.1 * hold, armF: [0.6, 0.9], armB: [-0.2, 0.3] }}
              reach={{ footF: FOOT, footB: [296, 1626], ...(hold > 0 ? { handB: [HEAD[0] - 30 * hold, HEAD[1] - 10] } : {}) }} />
            {/* wet towel on the forehead */}
            <rect x={HEAD[0] - 44} y={HEAD[1] - 58} width={88} height={22} rx={6} fill={C.water} {...ink} strokeWidth={3.5} />
            <PaaNamaga x={FOOT[0]} y={FOOT[1]} s={swell * pulse} />
            <Stick x={580} floor={FLOOR} facing={-1} look={TATAY} lookAt={0.9} brows={0.1}
              pose={{ ...STAND, lean: 0.14 * feel, headTilt: 0.1 * feel, armB: [0.3, 0.6] }}
              reach={feel > 0 ? { handF: [HEAD[0] + 56, HEAD[1] - 30 - 60 * (1 - feel)] } : {}} />
            {frame >= lagnat ? <Sweat x={HEAD[0]} y={HEAD[1] - 20} n={2} spread={70} size={0.8} /> : null}
            <Pop at={lagnat + 2} x={240} y={1080}><Mark text="38.9°" size={76} color={C.alertRed} /></Pop>
            <Pop at={maga + 4} x={560} y={1500}><Mark text="!" size={90} color={C.alertRed} /></Pop>
          </KwartoBata>
        </Svg>
      </Cam>
      <Stamp text={["PARUSA DAW"]} at={parusa} top={300} />
    </>
  );
};

/** 06 The albularyo's house: Tatay leads the limping Bunso in; "hindi doktor" crosses the word out; on
 *  "Albularyo" she turns from her table and raises a hand, and her label pops. */
const Shot06: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const hindi = word(6, "hindi") - f0;
  const albu = word(6, "Albularyo") - f0;
  const walkEnd = 42;
  const d = 380 * ease(ramp(frame, 0, walkEnd));
  const moving = frame < walkEnd;
  const limp = Math.max(0, Math.sin(frame / 6));
  const greet = ease(ramp(frame, albu - 4, albu + 8));
  const tx = -80 + d;
  const bx = tx - 130;
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="55% 68%">
      <Svg>
        <BahayAlbularyo>
          <Stick x={820} floor={FLOOR} facing={-1} look={ALBULARYO} lookAt={0.9} brows={0.4 + 0.6 * greet}
            pose={{ ...STAND, lean: 0.12 * (1 - greet), headTilt: 0.05, armF: [1.2 * (1 - greet) + 2.3 * greet, 1.4 * (1 - greet) + 0.3 * greet], armB: [0.9 * (1 - greet), 1.6 * (1 - greet)] }}
            reach={greet < 0.5 ? { handB: [700 + 10 * Math.cos(frame / 3), 1372 + 6 * Math.sin(frame / 3)] } : {}} />
          <Stick x={tx} floor={FLOOR} facing={1} look={TATAY} lookAt={0.8} pose={moving ? walk(d / walkCycle(0.8), 0.8) : { ...STAND, armB: [-0.9, 0.9], lean: 0.05 }} />
          <Stick x={bx} floor={FLOOR - (moving ? 26 * limp : 0)} scale={0.7} facing={1} look={BUNSO} lookAt={0.8} brows={0.1}
            pose={moving ? { ...STAND, legF: [0.45, 0.9 * limp + 0.3], legB: [-0.2 * limp, 0.1], armF: [1.9, 1.2], armB: [-0.3, 0.3], lean: 0.1 } : { ...STAND, legF: [0.3, 0.7], armF: [1.9, 1.2], lean: 0.08 }} />
          <PaaNamaga x={bx + 60} y={FLOOR - (moving ? 26 * limp : 0) - 12} s={0.55} />
          <Pop at={hindi} x={300} y={960}>
            <Label text="DOKTOR" color="#9a9a9a" />
            {frame >= hindi + 4 ? <path d="M-130,-60 L130,40 M130,-60 L-130,40" stroke={C.alertRed} strokeWidth={14} strokeLinecap="round" /> : null}
          </Pop>
          <Pop at={albu} x={820} y={930}><Label text="ALBULARYO" /></Pop>
        </BahayAlbularyo>
      </Svg>
    </Cam>
  );
};

/** 07 Insert: the pagtatawas. The spoon of tawas tilts over the flame and drips into the bowl; a question mark
 *  hangs over the water on "malaman"; on "nagalit" the melt sets into a small mound and the label names it. */
const Shot07: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tawas = word(7, "Magtatawas") - f0;
  const malaman = word(7, "malaman") - f0;
  const nagalit = word(7, "nagalit") - f0;
  const drop = ease(ramp(frame, tawas + 6, tawas + 34));
  const shape = ease(ramp(frame, nagalit - 4, nagalit + 10));
  return (
    <Cam dur={dur} from={1.06} to={1.16} origin="60% 70%">
      <Svg>
        <TawasInsert drop={drop} shape={shape} />
        <Pop at={malaman} x={720} y={1080} until={nagalit}><Mark text="?" size={120} /></Pop>
        <Pop at={nagalit + 4} x={720} y={1080}><Label text="PUNSO!" color={C.alertRed} /></Pop>
      </Svg>
    </Cam>
  );
};

/** 08 Back at the lot by night: the albularyo with a candle, Tatay and the limping Bunso come in from the
 *  right, stop at the mound and all three bow on "humingi". */
const Shot08: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const punso = word(8, "punso") - f0;
  const humingi = word(8, "humingi") - f0;
  const walkEnd = Math.max(20, punso - 4);
  const d = 300 * ease(ramp(frame, 0, walkEnd));
  const moving = frame < walkEnd;
  const bow = ease(ramp(frame, humingi, humingi + 12));
  const limp = Math.max(0, Math.sin(frame / 6));
  const who = [
    { look: ALBULARYO, x0: 920, scale: 1, k: 0 },
    { look: TATAY, x0: 1060, scale: 1, k: 1 },
    { look: BUNSO, x0: 1180, scale: 0.7, k: 2 },
  ];
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="60% 70%">
      <Svg>
        <LoteGabi punsoGlow={0.3 * bow} punsoEyes={0.6 * bow}>
          {who.map((p) => {
            const x = p.x0 - d;
            const isBunso = p.k === 2;
            const hopY = isBunso && moving ? 24 * limp : 0;
            const pose: Pose = moving
              ? isBunso
                ? { ...STAND, legF: [0.45, 0.9 * limp + 0.3], legB: [-0.2 * limp, 0.1], lean: 0.1 }
                : walk(d / walkCycle(0.8, p.scale) + p.k * 0.3, 0.8)
              : { ...STAND, lean: 0.38 * bow, headTilt: 0.22 * bow, armF: [0.3 + 0.4 * bow, 0.3], armB: [-0.3 - 0.3 * bow, 0.3] };
            return (
              <g key={p.k}>
                <Stick x={x} floor={FLOOR - hopY} scale={p.scale} facing={-1} look={p.look} pose={pose} lookAt={0.8} brows={bow > 0.5 ? 0.1 : 0.4}
                  reach={p.k === 0 && !moving ? { handF: [x - 120 - 40 * bow, 1330 + 120 * bow] } : {}} holdF={p.k === 0 ? <Kandila /> : undefined} />
                {isBunso ? <PaaNamaga x={x - 60} y={FLOOR - hopY - 12} s={0.55} /> : null}
              </g>
            );
          })}
          {bow > 0.8 ? <Pop at={humingi + 14} x={330} y={1130}><Mark text="PASENSYA PO" size={60} color="#fff1c4" /></Pop> : null}
        </LoteGabi>
      </Svg>
    </Cam>
  );
};

/** 09 Close on the mound: the albularyo bends and sets down the offering on "alay"; the white chicken pops on
 *  "manok" and pecks; the eyes in the opening warm up. */
const Shot09: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const alay = word(9, "alay") - f0;
  const puting = word(9, "Puting") - f0;
  const manok = word(9, "manok") - f0;
  const bend = ease(ramp(frame, alay - 6, alay + 10));
  const eyes = 0.7 * ease(ramp(frame, manok + 10, manok + 22));
  return (
    <Cam dur={dur} from={1.1} to={1.0} origin="40% 72%">
      <Svg>
        <PunsoClose cx={640} cy={1600} r={340} eyes={eyes} glow={0.3 * eyes}>
          <Stick x={150} floor={1700} facing={1} look={ALBULARYO} lookAt={0.9} brows={0.2}
            pose={{ ...STAND, lean: 0.42 * bend, headTilt: 0.2 * bend, armB: [-0.2, 0.2], legF: [0.15 * bend, 0.1], legB: [-0.15 * bend, 0] }}
            reach={bend > 0 ? { handF: [150 + 200 * bend, 1230 + 340 * bend] } : {}} />
          <Pop at={manok} x={360} y={1640}><Manok scale={0.95} facing={1} /></Pop>
          <Pop at={puting} x={560} y={1040}><Label text="PUTING MANOK" /></Pop>
        </PunsoClose>
      </Svg>
    </Cam>
  );
};

/** 10 The turn. BIDA walks up to the mound and bows on "tabi-tabi"; on "kayo" a dashed outline of the nuno stands
 *  in his path; on "mabunggo" the star: without the step aside he would walk straight into him. The tag translates. */
const Shot10: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tabi = word(10, "tabi") - f0;
  const kayo = word(10, "kayo") - f0;
  const bunggo = word(10, "mabunggo") - f0;
  const walkEnd = tabi - 6;
  const d = 270 * ease(ramp(frame, 0, walkEnd));
  const moving = frame < walkEnd;
  const bow = ease(ramp(frame, tabi, tabi + 8)) * (1 - ease(ramp(frame, tabi + 26, tabi + 36)));
  const ghost = ease(ramp(frame, kayo, kayo + 8));
  const hit = ease(ramp(frame, bunggo, bunggo + 6));
  const x = -90 + d - 40 * hit;
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="45% 70%">
        <Svg>
          <PunsoClose cx={660} cy={1600} r={330} eyes={0.4 * ghost}>
            <Stick x={x} floor={1700} facing={1} look={BIDA} lookAt={0.9} brows={hit > 0.5 ? 1 : bow > 0.3 ? 0.2 : 0.6}
              pose={moving ? walk(d / walkCycle(0.9), 0.9) : { ...STAND, lean: 0.24 * bow - 0.22 * hit, headTilt: 0.18 * bow - 0.1 * hit, armF: [0.3 + 1.4 * hit, 0.6 * hit], armB: [-0.3 - 1.0 * hit, 0.4 * hit] }} />
            {ghost > 0 ? (
              <g transform="translate(410,1560)">
                <NunoSilhouette scale={1.15} facing={-1} dashed opacity={ghost} />
              </g>
            ) : null}
            <Pop at={tabi} x={x + 260} y={880} until={kayo}><Sigaw text="TABI-TABI PO" soft size={60} /></Pop>
            <Pop at={bunggo} x={320} y={1260}><g transform="rotate(-10)"><Bunggo r={100} /><Mark text="BUNGGO!" color={C.alertRed} size={64} /></g></Pop>
          </PunsoClose>
        </Svg>
      </Cam>
      <PaperTag label="IBIG SABIHIN" text={["EXCUSE ME PO"]} at={bunggo + 8} top={270} />
    </>
  );
};

/** 11 Ending, composed like a poster: the lot blurred behind, BIDA centred; he waves, then bows on "magpaalam";
 *  the takeaway card lands on "libre". No sermon, no CTA. */
const Shot11: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const libre = word(11, "libre") - f0;
  const paalam = word(11, "magpaalam") - f0;
  const bow = ease(ramp(frame, paalam, paalam + 10));
  const wave = 2.5 + 0.35 * Math.sin(frame / 3.5);
  return (
    <>
      <Blurred px={8} dim={0.5}>
        <Svg>
          <LoteGabi punsoEyes={0.5} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 72%">
        <Svg bg="transparent">
          <Stick x={540} floor={FLOOR + 30} scale={1.08} look={BIDA} lookAt={0} brows={0.5 + 0.5 * Math.sin(frame / 5) * (1 - bow)}
            pose={{ ...STAND, armF: [wave * (1 - bow) + 0.4 * bow, 0.5 * (1 - bow)], armB: [-0.4 * bow, 0], lean: 0.26 * bow, headTilt: 0.16 * bow + 0.06 * Math.sin(frame / 7) * (1 - bow) }} />
        </Svg>
      </Cam>
      <CommentCard question={["LIBRE NAMAN", "ANG MAGPAALAM."]} at={libre} ctaAt={Infinity} top={250} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "BAKANTENG LOTE · GABI", render: (d, f0) => <Shot01 dur={d} f0={f0} /> },
  { at: st(2), place: "ANG PUNSO · CLOSE-UP", render: (d, f0) => <Shot02 dur={d} f0={f0} /> },
  { at: st(3), place: "ILALIM NG BALETE · HATINGGABI", render: (d, f0) => <Shot03 dur={d} f0={f0} /> },
  { at: st(4), place: "LOTE · TANGHALING TAPAT", render: (d, f0) => <Shot04 dur={d} f0={f0} /> },
  { at: st(5), place: "KWARTO · GABI", render: (d, f0) => <Shot05 dur={d} f0={f0} /> },
  { at: st(6), place: "BAHAY NG ALBULARYO", render: (d, f0) => <Shot06 dur={d} f0={f0} /> },
  { at: st(7), place: "PAGTATAWAS · INSERT", render: (d, f0) => <Shot07 dur={d} f0={f0} /> },
  { at: st(8), place: "BALIK SA LOTE · GABI", render: (d, f0) => <Shot08 dur={d} f0={f0} /> },
  { at: st(9), place: "ANG PUNSO · ALAY", render: (d, f0) => <Shot09 dur={d} f0={f0} /> },
  { at: st(10), place: "ANG PUNSO · GABI", render: (d, f0) => <Shot10 dur={d} f0={f0} /> },
  { at: st(11), place: "LOTE · GABI", render: (d, f0) => <Shot11 dur={d} f0={f0} /> },
];

const SFX: Fx[] = [
  ["ph-crickets", 0, 0.22, st(2)], ["footsteps", 0, 0.2, 40], ["ph-pop", word(1, "tabi"), 0.3, 6], ["ding", word(1, "punso"), 0.22, 40],
  cut(T, 2), ["ph-riser", word(2, "nakatira") - 6, 0.22, 28], ["sub-hit", word(2, "nuno"), 0.32, 30], ["ph-pop", word(2, "nuno"), 0.3, 6],
  cut(T, 3), ["ph-crickets", st(3), 0.16, st(4) - st(3)], ["sparkle", word(3, "Nuno"), 0.2, 40], ["card-slam", word(3, "ibig"), 0.45, 20],
  cut(T, 4), ["footsteps", st(4), 0.22, 24], ["ph-boing", word(4, "naapakan") + 2, 0.3, 14], ["sub-hit", word(4, "naapakan") + 4, 0.22, 30],
  ["ph-riser", word(4, "magagalit") - 12, 0.2, 24], ["ph-wrong", word(4, "magagalit"), 0.3, 20], ["ph-pop", word(4, "magagalit") + 2, 0.3, 6], ["ph-boing", word(4, "magagalit") + 8, 0.24, 14],
  cut(T, 5), ["ph-pop", word(5, "Lagnat") + 2, 0.3, 6], ["ph-pop", word(5, "sakit"), 0.26, 6], ["ph-boing", word(5, "pamamaga") + 2, 0.3, 14], ["ph-pop", word(5, "pamamaga") + 4, 0.3, 6],
  ["card-slam", word(5, "parusa"), 0.45, 20], ["ph-wrong", word(5, "parusa") - 1, 0.24, 20],
  cut(T, 6), ["footsteps", st(6), 0.2, 44], ["ph-pop", word(6, "hindi"), 0.3, 6], ["ph-wrong", word(6, "hindi") + 4, 0.26, 20], ["card-slam", word(6, "Albularyo"), 0.45, 20], ["ph-pop", word(6, "Albularyo"), 0.3, 6],
  cut(T, 7), ["ph-riser", word(7, "Magtatawas") + 4, 0.2, 28], ["ding", word(7, "Magtatawas") + 30, 0.24, 40], ["ph-pop", word(7, "malaman"), 0.3, 6], ["sub-hit", word(7, "nagalit"), 0.3, 30], ["ph-pop", word(7, "nagalit") + 4, 0.3, 6],
  cut(T, 8), ["ph-crickets", st(8), 0.2, st(9) - st(8)], ["footsteps", st(8), 0.2, 40], ["whoosh", word(8, "humingi") - 2, 0.22, 20], ["ph-pop", word(8, "humingi") + 14, 0.26, 6],
  cut(T, 9), ["ph-pop", word(9, "Puting"), 0.3, 6], ["ph-pop", word(9, "manok"), 0.36, 6], ["sparkle", word(9, "manok") + 2, 0.24, 40], ["ph-boing", word(9, "manok") + 6, 0.2, 14],
  cut(T, 10), ["footsteps", st(10), 0.2, 40], ["ph-pop", word(10, "tabi"), 0.3, 6], ["ph-psst", word(10, "kayo"), 0.24, 14], ["ph-boing", word(10, "mabunggo"), 0.3, 14], ["sub-hit", word(10, "mabunggo"), 0.28, 30], ["card-slam", word(10, "mabunggo") + 8, 0.4, 20],
  cut(T, 11), ["ph-pop", word(11, "Maniwala"), 0.3, 6], ["card-slam", word(11, "libre"), 0.45, 20], ["sparkle", word(11, "libre") + 3, 0.3, 40], ["whoosh", word(11, "magpaalam") - 2, 0.2, 20],
];

const BEDS: Bed[] = [
  { file: "ph-mystery", loop: 360, from: 0, to: st(6), vol: 0.3, out: 10 }, // the belief and the curse
  { file: "ph-curious", loop: 300, from: st(6), to: T.TOTAL, vol: 0.3 }, // the healer, the apology, the turn
];

export const TabiTabi: React.FC = () => <Episode ep="tt" voice={VOICE} t={T} title="TABI-TABI PO" shots={SHOTS} sfx={SFX} beds={BEDS} />;
