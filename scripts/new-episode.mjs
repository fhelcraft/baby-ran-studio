#!/usr/bin/env node
/**
 * Scaffold an episode so only the shots are left to write.
 *
 *   node scripts/new-episode.mjs <ep> <Name> [--style dark|makasaysayan|pop] [--title "HUD TITLE"]
 *
 * Run it AFTER scripts/voice_el.mjs (it reads src/stories/<ep>/voice.json). It writes
 * src/stories/<ep>/<Name>.tsx with the timeline, one stub shot per line (each stub carries the line's text and
 * word frames as a comment), the SHOTS / SFX / BEDS lists and the <Episode> wrapper, and registers the composition
 * <Name> in src/Root.tsx. The result typechecks as it is; replace every TODO.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args.splice(i, 2)[1] : d; };
const style = opt("--style", "dark");
const hudTitle = opt("--title", "TODO TITLE");
const [ep, Name] = args;
if (!ep || !Name || !/^[a-z0-9]{2,5}$/.test(ep) || !/^[A-Z][A-Za-z0-9]+$/.test(Name)) {
  console.error('usage: node scripts/new-episode.mjs <ep> <Name> [--style dark|makasaysayan|pop] [--title "HUD TITLE"]');
  process.exit(1);
}
const dir = path.join(root, "src", "stories", ep);
const voiceFile = path.join(dir, "voice.json");
if (!existsSync(voiceFile)) { console.error(`No ${path.relative(root, voiceFile)}. Run scripts/voice_el.mjs first.`); process.exit(1); }
const out = path.join(dir, `${Name}.tsx`);
if (existsSync(out)) { console.error(`${path.relative(root, out)} already exists; not overwriting.`); process.exit(1); }

const voice = JSON.parse(readFileSync(voiceFile, "utf8"));
const TOTAL = `${ep.toUpperCase()}_TOTAL`;
const cine = style !== "dark";
const pad = (n) => String(n).padStart(2, "0");
const timings = (v) => v.words.map((w) => `${w.text.trim()}@${Math.round((w.startMs / 1000) * 30)}`).join(" ");

const stub = (v, i) => {
  const n = i + 1;
  const head = `/** ${v.id} ${v.speaker} (${v.frames}f): ${JSON.stringify(v.text)}\n *  ${timings(v)}\n *  TODO where this happens, what is on screen, the action and the word it lands on. */`;
  const body = cine
    ? `    <Cine cam={move.push(dur)} shake={2}>\n      <StickDefs />\n      {/* TODO a layered set from src/sets/Cinematic.tsx (or a new one), with <Shadow> + <Stick> as children */}\n      <Grade />\n    </Cine>`
    : `    <Cam dur={dur} from={1.04} to={1.12} origin="50% 66%">\n      <Svg>\n        {/* TODO set + characters */}\n      </Svg>\n    </Cam>`;
  return `${head}\nconst Shot${pad(n)}: React.FC<{ dur: number; f0: number }> = ({ dur, f0 }) => {\n  const frame = useCurrentFrame();\n  void frame;\n  void f0;\n  return (\n${body}\n  );\n};`;
};

const imports = cine
  ? `import { Cine, Grade, Layer, move, Shadow } from "../../kit/Cine";\nimport { lookOf } from "../../kit/Cast";\nimport { type Bed, cut, Episode, type Fx, type ShotDef } from "../../kit/Episode";\nimport { MAKA, POP } from "../../kit/Looks";\nimport { STAND, Stick, StickDefs } from "../../kit/Stick";`
  : `import { BIDA, lookOf } from "../../kit/Cast";\nimport { type Bed, cut, Episode, type Fx, type ShotDef } from "../../kit/Episode";\nimport { Blurred, Cam } from "../../kit/Overlays";\nimport { STAND, Stick } from "../../kit/Stick";\nimport { Svg } from "../../sets/Sets";`;
const keep = cine ? "void Layer; void Shadow; void lookOf; void MAKA; void POP; void STAND; void Stick;" : "void BIDA; void lookOf; void Blurred; void STAND; void Stick;";

const tsx = `import React from "react";
import { useCurrentFrame } from "remotion";
${imports}
import { flick, Label, Mark, Pop, Speaker } from "../../kit/Story";
import { C } from "../../kit/style";
import { buildTimeline, CommentCard, ease, HookTitle, PaperTag, ramp, Stamp, type VoiceLine } from "../../kit/Trivia";
import voiceJson from "./voice.json";

/**
 * TODO one-line description. Style: ${style}. Script: stories/<slug>/lines.tsv.
 * Scaffolded by scripts/new-episode.mjs: the wrapper, audio, HUD and captions come from <Episode>; write the shots.
 */
const VOICE = voiceJson as VoiceLine[];
const GAPS = [${voice.map((_, i) => (i === voice.length - 1 ? 40 : 10)).join(", ")}]; // silent frames after each line; 30+ after a punchline
const YELLOW: string[][] = [
${voice.map((v) => `  [], // ${v.id}: ${v.text}`).join("\n")}
];
const T = buildTimeline(VOICE, GAPS, YELLOW);
export const ${TOTAL} = T.TOTAL;
const { st, word } = T;
// Imported for the shots below; remove what you end up not using.
${keep}
void flick; void Label; void Mark; void Pop; void Speaker; void C; void CommentCard; void ease; void HookTitle; void PaperTag; void ramp; void Stamp; void word;

// ---------- shots (frames inside a shot are local; f0 = the shot's absolute start, so use word(n, "x") - f0) ----------
${voice.map(stub).join("\n\n")}

// ---------- timeline ----------
const SHOTS: ShotDef[] = [
${voice.map((v, i) => `  { at: st(${i + 1}), place: "TODO PLACE", render: (d, f0) => <Shot${pad(i + 1)} dur={d} f0={f0} /> },`).join("\n")}
];

const SFX: Fx[] = [
${voice.slice(1).map((_, i) => `  cut(T, ${i + 2}),`).join("\n")}
  // TODO one sound per on-screen action, timed with word(n, "..."): card-slam, ph-pop, ding, sparkle, ph-wrong, sub-hit...
];

const BEDS: Bed[] = [
  { file: "ph-curious", loop: 300, from: 0, to: T.TOTAL, vol: 0.3 }, // TODO split into set-up / tension (ph-mystery, 360) / release
];

export const ${Name}: React.FC = () => <Episode ep="${ep}" voice={VOICE} t={T} title=${JSON.stringify(hudTitle)} shots={SHOTS} sfx={SFX} beds={BEDS} />;
`;
writeFileSync(out, tsx);

// register in Root.tsx
const rootFile = path.join(root, "src", "Root.tsx");
let r = readFileSync(rootFile, "utf8");
if (!r.includes(`./stories/${ep}/${Name}"`)) {
  const lastImport = [...r.matchAll(/^import .*from "\.\/stories\/.*";$/gm)].pop();
  r = r.slice(0, lastImport.index + lastImport[0].length) + `\nimport { ${Name}, ${TOTAL} } from "./stories/${ep}/${Name}";` + r.slice(lastImport.index + lastImport[0].length);
  const comps = [...r.matchAll(/^ {4}<Composition id="[^"]+" component=\{\w+\} durationInFrames=\{\w+_TOTAL\} \{\.\.\.SHORT\} \/>$/gm)];
  const last = comps.pop();
  r = r.slice(0, last.index + last[0].length) + `\n    <Composition id="${Name}" component={${Name}} durationInFrames={${TOTAL}} {...SHORT} />` + r.slice(last.index + last[0].length);
  writeFileSync(rootFile, r);
}
console.log(`${path.relative(root, out)}  (${voice.length} shots stubbed, style ${style})\nregistered composition "${Name}" in src/Root.tsx\nnext: write the shots, then  node scripts/check.mjs ${Name}`);
