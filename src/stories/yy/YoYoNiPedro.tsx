import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { type CamPos, Cine, Grade, move, Shadow } from "../../kit/Cine";
import { type Bed, cut, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { MAKA, PUTI } from "../../kit/Looks";
import { Cam } from "../../kit/Overlays";
import { type Look, STAND, Stick, StickDefs, walk, walkCycle } from "../../kit/Stick";
import { Label, Mark, Pop, Sparkles } from "../../kit/Story";
import { C, FONT } from "../../kit/style";
import { buildTimeline, ease, HookTitle, PaperTag, ramp, type VoiceLine } from "../../kit/Trivia";
import { Baryo, FLOOR } from "../../sets/Cinematic";
import { Barko, BENCH, DESK, HotelHardin, HotelLobby, PosterBg, SantaBarbara, SHOP, YoYo } from "../../sets/YoYo";
import voiceJson from "./voice.json";

/**
 * "Ang Yo-yo ni Pedro": trivia na wow in the makasaysayan style. Pedro Flores of Vintar, Ilocos Norte: crossed to
 * America in 1915, hotel bellboy in California, the looped string that lets a yo-yo sleep, his own yo-yo company in
 * 1928, Duncan buying it and the name, and the word yo-yo said to come from Ilocano.
 * Facts: stories/yoyo-ni-pedro/sources.md. Script: stories/yoyo-ni-pedro/lines.tsv.
 * Scaffolded by scripts/new-episode.mjs: the wrapper, audio, HUD and captions come from <Episode>.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [10, 10, 10, 10, 10, 10, 10, 10, 30, 10, 40];
const YELLOW: string[][] = [
  ["yo-yo", "Pinoy", "Amerika"], // 01
  ["Pedro", "Flores", "taga-Vintar", "Ilocos", "Norte"], // 02
  ["1915", "Amerika"], // 03
  ["bellboy", "California"], // 04
  ["lunch", "break", "Nakanganga"], // 05
  ["sikreto", "buhol", "loop"], // 06
  ["natutulog", "Umiikot"], // 07
  ["1928", "kumpanya"], // 08
  ["Pucha", "Donald", "Duncan", "pangalan"], // 09
  ["yo-yo", "Ilocano"], // 10
  ["inimbento", "nagpaikot"], // 11
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const YY_TOTAL = T.TOTAL;
const { st, word } = T;

// ---------- cast ----------
const BIDA = MAKA.BIDA;
/** Pedro Flores at three ages of the story; the mark that stays is the short black hair. One-off looks, local. */
const PEDRO_BINATA: Look = { body: "#e9d9a6", skin: PUTI, shortHair: "#1b1410" }; // abaca shirt, Vintar
const PEDRO_BELL: Look = { body: "#a3262a", skin: PUTI, cap: "#1b1410" }; // bellboy red, black cap
const PEDRO_AMO: Look = { body: "#3d4a6b", skin: PUTI, shortHair: "#1b1410", tie: "#c9a23a" }; // 1928 suit, gold tie
const DUNCAN: Look = { body: "#d8c9a3", skin: PUTI, flatCap: "#6b5a44", tie: "#2f4f7f" }; // tan suit, navy tie
const CLERK: Look = { body: "#2f5a4a", skin: PUTI, glasses: true };
const GIRL: Look = { body: "#e0569a", skin: PUTI, bun: true, hair: "#1b1410" };
const ink = { stroke: C.ink, strokeWidth: 5, strokeLinejoin: "round" as const };

// ---------- props and yo-yo motion ----------
/** Up-and-down play: string length at frame f for a throw every `period` frames from `from`. */
const playLen = (f: number, from: number, period = 30, L = 220) => {
  if (f < from) return 8;
  const p = ((f - from) % period) / period;
  return 8 + (L - 8) * Math.sin(Math.PI * p) ** 0.8;
};
/** The throwing arm: forearm forward, flicking up as the yo-yo comes back. */
const throwArm = (f: number, from: number, period = 30): [number, number] => {
  if (f < from) return [0.3, 1.2];
  const p = ((f - from) % period) / period;
  return [0.32 - 0.14 * Math.cos(2 * Math.PI * p), 1.25];
};
const Maleta: React.FC<{ c?: string }> = ({ c = "#8a5a36" }) => (
  <g>
    <path d="M-16,6 v-14 h32 v14" fill="none" stroke={C.ink} strokeWidth={6} />
    <rect x={-62} y={6} width={124} height={96} rx={10} fill={c} {...ink} />
    <rect x={-62} y={40} width={124} height={12} fill="#5f3c24" />
  </g>
);
const Bayong: React.FC = () => (
  <g>
    <path d="M-30,10 q30,-40 60,0" fill="none" stroke="#8a6a36" strokeWidth={6} />
    <path d="M-50,10 h100 l-10,90 h-80Z" fill="#c9a66a" {...ink} />
    {[0, 1, 2].map((i) => <line key={i} x1={-46 + i * 4} y1={36 + i * 24} x2={46 - i * 4} y2={36 + i * 24} stroke="#8a6a36" strokeWidth={4} />)}
  </g>
);
const Sandwich: React.FC = () => (
  <g transform="rotate(-20)">
    <path d="M-36,-6 h72 l-6,22 h-60Z" fill="#e8c07a" {...ink} strokeWidth={4} />
    <rect x={-38} y={-14} width={76} height={10} rx={4} fill="#5f9550" />
    <path d="M-36,-14 q36,-26 72,0Z" fill="#e8c07a" {...ink} strokeWidth={4} />
  </g>
);
const Supot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-40,0 l6,-90 l10,10 l10,-10 l10,10 l10,-10 l10,10 l10,-10 l6,90Z" fill="#c9a274" {...ink} strokeWidth={4} />
  </g>
);
const MoneyBag: React.FC = () => (
  <g>
    <path d="M-14,0 q-50,40 -40,90 q50,26 108,0 q10,-50 -40,-90Z" fill="#c9b27a" {...ink} />
    <path d="M-18,0 h36" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    <text x={0} y={72} textAnchor="middle" fontFamily={FONT.title} fontSize={56} fill="#3f6e3c">$</text>
  </g>
);
/** Side view of a yo-yo: two discs on an axle, the string coming down from the top. `loop` = looped, else knotted. */
const SideYoYo: React.FC<{ loop: boolean; spin?: number }> = ({ loop, spin = 0 }) => (
  <g>
    <line x1={0} y1={-360} x2={0} y2={-40} stroke={C.ink} strokeWidth={9} />
    <line x1={0} y1={-360} x2={0} y2={-40} stroke="#fffaf0" strokeWidth={4} />
    <rect x={-70} y={-150} width={60} height={300} rx={30} fill="#b3352b" {...ink} strokeWidth={6} />
    <rect x={10} y={-150} width={60} height={300} rx={30} fill="#b3352b" {...ink} strokeWidth={6} />
    {spin > 0 ? [0, 1, 2].map((i) => <line key={i} x1={-60} y1={-100 + ((spin * 9 + i * 70) % 200)} x2={-20} y2={-100 + ((spin * 9 + i * 70) % 200)} stroke="#fffaf0" strokeWidth={6} opacity={0.7} />) : null}
    <rect x={-12} y={-18} width={24} height={36} fill="#8a5a36" {...ink} strokeWidth={4} />
    {loop ? (
      <ellipse cx={0} cy={0} rx={22} ry={34} fill="none" stroke="#fffaf0" strokeWidth={6} />
    ) : (
      <g>
        <circle cx={0} cy={-14} r={18} fill="#fffaf0" {...ink} strokeWidth={4} />
        <path d="M-10,-22 q10,18 20,0" stroke={C.ink} strokeWidth={3} fill="none" />
      </g>
    )}
  </g>
);

/** Swap one sign text for another at `at`: the old one folds shut, the new one springs open. */
const FlipSign: React.FC<{ at: number; from: React.ReactNode; to: React.ReactNode; x: number; y: number }> = ({ at, from, to, x, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shut = f < at - 4 ? 1 : f < at ? 1 - (f - (at - 4)) / 4 : 0;
  const open = f < at ? 0 : spring({ frame: f - at, fps, config: { stiffness: 320, damping: 13 } });
  return (
    <g transform={`translate(${x},${y})`}>
      {shut > 0 ? <g transform={`scale(1,${shut})`}>{from}</g> : null}
      {open > 0 ? <g transform={`scale(1,${open})`}>{to}</g> : null}
    </g>
  );
};
const SignText: React.FC<{ top: string; main: string; color?: string }> = ({ top, main, color = "#fff3d6" }) => (
  <g>
    <text y={-14} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill="#c9a23a" letterSpacing={6}>{top}</text>
    <text y={52} textAnchor="middle" fontFamily={FONT.title} fontSize={70} fill={color} letterSpacing={4}>{main}</text>
  </g>
);

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start, so use word(n, "x") - f0) ----------
/** 01 Hook, the poster stage: Bida plays the yo-yo, points at the viewer on "mo?", the title lands on "Pinoy", and
 *  the yo-yo goes around the world on "Amerika". Pull back from the yo-yo. */
const Shot01: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const mo = word(1, "mo?") - f0;
  const pinoy = word(1, "Pinoy") - f0;
  const amerika = word(1, "Amerika") - f0;
  const point = ease(ramp(f, mo - 4, mo + 6)) * (1 - ease(ramp(f, pinoy + 10, pinoy + 20)));
  const world = f >= amerika ? Math.min(360, (f - amerika) * 16) : 0;
  const len = f >= amerika ? 210 : playLen(f, 0, 28, 210);
  return (
    <>
      <Cine cam={[[0, { x: 640, y: 1420, z: 1.6 }], [dur, { x: 540, y: 1170, z: 1.12 }]]} shake={2}>
        <StickDefs />
        <PosterBg>
          <Shadow x={540} floor={FLOOR} />
          <Stick x={540} floor={FLOOR} look={BIDA} pose={{ ...STAND, armF: throwArm(f, f >= amerika ? 9999 : 0, 28), armB: [0.2 + 1.3 * point, 0.3 - 0.2 * point], headTilt: 0.05 * point }} lookAt={0.5 - 0.5 * point} brows={0.5 + 0.5 * ease(ramp(f, pinoy - 2, pinoy + 6))} holdF={<g transform={`rotate(${-world})`}><YoYo len={len} spin={f * 24} blur={0.6} /></g>} />
        </PosterBg>
        <Grade tint="#ffb45a" strength={0.12} vignette={0.35} />
      </Cine>
      <HookTitle lines={["PINOY ANG", "NAGPASIKAT"]} accent={["PINOY"]} at={pinoy - 2} size={130} top={260} />
    </>
  );
};

/** 02 Vintar at sunrise: young Pedro plays a wooden yo-yo for a kid; his name pops on "Pedro", the place tag on
 *  "taga-Vintar", the kid claps on "Ilocos". Crane down from the sky. */
const Shot02: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const pedro = word(2, "Pedro") - f0;
  const vintar = word(2, "taga-Vintar") - f0;
  const ilocos = word(2, "Ilocos") - f0;
  const clap = f >= ilocos ? 0.5 + 0.5 * Math.sin((f - ilocos) / 2.5) : 0;
  return (
    <>
      <Cine cam={move.crane(dur, 860, 1200, 1.12)} shake={2}>
        <StickDefs />
        <Baryo>
          <Shadow x={420} floor={FLOOR + 20} />
          <Stick x={420} floor={FLOOR + 20} look={PEDRO_BINATA} pose={{ ...STAND, armF: throwArm(f, 4, 32), armB: [0.2, 0.4] }} lookAt={0.8} brows={0.7} holdF={<YoYo len={playLen(f, 4, 32, 200)} spin={f * 20} color="#a0703a" />} />
          <Shadow x={700} floor={FLOOR + 40} w={100} />
          <Stick x={700} floor={FLOOR + 40} scale={0.7} facing={-1} look={MAKA.BATA} pose={{ ...STAND, armF: [1.2 + 0.25 * clap, 1.0 - 0.6 * clap], armB: [1.1 + 0.25 * clap, 1.0 - 0.6 * clap], lean: 0.05 }} lookAt={0.9} brows={1} pout={0.4} />
          <Pop at={pedro} x={420} y={950}><Label text="PEDRO FLORES" /></Pop>
        </Baryo>
        <Grade tint="#ff9a4a" strength={0.13} />
      </Cine>
      <PaperTag label="TAGA-VINTAR" text={["ILOCOS NORTE"]} at={vintar} top={250} />
    </>
  );
};

/** 03 On the ship's deck, 1915: Pedro at the rail with his bayong, a fellow traveller beside him; he points ahead on
 *  "Amerika". Track along the deck, the ship rolling. */
const Shot03: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const tumawid = word(3, "tumawid") - f0;
  const amerika = word(3, "Amerika") - f0;
  const point = ease(ramp(f, amerika - 5, amerika + 5));
  const turn = ease(ramp(f, tumawid, tumawid + 10));
  const cam: [number, CamPos][] = [[0, { x: 720, y: 1130, z: 1.18, roll: 1.4 }], [dur, { x: 400, y: 1130, z: 1.2, roll: -1.4 }]];
  return (
    <>
      <Cine cam={cam} shake={2}>
        <StickDefs />
        <Barko>
          <Shadow x={630} floor={FLOOR} />
          <Stick x={630} floor={FLOOR} look={PEDRO_BINATA} pose={{ ...STAND, armF: [0.4 + 1.9 * point, 0.3 - 0.25 * point], armB: [0.15, 0.3], lean: 0.04 * point, headTilt: -0.06 * point }} lookAt={0.4 + 0.5 * turn} brows={0.6 + 0.4 * point} holdB={<Bayong />} />
          <Shadow x={410} floor={FLOOR + 10} />
          <Stick x={410} floor={FLOOR + 10} look={MAKA.BINATA} pose={{ ...STAND, armF: [0.6, 0.9], armB: [0.4, 1.2], lean: 0.08, headTilt: 0.05 * Math.sin(f / 12) }} lookAt={0.7} brows={0.6 + 0.4 * point} />
        </Barko>
        <Grade tint="#ffd27a" strength={0.1} vignette={0.38} />
      </Cine>
      <PaperTag label="TAON" text={["1915"]} at={2} top={250} />
    </>
  );
};

/** 04 The hotel lobby: Pedro in the bellboy red carries two suitcases in behind a guest; the label on "bellboy",
 *  the clerk rings the desk bell on "hotel". Slow push. */
const Shot04: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const bellboy = word(4, "bellboy") - f0;
  const hotel = word(4, "hotel") - f0;
  const d = Math.min(f, 46) * 6;
  const px = 90 + d;
  const gx = 330 + d;
  const walking = f < 46;
  const tap = ease(ramp(f, hotel - 6, hotel)) * (1 - ease(ramp(f, hotel + 4, hotel + 12)));
  const settle = ease(ramp(f, 46, 56));
  return (
    <Cine cam={move.push(dur, [520, 1220], 1, 1.18)} shake={2}>
      <StickDefs />
      <HotelLobby clerk={<Stick x={960} floor={FLOOR - 20} facing={-1} look={CLERK} pose={STAND} reach={{ handF: [DESK.bell[0] + 6, DESK.bell[1] - 30 + 14 * tap] }} lookAt={0.7} brows={0.6 + 0.4 * tap} />}>
        <Shadow x={gx} floor={FLOOR + 30} />
        <Stick x={gx} floor={FLOOR + 30} look={MAKA.ILUSTRADO} pose={walking ? walk(d / walkCycle(1), 1) : { ...STAND, armF: [0.3, 0.5] }} lookAt={0.8} brows={0.5} />
        <Shadow x={px} floor={FLOOR + 60} />
        <Stick x={px} floor={FLOOR + 60} look={PEDRO_BELL} pose={walking ? { ...walk(d / walkCycle(0.8), 0.8), armF: [0.1, 0.05], armB: [-0.1, 0.05] } : { ...STAND, armF: [0.08, 0.05], armB: [-0.08, 0.05], lean: 0.02 * settle }} lookAt={0.8} brows={0.7} holdF={<Maleta />} holdB={<Maleta c="#2f4f7f" />} />
        <Pop at={bellboy} x={Math.min(px, 360)} y={980}><Label text="BELLBOY" color="#ff8a7a" /></Pop>
        {f >= hotel ? <Sparkles x={DESK.bell[0] - 60} y={DESK.bell[1] - 100} w={120} h={80} n={4} seed="bell" /> : null}
      </HotelLobby>
      <Grade tint="#ffcf8a" strength={0.12} vignette={0.4} />
    </Cine>
  );
};

/** 05 The hotel garden at noon: Pedro eats his sandwich, then throws the yo-yo on "naglalaro"; the guests lean in,
 *  and their jaws drop on "Nakanganga". Pull back from Pedro to reveal them. */
const Shot05: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const lunch = word(5, "lunch") - f0;
  const laro = word(5, "naglalaro") - f0;
  const nganga = word(5, "Nakanganga") - f0;
  const playing = f >= laro;
  const bite = !playing && f >= lunch ? 0.5 + 0.5 * Math.sin((f - lunch) / 4) : 0;
  const gasp = ease(ramp(f, nganga - 3, nganga + 6));
  const lean = ease(ramp(f, laro + 8, laro + 30));
  return (
    <Cine cam={move.pull(dur, [600, 1240], 1.3, 1.06)} shake={2}>
      <StickDefs />
      <HotelHardin>
        <Supot x={BENCH.x - 60} y={BENCH.seat - 14} />
        <Shadow x={440} floor={FLOOR + 20} />
        <Stick x={440} floor={FLOOR + 20} look={PEDRO_BELL} pose={{ ...STAND, armF: playing ? throwArm(f, laro, 30) : [1.6 + 0.5 * bite, 1.5], armB: [0.2, 0.4] }} lookAt={playing ? 0.9 : 0.6} brows={0.7} holdF={playing ? <YoYo len={playLen(f, laro, 30, 220)} spin={f * 22} /> : <Sandwich />} />
        <Shadow x={680} floor={FLOOR + 50} w={100} />
        <Stick x={680} floor={FLOOR + 50} scale={0.7} facing={-1} look={MAKA.BATA} pose={{ ...STAND, lean: 0.12 * lean - 0.08 * gasp, armF: [0.4 + 1.4 * gasp, 0.3], armB: [0.3 + 1.2 * gasp, 0.3] }} lookAt={0.9} brows={0.6 + 0.4 * gasp} pout={gasp} />
        <Shadow x={820} floor={FLOOR + 30} />
        <Stick x={820} floor={FLOOR + 30} facing={-1} look={MAKA.DALAGA} pose={{ ...STAND, lean: 0.1 * lean - 0.1 * gasp, armF: [0.5 + 1.6 * gasp, 1.7 * gasp], armB: [0.2, 0.4] }} lookAt={0.9} brows={0.5 + 0.5 * gasp} pout={gasp} />
        <Shadow x={960} floor={FLOOR + 40} />
        <Stick x={960} floor={FLOOR + 40} facing={-1} look={MAKA.ILUSTRADO} pose={{ ...STAND, lean: 0.12 * lean - 0.12 * gasp, armF: [0.3, 0.5], armB: [0.3, 0.6] }} lookAt={0.9} brows={0.4 + 0.6 * gasp} pout={gasp} />
        <Pop at={nganga} x={820} y={950}><Mark text="!" size={110} /></Pop>
        <Pop at={nganga + 4} x={960} y={930}><Mark text="!" size={110} /></Pop>
      </HotelHardin>
      <Grade tint="#ffd27a" strength={0.1} vignette={0.38} />
    </Cine>
  );
};

/** 06 Insert, the secret on paper: the knotted string slides in on "hindi" and gets a red X on "buhol"; the looped
 *  one slides in on "kundi", gets the check on "loop" and spins on "gitna". Slow zoom. */
const Shot06: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const sikreto = word(6, "sikreto") - f0;
  const hindi = word(6, "hindi") - f0;
  const buhol = word(6, "buhol") - f0;
  const kundi = word(6, "kundi") - f0;
  const loop = word(6, "loop") - f0;
  const gitna = word(6, "gitna") - f0;
  const a = ease(ramp(f, 8, 20));
  void hindi;
  const b = ease(ramp(f, kundi - 4, kundi + 8));
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="50% 55%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0, background: "#d8c49a" }}>
          {Array.from({ length: 13 }).map((_, r) => <line key={r} x1={0} y1={640 + r * 60} x2={1080} y2={640 + r * 60} stroke="#b9a47a" strokeWidth={2} opacity={0.5} />)}
          <rect x={70} y={640} width={940} height={740} rx={14} fill="#efe1bd" {...ink} strokeWidth={7} />
          <text x={540} y={712} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill="#7a5a36" letterSpacing={6}>ANG TALI SA GITNA</text>
          <line x1={110} y1={740} x2={970} y2={740} stroke="#7a5a36" strokeWidth={3} />
          <line x1={540} y1={760} x2={540} y2={1350} stroke="#b9a47a" strokeWidth={4} strokeDasharray="14 12" />
          <g transform={`translate(${300 - (1 - a) * 400},1180)`} opacity={a}>
            <SideYoYo loop={false} />
          </g>
          <g transform={`translate(${780 + (1 - b) * 400},1180)`} opacity={b}>
            <SideYoYo loop spin={f >= gitna ? f - gitna : 0} />
          </g>
          <Pop at={buhol} x={300} y={1290}><Label text="BUHOL" w={250} color={C.alertRed} /></Pop>
          {f >= buhol + 4 ? <path d="M200,880 l200,220 M400,880 l-200,220" stroke={C.alertRed} strokeWidth={22} strokeLinecap="round" opacity={0.9} /> : null}
          <Pop at={loop} x={780} y={1290}><Label text="LOOP" w={230} color={C.optionGreen} /></Pop>
          {f >= loop + 4 ? <path d="M850,900 l40,40 l80,-100" stroke={C.optionGreen} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
        </svg>
      </Cam>
      <PaperTag label="ANG SIKRETO" text={["NI PEDRO"]} at={sikreto} top={250} />
    </>
  );
};

/** 07 Close-up in the garden: the yo-yo drops and sleeps, spinning at the end of the string ("natutulog"), Zzz pop,
 *  the spin streaks thicken on "Umiikot"; on "agad" Pedro tugs and it climbs back. The camera cranes down the
 *  string to the yo-yo and back up to his grin. */
const Shot07: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const tulog = word(7, "natutulog") - f0;
  const ikot = word(7, "Umiikot") - f0;
  const agad = word(7, "agad") - f0;
  const X = 330;
  const S = 2.0;
  const drop = ease(ramp(f, tulog - 8, tulog + 4));
  const back = ease(ramp(f, agad - 2, agad + 8));
  const len = 12 + 140 * drop * (1 - back);
  const tug = ease(ramp(f, agad - 6, agad)) * (1 - ease(ramp(f, agad + 4, agad + 14)));
  const blur = Math.min(1, 0.4 + 0.6 * ease(ramp(f, ikot - 4, ikot + 6)));
  // hand ~ (X + 136 S, hipY - 76 S); hip at floor - 254 S
  const floor = 1900;
  const handX = X + 136 * S;
  const yoY = floor - 254 * S - 76 * S + len * S;
  const cam: [number, CamPos][] = [[0, { x: 560, y: 1060, z: 1.05 }], [tulog + 18, { x: handX - 60, y: 1260, z: 1.14 }], [agad - 2, { x: handX - 60, y: 1270, z: 1.16 }], [agad + 16, { x: 560, y: 1080, z: 1.08 }], [dur, { x: 560, y: 1070, z: 1.1 }]];
  return (
    <Cine cam={cam} shake={1}>
      <StickDefs />
      <HotelHardin>
        <Stick x={X} floor={floor} scale={S} hideLegs look={PEDRO_BELL} pose={{ ...STAND, armF: [0.32 + 0.25 * tug, 1.25 - 0.2 * tug], armB: [0.2, 0.3], headTilt: 0.12 * drop * (1 - back) }} lookAt={back > 0.5 ? 0.2 : 0.9} brows={0.6 + 0.4 * back} eyesClosed={false} holdF={<YoYo len={len} spin={f * (18 + 20 * blur)} blur={drop > 0.9 ? blur : 0} r={32} />} />
        {[0, 1, 2].map((i) => (
          <Pop key={i} at={tulog + 6 + i * 6} until={agad} x={handX + 90 + i * 50} y={yoY - 70 - i * 60}><Mark text="Z" size={60 + i * 16} color="#fffaf0" /></Pop>
        ))}
      </HotelHardin>
      <Grade tint="#ffd27a" strength={0.1} vignette={0.45} />
    </Cine>
  );
};

/** 08 Santa Barbara, 1928: Pedro in a suit at his shop door opens his arms on "nagtayo", the sign springs up on
 *  "kumpanya", two kids run in holding yo-yos on "yo-yo". Track along the shopfront. */
const Shot08: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tayo = word(8, "nagtayo") - f0;
  const kumpanya = word(8, "kumpanya") - f0;
  const yoyo = word(8, "yo-yo") - f0;
  const arms = ease(ramp(f, tayo - 4, tayo + 8));
  const s = f < kumpanya ? 0 : spring({ frame: f - kumpanya, fps, config: { stiffness: 320, damping: 12 } });
  const run = Math.max(0, Math.min(f - (yoyo - 30), 30)) * 7;
  const kidsMoving = f >= yoyo - 30 && f < yoyo;
  return (
    <>
      <Cine cam={move.track(dur, 400, 680, 1140, 1.12)} shake={2}>
        <StickDefs />
        <SantaBarbara sign={<g transform={`translate(${SHOP.sign[0]},${SHOP.sign[1] - 8}) scale(${s})`}><SignText top="FLORES" main="YO-YO MFG. CO." /></g>}>
          <Shadow x={SHOP.door + 20} floor={FLOOR + 10} />
          <Stick x={SHOP.door + 20} floor={FLOOR + 10} look={PEDRO_AMO} pose={{ ...STAND, armF: [0.2 + 2.0 * arms, 0.3 - 0.2 * arms], armB: [0.2 + 1.9 * arms, 0.3 - 0.2 * arms], headTilt: -0.08 * arms }} lookAt={0.3} brows={0.6 + 0.4 * arms} />
          {[0, 1].map((i) => {
            const x = 1180 + i * 130 - run;
            return (
              <g key={i}>
                <Shadow x={x} floor={FLOOR + 50 + i * 16} w={90} />
                <Stick x={x} floor={FLOOR + 50 + i * 16} scale={0.7} facing={-1} look={i ? GIRL : MAKA.BATA} pose={kidsMoving ? walk(run / walkCycle(1.2, 0.7), 1.2) : { ...STAND, armF: throwArm(f, yoyo + i * 8, 26), armB: [0.3, 0.4] }} lookAt={0.8} brows={1} holdF={<YoYo len={kidsMoving ? 10 : playLen(f, yoyo + i * 8, 26, 120)} spin={f * 20} r={24} color={i ? "#2f4f7f" : "#5f9550"} />} />
              </g>
            );
          })}
          {f >= kumpanya ? <Sparkles x={SHOP.sign[0] - 300} y={SHOP.sign[1] - 110} w={600} h={220} n={6} seed="sign" /> : null}
        </SantaBarbara>
        <Grade tint="#ffcf8a" strength={0.1} />
      </Cine>
      <PaperTag label="TAON" text={["1928"]} at={2} top={250} />
    </>
  );
};

/** 09 The punchline at the same shop: Duncan walks in, hands over the money bag on "binili", they shake on
 *  "kumpanya", Duncan points up on "pati", and on "pangalan" the camera snaps to the sign as FLORES flips to DUNCAN. */
const Shot09: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const binili = word(9, "binili") - f0;
  const kumpanya = word(9, "kumpanya") - f0;
  const pati = word(9, "pati") - f0;
  const pangalan = word(9, "pangalan") - f0;
  const walkD = Math.min(f, binili - 4) * 8;
  const dx = 1160 - walkD;
  const walking = f < binili - 4;
  const give = ease(ramp(f, binili - 4, binili + 8));
  const shake = f >= kumpanya && f < pati ? Math.sin((f - kumpanya) / 2) * 0.15 : 0;
  const point = ease(ramp(f, pati - 4, pati + 4));
  const shock = ease(ramp(f, 0, 8));
  const bagX = 420 + 130 + (1 - give) * 120;
  return (
    <Cine cam={move.snap(dur, pangalan, [SHOP.sign[0], SHOP.sign[1] + 200], 1.4)} shake={1}>
      <StickDefs />
      <SantaBarbara awning="#2f4f7f" sign={<FlipSign at={pangalan} x={SHOP.sign[0]} y={SHOP.sign[1] - 8} from={<SignText top="FLORES" main="YO-YO MFG. CO." />} to={<SignText top="DUNCAN" main="YO-YO ™" color="#ffc338" />} />}>
        <Shadow x={420} floor={FLOOR + 20} />
        <Stick x={420} floor={FLOOR + 20} look={PEDRO_AMO} pose={{ ...STAND, armF: [0.3 + 1.2 * give + shake, 0.4 - 0.2 * give], armB: [0.2, 0.3], lean: -0.04 * shock + 0.04 * give }} lookAt={0.8 - 0.6 * point} brows={0.4 + 0.6 * point} pout={0.5 * point} holdF={give > 0.6 ? <MoneyBag /> : null} />
        <Shadow x={dx} floor={FLOOR + 20} />
        <Stick x={dx} floor={FLOOR + 20} facing={-1} look={DUNCAN} pose={walking ? walk(walkD / walkCycle(1), 1) : { ...STAND, armF: [0.3 + 1.3 * give * (1 - point) + shake, 0.3], armB: [0.2 + 2.4 * point, 0.2 - 0.1 * point], headTilt: -0.1 * point }} lookAt={0.7} brows={0.6} holdF={give <= 0.2 && !walking ? <MoneyBag /> : null} />
        {give > 0.2 && give < 0.6 ? <g transform={`translate(${bagX},${FLOOR - 330})`}><MoneyBag /></g> : null}
      </SantaBarbara>
      <Grade tint="#ffb45a" strength={0.12} vignette={0.42} />
    </Cine>
  );
};

/** 10 Back in Ilocos: two kids play yo-yos under the bahay kubo while Lola watches; the quoted word pops on "yo-yo?",
 *  the tag on "Galing", Lola nods on "Ilocano". Slow push. */
const Shot10: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const salita = word(10, "yo-yo") - f0;
  const galing = word(10, "Galing") - f0;
  const ilocano = word(10, "Ilocano") - f0;
  const nod = f >= ilocano ? Math.sin((f - ilocano) / 3) * 0.1 * (1 - ramp(f, ilocano + 20, ilocano + 30)) : 0;
  return (
    <>
      <Cine cam={move.push(dur, [600, 1260], 1, 1.2)} shake={2}>
        <StickDefs />
        <Baryo>
          <Shadow x={360} floor={FLOOR + 40} w={100} />
          <Stick x={360} floor={FLOOR + 40} scale={0.7} look={MAKA.BATA} pose={{ ...STAND, armF: throwArm(f, 0, 26), armB: [0.3, 0.4] }} lookAt={0.8} brows={0.9} holdF={<YoYo len={playLen(f, 0, 26, 130)} spin={f * 20} r={24} color="#a0703a" />} />
          <Shadow x={540} floor={FLOOR + 50} w={100} />
          <Stick x={540} floor={FLOOR + 50} scale={0.7} look={GIRL} pose={{ ...STAND, armF: throwArm(f, 10, 26), armB: [0.3, 0.4] }} lookAt={0.8} brows={0.9} holdF={<YoYo len={playLen(f, 10, 26, 130)} spin={f * 20} r={24} color="#b3352b" />} />
          <Shadow x={800} floor={FLOOR + 30} />
          <Stick x={800} floor={FLOOR + 30} facing={-1} look={MAKA.LOLA} pose={{ ...STAND, armF: [0.3, 0.6], armB: [-0.6, 1.4], lean: 0.06, headTilt: 0.06 + nod }} lookAt={0.9} brows={0.6} />
          <Pop at={salita} x={450} y={1020}><Label text={'"YO-YO"'} w={280} /></Pop>
        </Baryo>
        <Grade tint="#ff9a4a" strength={0.12} />
      </Cine>
      <PaperTag label="GALING DAW SA" text={["ILOCANO"]} at={galing} top={250} />
    </>
  );
};

/** 11 Ending on the poster stage: Bida centred wags a finger on "Hindi", lifts the yo-yo on "Pero", the card lands,
 *  and the yo-yo goes around the world from "nagpaikot" to the end. Crane up. */
const Shot11: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const f = useCurrentFrame();
  const pero = word(11, "Pero") - f0;
  const paikot = word(11, "nagpaikot") - f0;
  const wag = f < pero ? Math.sin(f / 3) * 0.15 : 0;
  const finger = ease(ramp(f, 0, 8)) * (1 - ease(ramp(f, pero - 6, pero)));
  const world = f >= paikot ? (f - paikot) * 14 : 0;
  const len = f >= paikot ? 200 : f >= pero ? 12 : playLen(f, 0, 30, 200);
  return (
    <>
      <Cine cam={move.crane(dur, 1300, 1060, 1.1)} shake={2}>
        <StickDefs />
        <PosterBg tint="#e8b84a">
          <Shadow x={540} floor={FLOOR} />
          <Stick x={540} floor={FLOOR} scale={1.05} look={BIDA} pose={{ ...STAND, armF: f >= pero && f < paikot ? [0.9, 1.4] : throwArm(f, f >= paikot ? 9999 : 0, 30), armB: [0.2 + 2.3 * finger + wag, 0.4 - 0.3 * finger], headTilt: 0.05 * Math.sin(f / 9) }} lookAt={0.5} brows={0.6 + 0.4 * ease(ramp(f, pero, pero + 8))} holdF={<g transform={`rotate(${-world})`}><YoYo len={len} spin={f * 24} blur={0.6} /></g>} />
          {f >= paikot ? <Sparkles x={300} y={1000} w={480} h={500} n={6} seed="end" /> : null}
        </PosterBg>
        <Grade tint="#ffb45a" strength={0.12} vignette={0.35} />
      </Cine>
      <PaperTag label="HINDI IMBENTOR" text={["PERO SIYA ANG", "NAGPAIKOT"]} at={pero} top={250} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "ANG LARUAN · NGAYON", render: (d, f0) => <Shot01 dur={d} f0={f0} /> },
  { at: st(2), place: "VINTAR · ILOCOS NORTE", render: (d, f0) => <Shot02 dur={d} f0={f0} /> },
  { at: st(3), place: "BARKO · PACIFIC · 1915", render: (d, f0) => <Shot03 dur={d} f0={f0} /> },
  { at: st(4), place: "HOTEL · CALIFORNIA", render: (d, f0) => <Shot04 dur={d} f0={f0} /> },
  { at: st(5), place: "HARDIN NG HOTEL · TANGHALI", render: (d, f0) => <Shot05 dur={d} f0={f0} /> },
  { at: st(6), place: "ANG SIKRETO · INSERT", render: (d, f0) => <Shot06 dur={d} f0={f0} /> },
  { at: st(7), place: "HARDIN NG HOTEL · CLOSE-UP", render: (d, f0) => <Shot07 dur={d} f0={f0} /> },
  { at: st(8), place: "SANTA BARBARA · 1928", render: (d, f0) => <Shot08 dur={d} f0={f0} /> },
  { at: st(9), place: "SANTA BARBARA · 1930", render: (d, f0) => <Shot09 dur={d} f0={f0} /> },
  { at: st(10), place: "ILOCOS · ANG SALITA", render: (d, f0) => <Shot10 dur={d} f0={f0} /> },
  { at: st(11), place: "ANG ARAL · NGAYON", render: (d, f0) => <Shot11 dur={d} f0={f0} /> },
];

const SNAP = word(9, "pangalan");
const SFX: Fx[] = [
  // 01 the yo-yo, the point, the title, around the world
  ["ph-pop", word(1, "mo?"), 0.3, 8], ["card-slam", word(1, "Pinoy") - 2, 0.5, 20], ["whoosh", word(1, "Amerika"), 0.3, 20],
  // 02 Vintar: the name, the tag, the clap
  cut(T, 2), ["ph-crickets", st(2), 0.12, 110], ["ph-pop", word(2, "Pedro"), 0.4, 8], ["card-slam", word(2, "taga-Vintar"), 0.5, 20], ["tick", word(2, "Ilocos"), 0.25, 8], ["tick", word(2, "Ilocos") + 8, 0.25, 8],
  // 03 the ship: the year, the point
  cut(T, 3), ["card-slam", st(3) + 2, 0.5, 20], ["ding", word(3, "Amerika"), 0.35, 50],
  // 04 the lobby: footsteps, the label, the bell
  cut(T, 4), ["footsteps", st(4), 0.25, 46], ["ph-pop", word(4, "bellboy"), 0.4, 8], ["ding", word(4, "hotel"), 0.5, 50],
  // 05 the garden: murmur, the first throw, the gasp
  cut(T, 5), ["murmur", st(5), 0.1, 160], ["whoosh", word(5, "naglalaro"), 0.18, 20], ["sparkle", word(5, "yo-yo"), 0.3, 40], ["ph-pop", word(5, "Nakanganga"), 0.4, 8], ["ph-pop", word(5, "Nakanganga") + 4, 0.35, 8],
  // 06 the secret: tag, wrong, right, spin
  cut(T, 6), ["card-slam", word(6, "sikreto"), 0.5, 20], ["whoosh", word(6, "hindi") - 4, 0.2, 20], ["ph-wrong", word(6, "buhol") + 4, 0.35, 20], ["whoosh", word(6, "kundi") - 4, 0.2, 20], ["ding", word(6, "loop") + 4, 0.45, 50], ["sparkle", word(6, "gitna"), 0.3, 40],
  // 07 the sleeper: drop, Zzz, the whirr, the tug back
  cut(T, 7), ["whoosh", word(7, "natutulog") - 8, 0.25, 20], ["sparkle", word(7, "natutulog") + 6, 0.3, 40], ["ph-ratchet", word(7, "Umiikot"), 0.12, 40], ["whoosh", word(7, "agad") - 2, 0.3, 20],
  // 08 the shop: the year, the sign, the kids
  cut(T, 8), ["card-slam", st(8) + 2, 0.5, 20], ["card-slam", word(8, "kumpanya"), 0.45, 20], ["sparkle", word(8, "kumpanya") + 2, 0.35, 40], ["footsteps", word(8, "yo-yo") - 30, 0.2, 30],
  // 09 the punchline: footsteps, the coin, riser into the snap, the sign flips
  cut(T, 9), ["footsteps", st(9), 0.22, 40], ["ph-coin", word(9, "binili"), 0.45, 30], ["ph-riser", SNAP - 16, 0.28, 28], ["sub-hit", SNAP, 0.6, 30], ["card-slam", SNAP, 0.5, 20],
  // 10 Ilocos: the word, the tag
  cut(T, 10), ["ph-pop", word(10, "yo-yo"), 0.4, 8], ["card-slam", word(10, "Galing"), 0.5, 20],
  // 11 the ending card, around the world
  cut(T, 11), ["card-slam", word(11, "Pero"), 0.5, 20], ["whoosh", word(11, "nagpaikot"), 0.25, 20], ["sparkle", word(11, "nagpaikot") + 4, 0.3, 40],
];

const BEDS: Bed[] = [
  { file: "ph-curious", loop: 300, from: 0, to: st(6), vol: 0.3 }, // Vintar, the ship, the hotel
  { file: "ph-mystery", loop: 360, from: st(6), to: st(8), vol: 0.3 }, // the secret and the sleeper
  { file: "ph-curious", loop: 300, from: st(8), to: SNAP, vol: 0.3, out: 4 }, // the company: cut on the snap
  { file: "ph-curious", loop: 300, from: st(10), to: T.TOTAL, vol: 0.28 }, // release into the ending
];

/** Year on the right of the HUD while the story is in a dated place. */
const hud = (f: number) => {
  if (f >= st(3) && f < st(4)) return { label: "TAON", value: "1915" };
  if (f >= st(8) && f < st(9)) return { label: "TAON", value: "1928" };
  if (f >= st(9) && f < st(10)) return { label: "TAON", value: "1930" };
  return undefined;
};

export const YoYoNiPedro: React.FC = () => <Episode ep="yy" voice={VOICE} t={T} title="YO-YO NI PEDRO" shots={SHOTS} sfx={SFX} beds={BEDS} hud={hud} />;
