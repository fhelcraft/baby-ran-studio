import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BIDA, lookOf } from "../../kit/Cast";
import { type Bed, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { Blurred, Cam } from "../../kit/Overlays";
import { STAND, Stick, walkTo } from "../../kit/Stick";
import { flick } from "../../kit/Story";
import { FONT } from "../../kit/style";
import { buildTimeline, ease, ramp, type VoiceLine } from "../../kit/Trivia";
import { Bloke, blokePos, BrasoKutsara, Hulog, LoteGabi, LoteMalapit, LT, Pader, Pangalan } from "../../sets/Lote";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * Mindset comparison: STARTER (ikaw, BIDA, left) vs FINISHER (si Tonton, right). Two neighbours on a vacant lot at
 * night, each with a pile of hollow blocks. Day 1 you lay two courses fast; Tonton lays one, plumb. Day 10 you get
 * bored and start a new wall beside the first. Day 30: three knee-high stubs on the left, a waist-high wall on the
 * right. A year: five stubs, and Tonton's wall has a door with a light inside (the only yellow). Then the line.
 * Style: dark (mindset look). Script: stories/starter-finisher/lines.tsv. Fiction, no facts.
 * Scaffolded by scripts/new-episode.mjs: the wrapper, audio, HUD and captions come from <Episode>.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [20, 12, 16, 16, 24, 20, 30, 50]; // silences are part of the format: the picture works alone
const YELLOW: string[][] = [
  [], // 01: Ito ikaw. Ito si Tonton. Parehong lupa, parehong hollow blocks.
  ["mabilis"], // 02: Araw 1, ikaw ang mas mabilis. Dalawang hanay agad.
  ["tuwid"], // 03: Si Tonton, isang hanay lang. Pero tuwid at matibay.
  ["nagsawa"], // 04: Araw 10, nagsawa ka. Nagsimula ka ng bago sa tabi.
  ["tatlo"], // 05: Araw 30, tatlo na ang pader mo. Hanggang tuhod lahat.
  ["balikat"], // 06: Si Tonton, isa pa rin. Pero hanggang balikat na.
  ["pinto"], // 07: Isang taon. Lima na ang pader mo. Si Tonton, may pinto na.
  ["tinapos"], // 08: Mas mahalaga ang isang tinapos kaysa sa limang sinimulan.
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const SF_TOTAL = T.TOTAL;
const { st, word } = T;

const FLOOR = LT.floor;
const NF = LT.near.floor;
const { bw: NBW, bh: NBH } = LT.near;
const TONTON = lookOf("TONTON");
/** Tonton's wall in the wide set: four blocks wide at LT.right.wall. */
const RW = { x: 600, cols: 4 };
/** Where Tonton stands in the wide shots once his wall is up: on the far side of it, facing the lot. */
const TX = 930;
/** Your stubs in the wide set: [x, depth]. Depth 0 is the front row; deeper ones sit further back and smaller. */
const STUBS: Array<[number, number]> = [[110, 0], [300, 0], [200, 1], [130, 2], [380, 2]];
const stubBase = (d: number) => FLOOR - 32 * d;
const stubScale = (d: number) => 1 - 0.11 * d;
/** The day counter in the HUD: 1, 10, 30, then ticking through the montage, then 365. */
const MONTAGE_STEPS = 13;
const montageStep = (f: number) => Math.max(0, Math.min(MONTAGE_STEPS, Math.floor((f - word(6, "isa")) / 6) + 1));
const day = (f: number) => {
  if (f < st(4)) return 1;
  if (f < st(5)) return 10;
  if (f < st(6)) return 30;
  if (f < st(7)) return Math.min(364, 30 + Math.round(montageStep(f) * 25.7));
  return 365;
};

/** A laying bend: 0 standing, 1 hand down on the block. */
const bendPose = (b: number) => ({ ...STAND, lean: 0.5 * b, headTilt: 0.2 * b, legF: [0.4 * b, 0.5 * b] as const, legB: [-0.35 * b, 0.1 * b] as const, armB: [0.3 * b, 0.4 * b] as const });
/** A hollow block held in a hanging hand. */
const HeldBloke: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale}) translate(-36,-8)`}><Bloke x={0} y={0} w={72} h={36} /></g>
);
/** Your stubs in the wide set (sorted back to front). `count` = how many exist. */
const Stubs: React.FC<{ count: number }> = ({ count }) => (
  <g>
    {STUBS.slice(0, count).map(([x, d], i) => ({ x, d, i })).sort((a, b) => b.d - a.d).map(({ x, d, i }) => (
      <Pader key={i} x={x} base={stubBase(d)} n={6} cols={2} scale={stubScale(d)} shade={d > 0 ? 1 : 0} />
    ))}
  </g>
);

/** The question at the end, on a clean frame above BIDA. */
const Tanong: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 180, damping: 16 } });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", opacity: s, transform: `translateY(${(1 - s) * 30}px)` }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: "#cfcabd" }}>IKAW,</div>
        <div style={{ fontFamily: FONT.title, fontSize: 112, lineHeight: 1.04, color: "#f4f1e6", marginTop: 10, textShadow: "0 8px 30px rgba(0,0,0,0.8)" }}>ITO PA RIN BA</div>
        <div style={{ fontFamily: FONT.title, fontSize: 112, lineHeight: 1.04, color: "#f4f1e6", textShadow: "0 8px 30px rgba(0,0,0,0.8)" }}>BUKAS?</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start, so use word(n, "x") - f0) ----------
/** 01 Labels. The lot at night, both figures already at their plots facing each other. On "ikaw" BIDA lifts a hand to
 *  the viewer and his label fades in; on "Tonton" Tonton nods and his label follows; on "lupa" both look down at the
 *  ground; on "hollow" both turn to their piles of blocks. */
const Shot01: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ikaw = word(1, "ikaw") - f0;
  const tonton = word(1, "Tonton") - f0;
  const lupa = word(1, "lupa") - f0;
  const hollow = word(1, "hollow") - f0;
  const wave = ease(ramp(frame, ikaw - 2, ikaw + 8)) * (1 - ease(ramp(frame, ikaw + 24, ikaw + 36)));
  const nod = Math.sin(Math.PI * ramp(frame, tonton, tonton + 14)) * 0.12;
  const down = 0.22 * ease(ramp(frame, lupa, lupa + 10)) * (1 - ease(ramp(frame, hollow - 4, hollow + 6)));
  const toPile = ease(ramp(frame, hollow, hollow + 8));
  return (
    <Cam dur={dur} from={1.0} to={1.05} origin="50% 70%">
      <Svg>
        <LoteGabi>
          <Stick x={LT.left.stand} floor={FLOOR} facing={1} look={BIDA} lookAt={toPile > 0 ? 0.9 : 0.1 - 0.1 * wave} brows={0.3 + 0.3 * wave}
            pose={{ ...STAND, armF: [0.08 + 1.9 * wave, 0.05 + 0.6 * wave], headTilt: down - 0.05 * wave }} />
          <Stick x={LT.right.stand} floor={FLOOR} facing={-1} look={TONTON} lookAt={toPile > 0 ? 0.9 : 0.3} brows={0.2}
            pose={{ ...STAND, headTilt: down + nod }} />
          <Pangalan x={LT.left.stand} y={870} name="IKAW" trait="STARTER" on={ease(ramp(frame, ikaw, ikaw + 12))} />
          <Pangalan x={LT.right.stand} y={870} name="TONTON" trait="FINISHER" on={ease(ramp(frame, tonton, tonton + 12))} />
        </LoteGabi>
      </Svg>
    </Cam>
  );
};

/** 02 Day 1, your plot close. From frame 22 BIDA lays a block every eleven frames, bending to each spot: eight
 *  blocks, two courses, done by "agad". Brows up on "mabilis": he is enjoying this. */
const WALL2 = { x: 120, cols: 4 };
const LAY2 = Array.from({ length: 8 }, (_, i) => 22 + i * 11);
const Shot02: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const mabilis = word(2, "mabilis") - f0;
  const idx = Math.min(7, Math.max(0, Math.floor((frame - LAY2[0] + 6) / 11)));
  const t0 = LAY2[idx] - 6;
  const active = frame >= LAY2[0] - 10 && frame < LAY2[7] + 6;
  const b = active ? Math.sin(Math.PI * Math.max(0, Math.min(1, (frame - t0) / 11))) : 0;
  const p = blokePos(idx, WALL2.cols, NBW, NBH);
  const target: [number, number] = [WALL2.x + p.left + p.width / 2, NF + p.top - 4];
  const bx = 330;
  const facing: 1 | -1 = target[0] < bx ? -1 : 1;
  const rest: [number, number] = [bx + 60 * facing, NF - 340];
  const hand: [number, number] = [rest[0] + (target[0] - rest[0]) * b, rest[1] + (target[1] - rest[1]) * b];
  const laid = LAY2.filter((f) => frame >= f).length;
  const up = ease(ramp(frame, mabilis, mabilis + 8));
  return (
    <Cam dur={dur} from={1.0} to={1.07} origin="45% 68%">
      <Svg>
        <LoteMalapit side={-1} pile={Math.max(2, 6 - Math.floor(laid / 2))}>
          <Pader x={WALL2.x} base={NF} n={laid} cols={WALL2.cols} bw={NBW} bh={NBH} />
          <Stick x={bx} floor={NF} scale={1.3} facing={facing} look={BIDA} lookAt={0.8} brows={0.4 + 0.4 * up}
            pose={active ? bendPose(b) : STAND} reach={active ? { handF: hand } : {}} holdF={active && b > 0.2 && b < 0.98 && frame < LAY2[idx] ? <HeldBloke scale={0.9} /> : undefined} />
        </LoteMalapit>
      </Svg>
    </Cam>
  );
};

/** 03 Day 1, Tonton's plot close. From "isang" he lays four blocks, one every twelve frames, one course. On "tuwid"
 *  he lifts a plumb line beside the wall and watches it settle; on "matibay" his other hand pats the top. */
const WALL3 = { x: 580, cols: 4 };
const Shot03: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const isang = word(3, "isang") - f0;
  const tuwid = word(3, "tuwid") - f0;
  const matibay = word(3, "matibay") - f0;
  const LAY = Array.from({ length: 4 }, (_, i) => isang + i * 12);
  const idx = Math.min(3, Math.max(0, Math.floor((frame - LAY[0] + 6) / 12)));
  const laying = frame >= LAY[0] - 10 && frame < LAY[3] + 6;
  const b = laying ? Math.sin(Math.PI * Math.max(0, Math.min(1, (frame - (LAY[idx] - 6)) / 12))) : 0;
  const p = blokePos(idx, WALL3.cols, NBW, NBH);
  const target: [number, number] = [WALL3.x + p.left + p.width / 2, NF + p.top - 4];
  const tx = 780;
  const facing: 1 | -1 = laying ? (target[0] < tx ? -1 : 1) : 1;
  const rest: [number, number] = [tx + 60 * facing, NF - 340];
  const laid = LAY.filter((f) => frame >= f).length;
  const plumb = ease(ramp(frame, tuwid - 4, tuwid + 10));
  const sway = 14 * Math.sin((frame - tuwid) / 4) * Math.exp(-Math.max(0, frame - tuwid) / 18);
  const pat = Math.sin(Math.PI * ramp(frame, matibay - 2, matibay + 12));
  const handF: [number, number] | undefined = laying ? [rest[0] + (target[0] - rest[0]) * b, rest[1] + (target[1] - rest[1]) * b] : plumb > 0 ? [tx + 150 + 20 * plumb, NF - 340 - 120 * plumb] : undefined;
  const handB: [number, number] | undefined = pat > 0 ? [tx - 110, NF - NBH - 6 - 40 * (1 - pat)] : undefined;
  return (
    <Cam dur={dur} from={1.0} to={1.07} origin="55% 68%">
      <Svg>
        <LoteMalapit side={1} pile={Math.max(3, 6 - laid)}>
          <Pader x={WALL3.x} base={NF} n={laid} cols={WALL3.cols} bw={NBW} bh={NBH} />
          <Stick x={tx} floor={NF} scale={1.3} facing={facing} look={TONTON} lookAt={0.7} brows={0.2}
            pose={laying ? bendPose(b) : { ...STAND, lean: 0.05 * pat }} reach={{ ...(handF ? { handF } : {}), ...(handB ? { handB } : {}) }}
            holdF={plumb > 0 && !laying ? <Hulog len={340} sway={sway} /> : undefined} />
        </LoteMalapit>
      </Svg>
    </Cam>
  );
};

/** 04 Day 10, your plot close. The two-course wall stands as it was; BIDA looks down at it. On "nagsawa" his head
 *  drops and his eyes close for a slow beat. On "Nagsimula" he turns, walks to the empty ground beside it, and on
 *  "bago" and "tabi" sets the first two blocks of a new wall. */
const STUB4 = { x: 600, cols: 3 };
const Shot04: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const nagsawa = word(4, "nagsawa") - f0;
  const nagsimula = word(4, "Nagsimula") - f0;
  const bago = word(4, "bago") - f0;
  const tabi = word(4, "tabi") - f0;
  const drop = ease(ramp(frame, nagsawa, nagsawa + 12));
  const walking = frame >= nagsimula && frame < nagsimula + 26;
  const dist = Math.min(280, Math.max(0, frame - nagsimula) * 11);
  const w = walkTo(620, 1, dist, 280, { scale: 1.3, settle: 90 });
  const arrived = frame >= nagsimula + 26;
  const laySet = [bago, tabi];
  const li = frame < tabi - 6 ? 0 : 1;
  const b = arrived ? Math.sin(Math.PI * Math.max(0, Math.min(1, (frame - (laySet[li] - 7)) / 12))) : 0;
  const p = blokePos(li, STUB4.cols, NBW, NBH);
  const target: [number, number] = [STUB4.x + p.left + p.width / 2, NF + p.top - 4];
  const rest: [number, number] = [900 - 60, NF - 340];
  const hand: [number, number] = [rest[0] + (target[0] - rest[0]) * b, rest[1] + (target[1] - rest[1]) * b];
  const laid = laySet.filter((f) => frame >= f).length;
  const x = arrived ? 900 : w.x;
  const facing: 1 | -1 = frame < nagsimula ? -1 : arrived ? -1 : 1;
  const pose = frame < nagsimula ? { ...STAND, lean: 0.06 + 0.1 * drop, headTilt: 0.2 + 0.3 * drop, armF: [0.3, 0.9] as const, armB: [-0.1, 0.1] as const } : walking ? w.pose : bendPose(b);
  return (
    <Cam dur={dur} from={1.0} to={1.06} origin="50% 68%">
      <Svg>
        <LoteMalapit side={-1} pile={2}>
          <Pader x={120} base={NF} n={8} cols={4} bw={NBW} bh={NBH} />
          <Pader x={STUB4.x} base={NF} n={laid} cols={STUB4.cols} bw={NBW} bh={NBH} />
          <Stick x={x} floor={NF} scale={1.3} facing={facing} look={BIDA} lookAt={frame < nagsimula ? 0.9 : 0.6} brows={frame < nagsimula ? 0.15 * (1 - drop) : 0.5}
            eyesClosed={frame >= nagsawa + 8 && frame < nagsawa + 30} pose={pose} reach={arrived ? { handF: hand } : {}}
            holdF={arrived && b > 0.2 && frame < laySet[li] ? <HeldBloke scale={0.9} /> : undefined} />
        </LoteMalapit>
      </Svg>
    </Cam>
  );
};

/** 05 Day 30, wide. Three knee-high stubs on the left, BIDA standing among them with a block in his hand, looking
 *  from one to the next; on "tuhod" he bends and measures one against his knee. On the right Tonton's wall is
 *  waist high and he sets two more blocks on top. */
const Shot05: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tatlo = word(5, "tatlo") - f0;
  const tuhod = word(5, "tuhod") - f0;
  const look = frame < tatlo ? 0.6 : frame < tatlo + 20 ? -0.4 : frame < tatlo + 40 ? 0.9 : 0.4;
  const knee = ease(ramp(frame, tuhod - 4, tuhod + 10));
  const bx = 460;
  const LAY = [30, 90];
  const li = frame < LAY[1] - 8 ? 0 : 1;
  const b = Math.sin(Math.PI * Math.max(0, Math.min(1, (frame - (LAY[li] - 8)) / 14)));
  const laid = 24 + LAY.filter((f) => frame >= f).length;
  const p = blokePos(24 + li, RW.cols, LT.bw, LT.bh);
  const target: [number, number] = [RW.x + p.left + p.width / 2, FLOOR + p.top - 4];
  const tx = TX;
  const rest: [number, number] = [tx - 50, FLOOR - 330];
  const hand: [number, number] = [rest[0] + (target[0] - rest[0]) * b, rest[1] + (target[1] - rest[1]) * b];
  return (
    <Cam dur={dur} from={1.0} to={1.04} origin="50% 70%">
      <Svg>
        <LoteGabi pileL={3} pileR={3}>
          <Stubs count={3} />
          <Stick x={bx} floor={FLOOR} facing={-1} look={BIDA} lookAt={look} brows={0.15}
            pose={{ ...STAND, lean: 0.08 + 0.3 * knee, headTilt: 0.15 + 0.25 * knee, armB: [0.2, 0.1] }}
            reach={knee > 0.05 ? { handF: [bx - 40 - 40 * knee, FLOOR - 330 + 190 * knee] } : {}} holdB={<HeldBloke />} />
          <Pader x={RW.x} base={FLOOR} n={laid} cols={RW.cols} />
          <Stick x={tx} floor={FLOOR} facing={-1} look={TONTON} lookAt={0.8} brows={0.2} pose={{ ...STAND, lean: 0.06 * b, armB: [-0.15, 0.2] }} reach={{ handF: hand }}
            holdF={b > 0.15 && frame < LAY[li] ? <HeldBloke scale={0.9} /> : undefined} />
        </LoteGabi>
      </Svg>
    </Cam>
  );
};

/** 06 The montage. Insert: a big section of Tonton's wall, his arm and trowel setting the newest block, the lot
 *  blurred behind. From "isa" the day counter ticks every six frames and the wall climbs from waist to shoulder. */
const INS = { x: 65, base: 1560, cols: 6, bw: 158, bh: 79 };
const Shot06: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const isa = word(6, "isa") - f0;
  const steps = Math.max(0, Math.min(MONTAGE_STEPS, Math.floor((frame - isa) / 6) + 1));
  const n = 36 + Math.round((steps * 36) / MONTAGE_STEPS);
  const p = blokePos(Math.max(0, n - 1), INS.cols, INS.bw, INS.bh);
  const hand: [number, number] = [INS.x + p.left + p.width / 2 + 30, INS.base + p.top - 50];
  const lastTick = steps > 0 ? isa + (steps - 1) * 6 : -100;
  const tap = flick(frame, lastTick, 6);
  return (
    <>
      <Blurred px={12} dim={0.45}>
        <Svg>
          <LoteGabi pileL={3} pileR={3}>
            <Stubs count={3} />
            <Pader x={RW.x} base={FLOOR} n={26} cols={RW.cols} />
          </LoteGabi>
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 60%">
        <Svg bg="transparent">
          <ellipse cx={540} cy={1200} rx={560} ry={560} fill="url(#ltPool)" />
          <Pader x={INS.x} base={INS.base} n={n} cols={INS.cols} bw={INS.bw} bh={INS.bh} />
          <path d={`M-20,${INS.base + 2} L1100,${INS.base + 2}`} stroke="#3a3c38" strokeWidth={10} />
          <BrasoKutsara hand={hand} body={TONTON.body} tap={tap} />
        </Svg>
      </Cam>
    </>
  );
};

/** 07 The Split. A year, wide, slow push-in: five stubs on the left with BIDA standing among them, a block still in
 *  his hand; on "Lima" he looks back over them. On the right the wall is finished, a door in it, Tonton's hand on the
 *  jamb; on "pinto" the light inside comes up: the first yellow in the video. BIDA turns his head to it. */
const Shot07: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const lima = word(7, "Lima") - f0;
  const tonton = word(7, "Tonton") - f0;
  const pinto = word(7, "pinto") - f0;
  const glow = ease(ramp(frame, pinto, pinto + 24));
  const back = ease(ramp(frame, lima, lima + 10)) * (1 - ease(ramp(frame, tonton, tonton + 10)));
  const turn = ease(ramp(frame, pinto, pinto + 12));
  const bx = 420;
  const tx = TX;
  return (
    <Cam dur={dur} from={1.0} to={1.04} origin="50% 70%">
      <Svg>
        <LoteGabi glow={glow} pileL={2} pileR={0}>
          <Stubs count={5} />
          <Stick x={bx} floor={FLOOR} facing={1} look={BIDA} lookAt={0.6 - 1.4 * back + 0.4 * turn} brows={0.15 + 0.4 * turn}
            pose={{ ...STAND, lean: 0.04, headTilt: 0.1 * back - 0.06 * turn, armF: [0.15, 0.1] }} holdB={<HeldBloke />} />
          <Pader x={RW.x} base={FLOOR} n={RW.cols * 18} cols={RW.cols} door={{ col: 1, cols: 2, courses: 16 }} glow={glow} />
          <Stick x={tx} floor={FLOOR} facing={-1} look={TONTON} lookAt={0.8} brows={0.3} pose={{ ...STAND, lean: 0.03, armB: [-0.1, 0.1] }}
            reach={{ handF: [RW.x + 3 * LT.bw - 2, FLOOR - 400] }} />
        </LoteGabi>
      </Svg>
    </Cam>
  );
};

/** 08 The line, composed like a poster: the lot blurred behind (the lit door still glowing), BIDA centred facing the
 *  viewer. He lifts one finger on "isang", holds it through "tinapos", opens the other hand wide on "limang" and lets
 *  both fall on "sinimulan"; then the question comes up above him. */
const Shot08: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const isang = word(8, "isang") - f0;
  const limang = word(8, "limang") - f0;
  const sinimulan = word(8, "sinimulan") - f0;
  const one = ease(ramp(frame, isang - 3, isang + 8)) * (1 - ease(ramp(frame, sinimulan + 10, sinimulan + 24)));
  const five = ease(ramp(frame, limang - 3, limang + 8)) * (1 - ease(ramp(frame, sinimulan + 10, sinimulan + 24)));
  const nod = Math.sin(Math.PI * ramp(frame, sinimulan, sinimulan + 14)) * 0.08;
  return (
    <>
      <Blurred px={10} dim={0.45}>
        <Svg>
          <LoteGabi glow={1} pileL={2} pileR={0}>
            <Stubs count={5} />
            <Pader x={RW.x} base={FLOOR} n={RW.cols * 18} cols={RW.cols} door={{ col: 1, cols: 2, courses: 16 }} glow={1} />
          </LoteGabi>
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.04} to={1.1} origin="50% 72%">
        <Svg bg="transparent">
          <Stick x={540} floor={1690} scale={1.08} look={BIDA} lookAt={0} brows={0.4}
            pose={{ ...STAND, armF: [2.3 * one, 0.4 * one], armB: [-1.1 * five, 0.5 * five], lean: 0.02, headTilt: nod }} />
        </Svg>
      </Cam>
      <Tanong at={sinimulan + 14} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "BAKANTENG LOTE · GABI", render: (d, f0) => <Shot01 dur={d} f0={f0} /> },
  { at: st(2), place: "PADER MO · ARAW 1", render: (d, f0) => <Shot02 dur={d} f0={f0} /> },
  { at: st(3), place: "PADER NI TONTON · ARAW 1", render: (d, f0) => <Shot03 dur={d} f0={f0} /> },
  { at: st(4), place: "PADER MO · ARAW 10", render: (d, f0) => <Shot04 dur={d} f0={f0} /> },
  { at: st(5), place: "BAKANTENG LOTE · ARAW 30", render: (d, f0) => <Shot05 dur={d} f0={f0} /> },
  { at: st(6), place: "PADER NI TONTON · GABI-GABI", render: (d, f0) => <Shot06 dur={d} f0={f0} /> },
  { at: st(7), place: "BAKANTENG LOTE · ISANG TAON", render: (d, f0) => <Shot07 dur={d} f0={f0} /> },
  { at: st(8), place: "BAKANTENG LOTE · ANG PINTO", render: (d, f0) => <Shot08 dur={d} f0={f0} /> },
];

/** Soft, physical sounds only: crickets all through, a tick for each block and each counter step, wind, one ding. */
const SFX: Fx[] = [
  ...Array.from({ length: Math.ceil(T.TOTAL / 120) }).map((_, i): Fx => ["ph-crickets", i * 120, 0.09, 120]),
  ["tick", word(1, "ikaw"), 0.22, 4], ["tick", word(1, "Tonton"), 0.22, 4],
  ...LAY2.map((f): Fx => ["tick", st(2) + f, 0.16, 4]),
  ...[0, 1, 2, 3].map((i): Fx => ["tick", word(3, "isang") + i * 12, 0.2, 4]),
  ["sub-hit", word(4, "nagsawa"), 0.1, 40],
  ["gravel-steps", word(4, "Nagsimula"), 0.16, 30],
  ["tick", word(4, "bago"), 0.2, 4], ["tick", word(4, "tabi"), 0.2, 4],
  ["fc-wind", st(5), 0.2, 110],
  ["tick", st(5) + 30, 0.18, 4], ["tick", st(5) + 90, 0.18, 4],
  ...Array.from({ length: MONTAGE_STEPS }).map((_, i): Fx => ["tick", word(6, "isa") + i * 6, 0.2, 4]),
  ["fc-wind", st(7), 0.22, 130], ["sub-hit", st(7), 0.12, 40], ["ding", word(7, "pinto") + 6, 0.14, 54],
  ["ding", word(8, "sinimulan") + 14, 0.14, 54],
];

const BEDS: Bed[] = [
  { file: "ph-mystery", loop: 360, from: 0, to: T.TOTAL, vol: 0.24, gain: (f) => 1 + 0.35 * ease(ramp(f, st(7), st(7) + 30)) },
];

export const StarterFinisher: React.FC = () => (
  <Episode ep="sf" voice={VOICE} t={T} title="DALAWANG PADER" shots={SHOTS} sfx={SFX} beds={BEDS} hud={(f) => ({ label: "ARAW", value: String(day(f)).padStart(3, "0") })} />
);
