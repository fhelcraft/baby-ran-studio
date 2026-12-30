import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Blurred, Cam, Captions, Vignette } from "../../kit/Overlays";
import { BUNSO, KUYA, LOLA, PROF, TATAY } from "../../kit/PinoyCast";
import { STAND, Stick } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, jump, NumberBadge, PaperTag, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Coin, Fireworks, FRUIT_COLORS, Kaldero, Kalsada, PF, PinoyDefs, Sala, Sandok, Torotot } from "../../sets/Pinoy";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * "Bakit tayo tumatalon tuwing Bagong Taon?" - Bagong Taon pamahiin, 3 reasons + comment question.
 * Script: stories/bagong-taon/lines.tsv. Voice + word timings: ./voice.json (scripts/voice_el.mjs).
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [6, 10, 10, 10, 10, 10, 10, 12, 40];
const YELLOW = [
  ["TUMATALON", "BAGONG", "TAON"], ["LABINDALAWANG", "BILOG", "PRUTAS"], ["UNA", "BARYA", "PERA"], ["LABINDALAWA", "BUWAN"],
  ["PANGALAWA", "INGAY", "MALAS"], ["TSINO", "DAAN-DAANG"], ["PANGATLO", "HATINGGABI", "TUMANGKAD"], ["WALANG", "PATUNAY", "PERO"], ["IKAW", "PAMAHIIN", "I-COMMENT"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const BT_TOTAL = T.TOTAL;
const { st, word } = T;

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Hook: the whole family jumping in the street under fireworks. */
const Hook: React.FC<{ dur: number; title?: boolean }> = ({ dur, title = true }) => {
  const frame = useCurrentFrame();
  const a = jump(frame, 26, 190);
  const b = jump(frame + 9, 24, 150);
  const c = jump(frame + 17, 28, 130);
  const d = jump(frame + 4, 27, 160);
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="50% 70%">
        <Svg>
          <Kalsada />
          <Stick x={170} floor={FLOOR - 20 + c.dy} scale={0.92} look={LOLA} pose={c.pose} lookAt={0.6} />
          <Stick x={880} floor={FLOOR - 20 + d.dy} facing={-1} scale={0.98} look={TATAY} pose={d.pose} lookAt={0.6} />
          <Stick x={540} floor={FLOOR + 40 + a.dy} look={KUYA} pose={a.pose} lookAt={0} />
          <Stick x={340} floor={FLOOR + 70 + b.dy} scale={0.68} look={BUNSO} pose={b.pose} lookAt={0.4} />
        </Svg>
      </Cam>
      {title ? <HookTitle lines={["BAKIT TAYO", "TUMATALON?"]} accent={["TUMATALON?"]} at={2} /> : null}
    </>
  );
};

/** 2. Lola fills the table: the fruits pop in one by one up to 12, with a counter. */
const TwelveFruits: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const from = word(2, "labindalawang") - f0;
  const n = Math.max(0, Math.min(12, Math.floor((frame - from) / 3.6) + 1));
  const count = frame < from ? 0 : n;
  const reach = ramp(frame, 4, 22);
  const bob = Math.sin(frame / 4) * 14;
  return (
    <>
      <Cam dur={dur} from={1.05} to={1.22} origin="50% 72%">
        <Svg>
          <Sala fruits={count} minute={52} />
          <Stick x={890} floor={FLOOR} facing={-1} look={LOLA} pose={STAND} lookAt={0.8} reach={{ handF: [770 - 60 * reach, 1240 + bob * reach] }} />
          <Stick x={150} floor={FLOOR + 30} scale={0.68} look={BUNSO} pose={{ ...STAND, armF: [1.9, 0.5], headTilt: 0.1 }} lookAt={0.9} />
        </Svg>
      </Cam>
      {count > 0 ? (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: 205, left: 60, fontFamily: FONT.title, fontSize: 280, lineHeight: 1, color: C.capYellow, WebkitTextStroke: "14px #130f0b", paintOrder: "stroke fill", transform: `rotate(-6deg) scale(${1 + 0.08 * Math.max(0, 1 - ((frame - from) % 3.6) / 2)})`, textShadow: "0 12px 0 #130f0b" }}>
            {count}
          </div>
        </AbsoluteFill>
      ) : null}
    </>
  );
};

/** 3. Insert: a round fruit flips into a peso coin, then coins rain on Kuya. */
const FruitToCoin: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const flipAt = word(3, "barya") - f0 - 4;
  const rainAt = word(3, "pera") - f0;
  const flip = ramp(frame, flipAt, flipAt + 12);
  const squash = Math.abs(Math.cos(flip * Math.PI));
  const isCoin = flip > 0.5;
  const pop = 1 + 0.12 * Math.max(0, 1 - Math.abs(frame - flipAt - 12) / 6);
  const hands = ease(ramp(frame, rainAt - 6, rainAt + 6));
  const float = Math.sin(frame / 11) * 14;
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.14} origin="50% 55%">
        <Svg bg="#1d1712">
          <PinoyDefs />
          <circle cx={540} cy={800} r={620} fill="url(#phWarm)" opacity={0.5} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={540} y1={800} x2={540 + Math.cos((i / 12) * Math.PI * 2 + frame / 90) * 900} y2={800 + Math.sin((i / 12) * Math.PI * 2 + frame / 90) * 900} stroke="#fff1c4" strokeWidth={40} opacity={isCoin ? 0.07 : 0.03} />
          ))}
          <rect x={0} y={FLOOR - 40} width={1080} height={300} fill="#0e0b08" />
          <g transform={`translate(540,${800 + float}) scale(${pop})`}>
            {isCoin ? (
              <Coin r={215} squash={Math.max(0.04, squash)} />
            ) : (
              <g transform={`scale(${Math.max(0.04, squash)},1)`}>
                <circle r={215} fill={FRUIT_COLORS[0]} stroke={C.ink} strokeWidth={14} />
                <path d="M-110,-90 q50,-70 120,-70" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.45} />
                <path d="M0,-215 q10,-50 50,-62" stroke={C.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
                <ellipse cx={74} cy={-262} rx={52} ry={24} transform="rotate(-25 74 -262)" fill="#7ea43a" stroke={C.ink} strokeWidth={10} />
              </g>
            )}
          </g>
          {frame >= rainAt
            ? Array.from({ length: 16 }).map((_, i) => {
                const t = (frame - rainAt + random(`cr${i}`) * 34) % 40;
                const x = 70 + random(`cx${i}`) * 940;
                return (
                  <g key={i} transform={`translate(${x},${-80 + t * 48}) rotate(${t * 9 + i * 40})`}>
                    <Coin r={44} squash={0.35 + 0.65 * Math.abs(Math.cos(t / 3 + i))} />
                  </g>
                );
              })
            : null}
          <Stick x={540} floor={FLOOR} look={KUYA} pose={{ ...STAND, armF: [0.08 + 2.6 * hands, 0.2], armB: [-0.08 + 2.5 * hands, 0.3], headTilt: -0.12 }} lookAt={0} />
        </Svg>
      </Cam>
      <NumberBadge n={1} label="UNA" at={2} of={3} />
    </>
  );
};

/** 4. Insert: a 2027 calendar, one round fruit landing on each of the 12 months. */
const MONTHS = ["ENE", "PEB", "MAR", "ABR", "MAY", "HUN", "HUL", "AGO", "SET", "OKT", "NOB", "DIS"];
const Calendar: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const from = word(4, "para") - f0;
  const step = 5.2;
  return (
    <Cam dur={dur} from={1.1} to={1} origin="50% 42%">
      <Svg bg="#1d1712">
        <PinoyDefs />
        <circle cx={540} cy={760} r={700} fill="url(#phWarm)" opacity={0.35} />
        <g transform="rotate(-2 540 760)">
          <rect x={110} y={250} width={860} height={1090} rx={18} fill={C.paper} {...ink} strokeWidth={8} />
          <rect x={110} y={250} width={860} height={150} rx={18} fill={C.alertRed} {...ink} strokeWidth={8} />
          <text x={540} y={368} textAnchor="middle" fontFamily={FONT.title} fontSize={124} fill="#fff1c4">2027</text>
          {[300, 540, 780].map((x) => (
            <rect key={x} x={x - 12} y={212} width={24} height={76} rx={10} fill={C.steel} {...ink} />
          ))}
          {MONTHS.map((m, i) => {
            const cx = 250 + (i % 3) * 290;
            const cy = 530 + Math.floor(i / 3) * 228;
            const t = frame - from - i * step;
            const s = t < 0 ? 0 : Math.min(1, t / 5) * (1 + 0.25 * Math.max(0, 1 - t / 8));
            return (
              <g key={m}>
                <rect x={cx - 128} y={cy - 104} width={256} height={208} fill="#efe3bd" stroke={C.ink} strokeWidth={4} />
                <text x={cx - 112} y={cy - 62} fontFamily={FONT.mono} fontWeight={800} fontSize={36} fill={C.ink}>{m}</text>
                {s > 0 ? (
                  <g transform={`translate(${cx},${cy + 22}) scale(${s})`}>
                    <circle r={62} fill={FRUIT_COLORS[i % FRUIT_COLORS.length]} {...ink} strokeWidth={7} />
                    <path d="M-32,-26 q14,-20 36,-20" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
                  </g>
                ) : null}
              </g>
            );
          })}
        </g>
      </Svg>
    </Cam>
  );
};

/** 5. Noise: torotot + kaldero in the street, and the "malas" shadow runs away. */
const Ingay: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const noiseAt = word(5, "torotot") - f0;
  const fleeAt = word(5, "panakot") - f0;
  const on = frame >= noiseAt;
  const bang = on ? Math.sin(frame * 1.1) : 0;
  const flee = ease(ramp(frame, fleeAt, fleeAt + 26));
  const gx = 900 + 420 * flee;
  const gy = 1180 + Math.sin(frame / 6) * 18 - 120 * flee;
  const wob = Math.sin(frame / 3) * (frame >= fleeAt ? 10 : 3);
  return (
    <>
      <Cam dur={dur} from={1.06} to={1.14} origin="42% 72%" shake={0}>
        <AbsoluteFill style={{ transform: on ? `translate(${(random(`ix${frame}`) - 0.5) * 9}px,${(random(`iy${frame}`) - 0.5) * 9}px)` : undefined }}>
          <Svg>
            <Kalsada fireworks={false} sky={<Fireworks count={2} every={84} x0={300} x1={900} y0={560} y1={800} seed="in" size={0.8} />} />
            {/* the malas: a shadow with pale eyes */}
            <g transform={`translate(${gx},${gy}) scale(${1 - 0.25 * flee})`} opacity={1 - 0.5 * flee}>
              <path d={`M-110,150 Q-150,-40 -60,-140 Q0,-200 60,-140 Q150,-40 110,150 Q${80 + wob},110 55,150 Q${28 + wob},105 0,150 Q${-28 + wob},105 -55,150 Q${-80 + wob},110 -110,150Z`} fill="#1a1024" stroke="#0a0610" strokeWidth={8} />
              <ellipse cx={-36} cy={-50} rx={20} ry={frame >= fleeAt ? 30 : 22} fill="#f4f6ec" />
              <ellipse cx={36} cy={-50} rx={20} ry={frame >= fleeAt ? 30 : 22} fill="#f4f6ec" />
              <ellipse cx={0} cy={18} rx={frame >= fleeAt ? 26 : 12} ry={frame >= fleeAt ? 34 : 8} fill="#f4f6ec" opacity={0.85} />
            </g>
            {/* sound waves */}
            {on
              ? [0, 1, 2].map((i) => {
                  const t = ((frame - noiseAt + i * 7) % 21) / 21;
                  return <path key={i} d={`M${560 + t * 240},${1010 - t * 60} q${70 + t * 40},${150 + t * 60} 0,${300 + t * 120}`} stroke={C.capYellow} strokeWidth={14 - t * 8} fill="none" strokeLinecap="round" opacity={1 - t} />;
                })
              : null}
            <Stick x={200} floor={FLOOR + 50} scale={0.7} look={BUNSO} pose={{ ...STAND, armF: [1.75, 0.9], lean: 0.06 }} lookAt={0.9} holdF={<Torotot />} />
            <Stick x={470} floor={FLOOR + 20} look={KUYA} pose={{ ...STAND, armB: [1.25, 0.5], armF: [1.9 + 0.5 * bang, 0.7 - 0.5 * bang], lean: 0.05 }} lookAt={0.9} holdB={<Kaldero />} holdF={<Sandok />} />
          </Svg>
        </AbsoluteFill>
      </Cam>
      <NumberBadge n={2} label="PANGALAWA" at={2} of={3} />
    </>
  );
};

/** 6. Where it is said to come from: red lanterns and a string of firecrackers. */
const Lanterns: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tagAt = word(6, "impluwensya") - f0;
  return (
    <>
      <Cam dur={dur} from={1} to={1.1} origin="50% 55%">
        <Svg bg="#2a1114">
          <PinoyDefs />
          <rect width={1080} height={1920} fill="#2a1114" />
          {[[220, 900, 96], [540, 1010, 118], [860, 880, 90]].map(([x, y, r], i) => {
            const sway = Math.sin(frame / 22 + i * 1.7) * 0.07;
            return (
              <g key={i} transform={`rotate(${(sway * 180) / Math.PI} ${x} 0)`}>
                <line x1={x} y1={0} x2={x} y2={y - r} stroke={C.ink} strokeWidth={5} />
                <circle cx={x} cy={y} r={r * 2.6} fill="url(#phRed)" opacity={0.75} />
                <ellipse cx={x} cy={y} rx={r} ry={r * 0.86} fill="#c8241c" {...ink} strokeWidth={7} />
                {[-0.55, 0, 0.55].map((k) => (
                  <ellipse key={k} cx={x + k * r} cy={y} rx={r * 0.3} ry={r * 0.86} fill="none" stroke="#7d130e" strokeWidth={5} />
                ))}
                <rect x={x - r * 0.42} y={y - r * 0.98} width={r * 0.84} height={r * 0.2} fill={C.amber} {...ink} />
                <rect x={x - r * 0.42} y={y + r * 0.78} width={r * 0.84} height={r * 0.2} fill={C.amber} {...ink} />
                {[-1, 0, 1].map((k) => (
                  <line key={k} x1={x + k * r * 0.22} y1={y + r} x2={x + k * r * 0.22} y2={y + r * 1.55} stroke={C.amber} strokeWidth={7} strokeLinecap="round" />
                ))}
              </g>
            );
          })}
          <rect x={0} y={FLOOR - 40} width={1080} height={300} fill="#150809" />
          {/* firecracker string + sparks */}
          <line x1={900} y1={1180} x2={900} y2={FLOOR - 60} stroke={C.ink} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={i % 2 ? 902 : 862} y={1200 + i * 56} width={38} height={46} rx={6} fill="#c8241c" {...ink} strokeWidth={3.5} transform={`rotate(${i % 2 ? 18 : -18} 900 ${1220 + i * 56})`} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => {
            const t = ((frame + i * 5) % 14) / 14;
            const a = random(`sp${i}-${Math.floor((frame + i * 5) / 14)}`) * Math.PI * 2;
            return <circle key={i} cx={900 + Math.cos(a) * 110 * t} cy={FLOOR - 70 + Math.sin(a) * 110 * t} r={9 * (1 - t)} fill={C.capYellow} />;
          })}
          <Stick x={360} floor={FLOOR} look={KUYA} pose={{ ...STAND, headTilt: -0.3, armF: [0.5, 1.9] }} lookAt={0.7} />
        </Svg>
      </Cam>
      <PaperTag label="PINAGMULAN DAW" text={["IMPLUWENSYA", "NG TSINO"]} at={tagAt} top={270} />
    </>
  );
};

/** 7. Midnight: the clock hits 12 and the kid jumps beside the height chart. */
const Midnight: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const midAt = word(7, "hatinggabi") - f0 + 8;
  const growAt = word(7, "tumangkad") - f0;
  const minute = 57 + 3 * ease(ramp(frame, 20, midAt));
  const j = frame >= midAt - 6 ? jump(frame - midAt + 6, 24, 210) : { dy: 0, pose: STAND, air: 0 };
  const flash = Math.max(0, 1 - Math.abs(frame - midAt) / 5);
  const arrow = ease(ramp(frame, growAt, growAt + 14));
  return (
    <>
      <Cam dur={dur} from={1.12} to={1.2} origin="46% 66%">
        <Svg>
          <Sala table={false} minute={minute} />
          {/* height chart on the wall */}
          <rect x={690} y={1030} width={70} height={470} fill={C.paper} {...ink} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={690} y1={1060 + i * 38} x2={690 + (i % 3 ? 26 : 46)} y2={1060 + i * 38} stroke={C.ink} strokeWidth={5} />
          ))}
          <Stick x={470} floor={FLOOR + 20 + j.dy} scale={0.72} look={BUNSO} pose={j.pose} lookAt={0.5} />
          {arrow > 0 ? (
            <g opacity={arrow}>
              <path d={`M880,${1480 - 330 * arrow} l-70,96 h44 v${220 * arrow + 20} h52 v-${220 * arrow + 20} h44Z`} fill={C.optionGreen} {...ink} strokeWidth={8} />
            </g>
          ) : null}
          <rect width={1080} height={1920} fill="#fff1c4" opacity={flash * 0.5} />
        </Svg>
      </Cam>
      <NumberBadge n={3} label="PANGATLO" at={2} of={3} />
    </>
  );
};

/** 8a. The expert shakes his head; the stamp lands on "patunay". */
const Siyensya: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const stampAt = word(8, "patunay") - f0;
  return (
    <>
      <Blurred px={10} dim={0.45}>
        <Svg>
          <Sala table={false} minute={60} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.1} to={1.2} origin="50% 70%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={540} floor={FLOOR} look={PROF} pose={{ ...STAND, armF: [1.2, 1.5], armB: [0.2, 0.3], headTilt: 0 }} lookAt={Math.sin(frame / 3.2) * 0.9}
            holdF={<g transform="rotate(-12)"><rect x={-56} y={-128} width={112} height={150} rx={8} fill={C.paper} stroke={C.ink} strokeWidth={5} /><rect x={-22} y={-140} width={44} height={22} rx={5} fill={C.steel} stroke={C.ink} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <line key={i} x1={-38} y1={-92 + i * 26} x2={38} y2={-92 + i * 26} stroke={C.ink} strokeWidth={5} />)}</g>} />
        </svg>
      </Cam>
      <Stamp text={["WALANG", "PATUNAY"]} at={stampAt} top={470} />
    </>
  );
};

/** 9. Kuya waves at the viewer; the question card and the comment call. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const wave = 2.5 + 0.35 * Math.sin(frame / 3.5);
  return (
    <>
      <Blurred px={8} dim={0.5}>
        <Svg>
          <Kalsada />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 72%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={540} floor={FLOOR + 30} scale={1.08} look={KUYA} pose={{ ...STAND, armF: [wave, 0.5], headTilt: 0.06 * Math.sin(frame / 7) }} lookAt={0} />
        </svg>
      </Cam>
      <CommentCard question={["ANONG PAMAHIIN", "NINYO?"]} at={word(9, "anong") - f0} ctaAt={word(9, "I-comment") - f0} top={250} />
    </>
  );
};

// ---------- timeline ----------
const PERO = word(8, "Pero");
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d) => <Hook dur={d} /> },
  { at: st(2), render: (d, f0) => <TwelveFruits dur={d} f0={f0} /> },
  { at: st(3), render: (d, f0) => <FruitToCoin dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <Calendar dur={d} f0={f0} /> },
  { at: st(5), render: (d, f0) => <Ingay dur={d} f0={f0} /> },
  { at: st(6), render: (d, f0) => <Lanterns dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <Midnight dur={d} f0={f0} /> },
  { at: st(8), render: (d, f0) => <Siyensya dur={d} f0={f0} /> },
  { at: PERO - 2, render: (d) => <Hook dur={d} title={false} /> },
  { at: st(9), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
const MID = word(7, "hatinggabi") + 8;
const SFX: [string, number, number, number][] = [
  ["ph-firework", 0, 0.32, 95],
  ["ph-boing", 6, 0.22, 14], ["ph-boing", 32, 0.2, 14], ["ph-boing", 58, 0.18, 14],
  ["whoosh", st(2) - 3, 0.35, 20],
  ...Array.from({ length: 12 }).map((_, i) => ["ph-pop", word(2, "labindalawang") + Math.round(i * 3.6), 0.16, 6] as [string, number, number, number]),
  ["whoosh", st(3) - 3, 0.35, 20], ["card-slam", st(3) + 2, 0.5, 20],
  ["ph-coin", word(3, "barya") + 4, 0.4, 22], ["ph-coin", word(3, "pera"), 0.42, 22], ["sparkle", word(3, "pera") + 4, 0.28, 40],
  ["whoosh", st(4) - 3, 0.35, 20],
  ...Array.from({ length: 12 }).map((_, i) => ["ph-pop", word(4, "para") + Math.round(i * 5.2), 0.18, 6] as [string, number, number, number]),
  ["whoosh", st(5) - 3, 0.35, 20], ["card-slam", st(5) + 2, 0.5, 20],
  ["ph-torotot", word(5, "torotot") - 2, 0.3, 30], ["ph-kaldero", word(5, "kaldero") - 2, 0.3, 55], ["ph-torotot", word(5, "panakot") - 8, 0.2, 30],
  ["ph-riser", word(5, "panakot") - 14, 0.2, 28], ["whoosh", word(5, "panakot") + 6, 0.4, 20],
  ["whoosh", st(6) - 3, 0.35, 20], ["ph-firework-2", st(6) + 6, 0.16, 80], ["card-slam", word(6, "impluwensya"), 0.4, 20],
  ["whoosh", st(7) - 3, 0.35, 20], ["card-slam", st(7) + 2, 0.5, 20],
  ...[0, 1, 2, 3].map((i) => ["tick", MID - 48 + i * 12, 0.5, 6] as [string, number, number, number]),
  ["ding", MID, 0.4, 50], ["ph-boing", MID + 5, 0.24, 14], ["ph-boing", MID + 29, 0.2, 14], ["sparkle", word(7, "tumangkad"), 0.25, 40],
  ["whoosh", st(8) - 3, 0.35, 20], ["ph-wrong", word(8, "patunay") - 1, 0.3, 20], ["card-slam", word(8, "patunay"), 0.5, 20],
  ["ph-firework", PERO - 16, 0.34, 95], ["ph-boing", PERO + 6, 0.2, 14], ["ph-boing", PERO + 32, 0.18, 14],
  ["whoosh", st(9) - 3, 0.35, 20], ["ph-pop", word(9, "anong"), 0.4, 6], ["card-slam", word(9, "I-comment"), 0.45, 20], ["sparkle", word(9, "I-comment") + 3, 0.3, 40],
  ["ph-firework-2", st(9) + 70, 0.18, 80],
];
const LOOP = 300; // ph-curious.wav = 10.0 s

export const BagongTaon: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? BT_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.6} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={BT_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/bt-${v.id}.wav`)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil(BT_TOTAL / LOOP) }).map((_, i) => (
      <Sequence key={`m${i}`} from={i * LOOP} durationInFrames={Math.min(LOOP, BT_TOTAL - i * LOOP)}>
        <Audio
          src={staticFile("audio/music/ph-curious.wav")}
          volume={(f) => 0.34 * T.duck(f + i * LOOP) * interpolate(f + i * LOOP, [0, 12, BT_TOTAL - 30, BT_TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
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
