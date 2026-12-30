import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, Vignette } from "./Overlays";
import { type buildTimeline, Grain, ProgressBar, ShotIn, TopHud, type VoiceLine } from "./Trivia";

/**
 * Everything an episode needs around its shots, so an episode file is only: the timeline, the shot components, and
 * three lists. This replaces ~60 lines of sequencing, audio and overlay code that used to be copied per episode.
 *
 *   export const MyEp: React.FC = () => (
 *     <Episode ep="xx" voice={VOICE} t={T} title="KWENTONG KANTO" shots={SHOTS} sfx={SFX} beds={BEDS} />
 *   );
 *
 * It draws, in order: each shot (settled with ShotIn), the vignette, the HUD (place taken from the current shot),
 * the progress bar, the captions, optional film grain; and plays the voice lines, the music beds (ducked under
 * speech, faded at both ends) and the sound effects.
 */
export interface ShotDef {
  at: number; // absolute start frame (use st(n) or word(n, "...") from the timeline)
  place?: string; // HUD place line while this shot is up, e.g. "TINDAHAN · GABI"
  render: (dur: number, f0: number) => React.ReactNode;
}
/** [file in public/audio/sfx without .wav, frame, volume, length in frames] */
export type Fx = [string, number, number, number];
export interface Bed {
  file: string; // in public/audio/music, without .wav
  loop: number; // loop length in frames (ph-curious 300, ph-mystery 360)
  from: number;
  to: number;
  vol: number;
  out?: number; // fade-out frames (default 16; use 3-6 to cut the music on a punchline)
  offset?: number; // optional: start this many frames into the file (to land a song's chorus on a shot)
  gain?: (frame: number) => number; // optional: extra multiplier over time (lift the music on the last shot)
}
type Timeline = ReturnType<typeof buildTimeline>;

export const Episode: React.FC<{
  ep: string; // voice files are public/audio/voice/<ep>-<id>.wav
  voice: VoiceLine[];
  t: Timeline;
  shots: ShotDef[];
  sfx?: Fx[];
  beds?: Bed[];
  title: string; // HUD big line: the series or topic, one or two words
  hud?: (frame: number) => { label?: string; value?: string } | undefined; // optional yellow value on the right
  brand?: string;
  vignette?: number | ((frame: number) => number);
  grain?: boolean;
  captionsLowFrom?: number;
  over?: React.ReactNode; // anything drawn above the shots but under the captions
  placeOf?: (frame: number) => string | undefined; // optional: a HUD place that changes inside one continuous shot
}> = ({ ep, voice, t, shots, sfx = [], beds = [], title, hud, brand, vignette = 0.6, grain = true, captionsLowFrom, over, placeOf }) => {
  const frame = useCurrentFrame();
  const current = [...shots].reverse().find((s) => frame >= s.at) ?? shots[0];
  const right = hud?.(frame);
  const place = placeOf?.(frame) ?? current?.place;
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {shots.map((s, i) => {
        const end = i === shots.length - 1 ? t.TOTAL : shots[i + 1].at;
        return (
          <Sequence key={i} from={s.at} durationInFrames={Math.max(1, end - s.at)}>
            <ShotIn>{s.render(end - s.at, s.at)}</ShotIn>
          </Sequence>
        );
      })}
      <Vignette strength={typeof vignette === "function" ? vignette(frame) : vignette} />
      {over}
      <TopHud brand={brand} title={title} place={place} label={right?.label} value={right?.value} />
      <ProgressBar total={t.TOTAL} />
      <Captions lines={t.caps} lowFrom={captionsLowFrom} />
      {grain ? <Grain /> : null}

      {voice.map((v, i) => (
        <Sequence key={`v${v.id}`} from={t.START[i]} durationInFrames={v.frames + 4}>
          <Audio src={staticFile(`audio/voice/${ep}-${v.id}.wav`)} />
        </Sequence>
      ))}
      {beds.flatMap((b, k) =>
        Array.from({ length: Math.max(0, Math.ceil((b.to - b.from) / b.loop)) }).map((_, i) => {
          const from = b.from + i * b.loop;
          const fade = (f: number) => interpolate(f, [b.from, b.from + 12, b.to - (b.out ?? 16), b.to], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <Sequence key={`b${k}-${i}`} from={from} durationInFrames={Math.max(1, Math.min(b.loop, b.to - from))}>
              <Audio src={staticFile(`audio/music/${b.file}.wav`)} trimBefore={b.offset} volume={(f) => b.vol * t.duck(f + from) * fade(f + from) * (b.gain?.(f + from) ?? 1)} />
            </Sequence>
          );
        }),
      )}
      {sfx.map(([name, at, vol, len], i) => (
        <Sequence key={`s${i}`} from={Math.max(0, at)} durationInFrames={Math.max(1, len)}>
          <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/** A whoosh three frames before line n starts: `cut(T, 4)`. */
export const cut = (t: Timeline, n: number, vol = 0.32): Fx => ["whoosh", t.st(n) - 3, vol, 20];
