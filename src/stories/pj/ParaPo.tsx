import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Blurred, Cam, Captions, Vignette } from "../../kit/Overlays";
import { ATE, BUNSO, KUYA, LOLA, TATAY } from "../../kit/PinoyCast";
import { type Look, STAND, Stick } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, PaperTag, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Driver, Jeepney, JeepLoob, JL, Seated, Sigaw } from "../../sets/Jeep";
import { Coin, Kalsada, PF, PinoyDefs } from "../../sets/Pinoy";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * "Bakit 'para' ang sigaw natin sa jeep?" - where "para" comes from, why we add "po", and why the fare is passed hand to hand.
 * Script + sources: stories/para-po/. Voice + word timings: ./voice.json (scripts/voice_el.mjs).
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [8, 10, 10, 10, 10, 12, 40];
const YELLOW = [
  ["PARA", "SIGAW", "JEEP"], ["SPANISH", "PARAR", "HUMINTO"], ["UTOS", "PO"], ["IPINAPASA", "BAYAD", "KONDUKTOR", "MAKINA"],
  ["PERA", "KAMAY", "DRAYBER"], ["BAYANIHAN", "TIWALA"], ["IKAW", "SUKLI", "I-COMMENT"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const PJ_TOTAL = T.TOTAL;
const { st, word, wf } = T;

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;
const DRAYBER: Look = TATAY;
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
const RedX: React.FC<{ r?: number }> = ({ r = 90 }) => (
  <path d={`M${-r},${-r} L${r},${r} M${r},${-r} L${-r},${r}`} stroke={C.alertRed} strokeWidth={r * 0.32} strokeLinecap="round" opacity={0.92} />
);

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Hook: the jeep rolls down the street, someone shouts PARA, the jeep nose-dives to a stop. */
const Hook: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const shoutAt = word(1, "para") - f0;
  const brakeAt = shoutAt + 6;
  const stopAt = brakeAt + 14;
  const p = ramp(frame, brakeAt, stopAt);
  const speed = 1 - ease(p);
  const dist = 42 * Math.min(frame, brakeAt) + 42 * (stopAt - brakeAt) * (p - (p * p) / 2);
  const pitch = -9 * Math.sin(Math.PI * p) + (frame > stopAt ? 3 * Math.sin((frame - stopAt) / 2.2) * Math.exp(-(frame - stopAt) / 10) : 0);
  const G = 1800;
  const S = 0.88;
  const jx = 540;
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="50% 74%">
        <Svg>
          <Kalsada fireworks={false} store={false} />
          {/* moving lane dashes over the street */}
          <rect x={0} y={1700} width={1080} height={220} fill="#1a1517" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={((((i * 380 - dist) % 1520) + 1520) % 1520) - 220} y={1880} width={190} height={14} fill="#3b3130" />
          ))}
          {/* skid marks */}
          {p > 0 ? (
            <g opacity={0.8}>
              <rect x={jx - 250 * S - 200 * p} y={G - 10} width={200 * p} height={12} fill="#0c0908" />
              <rect x={jx + 270 * S - 200 * p} y={G - 10} width={200 * p} height={12} fill="#0c0908" />
            </g>
          ) : null}
          <g transform={`translate(${jx},${G}) scale(${S})`}>
            <Jeepney spin={dist * 0.9} pitch={pitch} heads={[ATE, TATAY, LOLA, BUNSO]} bounce={3 * speed} />
          </g>
          <Pop at={shoutAt} x={300} y={1230}>
            <g transform="rotate(-6)"><Sigaw text="PARA!" size={110} /></g>
          </Pop>
          {frame >= stopAt
            ? [0, 1].map((i) => (
                <Pop key={i} at={stopAt + i * 4} x={820 + i * 90} y={1300 - i * 50}>
                  <Mark text="!" size={120} color={C.alertRed} />
                </Pop>
              ))
            : null}
        </Svg>
      </Cam>
      <HookTitle lines={["BAKIT", "PARA PO?"]} accent={["PARA", "PO?"]} at={2} />
    </>
  );
};

/** 2. Insert: the Spanish word, then the Tagalog meaning stamped over it. Kuya shrugs, then shows his palm. */
const Spanish: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tagAt = word(2, "parar") - f0;
  const stopAt = word(2, "huminto") - f0;
  const palm = ease(ramp(frame, stopAt - 6, stopAt + 4));
  const shrug = ease(ramp(frame, 4, 14)) * (1 - palm);
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 60%">
        <Svg bg="#1d1712">
          <PinoyDefs />
          <circle cx={540} cy={900} r={640} fill="url(#phWarm)" opacity={0.4} />
          {/* Spanish flag band behind the tag */}
          {frame >= tagAt ? (
            <g opacity={Math.min(1, (frame - tagAt) / 6)} transform="rotate(-3 540 420)">
              <rect x={60} y={300} width={960} height={70} fill="#c8241c" {...ink} />
              <rect x={60} y={370} width={960} height={110} fill="#f2c233" {...ink} />
              <rect x={60} y={480} width={960} height={70} fill="#c8241c" {...ink} />
            </g>
          ) : null}
          <rect x={0} y={FLOOR - 40} width={1080} height={300} fill="#0e0b08" />
          <Stick
            x={540} floor={FLOOR} look={KUYA} lookAt={0} brows={0.3 + 0.7 * Math.max(shrug, palm)}
            pose={{ ...STAND, armF: [0.08 + 0.75 * shrug, 0.05 + 1.9 * shrug], armB: [-0.08 - 0.75 * shrug, -0.05 - 1.9 * shrug], headTilt: 0.12 * shrug }}
            reach={palm > 0 ? { handF: [540 + 150 * palm, 1400 - 260 * palm] } : {}}
          />
          {palm > 0.9 ? (
            <g transform="translate(700,1130)">
              <rect x={-44} y={-70} width={88} height={110} rx={30} fill={C.skin} {...ink} strokeWidth={7} />
              {[-30, -10, 10, 30].map((dx, i) => <rect key={i} x={dx - 9} y={-120 + Math.abs(i - 1.5) * 10} width={18} height={70} rx={9} fill={C.skin} {...ink} strokeWidth={5} />)}
            </g>
          ) : null}
        </Svg>
      </Cam>
      <PaperTag label="GALING SA SPANISH" text={["PARAR"]} at={tagAt} top={300} />
      <Stamp text={["HUMINTO"]} at={stopAt} top={620} />
    </>
  );
};

/** 3. Inside: a passenger barks PARA, the driver glares; add PO and the bubble softens, the driver smiles. */
const Po: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const utosAt = word(3, "utos") - f0;
  const poAt = word(3, "po") - f0;
  const stern = frame >= utosAt && frame < poAt;
  const glare = ease(ramp(frame, utosAt, utosAt + 8)) * (1 - ease(ramp(frame, poAt, poAt + 8)));
  return (
    <>
      <Cam dur={dur} from={1.16} to={1.24} origin="66% 60%">
        <Svg>
          <JeepLoob scroll={frame * 7} />
          <Seated x={640} look={ATE} hands={[760, 1180]} pose={{ lean: 0.12 }} brows={stern ? 0.1 : 0.9} lookAt={0.9} />
          <Driver look={DRAYBER} brows={frame < utosAt ? 0.5 : stern ? 0 : 1} lookAt={0.9 - 1.8 * glare} headTilt={-0.25 * glare} />
          {frame < poAt ? (
            <Pop at={2} x={560} y={940}>
              <g transform="rotate(-5)"><Sigaw text="PARA!" size={100} /></g>
            </Pop>
          ) : (
            <Pop at={poAt} x={560} y={940}>
              <g transform="rotate(-3)"><Sigaw text="PARA PO!" soft color={C.optionGreen} size={96} /></g>
            </Pop>
          )}
          {glare > 0 ? (
            <g opacity={glare} transform="translate(900,900)">
              <Mark text="GRR" size={64} color={C.alertRed} />
            </g>
          ) : null}
          {frame >= poAt
            ? [0, 1, 2].map((i) => {
                const t = ((frame - poAt + i * 6) % 18) / 18;
                return <circle key={i} cx={905 + Math.cos(i * 2.1) * 60} cy={880 - t * 60} r={9 * (1 - t)} fill={C.capYellow} />;
              })
            : null}
        </Svg>
      </Cam>
      <Stamp text={["UTOS!"]} at={utosAt} top={300} />
      {frame >= poAt ? <Stamp text={["+ PO"]} at={poAt} top={300} color={C.optionGreen} /> : null}
    </>
  );
};

/** Ghost conductor (greyed out). */
const Konduktor: React.FC = () => (
  <g opacity={0.55}>
    <Stick x={0} floor={0} scale={0.62} look={{ body: "#8c8c94", cap: "#5a5a66" }} pose={{ ...STAND, armF: [1.2, 1.2] }} lookAt={0.6} />
  </g>
);
/** Ticket machine (greyed out). */
const Makina: React.FC = () => (
  <g opacity={0.6}>
    <rect x={-80} y={-150} width={160} height={210} rx={14} fill="#5c6166" {...ink} strokeWidth={6} />
    <rect x={-56} y={-126} width={112} height={60} rx={6} fill="#7fd6ff" {...ink} strokeWidth={4} />
    <rect x={-50} y={-40} width={100} height={14} rx={6} fill="#1a1412" {...ink} strokeWidth={3} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-36 + i * 36} cy={10} r={11} fill={C.capYellow} {...ink} strokeWidth={3} />)}
  </g>
);

/** 4. Inside, wide: a passenger holds up a coin; no conductor, no machine (both appear and get crossed out). */
const Walang: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const upAt = word(4, "ipinapasa") - f0;
  const konAt = word(4, "konduktor") - f0;
  const makAt = word(4, "makina") - f0;
  const up = ease(ramp(frame, upAt, upAt + 10));
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="40% 60%">
        <Svg>
          <JeepLoob scroll={frame * 7} />
          <Seated x={130} look={LOLA} lookAt={0.9} />
          <Seated x={300} look={BUNSO} scale={0.72} lookAt={0.9} />
          <Seated x={490} look={ATE} hands={[560 + 40 * up, 1300 - 180 * up]} brows={0.9} lookAt={0.9} holdF={up > 0.3 ? <Coin r={40} /> : undefined} />
          <Driver look={DRAYBER} brows={0.5} />
          <Pop at={upAt + 4} x={620} y={960}><Mark text="?" size={120} /></Pop>
          <Pop at={konAt} x={300} y={960}>
            <Konduktor />
            <RedX r={80} />
          </Pop>
          <Pop at={makAt} x={760} y={860}>
            <Makina />
            <RedX r={90} />
          </Pop>
        </Svg>
      </Cam>
    </>
  );
};

/** 5. The payoff: the coin travels hand to hand down the bench to the driver. */
const Pasa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const xs = [110, 290, 470, 650];
  const looks = [LOLA, BUNSO, ATE, KUYA];
  const scales = [1, 0.72, 1, 1];
  const hand = (i: number): [number, number] => [xs[i] + 100 * scales[i], 1280];
  const driverHand: [number, number] = [880, 1190];
  const keys: { at: number; p: [number, number] }[] = [
    { at: word(5, "pera") - f0, p: hand(0) },
    { at: wf(5, 4) - f0, p: hand(1) },
    { at: wf(5, 6) - f0, p: hand(2) },
    { at: wf(5, 7) - f0, p: hand(3) },
    { at: wf(5, 9) - f0, p: driverHand },
  ];
  const started = frame >= keys[0].at;
  let coin: [number, number] = keys[0].p;
  for (let k = 0; k < keys.length - 1; k++) {
    const a = keys[k];
    const b = keys[k + 1];
    if (frame >= a.at) {
      const u = ease(ramp(frame, b.at - 10, b.at));
      coin = [a.p[0] + (b.p[0] - a.p[0]) * u, a.p[1] + (b.p[1] - a.p[1]) * u - 110 * Math.sin(Math.PI * u)];
    }
  }
  const arrived = frame >= keys[keys.length - 1].at;
  const lap = (i: number): [number, number] => [xs[i] + 92 * scales[i], JL.seat - 10];
  const target = (i: number): [number, number] => {
    if (!started) return lap(i);
    const d = Math.abs(coin[0] - hand(i)[0]);
    const w = 1 - ramp(d, 140, 300);
    const l = lap(i);
    return [l[0] + (coin[0] - l[0]) * w, l[1] + (coin[1] - l[1]) * w];
  };
  return (
    <>
      <Cam dur={dur} from={1.02} to={1.12} origin="52% 62%">
        <Svg>
          <JeepLoob scroll={frame * 7} />
          {started && !arrived ? <line x1={hand(0)[0]} y1={1286} x2={coin[0]} y2={1286} stroke={C.capYellow} strokeWidth={10} strokeDasharray="22 18" strokeLinecap="round" opacity={0.6} /> : null}
          {xs.map((x, i) => (
            <Seated key={i} x={x} look={looks[i]} scale={scales[i]} hands={target(i)} lookAt={0.9} brows={started ? 0.8 : undefined} />
          ))}
          <Driver look={DRAYBER} brows={arrived ? 1 : 0.5} lookAt={arrived ? -0.6 : 0.9} handF={arrived ? driverHand : undefined} holdF={arrived ? <Coin r={40} /> : undefined} />
          {started && !arrived ? (
            <g transform={`translate(${coin[0]},${coin[1]})`}>
              <Coin r={40} />
            </g>
          ) : null}
          <Pop at={keys[0].at - 4} x={250} y={960}>
            <g transform="rotate(-4)"><Sigaw text="BAYAD PO" soft size={72} color={C.signBlue} /></g>
          </Pop>
          {arrived ? (
            <Pop at={keys[4].at} x={860} y={860}>
              <Mark text="SALAMAT" size={60} color={C.optionGreen} />
            </Pop>
          ) : null}
        </Svg>
      </Cam>
    </>
  );
};

/** 6. Close on the driver: a handful of fares, no receipt, just trust. */
const Tiwala: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tagAt = word(6, "bayanihan") - f0;
  const resiboAt = word(6, "resibo") - f0;
  const tiwalaAt = word(6, "tiwala") - f0;
  const look = frame >= tiwalaAt ? 0 : 0.9;
  const fan = ease(ramp(frame, 4, 16));
  return (
    <>
      <Blurred px={10} dim={0.45}>
        <Svg>
          <JeepLoob scroll={400} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1} to={1.08} origin="50% 62%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          {/* big wheel */}
          <line x1={790} y1={1240} x2={1060} y2={1420} stroke={C.ink} strokeWidth={34} strokeLinecap="round" />
          <line x1={790} y1={1240} x2={1060} y2={1420} stroke="#3a3942" strokeWidth={20} strokeLinecap="round" />
          <circle cx={790} cy={1240} r={120} fill="none" stroke={C.ink} strokeWidth={40} />
          <circle cx={790} cy={1240} r={120} fill="none" stroke="#1c1c1c" strokeWidth={26} />
          <Stick
            x={470} floor={2000} hip={[470, 1600]} scale={1.5} look={DRAYBER} lookAt={look} brows={frame >= tiwalaAt ? 1 : 0.5} hideLegs
            pose={{ ...STAND, lean: 0.1, headTilt: frame >= tiwalaAt ? 0.1 : 0 }}
            reach={{ handB: [720, 1150], handF: [300 - 40 * fan, 1380 - 160 * fan] }}
            holdF={
              <g transform="rotate(-20)">
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${-26 + i * 26},${-30 - i * 8})`}>
                    <Coin r={36} />
                  </g>
                ))}
                <rect x={-70} y={-120} width={110} height={56} rx={6} fill="#7fb6a0" {...ink} strokeWidth={4} transform="rotate(-12)" />
              </g>
            }
          />
          {/* the receipt that does not exist */}
          <Pop at={resiboAt} x={860} y={930}>
            <g transform="rotate(8)">
              <path d="M-70,-110 h140 v200 l-14,12 l-14,-12 l-14,12 l-14,-12 l-14,12 l-14,-12 l-14,12 l-14,-12 l-14,12 l-14,-12Z" fill={C.paper} {...ink} strokeWidth={5} />
              {[0, 1, 2, 3].map((i) => <line key={i} x1={-44} y1={-70 + i * 36} x2={44} y2={-70 + i * 36} stroke={C.ink} strokeWidth={5} />)}
            </g>
            <RedX r={80} />
          </Pop>
        </svg>
      </Cam>
      <PaperTag label="ANG TAWAG DITO" text={["BAYANIHAN", "SA BULSA"]} at={tagAt} top={270} />
      <Stamp text={["TIWALA LANG"]} at={tiwalaAt} top={700} />
    </>
  );
};

/** 7. Kuya waves; the question card and the comment call. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wave = 2.5 + 0.35 * Math.sin(frame / 3.5);
  return (
    <>
      <Blurred px={8} dim={0.5}>
        <Svg>
          <JeepLoob scroll={frame * 5} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 72%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={540} floor={FLOOR + 30} scale={1.08} look={KUYA} pose={{ ...STAND, armF: [wave, 0.5], headTilt: 0.06 * Math.sin(frame / 7) }} lookAt={0} brows={0.5 + 0.5 * Math.sin(frame / 5)} />
        </svg>
      </Cam>
      <CommentCard question={["NALIGAW NA BA", "ANG SUKLI MO?"]} at={word(7, "ikaw") - f0} ctaAt={word(7, "I-comment") - f0} top={250} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d, f0) => <Hook dur={d} f0={f0} /> },
  { at: st(2), render: (d, f0) => <Spanish dur={d} f0={f0} /> },
  { at: st(3), render: (d, f0) => <Po dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <Walang dur={d} f0={f0} /> },
  { at: st(5), render: (d, f0) => <Pasa dur={d} f0={f0} /> },
  { at: st(6), render: (d, f0) => <Tiwala dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
type Fx = [string, number, number, number];
const cut = (n: number): Fx => ["whoosh", st(n) - 3, 0.35, 20];
const SHOUT = word(1, "para");
const SFX: Fx[] = [
  ["ph-idle", 0, 0.22, SHOUT + 20], ["ph-pop", SHOUT, 0.4, 6], ["ph-riser", SHOUT + 2, 0.18, 20], ["whoosh", SHOUT + 6, 0.4, 20], ["sub-hit", SHOUT + 20, 0.35, 30],
  ["ph-horn", SHOUT + 24, 0.28, 24], ["ph-pop", SHOUT + 20, 0.3, 6], ["ph-pop", SHOUT + 24, 0.3, 6],
  cut(2), ["card-slam", word(2, "parar"), 0.5, 20], ["card-slam", word(2, "huminto"), 0.5, 20], ["sub-hit", word(2, "huminto"), 0.3, 30],
  cut(3), ["ph-pop", st(3) + 2, 0.4, 6], ["ph-wrong", word(3, "utos") - 1, 0.28, 20], ["card-slam", word(3, "utos"), 0.45, 20],
  ["ph-pop", word(3, "po") - 1, 0.36, 6], ["card-slam", word(3, "po"), 0.45, 20], ["ding", word(3, "po") + 3, 0.34, 40], ["sparkle", word(3, "po") + 4, 0.26, 40],
  cut(4), ["ph-coin", word(4, "ipinapasa") + 4, 0.36, 22], ["ph-pop", word(4, "ipinapasa") + 4, 0.3, 6],
  ["ph-wrong", word(4, "konduktor") - 1, 0.3, 20], ["ph-wrong", word(4, "makina") - 1, 0.3, 20],
  cut(5), ["ph-pop", word(5, "pera") - 4, 0.36, 6], ["ph-coin", word(5, "pera"), 0.34, 22],
  ["ph-coin", wf(5, 4), 0.34, 22], ["ph-coin", wf(5, 6), 0.34, 22], ["ph-coin", wf(5, 7), 0.34, 22], ["ph-coin", wf(5, 9), 0.4, 22], ["ding", wf(5, 9) + 3, 0.34, 40],
  cut(6), ["ph-coin", st(6) + 6, 0.3, 22], ["card-slam", word(6, "bayanihan"), 0.45, 20], ["ph-wrong", word(6, "resibo") - 1, 0.3, 20],
  ["card-slam", word(6, "tiwala"), 0.5, 20], ["sub-hit", word(6, "tiwala"), 0.3, 30],
  cut(7), ["ph-pop", word(7, "ikaw"), 0.4, 6], ["card-slam", word(7, "I-comment"), 0.45, 20], ["sparkle", word(7, "I-comment") + 3, 0.3, 40],
];
const LOOP = 300; // ph-curious.wav = 10.0 s

export const ParaPo: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? PJ_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.6} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={PJ_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/pj-${v.id}.wav`)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil(PJ_TOTAL / LOOP) }).map((_, i) => (
      <Sequence key={`m${i}`} from={i * LOOP} durationInFrames={Math.min(LOOP, PJ_TOTAL - i * LOOP)}>
        <Audio
          src={staticFile("audio/music/ph-curious.wav")}
          volume={(f) => 0.34 * T.duck(f + i * LOOP) * interpolate(f + i * LOOP, [0, 12, PJ_TOTAL - 30, PJ_TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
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
