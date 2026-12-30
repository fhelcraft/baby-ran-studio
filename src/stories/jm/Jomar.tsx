import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Blurred, Cam, Captions, Vignette } from "../../kit/Overlays";
import { type Look, type Pose, STAND, Stick, walk, walkCycle } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, PaperTag, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Kalsada, PF, PinoyDefs } from "../../sets/Pinoy";
import { BIKE, DaanGabi, Kotse, type Mods, Rider, Scooter, Talyer } from "../../sets/Sasakyan";
import { Svg } from "../../sets/Sets";
import voiceJson from "./voice.json";

/**
 * "Ang Click ni Jomar": he upgrades his Click for three months to race Paeng's NMAX... and Paeng shows up in a car.
 * Fiction. Script: stories/jomar/lines.tsv. Voices: N = narrator, J = Jomar, P = Paeng (scripts/voice_el.mjs --voices).
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [8, 8, 10, 8, 12, 10, 10, 14, 12, 12, 8, 34, 30, 14, 40];
const YELLOW = [
  ["JOMAR", "CLICK", "HARI"], ["BAGONG-BAGO", "MAKAKAHABOL"], ["PAENG", "NAKA-NMAX", "155", "V3"], ["KARERA"], ["TAHIMIK", "TALO"],
  ["NAG-UPGRADE", "PIPE", "PULLEY", "PANGGILID", "CVT", "BUSINA"], ["TATLONG", "BUWAN", "UBOS", "PANCIT", "CANTON"], ["BUO", "HALIMAW"],
  ["PUCHA", "HUMANDA", "KARERA"], ["GABI", "TAHIMIK", "UMUUGONG"], ["ILAW", "MALAKI", "DALAWA"], ["SORRY", "BINENTA", "NAKA-KOTSE", "NAKA-AIRCON"],
  ["LECHE"], ["UMUWI", "MAINIT", "PAWIS", "UTANG"], ["IKAW", "TROPA", "I-TAG"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const JM_TOTAL = T.TOTAL;
const { st, word } = T;

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
const FLOOR = PF.floor;
const JOMAR: Look = { body: "#e2a748", shortHair: "#2a1c14" };
const PAENG: Look = { body: "#2f3e5c", glasses: true };
const RED = "#c8241c";
const GREY = "#46525f";
const ALL: Mods = { pipe: true, rims: true, decals: true, cvt: true, horn: true };
const HALIMAW: Mods = { ...ALL, wing: true, glow: true };
const KNEEL: Pose = { ...STAND, legF: [1.4, 2.4], legB: [0.2, 1.9], lean: 0.15 };
const flick = (f: number, at: number, w = 9) => Math.max(0, 1 - Math.abs(f - at - w / 2) / (w / 2));

const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; until?: number }> = ({ at, x, y, children, until = Infinity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= until) return null;
  const s = spring({ frame: frame - at, fps, config: { stiffness: 320, damping: 13 } });
  return <g transform={`translate(${x},${y}) scale(${s})`}>{children}</g>;
};
const Mark: React.FC<{ text: string; color?: string; size?: number; font?: string }> = ({ text, color = C.capYellow, size = 120, font = FONT.title }) => (
  <text textAnchor="middle" fontFamily={font} fontSize={size} fill={color} stroke={C.ink} strokeWidth={size * 0.09} paintOrder="stroke fill">{text}</text>
);
const Label: React.FC<{ text: string; w?: number; color?: string }> = ({ text, w = 300, color = C.capYellow }) => (
  <g>
    <rect x={-w / 2} y={-44} width={w} height={74} rx={14} fill={C.ink} stroke={color} strokeWidth={6} />
    <text y={12} textAnchor="middle" fontFamily={FONT.title} fontSize={54} fill="white" letterSpacing={2}>{text}</text>
  </g>
);
const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; n?: number; seed?: string }> = ({ x, y, w, h, n = 6, seed = "sp" }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame + i * 9) % 30) / 30;
        const s = Math.sin(t * Math.PI) * (14 + random(`${seed}s${i}`) * 16);
        const cx = x + random(`${seed}x${i}-${Math.floor((frame + i * 9) / 30)}`) * w;
        const cy = y + random(`${seed}y${i}-${Math.floor((frame + i * 9) / 30)}`) * h;
        return <path key={i} d={`M${cx},${cy - s} L${cx + s * 0.25},${cy - s * 0.25} L${cx + s},${cy} L${cx + s * 0.25},${cy + s * 0.25} L${cx},${cy + s} L${cx - s * 0.25},${cy + s * 0.25} L${cx - s},${cy} L${cx - s * 0.25},${cy - s * 0.25}Z`} fill="#fffbe8" />;
      })}
    </g>
  );
};
const Sweat: React.FC<{ x: number; y: number; n?: number; spread?: number; size?: number }> = ({ x, y, n = 3, spread = 90, size = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((frame + i * 11) % 32) / 32;
        const dx = (i - (n - 1) / 2) * spread;
        return <path key={i} d={`M${x + dx},${y + t * 150 * size} q${-14 * size},${26 * size} 0,${36 * size} q${14 * size},${-10 * size} 0,${-36 * size}Z`} fill={C.water} stroke={C.ink} strokeWidth={3.5} opacity={1 - t} />;
      })}
    </g>
  );
};
/** Who is talking: a small name pill above the captions. */
const Speaker: React.FC<{ name: string; color: string; top?: number }> = ({ name, color, top = 1318 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center" }}>
      <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: C.ink, background: color, border: `5px solid ${C.ink}`, borderRadius: 12, padding: "4px 22px" }}>{name}</span>
    </div>
  </AbsoluteFill>
);

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Jomar rolls in on the new Click. A crown lands on "hari". */
const Intro: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const t = ease(ramp(frame, 0, 44));
  const x = -260 + 740 * t;
  const hariAt = word(1, "hari") - f0;
  const clickAt = word(1, "Click") - f0;
  return (
    <>
      <Cam dur={dur} from={1.02} to={1.12} origin="46% 68%">
        <Svg>
          <Kalsada fireworks={false} />
          <Rider x={x} floor={FLOOR} look={JOMAR} color={RED} spin={x * 0.9} brows={0.6} shake={frame < 44 ? 2 : 0.6} />
          {frame >= clickAt ? <Sparkles x={300} y={1400} w={360} h={220} seed="in" /> : null}
          <Pop at={clickAt} x={520} y={930}><Label text="BAGONG CLICK" w={380} /></Pop>
          <Pop at={hariAt} x={462} y={1092}>
            <path d="M-62,0 L-70,-70 L-34,-36 L0,-92 L34,-36 L70,-70 L62,0Z" fill={C.capYellow} {...ink} strokeWidth={6} />
            <circle cx={0} cy={-92} r={9} fill={C.alertRed} stroke={C.ink} strokeWidth={3} />
          </Pop>
        </Svg>
      </Cam>
      <HookTitle lines={["ANG CLICK", "NI JOMAR"]} accent={["JOMAR"]} at={3} size={120} />
    </>
  );
};

/** 2. Jomar shows it off; Paeng is not impressed. */
const Yabang: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const wave = 0.25 * Math.sin(frame / 4);
  return (
    <>
      <Cam dur={dur} from={1.08} to={1.16} origin="46% 68%">
        <Svg>
          <Kalsada fireworks={false} />
          <g transform={`translate(300,${FLOOR})`}><Scooter color={RED} /></g>
          <Sparkles x={110} y={1380} w={380} h={240} seed="yb" />
          <Stick x={600} floor={FLOOR + 20} facing={-1} look={JOMAR} pose={{ ...STAND, armF: [1.5 + wave, 0.2], armB: [-1.3 - wave, -0.2], lean: -0.06 }} lookAt={-0.6} brows={0.9} />
          <Stick x={900} floor={FLOOR + 10} facing={-1} look={PAENG} pose={{ ...STAND, armF: [0.5, 2.0], armB: [0.4, 2.1], headTilt: 0.08 }} lookAt={0.8} brows={0} />
        </Svg>
      </Cam>
      <Speaker name="JOMAR" color={JOMAR.body} />
    </>
  );
};

/** 3. The NMAX arrives and the Click suddenly looks small. */
const Nmax: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const inAt = word(3, "Paeng") - f0 - 12;
  const t = ease(ramp(frame, inAt, inAt + 30));
  const px = 1400 - 690 * t;
  const tagAt = word(3, "naka-NMAX") - f0;
  return (
    <>
      <Cam dur={dur} from={1} to={1.1} origin="60% 70%" shake={frame >= inAt + 28 && frame < inAt + 40 ? 14 : 0}>
        <Svg>
          <Kalsada fireworks={false} store={false} />
          <Rider x={230} floor={FLOOR - 10} scale={0.82} look={JOMAR} color={RED} brows={frame >= inAt + 20 ? 1 : 0.3} lookAt={0.9} />
          <Rider x={px} floor={FLOOR + 30} scale={1.16} facing={-1} look={PAENG} color={GREY} maxi spin={-px * 0.8} light={0.8} brows={0.2} />
        </Svg>
      </Cam>
      <PaperTag label="KAY PAENG" text={["NMAX 155 V3"]} at={tagAt} top={300} />
    </>
  );
};

/** 4. "Karera tayo?" */
const Hamon: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const kAt = word(4, "Karera") - f0;
  return (
    <>
      <Cam dur={dur} from={1.3} to={1.4} origin="62% 62%">
        <Svg>
          <Kalsada fireworks={false} store={false} />
          <Rider x={640} floor={FLOOR + 30} scale={1.16} facing={-1} look={PAENG} color={GREY} maxi light={0.6} brows={Math.min(1, flick(frame, kAt, 9) + flick(frame, kAt + 12, 9))} />
        </Svg>
      </Cam>
      <Speaker name="PAENG" color="#8fa9c2" />
    </>
  );
};

/** Close-up of Jomar's face. `mood`: sweat = nervous, dead = deadpan. */
const Mukha: React.FC<{ dur: number; mood: "sweat" | "dead"; children?: React.ReactNode }> = ({ dur, mood, children }) => {
  const frame = useCurrentFrame();
  return (
    <Cam dur={dur} from={1} to={mood === "sweat" ? 1.14 : 1.05} origin="50% 45%">
      <Svg bg="#14111a">
        <PinoyDefs />
        <rect width={1080} height={1920} fill="#14111a" />
        <circle cx={540} cy={900} r={560} fill={mood === "sweat" ? "url(#phRed)" : "url(#phWarm)"} opacity={mood === "sweat" ? 0.35 + 0.15 * Math.sin(frame / 5) : 0.25} />
        <Stick x={540} floor={2110} scale={2.2} look={JOMAR} pose={{ ...STAND, headTilt: mood === "dead" ? 0.02 : 0 }} lookAt={mood === "sweat" ? Math.sin(frame / 5) * 0.9 : 0} brows={mood === "sweat" ? 1 : 0.12} hideLegs />
        {mood === "sweat" ? <Sweat x={540} y={770} n={3} spread={210} size={1.6} /> : null}
        {children}
      </Svg>
    </Cam>
  );
};

/** 6. The upgrade montage in the talyer: one part per word, and the bill climbs. */
const PARTS: { key: keyof Mods; word: string; label: string; x: number; y: number; total: string }[] = [
  { key: "pipe", word: "Pipe", label: "PIPE", x: 250, y: 1330, total: "3,500" },
  { key: "rims", word: "Pulley", label: "PULLEY", x: 760, y: 1700, total: "6,000" },
  { key: "decals", word: "Panggilid", label: "PANGGILID", x: 560, y: 1250, total: "9,500" },
  { key: "cvt", word: "CVT", label: "CVT", x: 400, y: 1640, total: "14,000" },
  { key: "horn", word: "busina", label: "BUSINA", x: 860, y: 1300, total: "16,500" },
];
const Upgrade: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ats = PARTS.map((p) => word(6, p.word) - f0);
  const mods: Mods = {};
  PARTS.forEach((p, i) => {
    if (frame >= ats[i]) mods[p.key] = true;
  });
  const n = ats.filter((a) => frame >= a).length;
  const last = n ? ats[n - 1] : -99;
  const flash = Math.max(0, 1 - (frame - last) / 6);
  const crank = Math.sin(frame / 2.2) * 26;
  return (
    <>
      <Cam dur={dur} from={1} to={1.1} origin="52% 76%" shake={flash > 0.6 ? 10 : 0}>
        <Svg>
          <Talyer />
          <g transform={`translate(590,${FLOOR}) scale(1.12)`}><Scooter color={RED} mods={mods} /></g>
          <Stick x={250} floor={FLOOR + 20} look={JOMAR} pose={KNEEL} lookAt={0.9} brows={0.3} reach={{ handF: [400 + crank * 0.4, 1560 + crank] }}
            holdF={<g transform={`rotate(${30 + crank})`}><rect x={-8} y={-110} width={16} height={130} rx={7} fill={C.steel} stroke={C.ink} strokeWidth={4} /><circle cy={-118} r={22} fill="none" stroke={C.steel} strokeWidth={13} /><circle cy={-118} r={22} fill="none" stroke={C.ink} strokeWidth={3} /></g>} />
          {PARTS.map((p, i) => (
            <Pop key={p.key} at={ats[i]} x={p.x} y={p.y} until={ats[i] + 34}><Label text={`+ ${p.label}`} w={p.label.length * 34 + 130} /></Pop>
          ))}
          <rect width={1080} height={1920} fill="#fff1c4" opacity={flash * 0.28} />
        </Svg>
      </Cam>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: 250, left: 60, right: 60, display: "flex", justifyContent: "space-between", alignItems: "center", background: C.ink, border: `6px solid ${C.capYellow}`, borderRadius: 16, padding: "10px 30px", transform: `rotate(-2deg) scale(${1 + 0.05 * flash})` }}>
          <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: "#c9c4b4" }}>GASTOS</span>
          <span style={{ fontFamily: FONT.title, fontSize: 110, color: n ? C.alertRed : "white" }}>₱{n ? PARTS[n - 1].total : "0"}</span>
        </div>
      </AbsoluteFill>
    </>
  );
};

/** 7. Three months later: an empty wallet and instant noodles. */
const Tipid: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ubosAt = word(7, "Ubos") - f0;
  const pancitAt = word(7, "pancit") - f0;
  const open = ease(ramp(frame, ubosAt - 8, ubosAt + 4));
  const slurp = Math.sin(frame / 3) * 10;
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 60%">
        <Svg bg="#1d1712">
          <PinoyDefs />
          <circle cx={540} cy={1000} r={640} fill="url(#phWarm)" opacity={0.35} />
          <rect x={0} y={FLOOR - 40} width={1080} height={300} fill="#0e0b08" />
          {/* wallet */}
          <g transform={`translate(300,930) rotate(-8)`} opacity={frame >= ubosAt - 8 ? 1 : 0}>
            <path d={`M-170,0 h340 v${150} h-340Z`} fill="#5a3a26" {...ink} strokeWidth={7} />
            <path d={`M-170,0 h340 l-10,${-130 * open} h-320Z`} fill="#6b4a33" {...ink} strokeWidth={7} />
            <rect x={-140} y={26} width={280} height={18} fill="#2a1c14" />
            {[0, 1, 2].map((i) => {
              const t = ((frame - ubosAt + i * 12) % 40) / 40;
              const a = frame >= ubosAt ? 1 - t : 0;
              return (
                <g key={i} transform={`translate(${-60 + i * 70 + Math.sin(frame / 5 + i) * 26},${-40 - t * 300})`} opacity={a}>
                  <ellipse cx={-14} cy={0} rx={18} ry={11 * Math.abs(Math.sin(frame / 1.6 + i))} fill="#c9c4b4" stroke={C.ink} strokeWidth={3} />
                  <ellipse cx={14} cy={0} rx={18} ry={11 * Math.abs(Math.sin(frame / 1.6 + i))} fill="#c9c4b4" stroke={C.ink} strokeWidth={3} />
                </g>
              );
            })}
          </g>
          {/* pancit canton */}
          <Pop at={pancitAt} x={770} y={1500}>
            <path d="M-150,0 h300 q-10,120 -150,124 q-140,-4 -150,-124Z" fill={C.stairCream} {...ink} strokeWidth={7} />
            <path d="M-128,-2 q20,-52 50,-12 q22,-58 54,-10 q26,-54 58,-6 q20,-40 56,10" fill="#e2a748" {...ink} strokeWidth={6} />
            {[0, 1].map((i) => (
              <path key={i} d={`M${-40 + i * 80},-70 q${-18 + Math.sin(frame / 6 + i) * 10},-40 0,-80`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
            ))}
          </Pop>
          <Stick x={540} floor={FLOOR + 30} scale={0.9} look={JOMAR} pose={{ ...STAND, headTilt: 0.25, armF: [1.2, 1.6 + (frame >= pancitAt ? slurp / 40 : 0)], lean: 0.12 }} lookAt={0.5} brows={0.7} />
        </Svg>
      </Cam>
      <PaperTag label="MAKALIPAS ANG" text={["3 BUWAN"]} at={2} top={280} />
    </>
  );
};

/** 8. The reveal: dark, then the lights come on. */
const Halimaw: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const onAt = word(8, "buo") - f0;
  const on = frame >= onAt;
  const flash = on ? Math.max(0, 1 - (frame - onAt) / 8) : 0;
  return (
    <>
      <Cam dur={dur} from={1.2} to={1.06} origin="50% 74%" shake={on && frame < onAt + 14 ? 18 : 0}>
        <Svg bg="#0b0a10">
          <PinoyDefs />
          <rect width={1080} height={1920} fill="#0b0a10" />
          {on ? <polygon points="380,0 700,0 1040,1720 40,1720" fill="#fff1c4" opacity={0.13} /> : null}
          {on ? Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={540} y1={1420} x2={540 + Math.cos((i / 14) * Math.PI * 2 + frame / 60) * 1100} y2={1420 + Math.sin((i / 14) * Math.PI * 2 + frame / 60) * 1100} stroke={C.alertRed} strokeWidth={36} opacity={0.08} />
          )) : null}
          <rect x={0} y={FLOOR} width={1080} height={300} fill="#060508" />
          <g transform={`translate(560,${FLOOR}) scale(1.4)`} style={{ filter: on ? undefined : "brightness(0.12)" }}><Scooter color={RED} mods={HALIMAW} light={on ? 1 : 0} shake={on ? 1.6 : 0} /></g>
          {on ? <Sparkles x={200} y={1200} w={700} h={420} n={8} seed="hl" /> : null}
          <rect width={1080} height={1920} fill="#fff" opacity={flash * 0.7} />
        </Svg>
      </Cam>
      <HookTitle lines={["ANG", "HALIMAW"]} accent={["HALIMAW"]} at={word(8, "halimaw") - f0} top={280} size={150} />
    </>
  );
};

/** 9. Jomar calls him out. */
const Hamon2: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const pump = 0.25 * Math.sin(frame / 2.6);
  return (
    <>
      <Cam dur={dur} from={1.16} to={1.26} origin="46% 64%" shake={0}>
        <Svg>
          <Kalsada fireworks={false} />
          <Rider x={500} floor={FLOOR + 20} scale={1.1} look={JOMAR} color={RED} mods={HALIMAW} shake={3} light={0.7} brows={0} armUp={1} pose={{ armF: [2.7 + pump, 0.4] }} lookAt={0.6} />
          {[0, 1, 2].map((i) => {
            const t = ((frame + i * 8) % 24) / 24;
            return <circle key={i} cx={150 - t * 150} cy={1470 - t * 90} r={22 + t * 44} fill="#c9c4b4" opacity={0.5 * (1 - t)} />;
          })}
        </Svg>
      </Cam>
      <Speaker name="JOMAR" color={JOMAR.body} />
    </>
  );
};

/** 10. Race night: the empty road, then Jomar arrives. */
const Gabi: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const inAt = word(10, "Dumating") - f0 - 6;
  const t = ease(ramp(frame, inAt, inAt + 34));
  const x = -280 + 640 * t;
  const revAt = word(10, "Umuugong") - f0;
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="40% 72%">
        <Svg>
          <DaanGabi />
          <Rider x={x} floor={FLOOR} look={JOMAR} color={RED} mods={HALIMAW} spin={x * 0.9} light={1} shake={frame >= revAt ? 5 : 1.2} brows={0} />
          {frame >= revAt ? [0, 1, 2].map((i) => {
            const t2 = ((frame + i * 7) % 21) / 21;
            return <circle key={i} cx={x - 320 - t2 * 150} cy={1500 - t2 * 90} r={20 + t2 * 44} fill="#c9c4b4" opacity={0.5 * (1 - t2)} />;
          }) : null}
        </Svg>
      </Cam>
      <PaperTag label="ANG ARAW NG" text={["KARERA"]} at={2} top={290} />
    </>
  );
};

/** 11. Two lights come out of the dark, and keep growing. */
const Ilaw: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const a = word(11, "ilaw") - f0;
  const b = word(11, "Malaki") - f0;
  const c = word(11, "Dalawa") - f0;
  const grow = 0.12 * ease(ramp(frame, a - 12, a + 8)) + 0.33 * ease(ramp(frame, b, b + 10)) + 0.55 * ease(ramp(frame, c, dur));
  const r = 20 + 330 * grow;
  const white = ease(ramp(frame, c + 4, dur));
  return (
    <Cam dur={dur} from={1.06} to={1.16} origin="60% 74%">
      <Svg>
        <DaanGabi lamp={0.6} />
        <Rider x={290} floor={FLOOR} look={JOMAR} color={RED} mods={HALIMAW} shake={1.5} light={0.5} brows={ease(ramp(frame, a, a + 10))} lookAt={0.9} />
        {[0, 1].map((i) => (
          <g key={i} opacity={grow > 0 ? 1 : 0}>
            <circle cx={800 + i * (70 + 170 * grow)} cy={1500} r={r * 2.4} fill="#fff1c4" opacity={0.18} />
            <circle cx={800 + i * (70 + 170 * grow)} cy={1500} r={r} fill="#fffbe8" opacity={0.92} />
          </g>
        ))}
        <rect width={1080} height={1920} fill="#fffbe8" opacity={white * 0.95} />
      </Svg>
    </Cam>
  );
};

/** 12. The punchline: it is a car. */
const KotseNa: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const kotseAt = word(12, "Naka-kotse") - f0;
  const airAt = word(12, "Naka-aircon") - f0;
  const fadeIn = 1 - ease(ramp(frame, 0, 10));
  const slide = 120 * (1 - ease(ramp(frame, 0, 22)));
  return (
    <>
      <Cam dur={dur} from={1} to={1.08} origin="58% 72%">
        <Svg>
          <DaanGabi />
          <Rider x={170} floor={FLOOR + 40} scale={0.8} look={JOMAR} color={RED} mods={HALIMAW} brows={1} lookAt={0.9} shake={0.5} />
          <Kotse x={660 + slide} floor={FLOOR - 70} scale={1.22} facing={-1} driver={PAENG} spin={-slide * 3} light={1} brows={Math.min(1, flick(frame, kotseAt, 9) + flick(frame, kotseAt + 12, 9))} cold={frame >= airAt} />
          <Pop at={airAt} x={850} y={1090}><Label text="AIRCON" w={250} color="#7fd6ff" /></Pop>
          <rect width={1080} height={1920} fill="#fffbe8" opacity={fadeIn * 0.9} />
        </Svg>
      </Cam>
      <Stamp text={["NAKA-KOTSE", "NA"]} at={kotseAt} top={300} />
      <Speaker name="PAENG" color="#8fa9c2" top={1176} />
    </>
  );
};

/** 14. The long push home. */
const Uwi: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const d = frame * 3.2;
  const pawisAt = word(14, "Pawis") - f0;
  const utangAt = word(14, "utang") - f0;
  const bx = 650;
  const s = 0.9;
  return (
    <>
      <Cam dur={dur} from={1.08} to={1} origin="52% 72%">
        <Svg>
          <DaanGabi scroll={d} lamp={0.5} />
          <g transform={`translate(${bx},${FLOOR}) scale(${s})`}><Scooter color={RED} mods={HALIMAW} spin={d * 0.9} /></g>
          <Stick x={bx - 40} floor={FLOOR + 10} look={JOMAR} pose={{ ...walk(d / walkCycle(0.75), 0.75), lean: 0.22, headTilt: 0.3 }} lookAt={0.4} brows={0.9}
            reach={{ handF: [bx + BIKE.handle[0] * s, FLOOR + BIKE.handle[1] * s], handB: [bx + (BIKE.handle[0] - 8) * s, FLOOR + (BIKE.handle[1] + 6) * s] }} />
          {frame >= pawisAt - 30 ? <Sweat x={bx - 20} y={1040} n={3} spread={70} /> : null}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${420 + i * 60},${1000 - i * 10} q${14 + Math.sin(frame / 5 + i) * 8},-40 0,-80`} stroke={C.alertRed} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />
          ))}
        </Svg>
      </Cam>
      <PaperTag label="UTANG SA PYESA" text={["₱16,500"]} at={utangAt} top={300} />
    </>
  );
};

/** 15. The tag question. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => (
  <>
    <Blurred px={8} dim={0.5}>
      <Svg>
        <DaanGabi />
      </Svg>
    </Blurred>
    <Cam dur={dur} from={1.04} to={1.12} origin="50% 74%">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Rider x={560} floor={FLOOR + 20} look={JOMAR} color={RED} mods={HALIMAW} brows={0.9} lookAt={0} pose={{ headTilt: 0.2 }} />
      </svg>
    </Cam>
    <CommentCard question={["SINO SA TROPA MO", "ANG GANITO?"]} cta="I-TAG MO" at={word(15, "sino") - f0} ctaAt={word(15, "I-tag") - f0} top={250} />
  </>
);

// ---------- timeline ----------
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d, f0) => <Intro dur={d} f0={f0} /> },
  { at: st(2), render: (d) => <Yabang dur={d} /> },
  { at: st(3), render: (d, f0) => <Nmax dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <Hamon dur={d} f0={f0} /> },
  { at: st(5), render: (d) => <Mukha dur={d} mood="sweat" /> },
  { at: st(6), render: (d, f0) => <Upgrade dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <Tipid dur={d} f0={f0} /> },
  { at: st(8), render: (d, f0) => <Halimaw dur={d} f0={f0} /> },
  { at: st(9), render: (d) => <Hamon2 dur={d} /> },
  { at: st(10), render: (d, f0) => <Gabi dur={d} f0={f0} /> },
  { at: st(11), render: (d, f0) => <Ilaw dur={d} f0={f0} /> },
  { at: st(12), render: (d, f0) => <KotseNa dur={d} f0={f0} /> },
  { at: st(13) - 6, render: (d) => <><Mukha dur={d} mood="dead" /><Speaker name="JOMAR" color={JOMAR.body} /></> },
  { at: st(14), render: (d, f0) => <Uwi dur={d} f0={f0} /> },
  { at: st(15), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
type Fx = [string, number, number, number];
const cut = (n: number, v = 0.32): Fx => ["whoosh", st(n) - 3, v, 20];
const PUNCH = word(12, "Naka-kotse");
const SFX: Fx[] = [
  ["ph-ride", 0, 0.3, 60], ["sparkle", word(1, "Click"), 0.3, 40], ["ding", word(1, "hari"), 0.34, 40],
  cut(2), ["sparkle", st(2) + 20, 0.22, 40],
  cut(3), ["ph-ride", word(3, "Paeng") - 14, 0.34, 50], ["sub-hit", word(3, "Paeng") + 16, 0.5, 30], ["card-slam", word(3, "naka-NMAX"), 0.5, 20],
  cut(4), ["ph-pop", word(4, "Karera"), 0.34, 6], ["ph-pop", word(4, "Karera") + 12, 0.34, 6],
  cut(5), ["heartbeat", st(5) + 4, 0.6, 80],
  cut(6), ...PARTS.flatMap((p) => [["ph-ratchet", word(6, p.word) - 12, 0.4, 18] as Fx, ["card-slam", word(6, p.word), 0.5, 20] as Fx, ["ph-coin", word(6, p.word) + 3, 0.3, 22] as Fx]),
  ["ph-horn", word(6, "busina") + 14, 0.26, 24],
  cut(7), ["card-slam", st(7) + 2, 0.45, 20], ["ph-wrong", word(7, "Ubos"), 0.28, 20], ["ph-pop", word(7, "pancit"), 0.36, 6],
  cut(8), ["ph-riser", word(8, "buo") - 27, 0.34, 28], ["sub-hit", word(8, "buo"), 0.6, 30], ["ph-rev", word(8, "buo") + 4, 0.34, 50], ["card-slam", word(8, "halimaw"), 0.5, 20],
  cut(9), ["ph-rev", st(9) + 30, 0.2, 50], ["ph-rev", word(9, "karera") - 6, 0.22, 50],
  cut(10, 0.2), ["ph-crickets", st(10), 0.1, 76], ["ph-ride", word(10, "Dumating") - 8, 0.3, 50], ["ph-rev", word(10, "Umuugong") - 2, 0.3, 50],
  ["heartbeat", st(11), 0.6, 120], ["ph-riser", word(11, "Dalawa") - 4, 0.4, 28], ["sub-hit", word(11, "Malaki"), 0.4, 30],
  ["ph-horn", st(12) - 4, 0.36, 24], ["ph-wrong", PUNCH - 2, 0.3, 20], ["card-slam", PUNCH, 0.55, 20], ["sparkle", word(12, "Naka-aircon"), 0.3, 40],
  ["ph-sad-trombone", st(13) - 36, 0.42, 96],
  ["ph-crickets", st(13) + 8, 0.16, 50],
  cut(14, 0.2), ["footsteps", st(14) + 4, 0.2, 150], ["card-slam", word(14, "utang"), 0.5, 20], ["ph-wrong", word(14, "utang") + 4, 0.26, 20],
  cut(15), ["ph-pop", word(15, "sino"), 0.4, 6], ["card-slam", word(15, "I-tag"), 0.45, 20], ["sparkle", word(15, "I-tag") + 3, 0.3, 40],
];
const TENSE = 360; // ph-mystery.wav = 12.0 s
const LIGHT = 300; // ph-curious.wav = 10.0 s
const tenseVol = (f: number) => 0.4 * T.duck(f) * interpolate(f, [0, 12, PUNCH - 4, PUNCH], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lightVol = (f: number) => 0.3 * T.duck(f) * interpolate(f, [st(14) - 6, st(14) + 10, JM_TOTAL - 30, JM_TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const Jomar: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? JM_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.6} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={JM_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/jm-${v.id}.wav`)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil(PUNCH / TENSE) }).map((_, i) => (
      <Sequence key={`t${i}`} from={i * TENSE} durationInFrames={Math.min(TENSE, PUNCH - i * TENSE)}>
        <Audio src={staticFile("audio/music/ph-mystery.wav")} volume={(f) => tenseVol(f + i * TENSE)} />
      </Sequence>
    ))}
    {Array.from({ length: Math.ceil((JM_TOTAL - st(14) + 6) / LIGHT) }).map((_, i) => {
      const from = st(14) - 6 + i * LIGHT;
      return (
        <Sequence key={`l${i}`} from={from} durationInFrames={Math.min(LIGHT, JM_TOTAL - from)}>
          <Audio src={staticFile("audio/music/ph-curious.wav")} volume={(f) => lightVol(f + from)} />
        </Sequence>
      );
    })}
    {SFX.map(([name, at, vol, len], i) => (
      <Sequence key={`s${i}`} from={Math.max(0, at)} durationInFrames={len}>
        <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
