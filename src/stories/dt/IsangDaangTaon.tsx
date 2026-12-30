import React from "react";
import { useCurrentFrame } from "remotion";
import { BIDA, lookOf } from "../../kit/Cast";
import { type Bed, cut, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { Blurred, Cam } from "../../kit/Overlays";
import { type Look, type Pose, STAND, Stick, walk, walkCycle, walkTo } from "../../kit/Stick";
import { Hearts, Pop } from "../../kit/Story";
import { C, FONT } from "../../kit/style";
import { buildTimeline, ease, HookTitle, ramp, type VoiceLine } from "../../kit/Trivia";
import { Bubong, Silungan, TB } from "../../sets/BalaSaTubo";
import { Banyo, Kwarto, MK } from "../../sets/MultongKamay";
import { KusinangTipid, NB, PlatoKanin, TapatNgBahay } from "../../sets/Nanay";
import { PG, Sangandaan, Tarangkahan } from "../../sets/Pagpag";
import { DaanGabi, Rider } from "../../sets/Sasakyan";
import { SilidAralan, SL } from "../../sets/SayLess";
import { Svg } from "../../sets/Sets";
import { Album, Alitaptap, Awditoryum, BahayPangarap, Bukang, Entablado, Kandela, Kaset, Lapida, Lungsod2126, Monumento, Orasan, PaderNgPangalan, Payong, Sementeryo, SG, Tali } from "../../sets/Siglo";
import voiceJson from "./voice.json";

/**
 * "Isang Daang Taon": the owner's reflection on being forgotten in a hundred years, and what that means for how to live
 * now. BIDA walks through it: the rooftop, the cemetery where his name wears off, Manila in 2126 where he is a
 * ghost nobody sees, the room at 2:47 AM, the stage and the seats, the mirror, the crossroads, then the people and
 * chances still within reach, ending back on the rooftop. Style: dark. Script: stories/isang-daang-taon/lines.tsv.
 * Music: a slow bed, up in every pause and lifted for the last part. Length 2:36 at the owner's request.
 * Scaffolded by scripts/new-episode.mjs: the wrapper, audio, HUD and captions come from <Episode>.
 */
const VOICE = voiceJson as VoiceLine[];
// Silent frames after each line. Long rests where a section ends (3, 13, 18, 20, 24) so the music can come up.
const GAPS = [20, 8, 30, 18, 18, 18, 18, 30, 14, 24, 8, 20, 40, 18, 22, 14, 30, 40, 22, 34, 22, 22, 22, 36, 24, 18, 30, 22, 30, 20, 72];
const YELLOW: string[][] = [
  ["pinakamalungkot", "pinakamahalagang"], // 01
  ["isang", "daang", "taon"], // 02
  ["wala", "nabuhay"], // 03
  ["2126", "iba"], // 04
  ["batang", "pangalan"], // 05
  ["bahay", "ibang", "pamilya"], // 06
  ["problemang", "halaga"], // 07
  ["husgahan", "nakaraan"], // 08
  ["mukha"], // 09
  ["boses"], // 10
  ["nagsikap"], // 11
  ["nabigo", "sakit"], // 12
  ["kwento", "mawawala"], // 13
  ["masakit"], // 14
  ["mapahanga", "mananatili"], // 15
  ["magkamali", "mapahiya", "magsimula"], // 16
  ["sapat", "iba"], // 17
  ["Sino", "buhay"], // 18
  ["mahal"], // 19
  ["kabataan", "paulit-ulit"], // 20
  ["magmahal"], // 21
  ["tawad", "gawin"], // 22
  ["pangarap", "subukan"], // 23
  ["araw", "huli"], // 24
  ["pumalakpak"], // 25
  ["nabuhay", "gusto"], // 26
  ["iba"], // 27
  ["sikat", "makabuluhan"], // 28
  ["paligsahan", "maaalala"], // 29
  ["minsan", "mahahawakan"], // 30
  ["mabuhay", "buhay"], // 31
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const DT_TOTAL = T.TOTAL;
const { st, word, wf } = T;

const FLOOR = SG.floor;
const NANAY = lookOf("NANAY");
const LOLA = lookOf("LOLA");
const BOYET = lookOf("BOYET");
const BATA = lookOf("BUNSO");
/** One-off people of 2126: muted teal and grey clothes, nobody from the registry. */
const FUTURE: Look[] = [
  { body: "#5f8a8a", glasses: true },
  { body: "#8a8f9a", shortHair: "#d8d8d0" },
  { body: "#3f5f6a", hood: "#2f4a54" },
  { body: "#9a7f8a", bun: true, hair: "#2a2026" },
];
const FUTURE_KID: Look = { body: "#6fb3a8", shortHair: "#2a1c14" };

const KNEEL: Pose = { ...STAND, legF: [-0.35, 1.22], legB: [-0.3, 1.18], lean: 0.1, armF: [0.3, 0.6], armB: [0.2, 0.6] };
const SIT_BENCH: Pose = { ...STAND, legF: [1.5, 1.45], legB: [1.4, 1.4], lean: 0.06, armF: [0.4, 0.6], armB: [0.3, 0.6] };
/** Head centre of a standing figure (lean 0). */
const headY = (floor: number, s = 1) => floor - 530 * s;
const fadeIn = (f: number, a: number, len = 10) => ease(ramp(f, a, a + len));
const fadeOut = (f: number, a: number, len = 10) => 1 - ease(ramp(f, a, a + len));

/** Rain over a whole frame. */
const Ulan: React.FC<{ o?: number; seed?: number }> = ({ o = 1, seed = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = ((i * 157 + seed * 31) % 1120) - 20;
        const y = ((frame * 38 + i * 211) % 2000) - 80;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 52} stroke="#a9c2e0" strokeWidth={2.5} opacity={0.32 * o} />;
      })}
    </g>
  );
};

/** Fog-written words on a mirror (hand font, pale). */
const Fog: React.FC<{ x: number; y: number; text: string; o: number; size?: number }> = ({ x, y, text, o, size = 46 }) =>
  o > 0 ? <text x={x} y={y} textAnchor="middle" fontFamily={FONT.hand} fontSize={size} fill="#eef4f6" opacity={0.85 * o} transform={`rotate(-4 ${x} ${y})`}>{text}</text> : null;

/** A sheet of paper (bill or letter), centred at 0,0. */
const Papel: React.FC<{ text?: string; w?: number; h?: number; red?: boolean }> = ({ text = "BAYARIN", w = 120, h = 150, red }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#ece4cc" stroke={C.ink} strokeWidth={4} />
    <text y={-h / 2 + 30} textAnchor="middle" fontFamily={FONT.title} fontSize={w / 5} fill={red ? C.alertRed : "#3a2a22"}>{text}</text>
    {[0, 1, 2, 3].map((k) => <line key={k} x1={-w / 2 + 14} y1={-h / 2 + 52 + k * 20} x2={w / 2 - 14} y2={-h / 2 + 52 + k * 20} stroke="#9a8f74" strokeWidth={4} />)}
  </g>
);

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start, so use word(n, "x") - f0) ----------
/** 01 Hook. The rooftop at night, the city below. BIDA looks out at it; on "pinakamalungkot" he turns his eyes to us,
 *  on "pinakamahalagang" his hand goes to his chest. Title in the top third. */
const Shot01: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const turn = fadeIn(frame, word(1, "pinakamalungkot") - f0, 12);
  const chest = fadeIn(frame, word(1, "pinakamahalagang") - f0 - 4, 12);
  const x = 470;
  const s = 1.12;
  return (
    <>
      <Cam dur={dur} from={1.02} to={1.1} origin="45% 66%">
        <Svg>
          <Bubong>
            <Stick x={x} floor={TB.floor} scale={s} facing={1} look={BIDA} lookAt={0.9 - 1.2 * turn} brows={0.3 + 0.35 * turn}
              pose={{ ...STAND, headTilt: -0.12 * (1 - turn) + 0.06 * chest, armB: [-0.1, 0.1] }}
              reach={chest > 0 ? { handF: [x + 30 + 10 * chest, TB.floor - 380 * s - 40 * chest] } : {}} />
          </Bubong>
        </Svg>
      </Cam>
      <HookTitle lines={["100 TAON", "MULA NGAYON"]} accent={["100"]} at={4} size={138} />
    </>
  );
};

/** 02 Insert: the hourglass on a table over the blurred rooftop. It flips on "Pagkalipas" and the sand runs; the HUD
 *  year starts counting from 2026 to 2126. */
const Shot02: React.FC<{ dur: number; f0: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const flip = ease(ramp(frame, 0, 14));
  return (
    <>
      <Blurred px={12} dim={0.45}>
        <Svg><Bubong /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.07} origin="50% 52%">
        <Svg bg="transparent">
          <Orasan tilt={180 - 180 * flip} sand={flip < 1 ? 0 : 0.05 + 0.4 * ramp(frame, 14, dur)} />
        </Svg>
      </Cam>
    </>
  );
};

/** 03 The cemetery at midnight, wide. BIDA stands on the path before a headstone with his name; from "wala" he fades
 *  out, and the name wears off the stone by "nabuhay". */
const Shot03: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wala = word(3, "wala") - f0;
  const nabuhay = word(3, "nabuhay") - f0;
  const gone = ease(ramp(frame, wala, nabuhay + 10));
  const erode = ease(ramp(frame, word(3, "makakaalam") - f0, nabuhay + 16));
  return (
    <Cam dur={dur} from={1.0} to={1.07} origin="55% 70%">
      <Svg>
        <Sementeryo
          front={
            <>
              <Lapida x={130} floor={1780} w={150} h={300} cross tone="#6c6a63" />
              <Lapida x={330} floor={1740} w={160} h={210} />
              <Lapida x={790} floor={1760} w={240} h={300} name="BIDA" erode={erode} />
              <Lapida x={1000} floor={1800} w={170} h={330} cross tone="#6c6a63" />
              <Kandela x={640} y={1760} s={1.2} />
            </>
          }
        >
          <g opacity={1 - 0.85 * gone}>
            <Stick x={560} floor={1640} facing={1} look={BIDA} lookAt={0.8} brows={0.2 + 0.4 * gone}
              pose={{ ...STAND, headTilt: 0.16, lean: 0.04, armF: [0.1, 0.1], armB: [-0.06, 0.1] }} />
          </g>
        </Sementeryo>
      </Svg>
    </Cam>
  );
};

/** 04 Manila, 2126. The hologram board comes up on "2126". BIDA stands faint in the middle of the walk looking up at
 *  it; from "iba" the people of 2126 walk through and past him without a look, and the sky pod glides over. */
const Shot04: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const yr = word(4, "2126") - f0;
  const iba = word(4, "iba") - f0;
  const holo = ease(ramp(frame, yr, yr + 12));
  const walker = (i: number, x0: number, dir: 1 | -1, speed: number, delay: number, s: number) => {
    const t = Math.max(0, frame - iba - delay);
    const d = t * speed;
    return (
      <Stick key={i} x={x0 + dir * d} floor={FLOOR + (s < 1 ? -30 : 0)} scale={s} facing={dir} look={FUTURE[i]} lookAt={0.7}
        pose={walk(d / walkCycle(1, s), 1)} />
    );
  };
  return (
    <Cam dur={dur} from={1.0} to={1.08} origin="50% 60%">
      <Svg>
        <Lungsod2126 holo={holo} podAt={iba - 40}>
          {walker(1, 1180, -1, 5.2, 10, 0.86)}
          <g opacity={0.38}>
            <Stick x={540} floor={FLOOR} facing={1} look={BIDA} lookAt={-0.2 + 0.4 * Math.sin(frame / 30)} brows={0.6}
              pose={{ ...STAND, headTilt: -0.16 * holo, armF: [0.12, 0.1], armB: [-0.1, 0.1] }} />
          </g>
          {walker(0, -120, 1, 6.5, 0, 1)}
          {walker(2, -200, 1, 5.6, 46, 0.95)}
          {walker(3, 1220, -1, 6, 70, 1)}
        </Lungsod2126>
      </Svg>
    </Cam>
  );
};

/** 05 Closer, at the memorial wall of names. A parent and a child of 2126 walk in on "batang"; the child stops and
 *  looks up at the wall on "hindi"; on "pangalan" the name BIDA glitches and goes out, and the child shrugs. */
const Shot05: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const batang = word(5, "batang") - f0;
  const hindi = word(5, "hindi") - f0;
  const pangalan = word(5, "pangalan") - f0;
  const total = 330;
  const d = total * ease(ramp(frame, batang - 20, hindi));
  const kid = walkTo(120, 1, d, total, { scale: 0.62 });
  const par = walkTo(40, 1, d, total, { scale: 1 });
  const up = fadeIn(frame, hindi, 10);
  const fade = ease(ramp(frame, pangalan, pangalan + 16));
  const glitch = frame >= pangalan && frame < pangalan + 16 ? 1 : 0;
  const shrug = fadeIn(frame, pangalan + 22, 8) * fadeOut(frame, pangalan + 40, 8);
  return (
    <Cam dur={dur} from={1.16} to={1.24} origin="62% 62%">
      <Svg>
        <Lungsod2126 holo={0.5} podAt={-400} wall={<PaderNgPangalan y={760} fade={fade} glitch={glitch} />}>
          <Stick x={par.x} floor={FLOOR} facing={1} look={FUTURE[0]} lookAt={0.6} pose={d < total - 2 ? par.pose : { ...STAND, armB: [-0.08, 0.05] }}
            reach={d >= total - 2 ? { handF: [kid.x - 40, FLOOR - 250] } : {}} />
          <Stick x={kid.x} floor={FLOOR} scale={0.62} facing={1} look={FUTURE_KID} lookAt={0.8 * up} brows={0.3 + 0.5 * up}
            pose={d < total - 2 ? kid.pose : { ...STAND, headTilt: -0.3 * up, armF: [0.2 + 0.9 * shrug, 1.4 * shrug], armB: [-0.1 - 0.9 * shrug, 1.4 * shrug] }} />
        </Lungsod2126>
      </Svg>
    </Cam>
  );
};

/** 06 The dream house. BIDA, faint, at the kerb looking at the gate plate that reads BAHAY NI BIDA; on "ibang" the
 *  plate flips to PAMILYA SANTOS and a family appears in the lit window; his head drops on "titira". */
const Shot06: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ibang = word(6, "ibang") - f0;
  const pamilya = word(6, "pamilya") - f0;
  const titira = word(6, "titira") - f0;
  const swap = ease(ramp(frame, ibang, ibang + 14));
  const fam = fadeIn(frame, pamilya, 12);
  const drop = fadeIn(frame, titira, 12);
  return (
    <Cam dur={dur} from={1.02} to={1.09} origin="55% 62%">
      <Svg>
        <BahayPangarap swap={swap}
          inside={
            <g opacity={fam}>
              <Stick x={130} floor={330} scale={0.42} facing={1} look={lookOf("TATAY")} lookAt={0.6} />
              <Stick x={230} floor={330} scale={0.36} facing={-1} look={lookOf("ATE")} lookAt={0.6} />
              <Stick x={300} floor={330} scale={0.26} facing={-1} look={BATA} lookAt={0.3} />
            </g>
          }
        >
          <g opacity={0.55}>
            <Stick x={300} floor={FLOOR} facing={1} look={BIDA} lookAt={0.7 - 0.5 * drop} brows={0.5 + 0.2 * swap}
              pose={{ ...STAND, headTilt: -0.18 * (1 - drop) + 0.22 * drop, lean: 0.04 * drop, armF: [0.1, 0.1], armB: [-0.1, 0.1] }} />
          </g>
        </BahayPangarap>
      </Svg>
    </Cam>
  );
};

/** 07 His room at 2:47 AM. BIDA sits on the edge of the bed, bills all around him, head down over his knees.
 *  On "wala" the bills lift and blow away to nothing; he raises his head on "halaga". */
const Shot07: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wala = word(7, "wala") - f0;
  const halaga = word(7, "halaga") - f0;
  const blow = ease(ramp(frame, wala, wala + 30));
  const up = fadeIn(frame, halaga, 14);
  const bills: [number, number, number, string, boolean][] = [
    [300, 1700, -14, "BAYARIN", true], [820, 1720, 10, "UTANG", true], [930, 1330, 6, "RENTA", false], [700, 1330, -8, "KURYENTE", false], [180, 1760, 20, "TUBIG", false],
  ];
  const hip: [number, number] = [540, MK.bed - 4];
  return (
    <Cam dur={dur} from={1.03} to={1.1} origin="50% 70%">
      <Svg>
        <Kwarto blanket={false} time="2:47">
          {bills.slice(2, 4).map(([x, y, r, t, red], i) => (
            <g key={i} transform={`translate(${x + 160 * blow},${y - 420 * blow}) rotate(${r + 90 * blow})`} opacity={1 - blow}><Papel text={t} red={red} w={130} h={100} /></g>
          ))}
        </Kwarto>
        <Stick x={hip[0]} floor={FLOOR} hip={hip} scale={1.25} facing={1} look={BIDA} lookAt={0.4 + 0.3 * up} brows={0.15 + 0.4 * up}
          pose={{ ...STAND, legF: [0.75, 0.75], legB: [0.6, 0.6], lean: 0.42 - 0.3 * up, headTilt: 0.32 - 0.42 * up }}
          reach={{ handF: [hip[0] + 112, hip[1] + 112], handB: [hip[0] + 92, hip[1] + 124] }} />
        {[bills[0], bills[1], bills[4]].map(([x, y, r, t, red], i) => (
          <g key={i} transform={`translate(${x + 200 * blow * (i % 2 ? 1 : -0.6)},${y - 520 * blow}) rotate(${r + 120 * blow})`} opacity={1 - blow}><Papel text={t} red={red} w={140} h={110} /></g>
        ))}
      </Svg>
    </Cam>
  );
};

/** 08 The seats, from the stage: rows of faces staring at us. The brows come down into frowns on "husgahan"; from
 *  "bahagi" they go, back rows first, until the hall is empty on "nakaraan". */
const Shot08: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const judge = ease(ramp(frame, word(8, "takot") - f0, word(8, "husgahan") - f0 + 6));
  const present = 1 - ease(ramp(frame, word(8, "bahagi") - f0, word(8, "nakaraan") - f0 + 10));
  return (
    <Cam dur={dur} from={1.12} to={1.2} origin="50% 62%">
      <Svg>
        <Awditoryum judge={judge} present={present} />
      </Svg>
    </Cam>
  );
};

/** 09 Close on an old headstone with an oval photo of BIDA, candles either side. From "makakakilala" the photo fades
 *  to a blank and the name goes with it; the moss climbs. */
const Shot09: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const erode = ease(ramp(frame, word(9, "makakakilala") - f0, word(9, "mukha") - f0 + 14));
  return (
    <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
      <Svg>
        <Sementeryo moonX={250} mist={0.9}
          front={
            <>
              <Lapida x={540} floor={1640} w={420} h={760} name="BIDA" photo erode={erode} />
              <Kandela x={250} y={1660} s={1.5} />
              <Kandela x={830} y={1670} s={1.3} lit={1} />
            </>
          }
        />
      </Svg>
    </Cam>
  );
};

/** 10 Insert: the old cassette player labelled BOSES KO over the blurred room. The reels turn and the waveform
 *  dances; on "boses" it starts to flatten, and by the end the reels stop. */
const Shot10: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const boses = word(10, "boses") - f0;
  const wave = 1 - ease(ramp(frame, boses, boses + 34));
  const play = 1 - ease(ramp(frame, boses + 30, boses + 44));
  return (
    <>
      <Blurred px={12} dim={0.4}>
        <Svg><Kwarto time="2:51" /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
        <Svg bg="transparent">
          <Kaset wave={wave} play={play} />
        </Svg>
      </Cam>
    </>
  );
};

/** 11 The road at 11:40 PM in the rain: BIDA on a delivery scooter, a box on the back, leaning into the weather. */
const Shot11: React.FC<{ dur: number; f0: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const x = 470;
  return (
    <Cam dur={dur} from={1.05} to={1.13} origin="45% 72%" shake={3}>
      <Svg>
        <DaanGabi scroll={frame * 22} />
        <g transform={`translate(${x - 160},${FLOOR - 330})`}>
          <rect x={0} y={0} width={120} height={110} rx={8} fill="#c8241c" stroke={C.ink} strokeWidth={5} />
          <rect x={0} y={34} width={120} height={20} fill="#ffc338" />
        </g>
        <Rider x={x} floor={FLOOR} facing={1} look={BIDA} color="#3d6f8f" spin={frame * 0.6} light={1} lookAt={0.9} brows={0.2} pose={{ lean: 0.32, headTilt: 0.12 }} />
        <Ulan o={1.2} seed={3} />
      </Svg>
    </Cam>
  );
};

/** 12 Close on BIDA over the blurred room, a letter in his hand: HINDI KA TANGGAP. On "nabigo" the letter crumples in
 *  his fist; on "sakit" his eyes close and his head drops, and a tear runs. */
const Shot12: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const nabigo = word(12, "nabigo") - f0;
  const sakit = word(12, "sakit") - f0;
  const crumple = ease(ramp(frame, nabigo, nabigo + 10));
  const drop = fadeIn(frame, sakit, 14);
  const tear = ramp(frame, sakit + 10, sakit + 50);
  const hx = 470;
  const hand: [number, number] = [hx + 280, 1300 - 20 * drop];
  return (
    <>
      <Blurred px={14} dim={0.4}>
        <Svg><Kwarto time="3:05" /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.07} origin="45% 50%">
        <Svg bg="transparent">
          <Stick x={hx} floor={2110} scale={2.1} hideLegs facing={1} look={BIDA} lookAt={0.7 - 0.6 * drop} brows={0.5 - 0.3 * drop}
            eyesClosed={frame >= sakit + 4}
            pose={{ ...STAND, lean: 0.03 + 0.06 * drop, headTilt: 0.06 + 0.2 * drop, armB: [-0.15, 0.3] }}
            reach={{ handF: hand }} />
          <g transform={`translate(${hand[0] + 20},${hand[1] - 110 + 70 * crumple}) scale(${1 - 0.72 * crumple}) rotate(${-6 + 40 * crumple})`}>
            {crumple < 0.6 ? (
              <g>
                <rect x={-110} y={-140} width={220} height={280} fill="#ece4cc" stroke={C.ink} strokeWidth={5} />
                <text y={-90} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={C.alertRed}>HINDI KA</text>
                <text y={-46} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={C.alertRed}>TANGGAP</text>
                {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-84} y1={-6 + k * 26} x2={84} y2={-6 + k * 26} stroke="#9a8f74" strokeWidth={5} />)}
              </g>
            ) : (
              <path d="M-90,-60 L-30,-110 L40,-90 L100,-30 L80,60 L10,110 L-70,80 L-110,10Z" fill="#ddd3b8" stroke={C.ink} strokeWidth={6} />
            )}
          </g>
          {tear > 0 && tear < 1 ? <path d={`M${hx + 70},${1010 + 150 * tear} q-9,16 0,22 q9,-6 0,-22Z`} fill="#9fd6ff" stroke={C.ink} strokeWidth={2.5} opacity={1 - tear * 0.5} /> : null}
        </Svg>
      </Cam>
    </>
  );
};

/** 13 Insert: the family album open on the kitchen table. The snapshots fade to blank one by one on "pati",
 *  "kwento", "tungkol" and "mawawala". */
const Shot13: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const at = [word(13, "pati"), word(13, "kwento"), word(13, "tungkol"), word(13, "mawawala")].map((a) => a - f0);
  return (
    <>
      <Blurred px={12} dim={0.4}>
        <Svg><KusinangTipid day={12} time="night" pot={false} /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 50%">
        <Svg bg="transparent">
          <g transform="translate(0,-70)">
            <Album fade={at.map((a) => ease(ramp(frame, a, a + 18)))} />
          </g>
        </Svg>
      </Cam>
    </>
  );
};

/** 14 Close on BIDA at the crossroads (blurred behind him), talking to us: brows up on "alam", then a slow blink and
 *  a small head tilt on "masakit". */
const Shot14: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const alam = fadeIn(frame, word(14, "alam") - f0, 8);
  const masakit = word(14, "masakit") - f0;
  const tilt = fadeIn(frame, masakit, 10);
  return (
    <>
      <Blurred px={14} dim={0.45}>
        <Svg><Sangandaan /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 52%">
        <Svg bg="transparent">
          <Stick x={540} floor={2110} scale={2.2} hideLegs facing={1} look={BIDA} lookAt={0} brows={0.3 + 0.5 * alam - 0.45 * tilt}
            eyesClosed={frame >= masakit + 8 && frame < masakit + 18}
            pose={{ ...STAND, headTilt: 0.1 * tilt, armF: [0.3 + 0.6 * alam * (1 - tilt), 1.2 * alam * (1 - tilt)], armB: [-0.15, 0.2] }} />
        </Svg>
      </Cam>
    </>
  );
};

/** 15 The stage from the seats. BIDA in the spotlight working hard for applause: bows, then a big "ta-da" on
 *  "mapahanga". From "hindi" the audience gets up and goes; his arms come down slowly as the seats empty. */
const Shot15: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tada = word(15, "mapahanga") - f0;
  const hindi = word(15, "hindi") - f0;
  const up = fadeIn(frame, tada - 4, 8) * (1 - 0.8 * ease(ramp(frame, hindi + 10, hindi + 50)));
  const bow = frame < tada - 4 ? 0.5 + 0.5 * Math.sin(frame / 9) : 0;
  const crowd = 1 - ease(ramp(frame, hindi, hindi + 44));
  const hop = frame >= tada - 4 && frame < tada + 10 ? Math.sin(((frame - tada + 4) / 14) * Math.PI) * 30 : 0;
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="50% 60%">
      <Svg>
        <Entablado crowd={crowd} spot={1 - 0.3 * (1 - crowd)}>
          <Stick x={540} floor={SG.stage - hop} facing={1} look={BIDA} lookAt={0} brows={0.6 * up + 0.2 - 0.3 * (1 - crowd)}
            pose={{ ...STAND, lean: 0.5 * bow, headTilt: 0.2 * bow - 0.1 * up, armF: [0.08 + 2.5 * up, 0.15 + 0.2 * bow], armB: [-0.08 - 2.5 * up, 0.15 + 0.2 * bow] }} />
        </Entablado>
      </Svg>
    </Cam>
  );
};

/** 16 The bathroom mirror. BIDA faces his reflection; on each "Takot" a word writes itself on the fogged glass:
 *  MAGKAMALI, MAPAHIYA, MAGSIMULA ULIT, and he flinches back a little each time. */
const Shot16: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const at = [wf(16, 1), wf(16, 3), wf(16, 5)].map((a) => a - f0);
  const fl = at.reduce((s, a) => s + Math.max(0, 1 - Math.abs(frame - a - 4) / 8), 0);
  const m = MK.mirror;
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="55% 55%">
      <Svg>
        <Banyo
          inMirror={
            <>
              <Stick x={m.x + 250} floor={1530} scale={0.94} facing={-1} look={BIDA} lookAt={0.8} brows={0.3 + 0.3 * fl} pose={{ ...STAND, lean: -0.05 * fl, armF: [0.1, 0.1] }} />
              <rect x={m.x} y={m.y} width={m.w} height={m.h} fill="#dfe8ea" opacity={0.28} />
              <Fog x={m.x + m.w / 2} y={m.y + 100} text="MAGKAMALI" o={fadeIn(frame, at[0], 10)} />
              <Fog x={m.x + m.w / 2} y={m.y + 190} text="MAPAHIYA" o={fadeIn(frame, at[1], 10)} />
              <Fog x={m.x + m.w / 2} y={m.y + 280} text="MAGSIMULA" o={fadeIn(frame, at[2], 10)} />
              <Fog x={m.x + m.w / 2} y={m.y + 340} text="ULIT" o={fadeIn(frame, at[2] + 8, 10)} />
            </>
          }
        >
          <Stick x={330} floor={FLOOR} facing={1} look={BIDA} lookAt={0.8} brows={0.3 + 0.3 * fl} pose={{ ...STAND, lean: -0.06 * fl, headTilt: -0.04, armF: [0.2, 0.3], armB: [-0.06, 0.1] }} />
        </Banyo>
      </Svg>
    </Cam>
  );
};

/** 17 Close on the mirror: BIDA's reflection, and around him in the glass pairs of eyes open in the dark on
 *  "paningin", all frowning at him. SAPAT? is written in the fog on "sapat". */
const Shot17: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const sapat = word(17, "sapat") - f0;
  const eyesAt = word(17, "paningin") - f0;
  const m = MK.mirror;
  const z = 1.75;
  const eyes: [number, number][] = [[m.x + 60, m.y + 120], [m.x + 340, m.y + 90], [m.x + 50, m.y + 330], [m.x + 350, m.y + 300], [m.x + 90, m.y + 440], [m.x + 320, m.y + 450]];
  return (
    <Cam dur={dur} from={1.0} to={1.06} origin="50% 48%">
      <Svg>
        <g transform={`translate(${540 - (m.x + m.w / 2) * z},${880 - (m.y + m.h / 2) * z}) scale(${z})`}>
          <Banyo
            inMirror={
              <>
                <rect x={m.x} y={m.y} width={m.w} height={m.h} fill="#1a1e22" opacity={0.6 * fadeIn(frame, eyesAt - 10, 20)} />
                <Stick x={m.x + m.w / 2} floor={1560} scale={1.0} facing={-1} look={BIDA} lookAt={0.2 + 0.4 * Math.sin(frame / 9)} brows={0.7}
                  pose={{ ...STAND, headTilt: 0.12, armF: [0.1, 0.1] }} />
                {eyes.map(([x, y], i) => {
                  const o = fadeIn(frame, eyesAt + i * 3, 8);
                  return o > 0 ? (
                    <g key={i} opacity={o}>
                      {[-1, 1].map((s) => (
                        <g key={s}>
                          <ellipse cx={x + s * 18} cy={y} rx={13} ry={9 * o} fill="#f2eedd" />
                          <circle cx={x + s * 18 + (m.x + m.w / 2 - x) * 0.02} cy={y} r={5} fill={C.ink} />
                          <line x1={x + s * 30} y1={y - 18} x2={x + s * 8} y2={y - 11} stroke="#f2eedd" strokeWidth={4} strokeLinecap="round" />
                        </g>
                      ))}
                    </g>
                  ) : null;
                })}
                <Fog x={m.x + m.w / 2} y={m.y + 70} text="SAPAT?" o={fadeIn(frame, sapat, 10)} size={58} />
              </>
            }
          />
        </g>
      </Svg>
    </Cam>
  );
};

/** 18 The crossroads, wide. BIDA stops at the signpost; on "Sino" the boards spin; on "buhay" he turns his eyes to us
 *  with a hand open: the question is for you. */
const Shot18: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const sino = word(18, "Sino") - f0;
  const buhay = word(18, "buhay") - f0;
  const spin = ease(ramp(frame, sino, word(18, "pinaglalaanan") - f0 + 20)) * 2;
  const ask = fadeIn(frame, buhay - 6, 12);
  const w = walkTo(80, 1, Math.min(250, frame * 5), 250);
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="45% 62%">
      <Svg>
        <Sangandaan spin={spin}>
          <Stick x={w.x} floor={PG.floor} facing={1} look={BIDA} lookAt={0.7 - 0.7 * ask} brows={0.35 + 0.4 * ask + 0.2 * (spin > 0 && spin < 2 ? 1 : 0)}
            pose={frame * 5 < 250 ? w.pose : { ...STAND, headTilt: -0.14 * (1 - ask), armF: [0.2 + 1.0 * ask, 0.4 + 0.5 * ask], armB: [-0.08, 0.1] }} />
        </Sangandaan>
      </Svg>
    </Cam>
  );
};

/** 19 Dinner: Lola, Nanay and BIDA behind the table. Lola looks over at BIDA on "mahal"; as the line ends she fades
 *  out, her plate still there, and BIDA turns to the empty seat. */
const Shot19: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const mahal = word(19, "mahal") - f0;
  const end = VOICE[18].frames;
  const look = fadeIn(frame, mahal - 4, 10);
  const gone = ease(ramp(frame, end - 4, end + 22));
  const turn = fadeIn(frame, end + 8, 10);
  const seat = (x: number) => ({ hip: [x, NB.seatHip] as [number, number], hideLegs: true });
  const [x0, x1, x2] = NB.seats;
  return (
    <Cam dur={dur} from={1.04} to={1.11} origin="70% 64%">
      <Svg>
        <KusinangTipid day={12} time="night" pot={false}
          behind={
            <>
              <g opacity={1 - gone}>
                <Stick x={x0} floor={FLOOR} {...seat(x0)} scale={0.84} facing={1} look={LOLA} lookAt={0.2 + 0.7 * look} brows={0.3 + 0.4 * look} pose={{ ...STAND, headTilt: 0.06 - 0.1 * look, armF: [0.6, 0.8] }} />
              </g>
              <Stick x={x1} floor={FLOOR} {...seat(x1)} scale={0.86} facing={-1} look={NANAY} lookAt={0.6} brows={0.3} pose={{ ...STAND, armF: [0.6, 0.9] }} />
              <Stick x={x2} floor={FLOOR} {...seat(x2)} scale={0.88} facing={-1} look={BIDA} lookAt={0.3 + 0.6 * turn} brows={0.35 + 0.45 * turn} pose={{ ...STAND, headTilt: -0.06 * turn, armF: [0.6, 0.9] }} />
            </>
          }
          table={
            <>
              {[x0, x1, x2].map((x, i) => (
                <g key={i} transform={`translate(${x + 10},${NB.table.top + 8})`}><PlatoKanin kanin={1} rx={66} /></g>
              ))}
            </>
          }
        />
      </Svg>
    </Cam>
  );
};

/** 20 Insert: the hourglass again, nearly run out, over the blurred kitchen; beside it a tear-off calendar. On
 *  "paulit-ulit" the calendar pages start flipping fast. */
const Shot20: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const flipAt = word(20, "araw") - f0;
  const pages = frame < flipAt ? 0 : Math.floor((frame - flipAt) / 3);
  const day = ((12 + pages) % 31) + 1;
  const pageLift = frame < flipAt ? 0 : ((frame - flipAt) % 3) / 3;
  return (
    <>
      <Blurred px={12} dim={0.4}>
        <Svg><Kwarto time="4:10" /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.07} origin="45% 55%">
        <Svg bg="transparent">
          <g transform="translate(150,0)">
            <Orasan sand={0.78 + 0.2 * ramp(frame, 0, dur)} />
          </g>
          <g transform="translate(200,1150)">
            <rect x={-110} y={0} width={220} height={250} rx={8} fill="#ece4cc" stroke={C.ink} strokeWidth={5} />
            <rect x={-110} y={0} width={220} height={60} fill={C.alertRed} stroke={C.ink} strokeWidth={5} />
            <text x={0} y={42} textAnchor="middle" fontFamily={FONT.title} fontSize={36} fill="#fffbe8">DISYEMBRE</text>
            <text x={0} y={205} textAnchor="middle" fontFamily={FONT.title} fontSize={130} fill="#2a1e10">{day}</text>
            {pageLift > 0 ? <path d={`M-110,60 L110,60 L${110 - 60 * pageLift},${250 - 220 * pageLift} L${-110 + 30 * pageLift},${250 - 230 * pageLift}Z`} fill="#f6f0dc" stroke={C.ink} strokeWidth={4} /> : null}
          </g>
        </Svg>
      </Cam>
    </>
  );
};

/** 21 Outside the small house. Nanay is at the door; BIDA walks in from the right and on the second "magmahal" wraps
 *  her in a hug. */
const Shot21: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const hugAt = wf(21, 7) - f0;
  const total = 360;
  const d = total * ease(ramp(frame, 0, hugAt - 6));
  const w = walkTo(800, -1, d, total);
  const hug = fadeIn(frame, hugAt - 6, 10);
  const nx = 340;
  return (
    <Cam dur={dur} from={1.04} to={1.12} origin="40% 66%">
      <Svg>
        <TapatNgBahay fireworks={0} parol={false}>
          <Stick x={nx} floor={FLOOR} facing={1} look={NANAY} lookAt={0.7} brows={0.3 + 0.5 * hug} eyesClosed={hug > 0.9}
            pose={{ ...STAND, headTilt: 0.12 * hug }} reach={hug > 0 ? { handF: [nx + 70, FLOOR - 400], handB: [nx + 110, FLOOR - 360] } : {}} />
          <Stick x={w.x} floor={FLOOR} facing={-1} look={BIDA} lookAt={0.7} brows={0.4 + 0.3 * hug} eyesClosed={hug > 0.9}
            pose={d < total - 2 ? w.pose : { ...STAND, headTilt: 0.14 * hug, lean: 0.06 * hug }}
            reach={hug > 0 ? { handF: [nx + 20, FLOOR - 380], handB: [nx - 20, FLOOR - 420] } : {}} />
          {hug > 0.9 ? <Hearts x={nx + 60} y={FLOOR - 640} at={hugAt + 6} n={3} spread={120} seed="dt21" /> : null}
        </TapatNgBahay>
      </Svg>
    </Cam>
  );
};

/** 22 At the gate: Boyet stands with his back turned, arms folded. BIDA comes up and holds out his hand on "tawad";
 *  on "gawin" Boyet turns round and takes it. */
const Shot22: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tawad = word(22, "tawad") - f0;
  const gawin = word(22, "gawin") - f0;
  const total = 300;
  const d = total * ease(ramp(frame, 0, tawad - 8));
  const w = walkTo(150, 1, d, total);
  const offer = fadeIn(frame, tawad - 6, 10);
  const turned = frame >= gawin;
  const shake = turned ? fadeIn(frame, gawin + 2, 8) : 0;
  const bob = shake * Math.sin((frame - gawin) / 3) * 10;
  const bx = 720;
  const meet: [number, number] = [(w.x + bx) / 2 + 10, FLOOR - 330 + bob];
  return (
    <Cam dur={dur} from={1.03} to={1.1} origin="52% 64%">
      <Svg>
        <Tarangkahan>
          <Stick x={bx} floor={FLOOR} facing={turned ? -1 : 1} look={BOYET} lookAt={turned ? 0.7 : 0.4} brows={turned ? 0.6 : 0.1}
            pose={turned ? { ...STAND, headTilt: -0.04 } : { ...STAND, headTilt: 0.14, armF: [1.2, 1.9], armB: [1.1, 2.0] }}
            reach={shake > 0 ? { handF: meet } : {}} />
          <Stick x={w.x} floor={FLOOR} facing={1} look={BIDA} lookAt={0.8} brows={0.5 + 0.2 * shake}
            pose={d < total - 2 ? w.pose : { ...STAND, lean: 0.05 * offer, headTilt: 0.06 * (1 - shake) }}
            reach={offer > 0 ? { handF: shake > 0 ? meet : [w.x + 120 + 60 * offer, FLOOR - 330] } : {}} />
        </Tarangkahan>
      </Svg>
    </Cam>
  );
};

/** 23 BIDA's desk at midnight. On "pangarap" a note pinned on the wall pops: MAKATAPOS NG KOLEHIYO. On "subukan" the
 *  lamp comes up, he opens the notebook and starts writing. */
const Shot23: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const pangarap = word(23, "pangarap") - f0;
  const subukan = word(23, "subukan") - f0;
  const go = fadeIn(frame, subukan - 4, 10);
  const write = frame >= subukan ? Math.sin((frame - subukan) / 2.5) * 12 : 0;
  const S = SL.study;
  const bx = 560;
  return (
    <Cam dur={dur} from={1.04} to={1.12} origin="50% 62%">
      <Svg>
        <SilidAralan lamp={0.55 + 0.45 * go}>
          <Stick x={bx} floor={FLOOR} hip={[bx, S.top + 80]} hideLegs facing={1} look={BIDA} lookAt={0.6 - 0.5 * fadeIn(frame, pangarap, 8) * (1 - go) + 0.3 * go} brows={0.3 + 0.4 * go}
            pose={{ ...STAND, lean: 0.06 + 0.16 * go, headTilt: -0.2 * fadeIn(frame, pangarap, 8) * (1 - go) + 0.2 * go }}
            reach={{ handF: [bx + 150 + write, S.top - 10], handB: [bx + 40, S.top - 6] }} />
        </SilidAralan>
        {/* the notebook on the desk */}
        <g transform={`translate(${bx + 160},${S.top - 4})`}>
          <path d={`M-90,0 L90,0 L110,-26 L-70,-26Z`} fill="#ece4cc" stroke={C.ink} strokeWidth={4} opacity={0.4 + 0.6 * go} />
          {go > 0 ? [0, 1].map((k) => <line key={k} x1={-60} y1={-8 - k * 9} x2={-60 + 120 * Math.min(1, Math.max(0, (frame - subukan - k * 12) / 24))} y2={-8 - k * 9} stroke="#2a4f8a" strokeWidth={3} />) : null}
        </g>
        <Pop at={pangarap} x={380} y={720}>
          <g transform="rotate(-4)">
            <rect x={-150} y={-90} width={300} height={180} fill="#f6efd2" stroke={C.ink} strokeWidth={5} />
            <circle cx={0} cy={-78} r={10} fill={C.alertRed} stroke={C.ink} strokeWidth={3} />
            <text y={-20} textAnchor="middle" fontFamily={FONT.hand} fontSize={34} fill="#3a2a22">MAKATAPOS</text>
            <text y={30} textAnchor="middle" fontFamily={FONT.hand} fontSize={34} fill="#3a2a22">NG KOLEHIYO</text>
            <path d="M-80,58 L80,58" stroke={C.capYellow} strokeWidth={6} />
          </g>
        </Pop>
      </Svg>
    </Cam>
  );
};

/** 24 The hill at first light. BIDA walks up toward the rising sun; he stops on "huwag" and looks back at us on
 *  "huli". */
const Shot24: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const huwag = word(24, "huwag") - f0;
  const huli = word(24, "huli") - f0;
  const total = 300;
  const d = total * ease(ramp(frame, 0, huwag));
  const w = walkTo(110, 1, d, total);
  const back = fadeIn(frame, huli, 12);
  const hillY = (x: number) => SG.hill - 52 + (x - 110) * -0.03;
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="40% 62%">
      <Svg>
        <Bukang sun={0.2 + 0.6 * ramp(frame, 0, dur)}>
          <Stick x={w.x} floor={hillY(w.x)} facing={1} look={BIDA} lookAt={0.8 - 1.4 * back} brows={0.4 + 0.3 * back}
            pose={d < total - 2 ? w.pose : { ...STAND, headTilt: -0.12 * (1 - back), armB: [-0.1, 0.1] }} />
        </Bukang>
      </Svg>
    </Cam>
  );
};

/** 25 The seats from the stage, wide: a full house clapping. From "hindi" the people go, row by row from the back,
 *  until only a few are left clapping on "pumalakpak". */
const Shot25: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const present = 1 - 0.86 * ease(ramp(frame, word(25, "hindi") - f0, word(25, "pumalakpak") - f0));
  return (
    <Cam dur={dur} from={1.0} to={1.05} origin="50% 55%">
      <Svg>
        <Awditoryum clap={1} present={present} />
      </Svg>
    </Cam>
  );
};

/** 26 The mirror, nearer. The words are still in the fog; on "mahalaga" BIDA wipes them away with one pass of his hand,
 *  and on "gusto" he and his reflection lift their brows and nod. */
const Shot26: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wipeAt = word(26, "mahalaga") - f0;
  const wipe = ease(ramp(frame, wipeAt, wipeAt + 22));
  const gusto = fadeIn(frame, word(26, "gusto") - f0, 10);
  const nod = gusto * Math.max(0, Math.sin((frame - (word(26, "gusto") - f0)) / 5)) * 0.08;
  const m = MK.mirror;
  const handX = m.x + 40 + 340 * wipe;
  const wiping = frame >= wipeAt - 4 && frame < wipeAt + 28;
  return (
    <Cam dur={dur} from={1.2} to={1.27} origin="60% 50%">
      <Svg>
        <Banyo
          inMirror={
            <>
              <Stick x={m.x + 250} floor={1530} scale={0.94} facing={-1} look={BIDA} lookAt={0.8} brows={0.3 + 0.5 * gusto} pose={{ ...STAND, headTilt: nod, armF: [0.1, 0.1] }} />
              <rect x={m.x + m.w * wipe} y={m.y} width={m.w * (1 - wipe)} height={m.h} fill="#dfe8ea" opacity={0.28} />
              <g opacity={1 - wipe}>
                <Fog x={m.x + m.w / 2} y={m.y + 100} text="MAGKAMALI" o={1} />
                <Fog x={m.x + m.w / 2} y={m.y + 190} text="MAPAHIYA" o={1} />
                <Fog x={m.x + m.w / 2} y={m.y + 280} text="MAGSIMULA" o={1} />
                <Fog x={m.x + m.w / 2} y={m.y + 340} text="ULIT" o={1} />
              </g>
            </>
          }
        >
          <Stick x={380} floor={FLOOR} facing={1} look={BIDA} lookAt={0.8} brows={0.3 + 0.5 * gusto}
            pose={{ ...STAND, headTilt: nod, armB: [-0.06, 0.1] }}
            reach={wiping ? { handF: [handX, m.y + 200 + 40 * Math.sin(wipe * Math.PI)] } : {}} />
        </Banyo>
      </Svg>
    </Cam>
  );
};

/** 27 The stage again: BIDA hangs from marionette strings. The strings and the control bar come in on "ginugol"; the
 *  bar jerks and his arms and head jerk with it; on "iba" the bar yanks once hard. */
const Shot27: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ginugol = word(27, "ginugol") - f0;
  const iba = word(27, "iba") - f0;
  const o = fadeIn(frame, ginugol - 4, 12);
  const jerk = o * (Math.sin(frame / 6) > 0.3 ? 1 : 0) * 18 + (frame >= iba && frame < iba + 10 ? -50 : 0);
  const a = 0.6 + 1.2 * o * (0.5 + 0.5 * Math.sin(frame / 6));
  const b = 0.6 + 1.2 * o * (0.5 - 0.5 * Math.sin(frame / 6));
  const x = 540;
  const handF: [number, number] = [x + 150, SG.stage - 540 - 90 * (a - 0.6) - jerk * 0.6];
  const handB: [number, number] = [x - 150, SG.stage - 540 - 90 * (b - 0.6) - jerk * 0.6];
  return (
    <Cam dur={dur} from={1.04} to={1.12} origin="50% 52%">
      <Svg>
        <Entablado above={<Tali x={x} y={330} o={o} jerk={jerk} to={[handB, [x, headY(SG.stage) - 60], handF]} />}>
          <Stick x={x} floor={SG.stage} facing={1} look={BIDA} lookAt={0} brows={0.2} eyesClosed={frame >= iba && frame < iba + 6}
            pose={{ ...STAND, headTilt: o * 0.14 * Math.sin(frame / 6), lean: 0.02 }}
            reach={o > 0.05 ? { handF, handB } : {}} />
        </Entablado>
      </Svg>
    </Cam>
  );
};

/** 28 The waiting shed in the rain: a child sits shivering on the bench. BIDA comes in with his umbrella and on
 *  "makabuluhan" holds it over the child; the child looks up. */
const Shot28: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const sikat = word(28, "sikat") - f0;
  const mak = word(28, "makabuluhan") - f0;
  const total = 330;
  const d = total * ease(ramp(frame, sikat - 30, mak - 6));
  const w = walkTo(1000, -1, d, total);
  const give = fadeIn(frame, mak - 4, 12);
  const shiver = (1 - give) * Math.sin(frame * 1.7) * 3;
  const kx = 360;
  return (
    <Cam dur={dur} from={1.03} to={1.1} origin="50% 64%">
      <Svg>
        <Silungan>
          <Stick x={kx + shiver} floor={FLOOR} hip={[kx + shiver, 1450]} scale={0.7} facing={1} look={BATA} lookAt={0.3 + 0.6 * give} brows={0.5 + 0.4 * give}
            pose={{ ...SIT_BENCH, headTilt: 0.18 * (1 - give) - 0.2 * give, armF: [1.0, 1.9], armB: [0.9, 2.0] }} />
          <Stick x={w.x} floor={FLOOR} facing={-1} look={BIDA} lookAt={0.8} brows={0.4}
            pose={d < total - 2 ? { ...w.pose, armF: [0.9, 0.6] } : { ...STAND, lean: 0.08 * give, armB: [-0.06, 0.1] }}
            reach={{ handF: [w.x - 100 - 90 * give, FLOOR - 420 + 20 * give] }}
            holdF={<Payong tilt={-16 * give} />} />
        </Silungan>
        <Ulan o={1} seed={7} />
      </Svg>
    </Cam>
  );
};

/** 29 The cemetery, another corner: a tall mausoleum gone green with moss, nobody near it; at its feet a small plain
 *  grave full of flowers where BIDA kneels and lights candles one by one, the last on "maaalala". */
const Shot29: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const at = [word(29, "paligsahan"), word(29, "pinakamatagal"), word(29, "maaalala")].map((a) => a - f0);
  const kneel = fadeIn(frame, 0, 20);
  const reachT = Math.min(2, at.filter((a) => frame >= a - 6).length - 1);
  const candleX = [690, 760, 830];
  return (
    <Cam dur={dur} from={1.04} to={1.1} origin="60% 66%">
      <Svg>
        <Sementeryo moonX={180}
          front={
            <>
              <Monumento x={250} floor={1680} moss={0.8} />
              <Lapida x={760} floor={1700} w={200} h={250} name="LOLA" />
              {[680, 720, 800, 840].map((x, i) => (
                <g key={i}>
                  <line x1={x} y1={1700} x2={x + (i - 1.5) * 8} y2={1620} stroke="#3e5a30" strokeWidth={5} />
                  <circle cx={x + (i - 1.5) * 8} cy={1612} r={16} fill={["#e9e2c8", "#ffc338", "#e9a2b0", "#e9e2c8"][i]} stroke={C.ink} strokeWidth={3} />
                </g>
              ))}
              {candleX.map((x, i) => <Kandela key={i} x={x} y={1740} s={0.9} lit={fadeIn(frame, at[i], 6)} />)}
            </>
          }
        >
          <Stick x={600} floor={1640} facing={1} look={BIDA} lookAt={0.8} brows={0.35}
            pose={{ ...KNEEL, lean: 0.1 + 0.2 * kneel, headTilt: 0.14 }}
            reach={reachT >= 0 ? { handF: [candleX[reachT] - 10, 1690] } : {}} />
        </Sementeryo>
      </Svg>
    </Cam>
  );
};

/** 30 Insert: two cupped hands over the blurred dawn hill, holding a firefly. It glows on "minsan"; on "mahahawakan"
 *  the hands open and it rises out of them. */
const Shot30: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const hold = word(30, "mahahawakan") - f0;
  const open = fadeIn(frame, hold, 16);
  const rise = ease(ramp(frame, hold + 8, dur + 20));
  return (
    <>
      <Blurred px={12} dim={0.45}>
        <Svg><Bukang sun={0.75} /></Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 60%">
        <Svg bg="transparent">
          <Alitaptap open={open} rise={rise} />
        </Svg>
      </Cam>
    </>
  );
};

/** 31 Ending, back on the rooftop: BIDA centred, fireflies around him. He looks out at the city, then turns his eyes
 *  to us on "habang" and opens his arms a little. The takeaway sits above him like a poster. */
const Shot31: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const habang = word(31, "habang") - f0;
  const turn = fadeIn(frame, habang - 6, 12);
  const open = fadeIn(frame, wf(31, 6) - f0, 14);
  const s = 1.12;
  return (
    <>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 66%">
        <Svg>
          <Bubong>
            <Stick x={540} floor={TB.floor} scale={s} facing={1} look={BIDA} lookAt={0.9 - 0.9 * turn} brows={0.35 + 0.35 * turn}
              pose={{ ...STAND, headTilt: -0.1 * (1 - turn), armF: [0.1 + 0.5 * open, 0.2], armB: [-0.1 + 0.5 * open, 0.2] }} />
            {Array.from({ length: 9 }).map((_, i) => {
              const x = 140 + ((i * 113 + frame * (0.4 + (i % 3) * 0.2)) % 820);
              const y = 1000 + Math.sin(frame / 20 + i * 2) * 120 + (i % 4) * 90;
              const g = 0.6 + 0.4 * Math.sin(frame / 7 + i);
              return (
                <g key={i} opacity={fadeIn(frame, i * 6, 20)}>
                  <circle cx={x} cy={y} r={60} fill="url(#sgFly)" opacity={g} />
                  <circle cx={x} cy={y} r={5} fill="#f4ffb0" />
                </g>
              );
            })}
          </Bubong>
        </Svg>
      </Cam>
      <HookTitle lines={["HABANG", "BUHAY KA PA"]} accent={["BUHAY"]} at={habang} size={132} top={260} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "BUBUNGAN · NGAYONG GABI", render: (d, f0) => <Shot01 dur={d} f0={f0} /> },
  { at: st(2), place: "ANG ORASAN · INSERT", render: (d, f0) => <Shot02 dur={d} f0={f0} /> },
  { at: st(3), place: "SEMENTERYO · HATINGGABI", render: (d, f0) => <Shot03 dur={d} f0={f0} /> },
  { at: st(4), place: "MAYNILA · TAONG 2126", render: (d, f0) => <Shot04 dur={d} f0={f0} /> },
  { at: st(5), place: "MAYNILA · PADER NG MGA PANGALAN", render: (d, f0) => <Shot05 dur={d} f0={f0} /> },
  { at: st(6), place: "ANG BAHAY NA PANGARAP", render: (d, f0) => <Shot06 dur={d} f0={f0} /> },
  { at: st(7), place: "KWARTO · 2:47 AM", render: (d, f0) => <Shot07 dur={d} f0={f0} /> },
  { at: st(8), place: "ANG MGA NANONOOD", render: (d, f0) => <Shot08 dur={d} f0={f0} /> },
  { at: st(9), place: "SEMENTERYO · ANG LAPIDA", render: (d, f0) => <Shot09 dur={d} f0={f0} /> },
  { at: st(10), place: "ANG BOSES MO · INSERT", render: (d, f0) => <Shot10 dur={d} f0={f0} /> },
  { at: st(11), place: "DAAN · 11:40 PM · UMUULAN", render: (d, f0) => <Shot11 dur={d} f0={f0} /> },
  { at: st(12), place: "KWARTO · CLOSE-UP", render: (d, f0) => <Shot12 dur={d} f0={f0} /> },
  { at: st(13), place: "ANG ALBUM · INSERT", render: (d, f0) => <Shot13 dur={d} f0={f0} /> },
  { at: st(14), place: "SANGANDAAN · GABI", render: (d, f0) => <Shot14 dur={d} f0={f0} /> },
  { at: st(15), place: "ENTABLADO · ANG PALABAS", render: (d, f0) => <Shot15 dur={d} f0={f0} /> },
  { at: st(16), place: "BANYO · SA SALAMIN", render: (d, f0) => <Shot16 dur={d} f0={f0} /> },
  { at: st(17), place: "SALAMIN · CLOSE-UP", render: (d, f0) => <Shot17 dur={d} f0={f0} /> },
  { at: st(18), place: "SANGANDAAN · SAAN KA PUPUNTA", render: (d, f0) => <Shot18 dur={d} f0={f0} /> },
  { at: st(19), place: "HAPAG · HAPUNAN", render: (d, f0) => <Shot19 dur={d} f0={f0} /> },
  { at: st(20), place: "ANG ORASAN · PAUBOS NA", render: (d, f0) => <Shot20 dur={d} f0={f0} /> },
  { at: st(21), place: "TAPAT NG BAHAY · SI NANAY", render: (d, f0) => <Shot21 dur={d} f0={f0} /> },
  { at: st(22), place: "SA GATE · SI BOYET", render: (d, f0) => <Shot22 dur={d} f0={f0} /> },
  { at: st(23), place: "MESA · HATINGGABI", render: (d, f0) => <Shot23 dur={d} f0={f0} /> },
  { at: st(24), place: "BUKANG-LIWAYWAY", render: (d, f0) => <Shot24 dur={d} f0={f0} /> },
  { at: st(25), place: "AWDITORYUM · PALAKPAKAN", render: (d, f0) => <Shot25 dur={d} f0={f0} /> },
  { at: st(26), place: "SALAMIN · IKAW LANG", render: (d, f0) => <Shot26 dur={d} f0={f0} /> },
  { at: st(27), place: "ENTABLADO · ANG MGA TALI", render: (d, f0) => <Shot27 dur={d} f0={f0} /> },
  { at: st(28), place: "SAKAYAN · UMUULAN", render: (d, f0) => <Shot28 dur={d} f0={f0} /> },
  { at: st(29), place: "SEMENTERYO · MGA BULAKLAK", render: (d, f0) => <Shot29 dur={d} f0={f0} /> },
  { at: st(30), place: "SA PALAD MO · INSERT", render: (d, f0) => <Shot30 dur={d} f0={f0} /> },
  { at: st(31), place: "BUBUNGAN · NGAYON", render: (d, f0) => <Shot31 dur={d} f0={f0} /> },
];

/** The yellow value on the HUD: the year. 2026, counting up to 2126 while lines 2-4 play, 2126 through the future,
 *  and back to 2026 from "At alam mo kung ano ang masakit?" (the present). */
const hud = (f: number) => {
  const a = st(2);
  const b = word(4, "2126") + 10;
  if (f < a) return { label: "TAON", value: "2026" };
  if (f < b) return { label: "TAON", value: String(2026 + Math.round(100 * ease(ramp(f, a, b)))) };
  if (f < st(14)) return { label: "TAON", value: "2126" };
  return { label: "TAON", value: "2026" };
};

const soft = (n: number) => cut(T, n, 0.16);
const SFX: Fx[] = [
  ["sub-hit", 4, 0.22, 30], ["ph-riser", word(1, "pinakamahalagang") - 20, 0.12, 30],
  soft(2), ["whoosh", st(2), 0.22, 20], ["tick", st(2) + 14, 0.3, 8], ["tick", st(2) + 30, 0.18, 8], ["tick", st(2) + 46, 0.18, 8], ["tick", st(2) + 62, 0.18, 8],
  soft(3), ["ph-crickets", st(3), 0.24, 120], ["ph-crickets", st(3) + 120, 0.2, 40], ["heartbeat", word(3, "wala"), 0.2, 33], ["heartbeat", word(3, "nabuhay"), 0.16, 33],
  soft(4), ["sparkle", word(4, "2126"), 0.2, 60], ["murmur", word(4, "iba"), 0.16, 110], ["whoosh", word(4, "iba") + 20, 0.2, 20], ["footsteps", word(4, "iba"), 0.12, 90],
  soft(5), ["footsteps", word(5, "batang") - 20, 0.12, 70], ["fc-radio-static", word(5, "pangalan"), 0.16, 16],
  soft(6), ["ph-pop", word(6, "ibang") + 6, 0.2, 8], ["ding", word(6, "pamilya"), 0.12, 40],
  soft(7), ["tick", st(7) + 10, 0.14, 8], ["tick", st(7) + 40, 0.14, 8], ["fc-wind", word(7, "wala"), 0.18, 60], ["whoosh", word(7, "wala"), 0.2, 20],
  soft(8), ["murmur", st(8), 0.22, 80], ["fc-wind", word(8, "bahagi"), 0.2, 60],
  soft(9), ["ph-crickets", st(9), 0.2, 120],
  soft(10), ["fc-radio-static", st(10), 0.08, word(10, "boses") - st(10) + 30], ["tick", word(10, "boses") + 44, 0.3, 8],
  soft(11), ["ph-ride", st(11), 0.2, 90], ["fc-wind", st(11), 0.16, 90],
  soft(12), ["ph-pop", word(12, "nabigo"), 0.18, 8], ["heartbeat", word(12, "sakit"), 0.22, 33],
  soft(13), ["fc-wind", word(13, "pati"), 0.14, 120], ["sparkle", word(13, "mawawala"), 0.1, 50],
  soft(14), ["sub-hit", word(14, "masakit"), 0.18, 30],
  soft(15), ["sparkle", word(15, "mapahanga"), 0.24, 50], ["ph-palakpak", word(15, "mapahanga") - 4, 0.14, 40], ["footsteps", word(15, "hindi"), 0.18, 60],
  soft(16), ["ph-pop", wf(16, 1), 0.18, 8], ["ph-pop", wf(16, 3), 0.18, 8], ["ph-pop", wf(16, 5), 0.18, 8],
  soft(17), ["murmur", word(17, "paningin") - 6, 0.18, 60], ["heartbeat", word(17, "sapat"), 0.24, 33],
  soft(18), ["whoosh", word(18, "Sino"), 0.24, 20], ["ph-ratchet", word(18, "Sino") + 4, 0.1, 30],
  soft(19), ["ph-kaldero", st(19) + 6, 0.06, 20], ["sparkle", st(19) + VOICE[18].frames, 0.12, 50],
  soft(20), ...Array.from({ length: 14 }).map((_, i): Fx => ["tick", word(20, "araw") + i * 6, 0.12, 6]),
  soft(21), ["footsteps", st(21), 0.14, 70], ["sparkle", wf(21, 7), 0.16, 50],
  soft(22), ["footsteps", st(22), 0.14, 60], ["ph-pop", word(22, "gawin") + 2, 0.18, 8],
  soft(23), ["ph-pop", word(23, "pangarap"), 0.2, 8], ["light-buzz", word(23, "subukan"), 0.08, 40],
  soft(24), ["ph-riser", word(24, "huwag") - 24, 0.12, 30],
  soft(25), ["ph-palakpak", st(25), 0.22, 120],
  soft(26), ["whoosh", word(26, "mahalaga"), 0.16, 20], ["sparkle", word(26, "gusto"), 0.14, 50],
  soft(27), ...[0, 1, 2, 3, 4, 5].map((i): Fx => ["tick", word(27, "ginugol") + i * 12, 0.12, 6]), ["sub-hit", word(27, "iba"), 0.2, 30],
  soft(28), ["fc-wind", st(28), 0.14, 120], ["whoosh", word(28, "makabuluhan") - 4, 0.16, 20],
  soft(29), ["ph-crickets", st(29), 0.16, 120], ["sparkle", word(29, "paligsahan"), 0.1, 30], ["sparkle", word(29, "pinakamatagal"), 0.1, 30], ["sparkle", word(29, "maaalala"), 0.12, 30],
  soft(30), ["sparkle", word(30, "mahahawakan") + 8, 0.2, 60],
  soft(31), ["ending-swell", word(31, "habang") - 10, 0.14, T.TOTAL - word(31, "habang") + 10],
];

/** a slow bed. Ducked under the voice, so it rises in every pause; lifted from line 28 to the end
 *  and lifted again over the last rest. */
const SONG_AT = 40 * 30;
const BEDS: Bed[] = [
  {
    file: "ph-mystery", loop: 360, from: 0, to: T.TOTAL, vol: 0.5, out: 36,
    gain: (f) => (1 + 0.35 * ease(ramp(f, st(28) - 30, st(28) + 30))) * (1 + 0.3 * ease(ramp(f, st(31) + VOICE[30].frames, st(31) + VOICE[30].frames + 20))),
  },
];

export const IsangDaangTaon: React.FC = () => <Episode ep="dt" voice={VOICE} t={T} title="100 TAON" shots={SHOTS} sfx={SFX} beds={BEDS} hud={hud} />;
