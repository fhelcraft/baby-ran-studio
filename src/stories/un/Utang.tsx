import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Blurred, Cam, Captions, Vignette } from "../../kit/Overlays";
import { type Look, type Pose, STAND, Stick, walk, walkCycle } from "../../kit/Stick";
import { flick, Label, Mark, Pop, Sparkles, Speaker, Sweat } from "../../kit/Story";
import { C } from "../../kit/style";
import { buildTimeline, CommentCard, ease, Handle, HookTitle, jump, PaperTag, ProgressBar, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import { Kalsada, PF, PinoyDefs } from "../../sets/Pinoy";
import { Svg } from "../../sets/Sets";
import { Listahan } from "../../sets/Tambayan";
import { ArawSky, Headband, headAt, Kalendaryo, Mapa, Shades, Tarp, Walis } from "../../sets/Utang";
import voiceJson from "./voice.json";

/**
 * "Utang kay Aling Nena": Jepoy has dodged the sari-sari store for three months. Tonight he finally slips past...
 * and looks up at a tarpaulin with his face on it. Fiction. Script: stories/utang/lines.tsv.
 * Voices: N = narrator, J = Jepoy, A = Aling Nena.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 32, 24, 18, 30];
const YELLOW = [
  ["JEPOY", "TATLONG", "BUWAN", "UTANG"], ["KAPE", "LOAD", "PAISA-ISA", "2450"], ["BUKAS", "PROMISE"], ["BUKAS", "TATLONG", "BUWAN"], ["UMIIKOT", "KANTO", "SAMPUNG", "MINUTO", "HIYA"],
  ["NAKA-HOODIE", "SHADES", "TANGHALING", "TAPAT", "LECHE"], ["GUMAGAPANG", "NINJA", "PAMBAYAD"], ["NGAYONG", "GABI", "MAHUHULI"], ["DAHAN-DAHAN", "PATAY", "ILAW", "WALANG"], ["NAKALAMPAS", "TUMINGALA"],
  ["TARPAULIN", "MUKHA", "WANTED"], ["PUCHA"], ["JEPOY", "INTERES"], ["IKAW", "TROPA", "I-TAG"],
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const UN_TOTAL = T.TOTAL;
const { st, word } = T;

const FLOOR = PF.floor;
const JEPOY: Look = { body: "#3f8fa8", shortHair: "#d9a441" };
const JEPOY_HOOD: Look = { body: "#4a4a4f", hood: "#34343a", shortHair: "#d9a441" };
const NENA: Look = { body: "#c9566b", bun: true, hair: "#9a9a9a", glasses: true };
const CROSSED: Pose = { ...STAND, armF: [0.6, 2.0], armB: [0.5, 2.1] };
const JEPOY_TAG = "#7fd0e6";

/** Jepoy's mugshot for the tarpaulin (drawn in the Tarp's local space). */
const Mugshot: React.FC = () => <Stick x={-240} floor={959} scale={1.15} look={JEPOY} pose={STAND} lookAt={0} brows={0.9} hideLegs />;

/** The long strip Aling Nena carries. */
const Papel: React.FC<{ len?: number }> = ({ len = 0.5 }) => (
  <g transform="scale(0.24)">
    <g transform="translate(0,-40)">
      <rect x={-310} y={0} width={620} height={200 + 1500 * len} fill={C.paper} stroke={C.ink} strokeWidth={22} />
      {Array.from({ length: Math.floor(3 + 14 * len) }).map((_, i) => (
        <line key={i} x1={-240} y1={90 + i * 96} x2={240} y2={90 + i * 96} stroke={C.ink} strokeWidth={16} />
      ))}
    </g>
  </g>
);

// ---------- shots (frames inside each shot are local; `f0` = the shot's absolute start) ----------
/** 1. Jepoy, and the person he owes. */
const Intro: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const jepoyAt = word(1, "Jepoy") - f0;
  const utangAt = word(1, "utang") - f0;
  const nenaAt = word(1, "kay") - f0;
  const t = ease(ramp(frame, nenaAt, nenaAt + 16));
  const scared = ease(ramp(frame, nenaAt + 6, nenaAt + 14));
  const wave = 0.25 * Math.sin(frame / 3);
  return (
    <>
      <Cam dur={dur} from={1.02} to={1.1} origin="50% 68%">
        <Svg>
          <Kalsada fireworks={false} />
          <Stick x={-170 + 380 * t} floor={FLOOR + 30} look={NENA} pose={t < 1 ? { ...walk((380 * t) / walkCycle(0.8), 0.8), armF: [0.6, 2.0], armB: [0.5, 2.1] } : CROSSED} lookAt={0.9} brows={0} />
          <Stick x={700} floor={FLOOR} facing={-1} look={JEPOY} lookAt={0.2 + 0.7 * scared} brows={0.5 + 0.5 * scared}
            pose={{ ...STAND, armF: [2.6 * (1 - scared) + wave * (1 - scared) + 0.3 * scared, 0.3 + 1.4 * scared], lean: -0.14 * scared, headTilt: 0.05 }} />
          {frame >= nenaAt + 8 ? <Sweat x={700} y={1050} n={2} spread={90} /> : null}
          <Pop at={jepoyAt} x={700} y={1000} until={utangAt}><Label text="JEPOY" /></Pop>
          <Pop at={utangAt} x={700} y={1000}><Label text="3 BUWAN NA" color={C.alertRed} /></Pop>
        </Svg>
      </Cam>
      <HookTitle lines={["UTANG KAY", "ALING NENA"]} accent={["UTANG"]} at={3} size={120} />
    </>
  );
};

const LINES: [string, string][] = [["KAPE x18", "270"], ["PANCIT CANTON", "540"], ["LOAD", "900"], ["SARDINAS", "390"], ["YELO, ASUKAL", "350"]];
/** 2. Insert: the list, item by item, then the total. */
const Lista: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ats = [word(2, "Kape") - f0 + 2, word(2, "Pancit") - f0, word(2, "Load") - f0, word(2, "Paisa-isa") - f0, word(2, "lang") - f0];
  const totalAt = word(2, "₱2,450") - f0;
  const shown = ats.filter((a) => frame >= a).length;
  const slam = frame >= totalAt ? Math.max(0, 1 - (frame - totalAt) / 8) : 0;
  const sh = frame >= totalAt && frame < totalAt + 12 ? (random(`ls${frame}`) - 0.5) * 26 : 0;
  return (
    <Cam dur={dur} from={1.02} to={1.1} origin="50% 44%">
      <Svg bg="#1d1712">
        <PinoyDefs />
        <circle cx={540} cy={860} r={720} fill="url(#phWarm)" opacity={0.4} />
        <g transform={`translate(${540 + sh},${290 + sh * 0.6}) rotate(-2) scale(${1.2 + 0.06 * slam})`}>
          <Listahan lines={LINES} shown={shown} total={frame >= totalAt ? "₱2,450" : undefined} />
        </g>
      </Svg>
    </Cam>
  );
};

/** 3. "Bukas na lang po." */
const Bukas: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const bukasAt = word(3, "bukas") - f0;
  const promAt = word(3, "Promise") - f0;
  const b = ease(ramp(frame, bukasAt - 4, bukasAt + 6));
  const p = ease(ramp(frame, promAt - 4, promAt + 5));
  const back = ease(ramp(frame, promAt + 6, dur + 20));
  const x = 610 + 260 * back;
  const rub = Math.sin(frame / 2) * 0.12 * (1 - b);
  return (
    <>
      <Cam dur={dur} from={1.1} to={1.2} origin="40% 64%">
        <Svg>
          <Kalsada fireworks={false} />
          <Stick x={230} floor={FLOOR + 30} look={NENA} pose={{ ...STAND, armF: [1.35, 0.25], armB: [-0.1, 0.4] }} lookAt={0.9} brows={0} holdF={<Papel len={0.18} />} />
          <Stick x={x} floor={FLOOR} facing={-1} look={JEPOY} lookAt={0.8} brows={0.9}
            pose={back > 0.02 ? { ...walk((-260 * back) / walkCycle(0.9), 0.9), armF: [2.7, 0.2] } : { ...STAND, armF: [1.2 + rub + 1.5 * p, 1.7 - 1.5 * p], armB: [1.1 - rub - 2.2 * b, 1.7 - 1.3 * b], lean: 0.1 - 0.18 * b }} />
          <Sweat x={x} y={1050} n={2} spread={90} />
          {frame >= promAt ? <Sparkles x={x - 130} y={900} w={300} h={200} n={5} seed="pr" /> : null}
          <Pop at={promAt + 10} x={300} y={1010}><Mark text="..." size={110} color="#fffbe8" /></Pop>
        </Svg>
      </Cam>
      <Stamp text={["BUKAS", "NA LANG"]} at={bukasAt} top={290} color={C.capYellow} />
      <Speaker name="JEPOY" color={JEPOY_TAG} />
    </>
  );
};

const BUWAN = ["UNANG BUWAN", "IKA-2 BUWAN", "IKA-3 BUWAN"];
/** 4. Insert: three calendar pages, every "bukas" crossed out. */
const Buwan: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const flips = [word(4, "tatlong") - f0, word(4, "buwan") - f0 + 4];
  const stampAt = word(4, "dumarating") - f0;
  const page = flips.filter((a) => frame >= a).length;
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 46%">
        <Svg bg="#1d1712">
          <PinoyDefs />
          <circle cx={540} cy={860} r={720} fill="url(#phWarm)" opacity={0.4} />
          <g transform="translate(540,330) rotate(2) scale(1.15)"><Kalendaryo month={BUWAN[page]} /></g>
          {flips.map((at, i) => {
            if (frame < at || frame >= at + 16) return null;
            const k = (frame - at) / 16;
            return (
              <g key={i} transform={`translate(${540 + (i ? 260 : -260) * k},${330 + 1500 * k * k}) rotate(${2 + (i ? 40 : -40) * k}) scale(1.15)`} opacity={1 - k * 0.3}>
                <Kalendaryo month={BUWAN[i]} />
              </g>
            );
          })}
        </Svg>
      </Cam>
      <Stamp text={["WALA", "PA RIN"]} at={stampAt} top={640} />
    </>
  );
};

/** 5. Dodge one: the long way round. */
const Ikot: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const goAt = word(5, "umiikot") - f0;
  const plusAt = word(5, "sampung") - f0;
  const hiyaAt = word(5, "bawas") - f0;
  return (
    <>
      <Cam dur={dur} from={1} to={1.04} origin="50% 55%">
        <Svg bg="#17201d">
          <Mapa t={ease(ramp(frame, goAt, plusAt + 6))} />
          <Pop at={2} x={540} y={1010}><Label text="ALING NENA" w={390} color={C.alertRed} /></Pop>
          <Pop at={2} x={215} y={1376}><Label text="BAHAY" w={220} /></Pop>
          <Pop at={2} x={850} y={1376}><Label text="TAMBAYAN" w={310} /></Pop>
          <Pop at={plusAt} x={540} y={770}><Label text="+10 MINUTO" /></Pop>
          <Pop at={hiyaAt} x={540} y={885}><Label text="-100 HIYA" color={C.optionGreen} /></Pop>
        </Svg>
      </Cam>
      <PaperTag label="IWAS #1" text={["IKOT"]} at={2} top={260} />
    </>
  );
};

/** 6. Dodge two: hoodie and shades at high noon. */
const Hoodie: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const noonAt = word(6, "Tanghaling") - f0;
  const pawisAt = word(6, "Pawis") - f0;
  const lecheAt = word(6, "leche") - f0;
  const go = ramp(frame, 0, lecheAt);
  const d = 300 * go;
  const x = 470 + d;
  const droop = ease(ramp(frame, lecheAt, lecheAt + 8));
  const pose: Pose = { ...(go < 1 ? walk(d / walkCycle(0.6), 0.6) : STAND), armF: [0.5, 1.9], armB: [0.4, 2.0], lean: 0.02 + 0.2 * droop, headTilt: 0.25 * droop };
  const [hx, hy] = headAt(x, FLOOR, pose);
  return (
    <>
      <Cam dur={dur} from={1} to={1.06} origin="50% 66%">
        <Svg>
          <Kalsada fireworks={false} sky={<ArawSky sun={[850, 720]} />} />
          <rect width={1080} height={1920} fill="#ffe9a8" opacity={0.14} />
          <Stick x={210} floor={FLOOR + 30} look={NENA} pose={CROSSED} lookAt={0.9} brows={0} />
          <Stick x={x} floor={FLOOR} look={JEPOY_HOOD} pose={pose} lookAt={0.6} />
          <Shades x={hx} y={hy} lookAt={0.6} />
          {frame >= pawisAt ? <Sweat x={x} y={1040} n={4} spread={64} /> : null}
          <Pop at={noonAt} x={640} y={930} until={lecheAt}><Label text="12:00 NN, 38 C" color={C.alertRed} /></Pop>
          <Pop at={lecheAt} x={330} y={1010}><Label text="KITA KITA." w={400} color="#e59aa9" /></Pop>
        </Svg>
      </Cam>
      <PaperTag label="IWAS #2" text={["HOODIE"]} at={2} top={260} />
    </>
  );
};

/** 7. Dodge three: the ninja crawl under the store window. The street is drawn 330 px higher to clear the captions. */
const Ninja: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const walangAt = word(7, "walang") - f0;
  const go = ramp(frame, 0, dur);
  const hip: [number, number] = [300 + 370 * go, FLOOR - 40 + Math.abs(Math.sin(frame / 4)) * 5];
  const s = Math.sin(frame / 4);
  const pose: Pose = { armF: [1.9 + 0.45 * s, -1.0], armB: [1.9 - 0.45 * s, -1.0], legF: [-1.5 + 0.16 * s, 0.05], legB: [-1.5 - 0.16 * s, 0.05], lean: 1.42, headTilt: -0.55 };
  const [hx, hy] = headAt(0, 0, pose, 1, 1, hip);
  return (
    <>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 62%">
        <Svg>
          <rect y={1560} width={1080} height={360} fill="#1a1517" />
          <g transform="translate(0,-330)">
            <Kalsada fireworks={false} />
            <clipPath id="unWin"><rect x={64} y={1190} width={262} height={170} /></clipPath>
            <g clipPath="url(#unWin)">
              <Stick x={200} floor={1562} scale={0.5} facing={-1} look={NENA} pose={{ ...STAND, headTilt: 0.3 }} eyesClosed hideLegs />
            </g>
            <Pop at={6} x={290} y={1262}><Mark text="Zzz" size={56} color="#fffbe8" /></Pop>
            <Stick x={0} floor={0} hip={hip} look={JEPOY_HOOD} pose={pose} lookAt={0.9} brows={0.2} />
            <Headband x={hx} y={hy} />
          </g>
          <Pop at={walangAt} x={600} y={1066}><Label text="WALANG PAMBAYAD" color={C.alertRed} /></Pop>
        </Svg>
      </Cam>
      <PaperTag label="IWAS #3" text={["NINJA"]} at={2} top={260} />
    </>
  );
};

/** Close-up of a face. */
const Mukha: React.FC<{ dur: number; look: Look; mood: "yabang" | "dead"; children?: React.ReactNode }> = ({ dur, look, mood, children }) => {
  const frame = useCurrentFrame();
  return (
    <Cam dur={dur} from={1} to={mood === "dead" ? 1.05 : 1.14} origin="50% 45%">
      <Svg bg="#14111a">
        <PinoyDefs />
        <rect width={1080} height={1920} fill="#14111a" />
        <circle cx={540} cy={900} r={560} fill="url(#phWarm)" opacity={mood === "yabang" ? 0.55 : 0.22} />
        <Stick x={540} floor={2110} scale={2.2} look={look} lookAt={0} brows={mood === "yabang" ? 1 : 0.1} hideLegs
          pose={mood === "yabang" ? { ...STAND, headTilt: -0.08 + 0.04 * Math.sin(frame / 4), armF: [2.3, 0.9], armB: [-0.3, -0.2] } : { ...STAND, headTilt: 0.02 }} />
        {mood === "yabang" ? <Sparkles x={160} y={560} w={760} h={560} n={8} seed="mk" /> : <Sweat x={540} y={760} n={2} spread={330} size={1.6} />}
        {children}
      </Svg>
    </Cam>
  );
};

/** 9. Tonight: tiptoe past the dark store. */
const Lakad: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const patayAt = word(9, "Patay") - f0;
  const walangAt = word(9, "Walang") - f0;
  const d = 560 * ramp(frame, 0, dur);
  const x = 170 + d;
  const off = frame >= patayAt;
  return (
    <Cam dur={dur} from={1} to={1.08} origin="50% 66%">
      <Svg>
        <Kalsada fireworks={false} />
        {off ? (
          <g>
            <rect x={64} y={1190} width={262} height={170} fill="#0c0908" opacity={0.92} />
            <ellipse cx={200} cy={1560} rx={270} ry={76} fill="#1a1517" opacity={0.9} />
          </g>
        ) : null}
        <rect width={1080} height={1920} fill="#070716" opacity={off ? 0.36 : 0.2} />
        <Stick x={x} floor={FLOOR} look={JEPOY_HOOD} pose={{ ...walk(d / walkCycle(0.55), 0.55), armF: [1.0, 1.5], armB: [0.8, 1.6], lean: 0.12 }} lookAt={Math.sin(frame / 6) > 0 ? 0.9 : -0.9} brows={0.9} />
        <Sweat x={x + 20} y={1060} n={1} />
        <Pop at={patayAt} x={410} y={1030} until={walangAt}><Label text="PATAY ANG ILAW" /></Pop>
        <Pop at={walangAt} x={470} y={1030}><Label text="WALANG ALING NENA" color={C.optionGreen} /></Pop>
      </Svg>
    </Cam>
  );
};

/** 10. He made it. He smiles. Then he looks up. */
const Lampas: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const ngitiAt = word(10, "Ngumiti") - f0;
  const taposAt = word(10, "Tapos") - f0;
  const upAt = word(10, "tumingala") - f0;
  const j = jump(frame, 22, 130);
  const party = frame < taposAt - 6;
  const up = ease(ramp(frame, upAt, upAt + 8));
  const dark = ease(ramp(frame, taposAt, upAt + 10));
  return (
    <>
      <Cam dur={dur} from={1.08} to={1.2} origin="62% 62%">
        <Svg>
          <Kalsada fireworks={false} />
          <rect x={64} y={1190} width={262} height={170} fill="#0c0908" opacity={0.92} />
          <Stick x={690} floor={FLOOR + (party ? j.dy : 0)} look={JEPOY} lookAt={party ? 0 : 0.5} brows={1}
            pose={party ? j.pose : { ...STAND, headTilt: -0.6 * up, lean: -0.06 * up, armF: [0.1, 0.1] }} />
          {frame >= ngitiAt && party ? <Sparkles x={480} y={900} w={420} h={320} n={7} seed="lp" /> : null}
          <rect width={1080} height={1920} fill="#05050c" opacity={0.42 * dark} />
          <Pop at={upAt + 4} x={830} y={1040}><Mark text="?" size={130} /></Pop>
        </Svg>
      </Cam>
      {party ? <Stamp text={["NAKALAMPAS!"]} at={2} top={300} color={C.optionGreen} /> : null}
    </>
  );
};

/** 11. The tarpaulin. The header stays blank until the word; the Stamp lands on it. */
const Reveal: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const tarpAt = word(11, "tarpaulin") - f0;
  const mukhaAt = word(11, "Mukha") - f0;
  const sulatAt = word(11, "nakasulat") - f0;
  const wantedAt = word(11, "WANTED") - f0;
  const drop = ease(ramp(frame, tarpAt - 4, tarpAt + 8));
  const bounce = frame >= tarpAt + 8 && frame < tarpAt + 20 ? Math.sin(((frame - tarpAt - 8) / 12) * Math.PI) * -22 : 0;
  const hit = frame >= wantedAt && frame < wantedAt + 12;
  const sh = hit ? (random(`rv${frame}`) - 0.5) * 30 : 0;
  const flash = frame >= wantedAt ? Math.max(0, 1 - (frame - wantedAt) / 6) : 0;
  const tense = ease(ramp(frame, sulatAt, wantedAt));
  return (
    <>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.05 * tense})`, transformOrigin: "50% 32%" }}>
        <Svg>
          <g transform={`translate(${sh},${sh * 0.7})`}>
            <Kalsada fireworks={false} />
            <rect x={64} y={1190} width={262} height={170} fill="#0c0908" opacity={0.92} />
            <rect width={1080} height={1920} fill="#05050c" opacity={0.3} />
            <g transform={`translate(540,${330 - 1100 * (1 - drop) + bounce})`}>
              <Tarp photo={frame >= mukhaAt ? <Mugshot /> : undefined} name={frame >= mukhaAt + 6} amount={frame >= wantedAt ? "₱2,450" : undefined} />
            </g>
            <Stick x={610} floor={FLOOR} scale={0.86} look={JEPOY} pose={{ ...STAND, headTilt: -0.6, lean: -0.08 - 0.1 * (hit ? 1 : 0) }} lookAt={0.3} brows={1} />
            {frame >= wantedAt ? <Sweat x={610} y={1130} n={3} spread={70} /> : null}
            <rect width={1080} height={1920} fill="#c8241c" opacity={0.22 * flash} />
          </g>
        </Svg>
      </AbsoluteFill>
      <Stamp text={["WANTED"]} at={wantedAt} top={322} />
    </>
  );
};

/** 13. She was behind him the whole time. */
const Likod: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const turnAt = word(13, "Jepoy") - f0 + 14;
  const intAt = word(13, "interes") - f0;
  const turned = frame >= turnAt;
  const hop = flick(frame, turnAt, 8) * -34;
  const tap = Math.abs(Math.sin(frame / 4)) * 0.3;
  const bump = frame >= intAt ? Math.max(0, 1 - (frame - intAt) / 8) : 0;
  return (
    <>
      <Cam dur={dur} from={1.02} to={1.1} origin="46% 62%">
        <Svg>
          <Kalsada fireworks={false} />
          <rect width={1080} height={1920} fill="#05050c" opacity={0.22} />
          <g transform={`translate(560,270) scale(${0.72 + 0.04 * bump})`}>
            <Tarp wanted photo={<Mugshot />} amount={frame >= intAt ? "₱2,695" : "₱2,450"} />
          </g>
          <Stick x={300} floor={FLOOR + 30} look={NENA} pose={{ ...CROSSED, legF: [0.06 + tap, tap] }} lookAt={0.9} brows={0} holdF={<Papel len={0.6} />} />
          <Stick x={650} floor={FLOOR + hop} facing={turned ? -1 : 1} look={JEPOY} lookAt={turned ? 0.9 : 0.3} brows={1}
            pose={turned ? { ...STAND, armF: [2.5, 0.4], armB: [2.3, 0.5], lean: -0.12 } : { ...STAND, headTilt: -0.6, lean: -0.08 }} />
          {turned ? <Sweat x={650} y={1040} n={3} spread={80} /> : null}
          <Pop at={turnAt} x={800} y={1050} until={intAt}><Mark text="!" size={130} color={C.alertRed} /></Pop>
          <Pop at={intAt} x={350} y={1010}><Label text="+10% INTERES" color={C.alertRed} /></Pop>
        </Svg>
      </Cam>
      <Speaker name="ALING NENA" color="#e59aa9" />
    </>
  );
};

/** 14. The tag question. Jepoy is now sweeping the store front. */
const Tanong: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {
  const frame = useCurrentFrame();
  const sweep = Math.sin(frame / 4);
  return (
    <>
      <Blurred px={8} dim={0.5}>
        <Svg>
          <Kalsada fireworks={false} />
        </Svg>
      </Blurred>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 74%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <Stick x={330} floor={FLOOR + 30} look={NENA} pose={CROSSED} lookAt={0.9} brows={0} />
          <Stick x={680} floor={FLOOR} facing={-1} look={JEPOY} pose={{ ...STAND, lean: 0.16, headTilt: 0.2 }} lookAt={0.6} brows={0.15}
            reach={{ handF: [600 + sweep * 30, 1410], handB: [630 + sweep * 30, 1330] }} holdF={<Walis tilt={-8 + sweep * 16} />} />
          <Sweat x={680} y={1070} n={2} spread={90} />
        </svg>
      </Cam>
      <CommentCard question={["SINO SA TROPA MO", "ANG GANITO?"]} cta="I-TAG MO" at={word(14, "sino") - f0} ctaAt={word(14, "I-tag") - f0} top={250} />
    </>
  );
};

// ---------- timeline ----------
const SHOTS: { at: number; render: (dur: number, f0: number) => React.ReactNode }[] = [
  { at: 0, render: (d, f0) => <Intro dur={d} f0={f0} /> },
  { at: st(2), render: (d, f0) => <Lista dur={d} f0={f0} /> },
  { at: st(3), render: (d, f0) => <Bukas dur={d} f0={f0} /> },
  { at: st(4), render: (d, f0) => <Buwan dur={d} f0={f0} /> },
  { at: st(5), render: (d, f0) => <Ikot dur={d} f0={f0} /> },
  { at: st(6), render: (d, f0) => <Hoodie dur={d} f0={f0} /> },
  { at: st(7), render: (d, f0) => <Ninja dur={d} f0={f0} /> },
  { at: st(8), render: (d, f0) => <><Mukha dur={d} look={JEPOY} mood="yabang" /><Stamp text={["HINDI NA", "MAHUHULI"]} at={word(8, "Hindi") - f0} top={290} color={C.optionGreen} /><Speaker name="JEPOY" color={JEPOY_TAG} /></> },
  { at: st(9), render: (d, f0) => <Lakad dur={d} f0={f0} /> },
  { at: st(10), render: (d, f0) => <Lampas dur={d} f0={f0} /> },
  { at: st(11), render: (d, f0) => <Reveal dur={d} f0={f0} /> },
  { at: st(12) - 8, render: (d) => <><Mukha dur={d} look={JEPOY} mood="dead" /><Speaker name="JEPOY" color={JEPOY_TAG} /></> },
  { at: st(13) - 4, render: (d, f0) => <Likod dur={d} f0={f0} /> },
  { at: st(14), render: (d, f0) => <Tanong dur={d} f0={f0} /> },
];

/** [file, frame, volume, length in frames] */
type Fx = [string, number, number, number];
const cut = (n: number, v = 0.32): Fx => ["whoosh", st(n) - 3, v, 20];
const SFX: Fx[] = [
  ["ph-pop", word(1, "Jepoy"), 0.36, 6], ["card-slam", word(1, "utang"), 0.4, 20], ["footsteps", word(1, "kay"), 0.24, 30], ["sub-hit", word(1, "Aling") + 6, 0.4, 30],
  cut(2), ...(["Kape", "Pancit", "Load", "Paisa-isa", "lang"] as const).map((w) => ["tick", word(2, w) + (w === "Kape" ? 2 : 0), 0.5, 6] as Fx), ["ph-coin", word(2, "Load") + 3, 0.26, 22],
  ["card-slam", word(2, "₱2,450"), 0.6, 20], ["sub-hit", word(2, "₱2,450"), 0.6, 30],
  cut(3), ["card-slam", word(3, "bukas"), 0.5, 20], ["sparkle", word(3, "Promise"), 0.3, 40], ["footsteps", word(3, "Promise") + 6, 0.26, 30],
  cut(4), ["whoosh", word(4, "tatlong"), 0.3, 16], ["whoosh", word(4, "buwan") + 4, 0.3, 16], ["card-slam", word(4, "dumarating"), 0.5, 20], ["ph-wrong", word(4, "dumarating") + 2, 0.24, 20],
  cut(5), ["card-slam", st(5) + 2, 0.4, 20], ["footsteps", word(5, "umiikot"), 0.22, 60], ["ph-pop", word(5, "sampung"), 0.4, 6], ["ph-pop", word(5, "bawas"), 0.4, 6],
  cut(6), ["card-slam", st(6) + 2, 0.4, 20], ["ph-wrong", word(6, "Tanghaling"), 0.22, 20], ["ph-boing", word(6, "leche"), 0.22, 14], ["ph-pop", word(6, "leche"), 0.36, 6],
  cut(7), ["card-slam", st(7) + 2, 0.4, 20], ["ph-psst", word(7, "gumagapang"), 0.3, 20], ["ph-pop", word(7, "walang"), 0.4, 6], ["ph-wrong", word(7, "pambayad"), 0.24, 20],
  cut(8), ["card-slam", word(8, "Hindi"), 0.5, 20], ["sparkle", st(8) + 4, 0.28, 40],
  cut(9, 0.2), ["heartbeat", st(9), 0.55, 150], ["tick", word(9, "Patay"), 0.6, 6], ["ph-crickets", word(9, "Patay") + 4, 0.16, 90], ["ph-pop", word(9, "Walang"), 0.36, 6],
  cut(10), ["card-slam", st(10) + 2, 0.5, 20], ["ph-boing", st(10) + 6, 0.2, 14], ["sparkle", word(10, "Ngumiti"), 0.3, 40], ["ph-riser", word(10, "Tapos"), 0.3, 50], ["ph-pop", word(10, "tumingala") + 4, 0.36, 6],
  cut(11, 0.2), ["whoosh", word(11, "tarpaulin") - 4, 0.4, 20], ["sub-hit", word(11, "tarpaulin") + 6, 0.5, 30], ["ph-pop", word(11, "Mukha"), 0.4, 6], ["heartbeat", word(11, "nakasulat") - 8, 0.6, 46],
  ["card-slam", word(11, "WANTED"), 0.65, 20], ["sub-hit", word(11, "WANTED"), 0.7, 30],
  ["ph-sad-trombone", word(11, "WANTED") + 24, 0.42, 92],
  ["sub-hit", st(13) - 4, 0.5, 30], ["ph-pop", word(13, "Jepoy") + 14, 0.4, 6], ["card-slam", word(13, "interes"), 0.5, 20], ["ph-coin", word(13, "interes") + 3, 0.32, 22],
  cut(14), ["ph-pop", word(14, "sino"), 0.4, 6], ["card-slam", word(14, "I-tag"), 0.45, 20], ["sparkle", word(14, "I-tag") + 3, 0.3, 40],
];
const fadeBetween = (f: number, a: number, b: number, inF = 12, outF = 8) => interpolate(f, [a, a + inF, b - outF, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** Light bed for the set-up, heist tension from the first dodge to the word WANTED, silence for the reaction, light again at the end. */
const BEDS: { file: string; loop: number; from: number; to: number; vol: number; out: number }[] = [
  { file: "ph-curious", loop: 300, from: 0, to: st(5), vol: 0.3, out: 12 },
  { file: "ph-mystery", loop: 360, from: st(5), to: word(11, "WANTED") + 2, vol: 0.42, out: 3 },
  { file: "ph-curious", loop: 300, from: st(14) - 6, to: UN_TOTAL, vol: 0.3, out: 30 },
];

export const Utang: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    {SHOTS.map((s, i) => {
      const end = i === SHOTS.length - 1 ? UN_TOTAL : SHOTS[i + 1].at;
      return (
        <Sequence key={i} from={s.at} durationInFrames={end - s.at}>
          {s.render(end - s.at, s.at)}
        </Sequence>
      );
    })}
    <Vignette strength={0.6} />
    <Handle text="YOUR PAGE" />
    <ProgressBar total={UN_TOTAL} />
    <Captions lines={T.caps} />

    {VOICE.map((v, i) => (
      <Sequence key={`v${v.id}`} from={T.START[i]} durationInFrames={v.frames + 4}>
        <Audio src={staticFile(`audio/voice/un-${v.id}.wav`)} />
      </Sequence>
    ))}
    {BEDS.flatMap((b, k) =>
      Array.from({ length: Math.ceil((b.to - b.from) / b.loop) }).map((_, i) => {
        const from = b.from + i * b.loop;
        return (
          <Sequence key={`b${k}-${i}`} from={from} durationInFrames={Math.min(b.loop, b.to - from)}>
            <Audio src={staticFile(`audio/music/${b.file}.wav`)} volume={(f) => b.vol * T.duck(f + from) * fadeBetween(f + from, b.from, b.to, 12, b.out)} />
          </Sequence>
        );
      }),
    )}
    {SFX.map(([name, at, vol, len], i) => (
      <Sequence key={`s${i}`} from={Math.max(0, at)} durationInFrames={len}>
        <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
