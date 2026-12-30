import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Blurred, Cam, Captions, Vignette } from "../../kit/Overlays";
import { ATE, BUNSO, FOREIGNER, KUYA, LOLA, TATAY } from "../../kit/PinoyCast";
import { STAND, Stick, walk, walkCycle } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, NumberBadge, PaperTag, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Kalsada, PF, PinoyDefs, Sala } from "../../sets/Pinoy";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * "Tatlong senyas ng Pinoy na hindi maintindihan ng foreigner" - nguso, taas-kilay, psst.
 * Script + sources: stories/senyas/. Voice + word timings: ./voice.json (scripts/voice_el.mjs).
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [8, 10, 10, 10, 10, 10, 10, 12, 40];
const YELLOW = [
  ["TATLONG", "SENYAS", "FOREIGNER"], ["UNA", "NGUSO", "KISS", "TURO"], ["BASTOS", "DALIRI"], ["PANGALAWA", "TAAS-KILAY", "OO"],
  ["UY", "KUMUSTA"], ["PANGATLO", "PSST", "SUTSOT"], ["PSST", "LILINGON", "KALYE"], ["PERO", "SOUTH", "AMERICA", "AFRICA"], ["IKAW", "SENYAS", "I-COMMENT"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const SY_TOTAL = T.TOTAL;
const { st, word } = T;

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;
/** Plain look for eyebrow shots: caps and dark hair hide the brows. */
const MANONG = { body: "#8fa9c2" };
/** Quick bump 0 -> 1 -> 0 centred `at`, `w` frames wide. */
const flick = (f: number, at: number, w = 9) => Math.max(0, 1 - Math.abs(f - at - w / 2) / (w / 2));
const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode }> = ({ at, x, y, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 320, damping: 13 } });
  return <g transform={`translate(${x},${y}) scale(${s})`}>{children}</g>;
};
const Mark: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = C.capYellow, size = 130 }) => (
  <text textAnchor="middle" fontFamily={FONT.title} fontSize={size} fill={color} stroke={C.ink} strokeWidth={size * 0.09} paintOrder="stroke fill">{text}</text>
);
const Lips: React.FC<{ r?: number }> = ({ r = 30 }) => (
  <g>
    <ellipse rx={r} ry={r * 0.62} fill="#d9564b" stroke={C.ink} strokeWidth={5} />
    <line x1={-r * 0.8} y1={0} x2={r * 0.8} y2={0} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Hook: a tourist in the middle of a street where everyone is signalling at once. */
const Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const look = Math.sin(frame / 7);
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="50% 70%">
        <Svg>
          <Kalsada fireworks={false} />
          <Stick x={190} floor={FLOOR} look={LOLA} pose={STAND} lookAt={0.8} pout={0.5 + 0.5 * Math.sin(frame / 4)} />
          <Stick x={890} floor={FLOOR} facing={-1} look={MANONG} pose={STAND} lookAt={0.8} brows={0.5 + 0.5 * Math.sin(frame / 3)} />
          <Stick x={540} floor={FLOOR + 30} look={FOREIGNER} facing={look > 0 ? 1 : -1} pose={{ ...STAND, armF: [0.5, 2.1], armB: [0.4, 2.0], headTilt: 0.08 * look }} lookAt={0.7} brows={1} />
          <Stick x={340} floor={FLOOR + 70} scale={0.68} look={BUNSO} pose={{ ...STAND, armF: [2.0, 1.4] }} lookAt={0.9} pout={0.4} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${470 + i * 70},${960 - i * 34 + Math.sin(frame / 6 + i) * 12}) rotate(${-14 + i * 14})`}>
              <Mark text="?" size={110 + i * 16} />
            </g>
          ))}
        </Svg>
      </Cam>
      <HookTitle lines={["3 SENYAS", "NG PINOY"]} accent={["3", "SENYAS"]} at={2} />
    </>
  );
};

/** 2. Lola puckers toward the tourist. He thinks it is a kiss; she is pointing at the sign behind him. */
const Nguso: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ngusoAt = word(2, "nguso") - f0;
  const kissAt = word(2, "kiss") - f0;
  const turoAt = word(2, "Turo") - f0;
  const pout = ease(ramp(frame, ngusoAt - 4, ngusoAt + 6)) * (0.85 + 0.15 * Math.sin(frame / 3));
  const scared = ease(ramp(frame, ngusoAt + 6, ngusoAt + 16)) * (1 - ease(ramp(frame, turoAt, turoAt + 10)));
  const turned = frame >= turoAt + 8;
  const arc = ease(ramp(frame, turoAt, turoAt + 14));
  const glow = 0.5 + 0.5 * Math.sin(frame / 3);
  return (
    <>
      <Cam dur={dur} from={1.08} to={1.16} origin="52% 68%">
        <Svg>
          <Kalsada fireworks={false} store={false} />
          {/* the sign Lola means */}
          <g>
            {arc > 0.9 ? <rect x={718} y={1008} width={270} height={130} rx={18} fill={C.capYellow} opacity={0.35 + 0.3 * glow} /> : null}
            <rect x={730} y={1020} width={246} height={106} rx={10} fill={C.optionGreen} {...ink} />
            <text x={853} y={1094} textAnchor="middle" fontFamily={FONT.title} fontSize={66} fill="#fff1c4">BOTIKA</text>
          </g>
          {arc > 0 ? (
            <path d="M330,1120 Q580,760 830,990" stroke={C.capYellow} strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="30 26" pathLength={1000} strokeDashoffset={0} opacity={arc} style={{ clipPath: `inset(0 ${100 - arc * 100}% 0 0)` }} />
          ) : null}
          <Stick x={250} floor={FLOOR} look={LOLA} pose={{ ...STAND, lean: 0.1 * pout }} lookAt={0.9} pout={pout} />
          <Stick x={590 + 40 * scared} floor={FLOOR} facing={turned ? 1 : -1} look={FOREIGNER} pose={{ ...STAND, lean: -0.16 * scared, armF: [0.08 + 1.5 * scared, 1.4 * scared], armB: [-0.08 + 1.3 * scared, 1.5 * scared] }} lookAt={0.8} brows={turned ? 0.3 : scared} />
          <Pop at={kissAt} x={470} y={900}>
            <g opacity={frame >= turoAt ? 0.25 : 1}>
              <path d="M0,40 C-90,-30 -50,-100 0,-50 C50,-100 90,-30 0,40Z" fill="#ff6a8a" {...ink} strokeWidth={7} />
              <g transform="translate(60,-70)"><Mark text="?" size={90} /></g>
            </g>
          </Pop>
          <Pop at={turoAt} x={470} y={890}>
            <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke={C.alertRed} strokeWidth={30} strokeLinecap="round" />
          </Pop>
          <Pop at={turoAt + 14} x={853} y={950}>
            <Mark text="DOON!" size={84} />
          </Pop>
        </Svg>
      </Cam>
      <NumberBadge n={1} label="UNA" at={2} of={3} />
    </>
  );
};

/** 3. Insert: the pointing finger gets stamped. */
const Daliri: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const stampAt = word(3, "bastos") - f0;
  const shake = frame >= stampAt ? Math.sin(frame * 1.4) * 10 * Math.exp(-(frame - stampAt) / 12) : 0;
  const jab = Math.sin(frame / 5) * 14 * (frame < stampAt ? 1 : 0);
  const droop = ease(ramp(frame, stampAt + 4, stampAt + 20));
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 52%">
        <Svg bg="#1d1712">
          <PinoyDefs />
          <circle cx={540} cy={900} r={640} fill="url(#phWarm)" opacity={0.4} />
          <rect x={0} y={FLOOR - 40} width={1080} height={300} fill="#0e0b08" />
          <g transform={`translate(${470 + jab + shake},${940 + 50 * droop}) rotate(${-8 + 30 * droop})`}>
            <rect x={-250} y={-70} width={170} height={150} rx={30} fill="#8fa9c2" {...ink} strokeWidth={9} />
            <rect x={-130} y={-110} width={250} height={230} rx={70} fill={C.skin} {...ink} strokeWidth={9} />
            <rect x={40} y={-104} width={330} height={84} rx={42} fill={C.skin} {...ink} strokeWidth={9} />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={30} y={-22 + i * 48} width={120} height={52} rx={26} fill={C.skinShade} {...ink} strokeWidth={7} />
            ))}
            <path d="M-60,-112 q70,-50 130,6" fill={C.skin} {...ink} strokeWidth={9} />
          </g>
          <Pop at={stampAt} x={540} y={930}>
            <path d="M-170,-170 L170,170 M170,-170 L-170,170" stroke={C.alertRed} strokeWidth={54} strokeLinecap="round" opacity={0.92} />
          </Pop>
          <Stick x={540} floor={FLOOR + 60} scale={0.7} look={KUYA} pose={{ ...STAND, headTilt: -0.2 }} lookAt={0} brows={frame >= stampAt ? 1 : 0.2} />
        </Svg>
      </Cam>
      <Stamp text={["BASTOS", "DAW"]} at={stampAt + 3} top={330} />
    </>
  );
};

/** 4. Close-up: the eyebrow flash that means yes. */
const Kilay: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const kAt = word(4, "taas-kilay") - f0;
  const ooAt = word(4, "oo") - f0;
  const b = Math.min(1, flick(frame, kAt, 10) + flick(frame, kAt + 14, 10) + flick(frame, ooAt - 2, 10) + flick(frame, ooAt + 11, 10));
  const silentAt = word(4, "Walang") - f0;
  return (
    <>
      <Blurred px={12} dim={0.45}>
        <Svg>
          <Sala table={false} minute={20} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1} to={1.08} origin="50% 45%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={540} floor={2110} scale={2.2} look={MANONG} pose={{ ...STAND, headTilt: -0.03 * b }} lookAt={0} brows={b} hideLegs />
          {frame >= silentAt && frame < ooAt ? (
            <Pop at={silentAt} x={850} y={720}>
              <path d="M-110,-80 h220 a26,26 0 0 1 26,26 v96 a26,26 0 0 1 -26,26 h-130 l-50,56 v-56 h-40 a26,26 0 0 1 -26,-26 v-96 a26,26 0 0 1 26,-26Z" fill="#fffbe8" {...ink} strokeWidth={8} />
              <path d="M-90,-66 L90,74" stroke={C.alertRed} strokeWidth={22} strokeLinecap="round" />
            </Pop>
          ) : null}
        </svg>
      </Cam>
      <NumberBadge n={2} label="PANGALAWA" at={2} of={3} />
      <Stamp text={["OO!"]} at={ooAt} top={420} color={C.optionGreen} />
    </>
  );
};

/** 5. Two people pass each other in the street: no words, just eyebrows. */
const Kumusta: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const uyAt = word(5, "Uy") - f0;
  const d1 = 250 * ease(ramp(frame, 0, uyAt - 2));
  const d2 = 380 * ease(ramp(frame, uyAt + 44, dur));
  const d = d1 + d2;
  const moving = frame < uyAt - 2 || frame > uyAt + 44;
  const pose = moving ? walk(d / walkCycle(0.9), 0.9) : STAND;
  const bA = Math.min(1, flick(frame, uyAt, 9) + flick(frame, uyAt + 13, 9));
  const bB = Math.min(1, flick(frame, uyAt + 7, 9) + flick(frame, uyAt + 20, 9));
  return (
    <Cam dur={dur} from={1.12} to={1.2} origin="50% 66%">
      <Svg>
        <Kalsada fireworks={false} />
        <Stick x={150 + d} floor={FLOOR} look={MANONG} pose={pose} lookAt={0.9} brows={bA} />
        <Stick x={930 - d} floor={FLOOR + 30} facing={-1} look={LOLA} pose={pose} lookAt={0.9} brows={bB} />
        <Pop at={uyAt} x={400} y={1010}><Mark text="!" size={120} /></Pop>
        <Pop at={uyAt + 7} x={690} y={1040}><Mark text="!" size={120} /></Pop>
      </Svg>
    </Cam>
  );
};

/** PSST! text flying from the mouth across the frame. */
const PsstText: React.FC<{ at: number; x0: number; x1: number; y: number; size?: number }> = ({ at, x0, x1, y, size = 150 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const t = ease(ramp(frame, at, at + 16));
  const fade = 1 - ramp(frame, at + 34, at + 46);
  return (
    <g transform={`translate(${x0 + (x1 - x0) * t},${y - 60 * t}) rotate(-8) scale(${0.3 + 0.7 * t})`} opacity={fade}>
      <Mark text="PSST!" size={size} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={-size * 1.5 - i * 26} y1={-size * 0.5 + i * 30} x2={-size * 1.5 - 70 - i * 26} y2={-size * 0.5 + i * 30} stroke={C.capYellow} strokeWidth={10} strokeLinecap="round" />
      ))}
    </g>
  );
};

/** 6. Kuya cups his mouth and lets one fly. */
const Psst: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const pAt = word(6, "psst") - f0;
  const hand = ease(ramp(frame, pAt - 12, pAt - 2));
  const pout = flick(frame, pAt - 4, 22);
  return (
    <>
      <Cam dur={dur} from={1.14} to={1.22} origin="36% 62%">
        <Svg>
          <Kalsada fireworks={false} />
          <Stick x={300} floor={FLOOR + 20} look={KUYA} pose={{ ...STAND, lean: 0.08 * hand }} reach={hand > 0 ? { handF: [330 + 70 * hand, 1440 - 215 * hand] } : {}} lookAt={0.9} pout={pout} brows={0.3 + 0.5 * pout} />
          <PsstText at={pAt} x0={420} x1={760} y={1120} />
        </Svg>
      </Cam>
      <NumberBadge n={3} label="PANGATLO" at={2} of={3} />
      <PaperTag label="ANG TAWAG DIYAN" text={["SUTSOT"]} at={word(6, "Sutsot") - f0} top={470} />
    </>
  );
};

/** 7. One psst, and the whole street turns around. */
const Lingon: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const pAt = word(7, "psst") - f0;
  const turnAt = word(7, "lilingon") - f0;
  const crowd = [
    { x: 380, look: BUNSO, scale: 0.68, dz: 70 }, { x: 520, look: LOLA, scale: 0.94, dz: 0 }, { x: 670, look: TATAY, scale: 1, dz: 30 },
    { x: 810, look: ATE, scale: 0.96, dz: -10 }, { x: 960, look: FOREIGNER, scale: 1, dz: 40 },
  ];
  return (
    <Cam dur={dur} from={1} to={1.07} origin="50% 70%">
      <Svg>
        <Kalsada fireworks={false} store={false} />
        <Stick x={110} floor={FLOOR + 40} look={KUYA} pose={{ ...STAND, lean: 0.08 }} reach={{ handF: [208, 1248] }} lookAt={0.9} pout={flick(frame, pAt - 4, 22)} />
        {crowd.map((c, i) => {
          const at = turnAt + i * 3;
          const turned = frame >= at;
          const hop = flick(frame, at, 8) * 22;
          return (
            <g key={i}>
              <Stick x={c.x} floor={FLOOR + c.dz - hop} scale={c.scale} facing={turned ? -1 : 1} look={c.look} pose={STAND} lookAt={0.9} brows={turned ? 1 : undefined} />
              <Pop at={at} x={c.x} y={FLOOR + c.dz - 700 * c.scale}><Mark text="!" size={96} /></Pop>
            </g>
          );
        })}
        <PsstText at={pAt} x0={230} x1={560} y={1050} size={130} />
      </Svg>
    </Cam>
  );
};

/** 8. Map: it is not only us. */
const LAND: [string, string][] = [
  ["na", "90,560 330,520 400,640 300,760 250,840 170,760 100,680"],
  ["sa", "290,870 400,900 430,1020 370,1190 320,1250 290,1090 270,960"],
  ["eu", "500,560 620,540 640,630 540,660"],
  ["af", "500,700 640,690 700,820 640,1000 580,1100 530,980 480,820"],
  ["as", "650,520 960,510 1010,640 900,760 800,800 700,720 660,620"],
  ["au", "880,1000 1000,990 1020,1080 900,1110"],
];
const Mapa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const saAt = word(8, "South") - f0;
  const afAt = word(8, "Africa") - f0;
  const pulse = 0.5 + 0.5 * Math.sin(frame / 4);
  const lit = (id: string) => (id === "sa" && frame >= saAt) || (id === "af" && frame >= afAt);
  return (
    <>
      <Cam dur={dur} from={1.08} to={1} origin="50% 48%">
        <Svg bg="#12161c">
          <PinoyDefs />
          <rect width={1080} height={1920} fill="#12161c" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={0} y1={480 + i * 90} x2={1080} y2={480 + i * 90} stroke="#1d242d" strokeWidth={4} />
          ))}
          {LAND.map(([id, pts]) => (
            <polygon key={id} points={pts} fill={lit(id) ? C.amber : "#3b4652"} {...ink} strokeWidth={7} />
          ))}
          {/* Pilipinas */}
          <circle cx={905} cy={812} r={34 + 26 * pulse} fill={C.capYellow} opacity={0.25} />
          <circle cx={905} cy={812} r={20} fill={C.capYellow} {...ink} />
          <g transform="translate(905,740)"><Mark text="PH" size={54} /></g>
          <Pop at={2} x={905} y={880}><Lips r={30} /></Pop>
          <Pop at={saAt} x={350} y={1030}><Lips r={46} /></Pop>
          <Pop at={afAt} x={585} y={860}><Lips r={46} /></Pop>
        </Svg>
      </Cam>
      <HookTitle lines={["HINDI LANG", "TAYO!"]} accent={["TAYO!"]} at={2} top={230} size={118} />
    </>
  );
};

/** 9. Kuya waves; the question card and the comment call. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wave = 2.5 + 0.35 * Math.sin(frame / 3.5);
  return (
    <>
      <Blurred px={8} dim={0.5}>
        <Svg>
          <Kalsada fireworks={false} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 72%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={540} floor={FLOOR + 30} scale={1.08} look={KUYA} pose={{ ...STAND, armF: [wave, 0.5], headTilt: 0.06 * Math.sin(frame / 7) }} lookAt={0} brows={0.5 + 0.5 * Math.sin(frame / 5)} />
        </svg>
      </Cam>
      <CommentCard question={["ANONG SENYAS ANG", "PINOY NA PINOY?"]} at={word(9, "anong") - f0} ctaAt={word(9, "I-comment") - f0} top={250} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d) => <Hook dur={d} /> },
  { at: st(2), render: (d, f0) => <Nguso dur={d} f0={f0} /> },
  { at: st(3), render: (d, f0) => <Daliri dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <Kilay dur={d} f0={f0} /> },
  { at: st(5), render: (d, f0) => <Kumusta dur={d} f0={f0} /> },
  { at: st(6), render: (d, f0) => <Psst dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <Lingon dur={d} f0={f0} /> },
  { at: st(8), render: (d, f0) => <Mapa dur={d} f0={f0} /> },
  { at: st(9), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
type Fx = [string, number, number, number];
const cut = (n: number): Fx => ["whoosh", st(n) - 3, 0.35, 20];
const SFX: Fx[] = [
  ["ph-pop", 4, 0.3, 6], ["ph-pop", 9, 0.3, 6], ["murmur", 0, 0.1, 100],
  cut(2), ["card-slam", st(2) + 2, 0.5, 20], ["ph-pop", word(2, "nguso") - 2, 0.4, 6], ["ph-boing", word(2, "kiss"), 0.26, 14],
  ["ph-wrong", word(2, "Turo") - 2, 0.26, 20], ["ding", word(2, "Turo") + 12, 0.34, 40],
  cut(3), ["ph-wrong", word(3, "bastos") - 1, 0.3, 20], ["card-slam", word(3, "bastos") + 2, 0.5, 20],
  cut(4), ["card-slam", st(4) + 2, 0.5, 20], ["ph-pop", word(4, "taas-kilay"), 0.34, 6], ["ph-pop", word(4, "taas-kilay") + 14, 0.34, 6],
  ["ph-pop", word(4, "oo") - 2, 0.3, 6], ["card-slam", word(4, "oo"), 0.45, 20], ["sparkle", word(4, "oo") + 2, 0.28, 40],
  cut(5), ["footsteps", st(5), 0.2, 26], ["ph-pop", word(5, "Uy"), 0.34, 6], ["ph-pop", word(5, "Uy") + 7, 0.34, 6], ["footsteps", word(5, "Uy") + 46, 0.18, 40],
  cut(6), ["card-slam", st(6) + 2, 0.5, 20], ["ph-psst", word(6, "psst") - 2, 0.5, 14], ["whoosh", word(6, "psst") + 2, 0.3, 20], ["card-slam", word(6, "Sutsot"), 0.4, 20],
  cut(7), ["ph-psst", word(7, "psst") - 2, 0.5, 14], ["whoosh", word(7, "psst") + 2, 0.3, 20],
  ...[0, 1, 2, 3, 4].map((i) => ["ph-pop", word(7, "lilingon") + i * 3, 0.3, 6] as Fx),
  cut(8), ["sub-hit", st(8) + 2, 0.3, 30], ["ph-coin", word(8, "South"), 0.36, 22], ["ph-coin", word(8, "Africa"), 0.36, 22],
  cut(9), ["ph-pop", word(9, "anong"), 0.4, 6], ["card-slam", word(9, "I-comment"), 0.45, 20], ["sparkle", word(9, "I-comment") + 3, 0.3, 40],
];
const LOOP = 300; // ph-curious.wav = 10.0 s

export const Senyas: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? SY_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.6} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={SY_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/sy-${v.id}.wav`)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil(SY_TOTAL / LOOP) }).map((_, i) => (
      <Sequence key={`m${i}`} from={i * LOOP} durationInFrames={Math.min(LOOP, SY_TOTAL - i * LOOP)}>
        <Audio
          src={staticFile("audio/music/ph-curious.wav")}
          volume={(f) => 0.34 * T.duck(f + i * LOOP) * interpolate(f + i * LOOP, [0, 12, SY_TOTAL - 30, SY_TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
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
