import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BIDA, lookOf } from "../../kit/Cast";
import { type Bed, Episode, type Fx, type ShotDef } from "../../kit/Episode";
import { Cam } from "../../kit/Overlays";
import { type Look, type Pose, STAND, Stick } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, ease, ramp, type VoiceLine } from "../../kit/Trivia";
import { Hadlang, Hagdan, HG, pathAt, snapSit, stairGait, treadAt } from "../../sets/Hagdan";
import { Pangalan } from "../../sets/Lote";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * Mindset KARERA: MOTIVATION (ikaw, BIDA) vs TALENTO (Jepoy) vs YABANG (Tol) vs DISIPLINA (Tonton) on one zigzag
 * hillside staircase at night. One continuous shot: the camera cranes up with the group, then with Tonton. You sprint
 * and sit down halfway (BUKAS NA LANG); Jepoy takes two steps at a time, gets bored and sits (NAINIP); Tol looks back
 * to gloat and slips (NADULAS); Tonton, slowest and last, never stops and reaches the top, where the dark lamp turns
 * gold. A cut to the extreme wide of the whole staircase carries the lesson. Style: dark (mindset look).
 * Script: stories/karera-sa-hagdan/lines.tsv. Fiction, no facts. Voice: Brian.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [8, 8, 10, 14, 12, 16, 36, 46];
const YELLOW: string[][] = [
  ["taas"], // 01: Apat na tao, isang hagdan. Sino ang aabot sa taas?
  [], // 02: Ikaw 'to, puno ng motivation. Si Tonton, disiplina lang.
  [], // 03: Si Jepoy, may talento. Si Tol, puro yabang.
  [], // 04: Mabilis kang nagsimula. Kalahati pa lang, sabi mo, bukas na lang.
  [], // 05: Si Jepoy, dalawang baitang bawat hakbang. Tapos, nainip.
  [], // 06: Si Tol, lumingon para magyabang. Nadulas.
  [], // 07: Si Tonton, mabagal. Pero hindi tumigil.
  ["tumitigil"], // 08: Hindi ang mabilis ang umaabot sa taas, kundi ang hindi tumitigil.
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const HD_TOTAL = T.TOTAL;
const { st, word } = T;

const TONTON = lookOf("TONTON");
const JEPOY = lookOf("JEPOY");
const TOL = lookOf("TOL");
const SC = 0.58; // figure scale on the stairs
const HIPH = 236;
type P = [number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp2 = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const outCubic = (t: number) => 1 - (1 - clamp01(t)) ** 3;
const outQuad = (t: number) => 1 - (1 - clamp01(t)) ** 2;
const inQuad = (t: number) => clamp01(t) ** 2;
const hex = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `#${A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, "0")).join("")}`;
};
/** The look of a runner who has dropped out: colours pulled toward grey by `t`. */
const greyed = (look: Look, t: number): Look => ({
  ...look,
  body: mix(look.body, "#5c5c62", 0.8 * t),
  skin: mix(look.skin ?? C.skin, "#86847c", 0.8 * t),
  ...(look.bandana ? { bandana: mix(look.bandana, "#6a4a48", 0.8 * t) } : {}),
  ...(look.shortHair ? { shortHair: mix(look.shortHair, "#4a4a4f", 0.8 * t) } : {}),
});

// ---------- the race, in absolute frames ----------
const RS = word(1, "Sino"); // the race starts
const F4 = word(4, "Kalahati"); // you stop
const F4b = word(4, "sabi"); // you sit
const F4c = word(4, "bukas"); // BUKAS NA LANG
const F5a = word(5, "hakbang"); // Jepoy stops
const F5 = word(5, "nainip"); // Jepoy sits
const F6a = word(6, "lumingon"); // Tol looks back
const F6b = word(6, "magyabang"); // Tol waves
const F6 = word(6, "Nadulas"); // Tol slips
const ARRIVE = st(8) - 30; // Tonton reaches the top
const P0 = { bida: -420, jepoy: -300, tol: -180, tonton: -60 };
const V = (HG.total - P0.tonton) / (ARRIVE - RS);
const tontonP = (f: number) => P0.tonton + Math.max(0, Math.min(ARRIVE - RS, f - RS)) * V;
/** Where each one stops: a little ahead of where Tonton is at that moment, so he walks past each of them. */
const SIT_B = snapSit(tontonP(F4) + 110);
const SIT_J = snapSit(tontonP(F5) + 100);
const SLIP_T = snapSit(tontonP(F6) + 150);
const LAND_T = treadAt(SLIP_T.k, SLIP_T.i - 2);
const bidaP = (f: number) => lerp(P0.bida, SIT_B.p, outCubic((f - RS) / (F4 - RS)));
const jepoyP = (f: number) => lerp(P0.jepoy, SIT_J.p, outQuad((f - RS) / (F5a - RS)));
const tolP = (f: number) => (f < F6a ? lerp(P0.tol, SLIP_T.p - 40, clamp01((f - RS) / (F6a - RS))) : lerp(SLIP_T.p - 40, SLIP_T.p, ease(ramp(f, F6a, F6))));
const natitira = (f: number) => 4 - (f >= F4c ? 1 : 0) - (f >= F5 ? 1 : 0) - (f >= F6 ? 1 : 0);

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
});
const Draw: React.FC<{ fig: Fig; look: Look; idle?: number }> = ({ fig, look, idle = 0 }) => (
  <Stick x={fig.hip[0]} floor={0} hip={[fig.hip[0], fig.hip[1] + idle]} scale={SC} facing={fig.facing} look={look} pose={fig.pose} lookAt={fig.lookAt} brows={fig.brows} eyesClosed={fig.closed}
    reach={{ footF: fig.footF, footB: fig.footB, handF: fig.handF, handB: fig.handB }} />
);

/** Sitting on tread `t`, turned to face downhill, feet two treads below. */
const sitDown = (t: ReturnType<typeof treadAt>): Fig => ({
  hip: [t.x, t.y - 16 * SC],
  footF: [t.x - t.d * (2 * HG.run - 14), t.y + 2 * HG.rise],
  footB: [t.x - t.d * (2 * HG.run + 16), t.y + 2 * HG.rise],
  facing: (-t.d) as 1 | -1,
  pose: { ...STAND, armF: [1.15, 0.35], armB: [1.05, 0.35], lean: 0.38, headTilt: 0.42 },
  lookAt: 0.2,
  brows: 0.1,
});

// ---------- the four runners ----------
/** IKAW: a sprint that fades to a stop, hands on knees, then he turns and sits. */
const bidaFig = (f: number): Fig => {
  const t = clamp01((f - RS) / (F4 - RS));
  const sp = f < RS ? 0 : 3 * (1 - t) ** 2;
  const g = stairGait(P0.bida, bidaP(f), { stride: 80, lift: 20 + 16 * Math.min(1, sp), scale: SC, hipH: HIPH });
  const run: Fig = { hip: g.hip, footF: g.footF, footB: g.footB, facing: g.d, pose: walkPose(g.phase, Math.min(1, sp), 0.22), lookAt: 0.7, brows: 0.5 };
  if (f < F4) return run;
  const tired: Fig = { ...run, pose: { ...STAND, armF: [0.95, 0.25], armB: [0.9, 0.25], lean: 0.5, headTilt: 0.35 }, lookAt: 0.3, brows: 0.15 };
  const k1 = ease(ramp(f, F4, F4 + 12));
  if (f < F4b) return lerpFig(run, tired, k1, g.d);
  const k2 = ease(ramp(f, F4b, F4b + 24));
  const sit = sitDown(SIT_B);
  const drop = ease(ramp(f, F4c, F4c + 30));
  const out: Fig = { ...sit, pose: { ...sit.pose, headTilt: 0.42 + 0.25 * drop, lean: 0.38 + 0.1 * drop }, closed: f >= F4c + 20 && f < F4c + 46 };
  return lerpFig(tired, out, k2, k2 < 0.5 ? g.d : sit.facing);
};

/** JEPOY: bounds two treads at a time, slows to a stop, hands on hips, looks around, sits back on his hands. */
const jepoyFig = (f: number): Fig => {
  const t = clamp01((f - RS) / (F5a - RS));
  const sp = f < RS ? 0 : 2 * (1 - t);
  const g = stairGait(P0.jepoy, jepoyP(f), { stride: 125, lift: 30 + 22 * Math.min(1, sp), scale: SC, hipH: HIPH });
  const run: Fig = { hip: g.hip, footF: g.footF, footB: g.footB, facing: g.d, pose: walkPose(g.phase, Math.min(1, sp), 0.14), lookAt: 0.6, brows: 0.3 };
  if (f < F5a) return run;
  const u = f - F5a;
  const bored: Fig = { ...run, pose: { ...STAND, armF: [0.55, -1.7], armB: [0.5, -1.7], lean: -0.04, headTilt: -0.16 + 0.08 * Math.sin(u / 11) }, lookAt: 0.9 * Math.sin(u / 9), brows: 0.1 };
  const k1 = ease(ramp(f, F5a, F5a + 12));
  if (f < F5) return lerpFig(run, bored, k1, g.d);
  const k2 = ease(ramp(f, F5, F5 + 26));
  const tr = SIT_J;
  const sit: Fig = {
    hip: [tr.x, tr.y - 16 * SC],
    footF: [tr.x - tr.d * (2 * HG.run + 30), tr.y + 2 * HG.rise],
    footB: [tr.x - tr.d * (2 * HG.run - 2), tr.y + 2 * HG.rise],
    handF: [tr.x + tr.d * 48, tr.y - HG.rise - 2],
    handB: [tr.x + tr.d * 76, tr.y - HG.rise - 2],
    facing: (-tr.d) as 1 | -1,
    pose: { ...STAND, lean: -0.42, headTilt: -0.38 + 0.05 * Math.sin((f - F5) / 17) },
    lookAt: -0.3,
    brows: 0.05,
  };
  return lerpFig(bored, sit, k2, k2 < 0.5 ? g.d : sit.facing);
};

/** TOL: steady climb, then he looks back at Tonton, waves, misses the step and slides down two treads. */
const tolFig = (f: number): Fig => {
  const sp = f < RS ? 0 : f < F6a ? 1 : 1 - ease(ramp(f, F6a, F6));
  const g = stairGait(P0.tol, tolP(f), { stride: 62.5, lift: 26, scale: SC, hipH: HIPH });
  const d = SLIP_T.d;
  const base = walkPose(g.phase, sp, 0.1);
  const look = ease(ramp(f, F6a, F6a + 12));
  const wave = f >= F6b ? 0.2 * Math.sin((f - F6b) / 3) : 0;
  const armUp = ease(ramp(f, F6b - 4, F6b + 8));
  const walk: Fig = {
    hip: g.hip, footF: g.footF, footB: g.footB, facing: g.d,
    pose: { ...base, armB: [lerp(base.armB[0], 2.35 + wave, armUp), lerp(base.armB[1], -0.5, armUp)], headTilt: lerp(0.05, -0.32, look), lean: lerp(base.lean, -0.08, look) },
    lookAt: lerp(0.6, -1, look), brows: 0.3 + 0.5 * look,
  };
  if (f < F6) return walk;
  const k1 = inQuad((f - F6) / 14);
  const fall: Fig = {
    hip: [LAND_T.x, LAND_T.y - 14 * SC],
    footF: [LAND_T.x + d * (HG.run + 12), LAND_T.y - HG.rise],
    footB: [LAND_T.x + d * (HG.run - 24), LAND_T.y - HG.rise],
    facing: d,
    pose: { ...STAND, armF: [2.7, 0.2], armB: [2.5, 0.3], lean: -0.55, headTilt: -0.45 },
    lookAt: 0.2,
    brows: 0.95,
    closed: true,
  };
  if (f < F6 + 14) return lerpFig(walk, fall, k1, d);
  const k2 = ease(ramp(f, F6 + 14, F6 + 34));
  const rub = f >= F6 + 34 ? 0.06 * Math.sin((f - F6) / 9) : 0;
  const sat: Fig = {
    ...fall,
    handF: [LAND_T.x - d * 44, LAND_T.y + HG.rise + 4],
    handB: [LAND_T.x - d * 72, LAND_T.y + HG.rise + 4],
    pose: { ...STAND, lean: -0.4 + rub, headTilt: -0.1 + rub },
    lookAt: 0.6,
    brows: 0.2,
    closed: false,
  };
  return lerpFig(fall, sat, k2, d);
};

/** TONTON: one steady pace from the first frame to the top, then he stops and looks up at the lamp. */
const tontonFig = (f: number): Fig => {
  const sp = f < RS ? 0 : f < ARRIVE ? 1 : 0;
  const g = stairGait(P0.tonton, tontonP(f), { stride: 62.5, lift: 22, scale: SC, hipH: HIPH });
  const up = ease(ramp(f, ARRIVE + 4, ARRIVE + 18));
  const base = walkPose(g.phase, sp, 0.1);
  return {
    hip: g.hip, footF: g.footF, footB: g.footB, facing: g.d,
    pose: { ...base, lean: lerp(base.lean, -0.04, up), headTilt: lerp(base.headTilt ?? 0, -0.38, up), armF: f >= ARRIVE ? [0.1, 0.1] : base.armF, armB: f >= ARRIVE ? [-0.1, 0.1] : base.armB },
    lookAt: lerp(0.6, 0.95, up), brows: 0.2 + 0.5 * up,
  };
};

/** The question, held on screen from the first frame; the second line can take the accent colour. */
const Tanong: React.FC<{ lines: [string, string]; gold?: boolean; at?: number }> = ({ lines, gold, at = 0 }) => {
  const frame = useCurrentFrame();
  const o = ease(ramp(frame, at, at + 8));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
        <div style={{ fontFamily: FONT.title, fontSize: 86, lineHeight: 1.04, color: "#f4f1e6", letterSpacing: 2, textShadow: "0 8px 30px rgba(0,0,0,0.85)" }}>{lines[0]}</div>
        <div style={{ fontFamily: FONT.title, fontSize: 86, lineHeight: 1.04, color: gold ? C.capYellow : "#f4f1e6", letterSpacing: 2, textShadow: "0 8px 30px rgba(0,0,0,0.85)" }}>{lines[1]}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Name and trait over a head, following the runner while the names are said; gone before the first drop-out. */
const NameTag: React.FC<{ fig: Fig; name: string; trait: string; at: number; f: number }> = ({ fig, name, trait, at, f }) => {
  const on = ease(ramp(f, at, at + 12)); // the owner's note: the tags stay on for the whole race
  if (on <= 0) return null;
  const headTop = fig.hip[1] - (190 + 18 + 136) * SC;
  return <Pangalan x={fig.hip[0]} y={headTop - 100} name={name} trait={trait} on={on} />;
};

/** All four figures and their labels at absolute frame `f`, in world coordinates. */
const Runners: React.FC<{ f: number }> = ({ f }) => {
  const b = bidaFig(f);
  const j = jepoyFig(f);
  const t = tolFig(f);
  const n = tontonFig(f);
  const gB = ease(ramp(f, F4c, F4c + 30));
  const gJ = ease(ramp(f, F5 + 6, F5 + 36));
  const gT = ease(ramp(f, F6 + 12, F6 + 42));
  const headTop = (fig: Fig) => fig.hip[1] - (190 + 18 + 136) * SC;
  // before the start they bounce on the spot, each on its own beat
  const idle = (i: number) => (f < RS ? 6 * Math.abs(Math.sin((f + i * 7) / 6)) * (1 - ease(ramp(f, RS - 10, RS))) : 0);
  return (
    <g>
      <Draw fig={b} look={greyed(BIDA, gB)} idle={idle(0)} />
      <Draw fig={j} look={greyed(JEPOY, gJ)} idle={idle(1)} />
      <Draw fig={t} look={greyed(TOL, gT)} idle={idle(2)} />
      <Draw fig={n} look={TONTON} idle={idle(3)} />
      <NameTag fig={b} name="IKAW" trait="MOTIVATION" at={word(2, "Ikaw")} f={f} />
      <NameTag fig={n} name="TONTON" trait="DISIPLINA" at={word(2, "Tonton")} f={f} />
      <NameTag fig={j} name="JEPOY" trait="TALENTO" at={word(3, "Jepoy")} f={f} />
      <NameTag fig={t} name="TOL" trait="YABANG" at={word(3, "Tol")} f={f} />
      {f >= F4c ? <Hadlang x={SIT_B.x} y={headTop(b) - 170} text="BUKAS NA LANG" on={ramp(f, F4c, F4c + 10)} /> : null}
      {f >= F5 + 8 ? <Hadlang x={SIT_J.x} y={headTop(j) - 170} text="NAINIP" on={ramp(f, F5 + 8, F5 + 18)} /> : null}
      {f >= F6 + 16 ? <Hadlang x={LAND_T.x} y={headTop(t) - 170} text="NADULAS" on={ramp(f, F6 + 16, F6 + 26)} /> : null}
    </g>
  );
};

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start) ----------
/** 01-07 The race, one continuous crane. World point (540, cy) sits at screen (540, 1000); Tonton's hips ride at
 *  1000 + L, with L shrinking as the runners ahead of him drop out, so he ends high in frame under the top lamp. */
const Karera: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const f = frame + f0;
  const L = interpolate(f, [RS, RS + 120, F5, F5 + 60, F6, F6 + 60], [150, 262, 262, 150, 150, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hipY = pathAt(tontonP(f)).y - HIPH * SC;
  const cy = hipY - L;
  const panX = 160 * (1 - ease(ramp(f, RS + 20, RS + 110))); // the street start sits left of the stairs
  const gold = ease(ramp(f, ARRIVE + 4, ARRIVE + 20));
  return (
    <>
      <Cam dur={dur} from={1.0} to={1.03} origin="50% 60%">
        <Svg>
          <g transform={`translate(${panX},${1000 - cy})`}>
            <Hagdan gold={gold}>
              <Runners f={f} />
            </Hagdan>
          </g>
        </Svg>
      </Cam>
      <Tanong lines={["SINO ANG AABOT", "SA TAAS?"]} />
    </>
  );
};

/** 08 The whole staircase from far away: Tonton gold at the top, the three grey on their steps. */
const Tuktok: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const f = frame + f0;
  const s = 0.4;
  const cy = (1000 - 760) / s + HG.top;
  const umaabot = word(8, "umaabot") - f0;
  const raise = ease(ramp(frame, umaabot, umaabot + 22));
  const n = tontonFig(f);
  const b = bidaFig(f);
  const j = jepoyFig(f);
  const t = tolFig(f);
  const win: Fig = { ...n, pose: { ...n.pose, armB: [lerp(-0.1, 2.75, raise), lerp(0.1, 0.1, raise)], headTilt: lerp(-0.38, -0.2, raise) } };
  return (
    <>
      <Cam dur={dur} from={1.0} to={1.05} origin="50% 45%">
        <Svg>
          <g transform={`translate(${540 - 540 * s},${1000 - cy * s}) scale(${s})`}>
            <Hagdan gold={1}>
              <Draw fig={b} look={greyed(BIDA, 1)} />
              <Draw fig={j} look={greyed(JEPOY, 1)} />
              <Draw fig={t} look={greyed(TOL, 1)} />
              <Draw fig={win} look={TONTON} />
              <NameTag fig={b} name="IKAW" trait="MOTIVATION" at={0} f={f} />
              <NameTag fig={win} name="TONTON" trait="DISIPLINA" at={0} f={f} />
              <NameTag fig={j} name="JEPOY" trait="TALENTO" at={0} f={f} />
              <NameTag fig={t} name="TOL" trait="YABANG" at={0} f={f} />
              <Hadlang x={SIT_B.x} y={b.hip[1] - (190 + 18 + 136) * SC - 170} text="BUKAS NA LANG" />
              <Hadlang x={SIT_J.x} y={j.hip[1] - (190 + 18 + 136) * SC - 170} text="NAINIP" />
              <Hadlang x={LAND_T.x} y={t.hip[1] - (190 + 18 + 136) * SC - 170} text="NADULAS" />
            </Hagdan>
          </g>
        </Svg>
      </Cam>
      <Tanong lines={["IKAW PA RIN BA", "'TO BUKAS?"]} gold at={4} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
  { at: st(1), place: "HAGDAN SA BUROL · GABI", render: (d, f0) => <Karera dur={d} f0={f0} /> },
  { at: st(8), place: "ANG TUKTOK · GABI", render: (d, f0) => <Tuktok dur={d} f0={f0} /> },
];

/** Soft, physical sounds only: steps under the whole race, a tick per name and per drop-out, the slip, the gold. */
const SFX: Fx[] = [
  ...Array.from({ length: Math.ceil(T.TOTAL / 120) }).map((_, i): Fx => ["ph-crickets", i * 120, 0.05, 120]),
  ...Array.from({ length: Math.ceil((ARRIVE - RS) / 120) }).map((_, i): Fx => ["footsteps", RS + i * 120, 0.07, 120]),
  ["fc-wind", st(1), 0.08, 150],
  ["tick", word(2, "Ikaw"), 0.18, 4], ["tick", word(2, "Tonton"), 0.18, 4], ["tick", word(3, "Jepoy"), 0.18, 4], ["tick", word(3, "Tol"), 0.18, 4],
  ["sub-hit", F4b + 20, 0.1, 40], ["tick", F4c, 0.22, 4], ["ph-pop", F4c, 0.08, 8],
  ["sub-hit", F5 + 22, 0.1, 40], ["tick", F5, 0.22, 4], ["ph-pop", F5 + 8, 0.08, 8],
  ["fc-scuff", F6 - 2, 0.32, 24], ["sub-hit", F6 + 12, 0.16, 40], ["tick", F6, 0.22, 4], ["ph-pop", F6 + 16, 0.08, 8],
  ["fc-wind", st(7), 0.08, 150],
  ["ding", ARRIVE + 4, 0.16, 60], ["sparkle", ARRIVE + 8, 0.14, 40],
  ["sub-hit", st(8), 0.08, 40],
];

const BEDS: Bed[] = [
  { file: "ph-mystery", loop: 360, from: 0, to: T.TOTAL, vol: 0.2, gain: (f) => 1 + 0.45 * ease(ramp(f, ARRIVE, ARRIVE + 30)) },
];

export const KareraSaHagdan: React.FC = () => (
  <Episode ep="hd" voice={VOICE} t={T} title="ANG HAGDAN" shots={SHOTS} sfx={SFX} beds={BEDS} captionsLowFrom={0} hud={(f) => ({ label: "NATITIRA", value: String(natitira(f)) })} />
);
