import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Cine, Grade, Layer, move, Shadow } from "../kit/Cine";
import { MAKA, POP } from "../kit/Looks";
import { STAND, Stick, StickDefs, walk, walkCycle } from "../kit/Stick";
import { C, FONT } from "../kit/style";
import { BIDA, lookOf } from "../kit/Cast";
import { Vignette } from "../kit/Overlays";
import { Grain, HookTitle, jump, ShotIn, TopHud } from "../kit/Trivia";
import { Svg } from "../sets/Sets";
import { Tambayan, TB } from "../sets/Tambayan";
import { Baryo, FLOOR, PlazaLuma, PopKalye, PopKwarto } from "../sets/Cinematic";

/** Silent sampler of the two cinematic styles: four 90-frame shots, one per set, each with a different camera move. */
export const LOOKS_TOTAL = 360;

const Cap: React.FC<{ text: string; hi: string }> = ({ text, hi }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: "74%", width: "100%", textAlign: "center", fontFamily: FONT.caption, fontWeight: 900, fontSize: 52, color: "white", WebkitTextStroke: "5px #000", paintOrder: "stroke fill" }}>
      {text.split(" ").map((w, i) => <span key={i} style={{ margin: "0 0.16em", color: w === hi ? C.capYellow : "white" }}>{w}</span>)}
    </div>
  </AbsoluteFill>
);

const Plaza: React.FC = () => {
  const f = useCurrentFrame();
  const d = f * 2.2;
  return (
    <>
      <Cine cam={move.push(90, [520, 1180], 1, 1.28)} shake={3}>
        <StickDefs />
        <PlazaLuma>
          <Shadow x={330} floor={FLOOR} />
          <Stick x={330} floor={FLOOR} look={MAKA.ILUSTRADO} pose={{ ...STAND, armF: [1.2, 1.5] }} lookAt={0.8} brows={0.6} />
          <Shadow x={620} floor={FLOOR + 20} />
          <Stick x={620} floor={FLOOR + 20} facing={-1} look={MAKA.DALAGA} pose={STAND} lookAt={0.8} brows={0.8} />
          <Shadow x={900 - d} floor={FLOOR + 60} w={120} />
          <Stick x={900 - d} floor={FLOOR + 60} facing={-1} scale={0.9} look={MAKA.GUWARDIA} pose={walk(d / walkCycle(0.9, 0.9), 0.9)} lookAt={0.8} />
        </PlazaLuma>
        <Grade tint="#ffb45a" strength={0.12} />
      </Cine>
      <TopHud title="KASAYSAYAN" place="PLAZA · MAYNILA" label="TAON" value="1896" />
      <HookTitle lines={["MANILA,", "1896"]} accent={["1896"]} at={3} size={130} top={330} />
      <Cap text="NOONG PANAHON NG KASTILA" hi="KASTILA" />
    </>
  );
};

const Bukid: React.FC = () => {
  const f = useCurrentFrame();
  const d = f * 3;
  return (
    <>
      <Cine cam={move.track(90, 330, 760, 1080, 1.16)} shake={2}>
        <StickDefs />
        <Baryo>
          <Shadow x={300 + d} floor={FLOOR} />
          <Stick x={300 + d} floor={FLOOR} look={MAKA.BINATA} pose={walk(d / walkCycle(0.9), 0.9)} lookAt={0.8} />
          <Shadow x={160 + d} floor={FLOOR + 40} w={100} />
          <Stick x={160 + d} floor={FLOOR + 40} scale={0.7} look={MAKA.BATA} pose={walk(d / walkCycle(1.1, 0.7), 1.1)} lookAt={0.8} brows={1} />
        </Baryo>
        <Grade tint="#ff9a4a" strength={0.14} />
      </Cine>
      <TopHud title="KASAYSAYAN" place="BARYO · BUKANG-LIWAYWAY" />
      <Cap text="BAGO PA DUMATING ANG ARAW" hi="ARAW" />
    </>
  );
};

const Kalye: React.FC = () => {
  const f = useCurrentFrame();
  const a = jump(f, 26, 170);
  const b = jump(f + 11, 24, 130);
  return (
    <>
      <Cine cam={move.snap(90, 44, [540, 1240], 1.55)}>
        <StickDefs />
        <PopKalye>
          <Shadow x={300} floor={FLOOR} />
          <Stick x={300} floor={FLOOR + b.dy} look={POP.TROPA} pose={b.pose} lookAt={0.6} brows={1} />
          <Shadow x={560} floor={FLOOR + 30} />
          <Stick x={560} floor={FLOOR + 30 + a.dy} look={POP.BIDA} pose={a.pose} lookAt={0} brows={1} pout={0.3} />
          <Shadow x={820} floor={FLOOR + 10} />
          <Stick x={820} floor={FLOOR + 10} facing={-1} look={POP.ATE} pose={{ ...STAND, armF: [2.6, 0.4] }} lookAt={0.7} brows={0.8} />
        </PopKalye>
        <Grade tint="#fff3a0" strength={0.06} vignette={0.25} />
      </Cine>
      <TopHud title="KWENTONG KANTO" place="KALYE · TANGHALI" label="BANAT" value="1 / 3" />
      <HookTitle lines={["ULTI", "AGAD!"]} accent={["AGAD!"]} at={46} size={150} top={330} />
      <Cap text="SHEESH ANG BILIS NAMAN" hi="SHEESH" />
    </>
  );
};

const Kwarto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Cine cam={move.pull(90, [400, 1250], 1.6, 1.02)}>
        <StickDefs />
        <PopKwarto>
          <Shadow x={380} floor={FLOOR + 20} />
          <Stick x={380} floor={FLOOR + 20} look={POP.KUYA} pose={{ ...STAND, armF: [1.3, 1.6], headTilt: 0.08 * Math.sin(f / 6) }} lookAt={0.7} brows={0.5 + 0.5 * Math.sin(f / 5)}
            holdF={<rect x={-18} y={-46} width={36} height={60} rx={7} fill="#1c1c1c" stroke={C.ink} strokeWidth={4} />} />
          <Shadow x={170} floor={FLOOR + 60} w={100} />
          <Stick x={170} floor={FLOOR + 60} scale={0.7} look={POP.BUNSO} pose={{ ...STAND, armF: [2.4, 0.5] }} lookAt={0.9} brows={1} />
        </PopKwarto>
        <Grade tint="#ffe08a" strength={0.07} vignette={0.25} />
      </Cine>
      <TopHud title="KWENTONG KANTO" place="BAHAY · UMAGA" />
      <Cap text="KAPE MUNA BAGO LAHAT" hi="KAPE" />
    </>
  );
};

export const LooksDemo: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Sequence durationInFrames={90}><ShotIn><Plaza /></ShotIn></Sequence>
    <Sequence from={90} durationInFrames={90}><ShotIn><Bukid /></ShotIn></Sequence>
    <Sequence from={180} durationInFrames={90}><ShotIn><Kalye /></ShotIn></Sequence>
    <Sequence from={270} durationInFrames={90}><ShotIn><Kwarto /></ShotIn></Sequence>
    <Grain />
  </AbsoluteFill>
);

/** One frame of the dark style with the HUD, for the Studio's style picker. */
export const DarkDemo: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Svg>
      <Tambayan />
      <Stick x={150} floor={TB.floor + 30} look={lookOf("NENA")} pose={{ ...STAND, armF: [0.6, 2.0], armB: [0.5, 2.1] }} lookAt={0.9} brows={0} />
      <Stick x={560} floor={TB.floor + 20} look={BIDA} pose={{ ...STAND, armF: [2.6, 0.4] }} lookAt={0.2} brows={1} pout={0.3} />
      <Stick x={860} floor={TB.floor} facing={-1} look={lookOf("TOL")} pose={{ ...STAND, armF: [1.2, 1.5] }} lookAt={0.8} brows={0.6} />
    </Svg>
    <Vignette strength={0.6} />
    <TopHud title="KWENTONG KANTO" place="TINDAHAN NI ALING NENA" label="UTANG" value="₱2,450" />
    <HookTitle lines={["UTANG KAY", "ALING NENA"]} accent={["UTANG"]} at={0} size={118} top={330} />
    <Cap text="TATLONG BUWAN NA ANG UTANG" hi="UTANG" />
    <Grain />
  </AbsoluteFill>
);
