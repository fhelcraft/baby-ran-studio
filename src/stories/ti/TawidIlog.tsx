import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BIDA, lookOf } from "../../kit/Cast";
import { type Bed, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { Cam } from "../../kit/Overlays";
import { gait, type Look, type Pose, STAND, Stick } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, ease, ramp, type VoiceLine } from "../../kit/Trivia";
import { Hadlang } from "../../sets/Hagdan";
import { bed, Boulder, depth, type Foam, IL, Ilog, IlogFar, IlogFront, IlogSky } from "../../sets/Ilog";
import { Pangalan } from "../../sets/Lote";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * Mindset KARERA: TAPANG (ikaw, BIDA) vs TIYAGA (Tonton) vs TAKOT (Jepoy) vs PLANO (Tol) across one river at night,
 * seen in cross-section so the bed, the stones and the waders' legs show under the translucent water. One continuous
 * shot: a held wide that tracks right with the field and then with Tonton. Jepoy touches the water with one foot and
 * backs up onto the bank (HANGGANG PAMPANG); you charge in first, lose your footing in the chest-deep channel and end up
 * clinging to the boulder (NAANOD); Tol paces the bank with a notebook looking for the perfect crossing and never steps
 * in (PURO PLANO); Tonton, last and slowest, probes every step with a bamboo pole and climbs out on the far bank, where
 * the kubo's lamp turns the frame gold. A cut to the extreme wide of the whole river carries the lesson. Style: dark
 * (mindset look). Script: stories/tawid-ilog/lines.tsv. Fiction, no facts. Voice: Brian.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [10, 10, 10, 12, 12, 12, 10, 12, 12, 10, 10, 40];
const YELLOW: string[][] = [
  ["kabila"], // 01: Apat na tatawid ng ilog. Sino ang makakarating sa kabila?
  [], // 02: Ikaw 'to, matapang. Si Tonton, matiyaga.
  [], // 03: Si Jepoy, matatakutin. Si Tol, puro plano.
  ["pampang"], // 04: Si Jepoy, sumayad pa lang ang paa, bumalik na sa pampang.
  ["tinangay"], // 05: Ikaw, sumugod agad. Sa gitna, tinangay ka ng agos.
  ["plano"], // 06: Si Tol, nasa pampang pa rin. Hinahanap pa ang perpektong tawiran.
  ["hakbang"], // 07: Si Tonton, may hawak na kawayan. Isang hakbang. Tapos isa pa.
  ["kabila"], // 08: Hanggang sa siya lang ang nakarating sa kabila.
  ["buhay"], // 09: Ganyan din sa tunay na buhay. Sa negosyo, sa pag-aaral, sa pangarap mo.
  ["pampang"], // 10: Ang takot, hindi umaalis sa pampang. Ang puro plano, hindi rin.
  ["nauubos"], // 11: Ang tapang, nauubos sa gitna.
  ["tiyaga"], // 12: Ang tiyaga lang ang nakakarating. Isang hakbang bawat araw, hanggang sa kabila.
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const TI_TOTAL = T.TOTAL;
const { st, word, wf } = T;

const TONTON = lookOf("TONTON");
const JEPOY = lookOf("JEPOY");
const TOL = lookOf("TOL");
const SC = 0.62; // figure scale in the river world
const HIPH = 236;
type P = [number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp2 = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const outQuad = (t: number) => 1 - (1 - clamp01(t)) ** 2;
const outPow = (t: number, p: number) => 1 - (1 - clamp01(t)) ** p;
const inQuad = (t: number) => clamp01(t) ** 2;
const hex = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `#${A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, "0")).join("")}`;
};
/** The look of one who has dropped out: colours pulled toward grey by `t`. */
const greyed = (look: Look, t: number): Look => ({
  ...look,
  body: mix(look.body, "#5c5c62", 0.8 * t),
  skin: mix(look.skin ?? C.skin, "#86847c", 0.8 * t),
  ...(look.bandana ? { bandana: mix(look.bandana, "#6a4a48", 0.8 * t) } : {}),
  ...(look.shortHair ? { shortHair: mix(look.shortHair, "#4a4a4f", 0.8 * t) } : {}),
});

// ---------- the race, in absolute frames ----------
const RS = word(1, "Sino"); // the crossing starts
const TS = RS; // Tonton sets off with the others, at his own pace
const F4a = word(4, "sumayad"); // Jepoy's foot touches the water
const F4 = word(4, "bumalik"); // he hops back
const F4b = word(4, "pampang"); // HANGGANG PAMPANG
const F5b = word(5, "gitna"); // you reach the middle
const F5 = word(5, "tinangay"); // you lose your footing
const F5c = F5 + 24; // NAANOD
const F6 = word(6, "Hinahanap"); // Tol sits down with the notebook
const F6b = word(6, "tawiran"); // PURO PLANO
const K1 = word(7, "Isang"); // push in on Tonton
const ARRIVE = st(8) - 16; // Tonton steps onto the far bank
const GOLD = word(8, "nakarating"); // the lamp flares
const WAVE = word(8, "kabila"); // he waves back across
const P0 = { tonton: -620, tol: -470, jepoy: -320, bida: -170 };
const TX = 1063; // where Tonton stops on the far bank
/** Tonton's pace: a steady walk on the bank, a little slower once the water is at his knees; he still arrives last-to-leave, first-to-finish. */
const V1 = 1.95;
const FB = 450; // the frame his pace settles into the water pace
const XB = P0.tonton + V1 * (FB - TS);
const V2 = (TX - XB) / (ARRIVE - FB);
const tontonX = (f: number) => {
  const ff = Math.max(TS, Math.min(ARRIVE, f));
  const xa = P0.tonton + V1 * (ff - TS);
  const xb = XB + V2 * (ff - FB);
  return lerp(xa, xb, ease(ramp(ff, FB - 30, FB + 30)));
};
const BX_FALL = 560; // where you go under
const bidaWadeX = (f: number) => lerp(P0.bida, BX_FALL, outPow((f - RS) / (F5b - RS), 1.5));
const JEDGE = -120; // where Jepoy peers at the water
const JBACK = -170; // where he ends up
const jepoyX = (f: number) => (f < F4 ? lerp(P0.jepoy, JEDGE, outQuad((f - RS) / 70)) : lerp(JEDGE, JBACK, ease(ramp(f, F4, F4 + 16))));
/** Tol's pacing: (frame, x) keys; he walks between them and stands at each. */
const TOL_KEYS: [number, number][] = [[RS, P0.tol], [100, -340], [170, -340], [230, -460], [420, -460], [560, -320], [640, -320], [700, -400], [F6, -400]];
const tolSeg = (f: number) => {
  for (let i = 0; i < TOL_KEYS.length - 1; i++) {
    const [f0, x0] = TOL_KEYS[i];
    const [f1, x1] = TOL_KEYS[i + 1];
    if (f < f1) return { f0, x0, f1, x1, moving: x0 !== x1 };
  }
  const [f1, x1] = TOL_KEYS[TOL_KEYS.length - 1];
  return { f0: f1, x0: x1, f1, x1, moving: false };
};
const tolX = (f: number) => {
  const s = tolSeg(f);
  return s.moving ? lerp(s.x0, s.x1, ease(ramp(f, s.f0, s.f1))) : s.x1;
};

/** Arm swing and lean for a walking figure from the gait phase; `sp` 0..1 is how fast it is moving. */
const walkPose = (phase: number, sp: number, lean: number): Pose => {
  const s = Math.sin(phase * Math.PI * 2);
  return { ...STAND, armF: [-0.4 * sp * s, 0.3 + 0.3 * sp], armB: [0.4 * sp * s, 0.3 + 0.3 * sp], legF: [0, 0], legB: [0, 0], lean: lean * (0.4 + 0.6 * sp), headTilt: 0.05 };
};

interface Fig {
  hip: P;
  footF: P;
  footB: P;
  handF?: P;
  handB?: P;
  facing: 1 | -1;
  pose: Pose;
  lookAt: number;
  brows: number;
  closed?: boolean;
  pole?: { tip: P; top: P }; // Tonton's bamboo
  note?: number; // Tol's notebook, 0..1 open in the back hand
}
const lerpFig = (a: Fig, b: Fig, t: number, facing: 1 | -1): Fig => ({
  hip: lerp2(a.hip, b.hip, t),
  footF: lerp2(a.footF, b.footF, t),
  footB: lerp2(a.footB, b.footB, t),
  handF: a.handF && b.handF ? lerp2(a.handF, b.handF, t) : t < 0.5 ? a.handF : b.handF,
  handB: a.handB && b.handB ? lerp2(a.handB, b.handB, t) : t < 0.5 ? a.handB : b.handB,
  facing,
  pose: {
    armF: [lerp(a.pose.armF[0], b.pose.armF[0], t), lerp(a.pose.armF[1], b.pose.armF[1], t)],
    armB: [lerp(a.pose.armB[0], b.pose.armB[0], t), lerp(a.pose.armB[1], b.pose.armB[1], t)],
    legF: [0, 0],
    legB: [0, 0],
    lean: lerp(a.pose.lean, b.pose.lean, t),
    headTilt: lerp(a.pose.headTilt ?? 0, b.pose.headTilt ?? 0, t),
  },
  lookAt: lerp(a.lookAt, b.lookAt, t),
  brows: lerp(a.brows, b.brows, t),
  closed: t < 0.5 ? a.closed : b.closed,
  pole: a.pole && b.pole ? { tip: lerp2(a.pole.tip, b.pole.tip, t), top: lerp2(a.pole.top, b.pole.top, t) } : t < 0.5 ? a.pole : b.pole,
  note: lerp(a.note ?? 0, b.note ?? 0, t),
});
const headTopOf = (fig: Fig) => fig.hip[1] - (190 + 18 + 136) * SC;
/** Standing on the ground at `x` (feet apart); `bob` lifts the hip. */
const standFig = (x: number, facing: 1 | -1, pose: Pose, bob = 0): Fig => ({
  hip: [x, bed(x) - HIPH * SC + bob],
  footF: [x + facing * 16, bed(x + facing * 16)],
  footB: [x - facing * 16, bed(x - facing * 16)],
  facing,
  pose,
  lookAt: 0.5,
  brows: 0.2,
});
/** Chest-deep water pulls the body: a forward lean and the arms held up out of it. */
const wadeLean = (x: number) => 0.1 + 0.2 * clamp01(depth(x) / 250);

const Draw: React.FC<{ fig: Fig; look: Look }> = ({ fig, look }) => (
  <Stick x={fig.hip[0]} floor={0} hip={fig.hip} scale={SC} facing={fig.facing} look={look} pose={fig.pose} lookAt={fig.lookAt} brows={fig.brows} eyesClosed={fig.closed}
    reach={{ footF: fig.footF, footB: fig.footB, handF: fig.handF, handB: fig.handB }} />
);

/** Tonton's bamboo pole, drawn before him so his hands close over it. */
const Kawayan: React.FC<{ pole: { tip: P; top: P } }> = ({ pole: { tip, top } }) => {
  const nodes = [0.18, 0.36, 0.54, 0.72, 0.9];
  return (
    <g>
      <line x1={tip[0]} y1={tip[1]} x2={top[0]} y2={top[1]} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
      <line x1={tip[0]} y1={tip[1]} x2={top[0]} y2={top[1]} stroke="#b7a86a" strokeWidth={8} strokeLinecap="round" />
      {nodes.map((t) => <circle key={t} cx={lerp(tip[0], top[0], t)} cy={lerp(tip[1], top[1], t)} r={5.5} fill="#8d7f4c" stroke={C.ink} strokeWidth={2} />)}
    </g>
  );
};

/** Tol's notebook in the back hand (drawn after him), and the pen in the front hand. */
const Kwaderno: React.FC<{ fig: Fig }> = ({ fig }) => {
  if (!fig.handB || !fig.note) return null;
  const [x, y] = fig.handB;
  const f = fig.facing;
  return (
    <g opacity={fig.note}>
      <g transform={`translate(${x},${y}) rotate(${-18 * f})`}>
        <rect x={-30} y={-24} width={60} height={46} rx={3} fill="#d9d2bd" stroke={C.ink} strokeWidth={3} />
        <line x1={0} y1={-24} x2={0} y2={22} stroke="#8d887a" strokeWidth={1.5} />
        {[-14, -6, 2, 10].map((ly) => <line key={ly} x1={-24} y1={ly} x2={-5} y2={ly} stroke="#8d887a" strokeWidth={1.5} />)}
        <path d="M6,-10 l10,10 M6,0 l12,-12" stroke="#8d887a" strokeWidth={1.5} />
      </g>
      {fig.handF ? <line x1={fig.handF[0]} y1={fig.handF[1]} x2={fig.handF[0] + 10 * f} y2={fig.handF[1] - 22} stroke="#e9e4d4" strokeWidth={4} strokeLinecap="round" /> : null}
    </g>
  );
};

// ---------- the four ----------
/** JEPOY (TAKOT): arms crossed on the bank, trots to the edge, peers at the water, touches it with one foot, hops back. */
const jepoyFig = (f: number): Fig => {
  const crossed: Pose = { ...STAND, armF: [0.6, -2.2], armB: [0.5, -2.1], lean: -0.03, headTilt: -0.1 + 0.04 * Math.sin(f / 2.3) };
  const idle: Fig = { ...standFig(P0.jepoy, 1, crossed, 3 * Math.abs(Math.sin((f + 7) / 6))), lookAt: 0.9, brows: 0.75 };
  if (f < RS) return idle;
  const x = jepoyX(f);
  const g = gait(P0.jepoy, 1, x - P0.jepoy, bed, { stride: 86, lift: 24, scale: SC, hipH: HIPH });
  const sp = f < RS + 70 ? 1 : 0;
  const trot: Fig = { hip: g.hip, footF: g.footF, footB: g.footB, facing: 1, pose: walkPose(g.phase, sp, 0.12), lookAt: 0.8, brows: 0.6 };
  if (f < RS + 12) return lerpFig(idle, trot, ease(ramp(f, RS, RS + 12)), 1);
  // peering: rocks forward and back, one hand half raised as if to touch the water
  const u = f - (RS + 70);
  const rock = 0.5 + 0.5 * Math.sin(u / 22);
  const peer: Fig = {
    ...standFig(JEDGE, 1, { ...STAND, armF: [0.9, -1.4], armB: [0.5, -2.1], lean: lerp(0.08, 0.32, rock), headTilt: lerp(0.1, 0.34, rock) }),
    lookAt: 0.95, brows: 0.8,
  };
  if (f < RS + 84) return lerpFig(trot, peer, ease(ramp(f, RS + 70, RS + 84)), 1);
  if (f < F4a - 14) return peer;
  // the toe touches the water, then snaps back
  const dip = ease(ramp(f, F4a - 14, F4a + 2)) * (1 - ease(ramp(f, F4a + 14, F4a + 22)));
  const touch: Fig = {
    ...peer,
    footF: [lerp(JEDGE + 16, IL.edgeL + 16, dip), lerp(bed(JEDGE + 16), IL.WS - 2, dip)],
    footB: [lerp(JEDGE - 22, JEDGE + 10, dip), 0],
    hip: [lerp(JEDGE - 6, -50, dip), bed(JEDGE) - HIPH * SC + 10 * dip],
    pose: { ...STAND, armF: [lerp(0.9, 1.5, dip), lerp(-1.4, -0.6, dip)], armB: [lerp(0.5, -0.9, dip), lerp(-2.1, 0.2, dip)], lean: lerp(0.3, 0.42, dip), headTilt: 0.34 },
    closed: f >= F4a + 10 && f < F4a + 16,
    brows: 0.9,
  };
  if (f < F4) return touch;
  // the hop back onto the bank, then arms crossed again, shivering
  const k = ease(ramp(f, F4, F4 + 16));
  const arc = Math.sin(Math.PI * k) * 46;
  const land: Fig = {
    ...standFig(JBACK, 1, { ...STAND, armF: [2.2, -0.2], armB: [2.0, -0.1], lean: -0.26, headTilt: -0.2 }),
    lookAt: 0.9, brows: 1,
  };
  const mid: Fig = lerpFig(touch, land, k, 1);
  const hop: Fig = { ...mid, hip: [mid.hip[0], mid.hip[1] - arc], footF: [lerp(touch.footF[0], land.footF[0], k), bed(JBACK) - arc * 0.8], footB: [lerp(touch.footB[0], land.footB[0], k), bed(JBACK) - arc * 0.8] };
  if (f < F4 + 16) return hop;
  const settle = ease(ramp(f, F4 + 16, F4 + 40));
  const shiver: Fig = { ...standFig(JBACK, 1, { ...crossed, lean: -0.1, headTilt: -0.05 + 0.05 * Math.sin(f / 2.1) }), lookAt: 0.9, brows: 0.7 };
  return lerpFig(land, shiver, settle, 1);
};

/** IKAW (TAPANG): bouncing on his toes, sprints into the river, slows in the deep water, goes under, surfaces at the boulder. */
const bidaFig = (f: number): Fig => {
  const bob = 5 * Math.abs(Math.sin(f / 4.5));
  const fists: Pose = { ...STAND, armF: [0.8, -2.0], armB: [0.7, -2.0], lean: 0.08, headTilt: 0.06 };
  const idle: Fig = { ...standFig(P0.bida, 1, fists, bob), lookAt: 0.8, brows: 0.4 };
  if (f < RS) return idle;
  const x = bidaWadeX(f);
  const t = clamp01((f - RS) / (F5b - RS));
  const sp = 1.6 * (1 - t) ** 1.2 + 0.4;
  const inWater = clamp01(depth(x) / 120);
  const g = gait(P0.bida, 1, x - P0.bida, bed, { stride: 100 - 30 * inWater, lift: 30 + 10 * Math.min(1, sp), scale: SC, hipH: HIPH });
  const s = Math.sin(g.phase * Math.PI * 2);
  const wade: Pose = { ...STAND, armF: [0.9 - 0.5 * s, -1.2 + 0.4 * s], armB: [0.9 + 0.5 * s, -1.2 - 0.4 * s], lean: 0.3 + 0.12 * inWater, headTilt: 0.02 };
  const run: Fig = {
    hip: g.hip, footF: g.footF, footB: g.footB, facing: 1,
    pose: inWater > 0.2 ? { ...wade, lean: lerp(walkPose(g.phase, Math.min(1, sp), 0.26).lean, wade.lean, inWater) } : walkPose(g.phase, Math.min(1, sp), 0.26),
    lookAt: 0.7, brows: 0.45 + 0.4 * inWater,
  };
  if (f < RS + 10) return lerpFig(idle, run, ease(ramp(f, RS, RS + 10)), 1);
  if (f < F5) return run;
  // under: the current takes his feet, he goes under and is carried to the boulder
  const u = f - F5;
  const under: Fig = {
    hip: [BX_FALL + 30, bed(BX_FALL) - 40],
    footF: [BX_FALL + 90, bed(BX_FALL) - 70],
    footB: [BX_FALL + 60, bed(BX_FALL) - 20],
    facing: 1,
    pose: { ...STAND, armF: [2.6, 0.3], armB: [2.3, 0.4], lean: 0.9, headTilt: 0.3 },
    lookAt: 0.2, brows: 1, closed: true,
  };
  if (u < 14) return lerpFig(run, under, inQuad(u / 14), 1);
  // clinging to the boulder, head and arms out of the water
  const k = ease(ramp(u, 14, 34));
  const cling: Fig = {
    hip: [IL.boulder - 52, 150],
    footF: [IL.boulder - 84, 250],
    footB: [IL.boulder - 104, 262],
    handF: [IL.boulder + 8, IL.boulderTop + 12],
    handB: [IL.boulder - 28, IL.boulderTop + 8],
    facing: 1,
    pose: { ...STAND, lean: 0.34, headTilt: 0.12 + 0.05 * Math.sin(u / 7) },
    lookAt: 0.3, brows: lerp(0.9, 0.2, ease(ramp(u, 50, 90))),
    closed: u >= 34 && u < 44,
  };
  return lerpFig(under, cling, k, 1);
};

/** TOL (PLANO): writes, walks to a spot, points across, writes, walks to another spot... then sits down with the notebook. */
const tolFig = (f: number): Fig => {
  const writePose = (hx: number, hy: number, fac: 1 | -1, jit: number): Partial<Fig> => ({
    handB: [hx + 40 * fac, hy - 86],
    handF: [hx + 48 * fac + 3 * Math.sin(jit), hy - 92 + 2 * Math.cos(jit * 1.3)],
    note: 1,
  });
  const base = (x: number, fac: 1 | -1, lean = 0.12, tilt = 0.3): Fig => ({ ...standFig(x, fac, { ...STAND, lean, headTilt: tilt }), lookAt: 0.6, brows: 0.3 });
  if (f < RS) {
    const b = base(P0.tol, 1);
    return { ...b, ...writePose(b.hip[0], b.hip[1], 1, f / 1.8) };
  }
  const s = tolSeg(f);
  if (s.moving) {
    const dir: 1 | -1 = s.x1 > s.x0 ? 1 : -1;
    const x = tolX(f);
    const g = gait(s.x0, dir, Math.abs(x - s.x0), bed, { stride: 80, lift: 22, scale: SC, hipH: HIPH });
    const k = ease(ramp(f, s.f0, s.f0 + 10)) * (1 - ease(ramp(f, s.f1 - 10, s.f1)));
    const wp = walkPose(g.phase, 0.8, 0.1);
    return { hip: g.hip, footF: g.footF, footB: g.footB, facing: dir, pose: { ...wp, armB: [0.9, -1.5] }, handB: [g.hip[0] + 36 * dir, g.hip[1] - 80], note: 1, lookAt: 0.6 + 0.3 * k, brows: 0.35 };
  }
  // standing: first he looks across and points, then he writes
  const u = f - s.f0;
  const len = s.f1 - s.f0;
  const fac: 1 | -1 = 1;
  const pointT = ease(ramp(u, 6, 18)) * (1 - ease(ramp(u, len * 0.42, len * 0.42 + 14)));
  const b = base(s.x1, fac, lerp(0.12, -0.04, pointT), lerp(0.3, -0.18, pointT));
  const write = writePose(b.hip[0], b.hip[1], fac, f / 1.8);
  const point: Fig = { ...b, pose: { ...b.pose, armF: [lerp(0.3, 1.72, pointT), lerp(0, -0.06, pointT)] }, handB: write.handB, note: 1, lookAt: lerp(0.6, 1, pointT), brows: lerp(0.3, 0.7, pointT) };
  const fig: Fig = pointT > 0.5 ? point : { ...point, handF: write.handF };
  if (f < F6) return fig;
  // sits down on the bank, notebook on his knees, still writing
  const k = ease(ramp(f, F6, F6 + 26));
  const sx = TOL_KEYS[TOL_KEYS.length - 1][1];
  const sit: Fig = {
    hip: [sx, -28],
    footF: [sx + 70, 0],
    footB: [sx + 52, 0],
    handB: [sx + 42, -70],
    handF: [sx + 52 + 3 * Math.sin(f / 1.8), -78 + 2 * Math.cos(f / 1.4)],
    facing: 1,
    pose: { ...STAND, lean: 0.34, headTilt: 0.4 },
    lookAt: 0.4, brows: 0.2, note: 1,
  };
  return lerpFig(fig, sit, k, 1);
};

/** TONTON (TIYAGA): last off the bank, one steady pace, the bamboo probing ahead of every step; on the far bank he turns and waves. */
const poleFor = (hip: P, facing: 1 | -1, ahead: number, lift: number): { tip: P; top: P } => {
  const tipX = hip[0] + facing * ahead;
  const tip: P = [tipX, bed(tipX) - lift];
  const aim: P = [hip[0] + facing * 10, hip[1] - 150];
  const d = Math.hypot(aim[0] - tip[0], aim[1] - tip[1]);
  const L = 330;
  return { tip, top: [tip[0] + ((aim[0] - tip[0]) / d) * L, tip[1] + ((aim[1] - tip[1]) / d) * L] };
};
const along = (p: { tip: P; top: P }, t: number): P => lerp2(p.tip, p.top, t);
const tontonFig = (f: number): Fig => {
  const x0 = P0.tonton;
  const idleHip: P = [x0, bed(x0) - HIPH * SC + 3 * Math.abs(Math.sin((f + 21) / 7))];
  const idlePole = poleFor(idleHip, 1, 34, 0);
  const slide = 0.5 + 0.06 * Math.sin(f / 9);
  const idle: Fig = {
    hip: idleHip, footF: [x0 + 16, 0], footB: [x0 - 16, 0], facing: 1,
    handF: along(idlePole, slide), handB: along(idlePole, 0.36),
    pose: { ...STAND, lean: 0.06, headTilt: 0.14 }, lookAt: 0.5, brows: 0.15, pole: idlePole,
  };
  if (f < TS) return idle;
  const x = tontonX(f);
  const g = gait(x0, 1, x - x0, bed, { stride: 78, lift: 20, scale: SC, hipH: HIPH });
  const inWater = clamp01(depth(x) / 120);
  const swing = Math.max(0, Math.sin(g.phase * Math.PI * 2));
  const pole = poleFor(g.hip, 1, 80 + 28 * swing, 20 * swing);
  const walk: Fig = {
    hip: g.hip, footF: g.footF, footB: g.footB, facing: 1,
    handF: along(pole, 0.56), handB: inWater > 0.3 ? along(pole, 0.45) : undefined,
    pose: { ...walkPose(g.phase, 1, 0.16), armB: [0.3 * Math.sin(g.phase * Math.PI * 2), 0.3], lean: wadeLean(x), headTilt: 0.16 },
    lookAt: 0.55, brows: 0.2 + 0.3 * inWater, pole,
  };
  if (f < TS + 14) return lerpFig(idle, walk, ease(ramp(f, TS, TS + 14)), 1);
  if (f < ARRIVE) return walk;
  // on the far bank: he plants the pole, turns to face the river, then waves back across it
  const u = f - ARRIVE;
  const turn = ease(ramp(u, 8, 26));
  const facing: 1 | -1 = turn < 0.5 ? 1 : -1;
  const planted = { tip: [TX + 34, 0] as P, top: [TX + 34 + 6, -330] as P };
  const wave = f >= WAVE ? ease(ramp(f, WAVE, WAVE + 10)) : 0;
  const wag = 0.25 * Math.sin((f - WAVE) / 3.2) * wave;
  const stand: Fig = {
    hip: [TX, bed(TX) - HIPH * SC],
    footF: [TX - 16, 0], footB: [TX + 16, 0], facing,
    handF: along(planted, 0.5),
    pose: { ...STAND, armB: [lerp(-0.1, 2.55 + wag, wave), lerp(0.1, -0.35, wave)], lean: -0.02, headTilt: lerp(0.1, -0.16, turn) },
    lookAt: lerp(0.5, 0.75, turn), brows: lerp(0.2, 0.55, turn), pole: planted,
  };
  if (u < 8) return lerpFig(walk, { ...stand, facing: 1 }, ease(ramp(u, 0, 8)), 1);
  return stand;
};

/** The question, held on screen from the first frame. */
const Tanong: React.FC<{ lines: [string, string]; gold?: boolean; at?: number; at2?: number; until?: number }> = ({ lines, gold, at = 0, at2, until = Infinity }) => {
  const frame = useCurrentFrame();
  const off = Number.isFinite(until) ? 1 - ease(ramp(frame, until, until + 10)) : 1;
  const o1 = ease(ramp(frame, at, at + 8)) * off;
  const o2 = ease(ramp(frame, at2 ?? at, (at2 ?? at) + 8)) * off;
  if (o1 <= 0) return null;
  const style = (o: number, color: string): React.CSSProperties => ({ fontFamily: FONT.title, fontSize: 84, lineHeight: 1.04, color, letterSpacing: 2, textShadow: "0 8px 30px rgba(0,0,0,0.85)", opacity: o, transform: `translateY(${(1 - o) * 14}px)` });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center" }}>
        <div style={style(o1, "#f4f1e6")}>{lines[0]}</div>
        <div style={style(o2, gold ? C.capYellow : "#f4f1e6")}>{lines[1]}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Labels fade before the camera's edge cuts them: `edge` is the camera (cx, s) of the shot; 1 = fully inside. */
type Edge = { cx: number; s: number } | undefined;
const insideOf = (x: number, edge: Edge) => {
  if (!edge) return 1;
  const sx = 540 + (x - edge.cx) * edge.s;
  return clamp01((sx - 70) / 110) * clamp01((1010 - sx) / 110);
};
const NameTag: React.FC<{ fig: Fig; name: string; trait: string; at: number; f: number; k: number; edge?: Edge; dim?: number }> = ({ fig, name, trait, at, f, k, edge, dim = 1 }) => {
  const on = ease(ramp(f, at, at + 12)) * insideOf(fig.hip[0], edge) * dim;
  if (on <= 0) return null;
  return (
    <g transform={`translate(${fig.hip[0]},${headTopOf(fig) - 100 * k}) scale(${k})`}>
      <Pangalan x={0} y={0} name={name} trait={trait} on={on} />
    </g>
  );
};
const Stopped: React.FC<{ fig: Fig; text: string; at: number; f: number; k: number; edge?: Edge }> = ({ fig, text, at, f, k, edge }) => {
  if (f < at) return null;
  const on = ramp(f, at, at + 10) * insideOf(fig.hip[0], edge);
  if (on <= 0) return null;
  return (
    <g transform={`translate(${fig.hip[0]},${headTopOf(fig) - 170 * k}) scale(${k})`}>
      <Hadlang x={0} y={0} text={text} on={on} />
    </g>
  );
};

const useFigs = (f: number) => ({ b: bidaFig(f), j: jepoyFig(f), t: tolFig(f), n: tontonFig(f) });
type Figs = ReturnType<typeof useFigs>;

/** Everyone in the world, in depth order: Tol and Jepoy on the bank, Tonton, the boulder, you on it. */
const Bodies: React.FC<{ figs: Figs; f: number }> = ({ figs: { b, j, t, n }, f }) => {
  const gJ = ease(ramp(f, F4b + 6, F4b + 36));
  const gB = ease(ramp(f, F5c + 6, F5c + 36));
  const gT = ease(ramp(f, F6b + 6, F6b + 36));
  return (
    <g>
      <Draw fig={t} look={greyed(TOL, gT)} />
      <Kwaderno fig={t} />
      <Draw fig={j} look={greyed(JEPOY, gJ)} />
      {n.pole ? <Kawayan pole={n.pole} /> : null}
      <Draw fig={n} look={TONTON} />
      <Boulder />
      <Draw fig={b} look={greyed(BIDA, gB)} />
    </g>
  );
};

/** Where the water is broken: every wader's waterline, the pole's tip, the splash when you go under. */
const foamOf = ({ b, j, n }: Figs, f: number): Foam[] => {
  const out: Foam[] = [];
  const inRiver = (x: number) => x > IL.edgeL + 10 && x < IL.edgeR - 10;
  if (inRiver(n.hip[0])) out.push({ x: n.hip[0], r: 1 });
  if (n.pole && inRiver(n.pole.tip[0]) && f >= TS && f < ARRIVE) out.push({ x: n.pole.tip[0], r: 0.45 });
  if (inRiver(b.hip[0]) && f < F5 + 14) out.push({ x: b.hip[0] + 6, r: 1.1 });
  if (f >= F5 + 14) out.push({ x: IL.boulder - 60, r: 0.9 });
  if (f >= F5 - 2 && f < F5 + 40) out.push({ x: BX_FALL + 20, r: 1.6, splash: 1 - ramp(f, F5, F5 + 36) });
  if (f >= F4a - 4 && f < F4a + 30) out.push({ x: IL.edgeL + 16, r: 0.6 });
  void j;
  return out;
};

const Labels: React.FC<{ figs: Figs; f: number; k: number; wide?: boolean; edge?: Edge }> = ({ figs: { b, j, t, n }, f, k, wide, edge }) => {
  // Tonton's tag steps aside while he walks under someone else's label
  const near = (x: number, from: number) => (f < from ? 1 : clamp01((Math.abs(n.hip[0] - x) - 120) / 90));
  const dimN = wide ? 1 : Math.min(near(tolX(f), RS + 50), near(jepoyX(f), RS + 50), near(b.hip[0], RS + 50));
  return (
    <g>
      {wide ? null : <NameTag fig={b} name="IKAW" trait="TAPANG" at={word(2, "Ikaw")} f={f} k={k} edge={edge} />}
      <NameTag fig={n} name="TONTON" trait="TIYAGA" at={wide ? 0 : word(2, "Tonton")} f={f} k={k} edge={edge} dim={dimN} />
      {wide ? null : <NameTag fig={j} name="JEPOY" trait="TAKOT" at={word(3, "Jepoy")} f={f} k={k} edge={edge} />}
      {wide ? null : <NameTag fig={t} name="TOL" trait="PLANO" at={word(3, "Tol")} f={f} k={k} edge={edge} />}
      <Stopped fig={j} text="HANGGANG PAMPANG" at={wide ? 0 : F4b} f={f} k={k} edge={edge} />
      <Stopped fig={b} text="NAANOD" at={wide ? 0 : F5c} f={f} k={k} edge={edge} />
      <Stopped fig={t} text="PURO PLANO" at={wide ? 0 : F6b} f={f} k={k} edge={edge} />
    </g>
  );
};

/** A warm wash over the whole frame once the lamp is lit. */
const GoldWash: React.FC<{ gold: number }> = ({ gold }) => (gold <= 0 ? null : <AbsoluteFill style={{ background: C.capYellow, opacity: 0.14 * gold, mixBlendMode: "overlay", pointerEvents: "none" }} />);

// ---------- camera ----------
type CamPos = { cx: number; s: number };
const win = (L: number, R: number): CamPos => ({ cx: (L + R) / 2, s: Math.max(0.5, Math.min(0.8, 930 / (R - L))) });
const lerpCam = (a: CamPos, b: CamPos, t: number): CamPos => ({ cx: lerp(a.cx, b.cx, t), s: lerp(a.s, b.s, t) });
const camAt = (f: number): CamPos => {
  const tx = tontonX(f);
  const bx = f < F5 ? bidaWadeX(f) : IL.boulder - 52;
  let c = win(-760, 300);
  c = lerpCam(c, win(tx - 130, Math.max(bx + 140, 300)), ease(ramp(f, RS, RS + 40)));
  c = lerpCam(c, win(Math.min(tolX(f), jepoyX(f)) - 120, bx + 160), ease(ramp(f, F4b - 20, F4b + 30)));
  c = lerpCam(c, { cx: tx + 60, s: 0.8 }, ease(ramp(f, F6b, F6b + 90)));
  c = lerpCam(c, { cx: tx + 30, s: 0.92 }, ease(ramp(f, K1, K1 + 60)));
  c = lerpCam(c, { cx: TX - 60, s: 0.66 }, ease(ramp(f, ARRIVE - 20, ARRIVE + 50)));
  return c;
};
/** The bank line sits at screen y 1060 whatever the scale: world y 0 maps there. */
const cyFor = (s: number) => -60 / s;

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start) ----------
/** 01-08 The crossing, one continuous shot. */
const Karera: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const f = frame + f0;
  const { cx, s } = camAt(f);
  const cy = cyFor(s);
  const gold = ease(ramp(f, GOLD, GOLD + 40));
  const figs = useFigs(f);
  const k = Math.max(1, Math.min(1.4, 0.82 / s));
  return (
    <>
      <Cam dur={dur} from={1.0} to={1.02} origin="50% 55%">
        <Svg>
          <IlogSky gold={gold} />
          <g transform={`translate(${540 - cx * 0.3 * s},${1000 - cy * 0.3 * s - 520 * s}) scale(${s})`}>
            <IlogFar gold={gold} />
          </g>
          <g transform={`translate(${540 - cx * s},${1000 - cy * s}) scale(${s})`}>
            <Ilog gold={gold} boulder={false}>
              <Bodies figs={figs} f={f} />
            </Ilog>
            <IlogFront foam={foamOf(figs, f)} gold={gold} />
            <Labels figs={figs} f={f} k={k} edge={{ cx, s }} />
          </g>
        </Svg>
      </Cam>
      <GoldWash gold={gold} />
      <Tanong lines={["SINO ANG", "MAKAKATAWID?"]} until={GOLD + 30 - f0} />
    </>
  );
};

/** 09 The whole river from far away: Tonton gold on the far bank, the three grey where they stopped. */
const Kabila: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const f = frame + f0;
  const s = 0.42;
  const cx = 300;
  const cy = cyFor(s) + 120;
  const figs = useFigs(f);
  const k = 0.6 / s;
  return (
    <>
      <Cam dur={dur} from={1.0} to={1.08} origin="55% 55%">
        <Svg>
          <IlogSky gold={1} />
          <g transform={`translate(${540 - cx * 0.3 * s},${1000 - cy * 0.3 * s - 520 * s}) scale(${s})`}>
            <IlogFar gold={1} />
          </g>
          <g transform={`translate(${540 - cx * s},${1000 - cy * s}) scale(${s})`}>
            <Ilog gold={1} boulder={false}>
              <Bodies figs={figs} f={f} />
            </Ilog>
            <IlogFront foam={foamOf(figs, f)} gold={1} />
            <Labels figs={figs} f={f} k={k} wide />
          </g>
        </Svg>
      </Cam>
      <GoldWash gold={1} />
      <Tanong lines={["GANYAN DIN", "SA TUNAY NA BUHAY."]} at={4} at2={word(9, "tunay") - f0} until={st(10) - 10 - f0} />
      <Tanong lines={["TAKOT AT PLANO:", "NASA PAMPANG PA RIN."]} at={st(10) - f0} at2={word(10, "pampang") - f0} until={st(11) - 10 - f0} />
      <Tanong lines={["TAPANG:", "NAUUBOS SA GITNA."]} at={st(11) - f0} at2={word(11, "nauubos") - f0} until={st(12) - 10 - f0} />
      <Tanong lines={["TIYAGA:", "ISANG HAKBANG BAWAT ARAW."]} gold at={st(12) - f0} at2={word(12, "Isang") - f0} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "PAMPANG · GABI", render: (d, f0) => <Karera dur={d} f0={f0} /> },
  { at: st(9), place: "ANG ILOG · BUONG TAWIRAN", render: (d, f0) => <Kabila dur={d} f0={f0} /> },
];
const placeOf = (f: number) =>
  f < st(9)
    ? f < RS + 40 ? "PAMPANG · GABI"
      : f < F4b ? "TAWIRAN · MABABAW"
        : f < F6b ? "GITNA NG ILOG · MALALIM"
          : f < ARRIVE ? "PAAHON · KABILANG PAMPANG"
            : "KABILA · ANG KUBO"
    : "ANG ILOG · BUONG TAWIRAN";
/** The HUD clock: how deep the water is where Tonton stands. */
const lalim = (f: number) => {
  const x = tontonX(f);
  if (f >= ARRIVE || x > IL.edgeR) return "KABILA";
  if (x < IL.edgeL) return "PAMPANG";
  const d = depth(x);
  return d < 110 ? "TUHOD" : d < 200 ? "BAYWANG" : "DIBDIB";
};

/** Soft, physical sounds only: the river and crickets under everything, a tick per name and per drop-out, the splash. */
const SFX: Fx[] = [
  ...Array.from({ length: Math.ceil(T.TOTAL / 92) }).map((_, i): Fx => ["ph-tubig", i * 92, 0.07, 96]),
  ...Array.from({ length: Math.ceil(T.TOTAL / 120) }).map((_, i): Fx => ["ph-crickets", i * 120, 0.04, 120]),
  ["fc-wind", st(1), 0.08, 150], ["fc-wind", F5 + 60, 0.07, 150], ["fc-wind", ARRIVE - 10, 0.1, 170],
  ["tick", word(2, "Ikaw"), 0.18, 4], ["tick", word(2, "Tonton"), 0.18, 4], ["tick", word(3, "Jepoy"), 0.18, 4], ["tick", word(3, "Tol"), 0.18, 4],
  ["ph-tubig", F4a, 0.22, 40], ["fc-scuff", F4 + 2, 0.22, 24], ["sub-hit", F4 + 14, 0.08, 40], ["tick", F4b, 0.22, 4], ["ph-pop", F4b, 0.08, 8],
  ["ph-tubig", F5 - 2, 0.6, 60], ["sub-hit", F5 + 4, 0.16, 40], ["ph-tubig", F5 + 18, 0.3, 50], ["tick", F5c, 0.22, 4], ["ph-pop", F5c, 0.08, 8],
  ["sub-hit", F6 + 20, 0.08, 40], ["tick", F6b, 0.22, 4], ["ph-pop", F6b, 0.08, 8],
  ["ph-tubig", word(7, "hakbang"), 0.22, 40], ["ph-tubig", wf(7, 10), 0.22, 40],
  ["tick", st(10), 0.2, 4], ["tick", st(11), 0.2, 4], ["tick", st(12), 0.22, 4], ["sparkle", word(12, "Isang"), 0.1, 40],
  ["gravel-steps", ARRIVE - 30, 0.1, 50], ["sub-hit", ARRIVE + 30, 0.1, 40],
  ["ending-swell", GOLD, 0.22, 160], ["sparkle", GOLD + 10, 0.12, 40],
  ["sub-hit", st(9), 0.08, 40], ["fc-wind", st(9), 0.1, 160],
];

const BEDS: Bed[] = [
  { file: "ph-mystery", loop: 360, from: 0, to: T.TOTAL, vol: 0.2, gain: (f) => 1 + 0.5 * ease(ramp(f, GOLD, GOLD + 40)) },
];

export const TawidIlog: React.FC = () => (
  <Episode ep="ti" voice={VOICE} t={T} title="ANG ILOG" shots={SHOTS} sfx={SFX} beds={BEDS} placeOf={placeOf} hud={(f) => ({ label: "LALIM", value: lalim(f) })} />
);
