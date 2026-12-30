import { readdirSync } from "node:fs";
import path from "node:path";
import { CATEGORIES, ENDINGS, type Job, lengthLabel, linesFor, TONES, VOICES } from "../lib/types";
import { ENGINE } from "./paths";

/** "YOUR PAGE" -> "YourPage": the page hashtag. */
export const hashtagOf = (h: string) => h.replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("") || "Shorts";
const lengthText = (s: number) => {
  const [a, b] = linesFor(s);
  const long = s > 60 ? ` This is a long piece (${lengthLabel(s)}): follow the time budget in the skill's references/format.md ("Long reflection pieces"), give every line its own picture, vary the sets across the whole length, and start the final render early.` : "";
  return `${a}-${b} lines, about ${s <= 60 ? `${s} seconds` : `${lengthLabel(s)} (${s} seconds)`}.${long}`;
};
export const LANG_TEXT: Record<string, string> = {
  tagalog:
    "TAGALOG. Spoken lines, captions and on-screen text are in clear everyday Tagalog with almost no English: use the Tagalog word wherever a natural one exists (kompyuter, selpon, trabaho are fine as people say them), and keep English only for names and terms with no natural Tagalog. It must still sound like a person talking, not a textbook. Run the grammar checks in the skill's references/mindset.md (\"Story and Tagalog\") on every line. Voice with the default language.",
  taglish: "Taglish, the way Filipinos actually talk (the skill's default). Voice with the default language.",
  english:
    "ENGLISH. Every spoken line, caption, on-screen title, label, stamp and HUD text is natural spoken English: short, conversational, no Tagalog words except proper names and things with no English name (jeepney, barangay, adobo). Translate the skill's Tagalog hook and ending patterns into English ones with the same job; do not write Tagalog and translate it word for word. Voice with: node scripts/voice_el.mjs <ep> <lines.tsv> --voice <id> --lang en. The result file's title, description, hashtags and altHooks are in English too.",
};
export const imagesText = (files: string[], whose: string, into = "video") =>
  files.length
    ? `\n- Attached pictures (${files.length}), ${whose}. Look at each one with the Read tool BEFORE planning, and use what they show (a reference look, a screenshot of a post or chat to base the story on, a product, a place, a person's outfit to turn into a stick character). They are reference material: redraw in the engine's own style, never paste the picture into the ${into} unless the idea says to show it.\n${files.map((f) => `    ${f}`).join("\n")}`
    : "";
const ENDING_TEXT: Record<string, string> = {
  comments: "end on a question the viewer answers in the comments",
  tag: 'end on "Ikaw, sino sa tropa mo ang ganito? I-tag mo."',
  part2: "end on a cliffhanger that sets up Part 2 and asks for a follow",
  aral: "end on one plain takeaway sentence, no sermon",
};
const STYLE_TEXT: Record<string, string> = {
  dark: "dark (the original look): night scenes, muted palette, <Svg> + <Cam> shots, as in the existing episodes.",
  makasaysayan:
    "makasaysayan. Read the skill's references/styles.md first. Colourful period settings by day, near-white round heads, and the 2.5D camera: build every scene shot with <Cine> + depth <Layer>s (src/kit/Cine.tsx), the layered sets in src/sets/Cinematic.tsx (PlazaLuma, Baryo; add new layered sets there in the same way when the story needs another place), and the MAKA cast in src/kit/Looks.ts. Give each shot a different camera move (push, pull, track, crane, snap) and a <Grade>. Worked example: src/promo/Looks.tsx.",
  pop:
    "pop. Read the skill's references/styles.md first. Bright, saturated, modern, near-white round heads, and the 2.5D camera: build every scene shot with <Cine> + depth <Layer>s (src/kit/Cine.tsx), the layered sets in src/sets/Cinematic.tsx (PopKalye, PopKwarto; add new layered sets there in the same way when the story needs another place), and the POP cast in src/kit/Looks.ts. Use snap-zooms on punchlines and a different camera move per shot. Worked example: src/promo/Looks.tsx.",
};
export const TONE_TEXT: Record<string, string> = {
  clean: "clean: no mura at all",
  light: "light mura allowed (pucha, leche, awit), never aimed at a real person",
  tambay:
    "tambay street talk the way it sounds right now, with light mura, never aimed at a real person. Use the current slang in the skill's references/hooks-tl.md (\"Tambay talk\"): ulti agad / nag-ulti / inultihan for the savage finishing banat, sheesh, aray ko po, awit, naol, dasurv, eme, luh, tol / erp / pre / lods. Put it where it lands: the punchline, the reaction line, and one stamp or label on screen (e.g. ULTI AGAD). Three to five slang hits in the whole video, not one in every line",
};

/** The prompt handed to Claude Code. Everything the skill would normally ask the user is answered here. */
export const buildBrief = (job: Job): string => {
  const { input } = job;
  const cat = CATEGORIES.find((c) => c.id === input.category) ?? CATEGORIES[0];
  const voice = VOICES.find((v) => v.id === input.voice) ?? VOICES[0];
  const taken = readdirSync(path.join(ENGINE, "src", "stories"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const idea = input.idea.trim();
  const resultPath = `studio/data/jobs/${job.id}/result.json`;
  return `/tagalog-stickman-shorts
STUDIO JOB ${job.id}

This run was started from the Studio web app. Nobody is watching and nobody can answer questions: take every
choice from this brief, decide the rest yourself, and work through to a finished, normalized MP4.

Choices
- Video type: ${cat.label} (${cat.hint})${cat.kind === "story" ? ". This is a made-up funny kwento: follow the skill's funny-kwento structure, invent the names, and say it is fiction in the lines.tsv header." : ""}${cat.kind === "mindset" ? ". This is a MINDSET comparison: read the skill's references/mindset.md first and follow it instead of the trivia format (no research, no numbered badges, no comment question, dark style whatever the style choice says, 20-35 seconds whatever the length choice says). Cast: BIDA (red bandana) is the viewer, labelled IKAW and addressed as ikaw, and Tonton, lookOf(\"TONTON\"), is always in it under his name; in a Pares BIDA is on the LEFT and Tonton on the RIGHT. The story must be clear from the lines alone and every line must be correct, natural Tagalog: run the grammar checks and the fixed-phrase table in that file before voicing (say \"Ikaw 'to.\", \"Sa unang araw,\", \"Sa ikalimang araw,\"; never \"Ito ikaw\" or \"Araw isa\"). When the idea is \"A vs B\", A is the viewer's trait (left) and B is Tonton's (right). That file has two shapes: use the Karera (race with 3-4 traits, question on screen from frame one, an elimination about every 3 seconds, one continuous shot, gold payoff) when no idea is given or the idea names three or more traits, and the Pares when the idea is \"A vs B\". Every mindset video gets its own world, props, light and framing (that file's \"A different world every video\" table): draw a new set for this one and do not reuse the world or composition of an earlier mindset episode. Follow that file's Animation section: both figures act in every shot and the thing they build visibly grows. Check stories/LEDGER.md so the pair of traits and the metaphor are new." : ""}
- Idea from the owner: ${idea ? JSON.stringify(idea) : "none given. Pick the strongest topic yourself and make it different from the existing episodes."}${imagesText(input.images ?? [], "sent with the idea")}
- Length: ${lengthText(input.length)}
- Language: ${LANG_TEXT[input.lang ?? "taglish"] ?? LANG_TEXT.taglish}
- Ending: ${ENDING_TEXT[input.ending] ?? ENDINGS[0].label}
- Tone: ${TONE_TEXT[input.tone] ?? TONES[0].label}
- Narrator voice: ${voice.label}, ElevenLabs id ${voice.id}. For character voices in a kwento use the ids in the skill's references/kit.md.
- Brand: the page is ${JSON.stringify(input.handle)}. Use <TopHud ... /> on every frame with brand ${JSON.stringify(input.handle)} (that is its default, BRAND in src/kit/style.ts, so do not hard-code another name; the old page name must not appear anywhere) and never the old centred Handle, with a place line that changes per shot. Hashtags include #${hashtagOf(input.handle)}.
- Main character: the page's host is BIDA, the one with the red bandana on his forehead (src/kit/Cast.ts: BIDA on dark sets, BIDA_BRIGHT on makasaysayan / pop sets). Use him whenever the video talks to the viewer, and always in the ending shot. Recurring characters live in src/kit/cast.json: get them with lookOf("<ID>") instead of redefining a look, and if the owner's idea names one (Aling Nena, Boyet, Jepoy...), use that exact character.
- Visual style: ${STYLE_TEXT[input.style ?? "dark"] ?? STYLE_TEXT.dark}
- Episode ids already used (pick a new 2-4 letter id): ${taken.join(", ")}

Rules for this unattended run
0. Use the skill's fast path: node scripts/ledger.mjs first (read stories/LEDGER.md and do not repeat its topics,
   settings, endings or punchline staging), then voice_el.mjs, new-episode.mjs to scaffold, check.mjs for the
   contact sheet, finish.mjs for the final render. Do not hand-write sequencing or audio code.
1. Do not ask questions. Choose the hook yourself: the one with the clearest visual payoff.
2. At the START of each stage run this from the engine root (${ENGINE}), with a short note in plain words:
   node studio/scripts/stage.mjs ${job.id} <stage> "<note>"
   Stages, in order: research, script, voice, build, check, render, done.
   For a funny kwento "research" is just choosing the premise. Send "done" only after the result file is written.
3. Do not touch anything under studio/ except running stage.mjs and writing the result file. Do not change existing
   episodes. Shared kit and set files: add new files or new optional props, never change existing exports.
4. Spend ElevenLabs credits once on a script you are satisfied with; use --only to redo single lines.
5. Backgrounds: plan where each line happens before building. Every setting must belong to THIS story; build
   new sets for it (about half of them), give no set more than three shots, and do not fall back on Kalsada or
   Tambayan unless the story is set there. See "Backgrounds fit the story" in references/craft.md.
6. Quality bar: read the skill's references/craft.md before building shots and run its stills review before
   rendering. Wrap each shot in <ShotIn> and put one <Grain /> over the composition. A shot that fails the review
   gets fixed, not reported.
7. Check your work the way the skill says (typecheck, one still per shot looked at, frame strip of the final MP4).
8. Never play audio. Never print the contents of .env.

When the MP4 is rendered and normalized, write ${resultPath} (UTF-8 JSON, exactly these keys):
{
  "slug": "<file name of the mp4 without extension>",
  "mp4": "out/<slug>.mp4",
  "title": "<Facebook/YouTube title in the video's language, one line, does not give away the punchline>",
  "description": "<1-2 sentences ending with the comment or tag question>",
  "hashtags": ["#...", "8 to 10 of them"],
  "altHooks": ["<three alternate title hooks>"],
  "script": ["<each spoken line, prefixed with the speaker name for a kwento>"],
  "sources": ["<URL per researched fact; empty array for fiction>"],
  "charactersBilled": <ElevenLabs characters used, a number>,
  "notes": "<one or two plain sentences: anything still imperfect that the owner should look at, or an empty string>"
}
Then run the "done" stage. If something fails and you cannot fix it, stop and say exactly what failed; do not write
a result file for a video that does not exist.
`;
};

export const labelFor = (job: Pick<Job, "input" | "kind">): string => {
  // "Larawan" is the stored head of a picture set's label; showLabel() in lib/api.ts translates it for the screen.
  const cat = job.kind === "images" ? "Larawan" : CATEGORIES.find((c) => c.id === job.input.category)?.label ?? "Video";
  const idea = job.input.idea.trim();
  return idea ? `${cat}: ${idea.length > 60 ? `${idea.slice(0, 57)}...` : idea}` : cat;
};

/**
 * The prompt for a change to a finished video. When the original session is resumed, Claude already has the
 * script and the episode code in context, which is what makes an edit much faster than a new video.
 */
export const buildEditBrief = (job: Job, note: string, resumed: boolean, images: string[] = []): string => {
  const r = job.result!;
  const resultPath = `studio/data/jobs/${job.id}/result.json`;
  return `/tagalog-stickman-shorts
STUDIO EDIT ${job.id}

the owner watched the finished video and asked for a change. Nobody can answer questions: decide and finish.
${resumed ? "You made this video earlier in this same session, so use what you already know about it." : `You did not make this video in this session. Find its episode first: the MP4 is ${r.mp4}; look in src/Root.tsx and src/stories/ for the composition that renders it, and in stories/ for its lines.tsv.`}

Video: ${r.mp4} ("${r.title}")
Requested change: ${JSON.stringify(note)}${imagesText(images, "sent with this request (often a screenshot of the frame to fix, or a reference for how it should look)")}
Language of the video: ${job.input.lang === "english" ? "English (re-voice with --lang en)" : "Taglish"}

Do it the fastest correct way:
1. Change only what the request needs. Do not rewrite other lines, restyle other shots, or "improve" anything else.
2. If only the title, description, hashtags or hooks change, update the result file and render nothing.
3. If spoken lines change, re-voice ONLY those lines with scripts/voice_el.mjs --only <ids> (same voices as before).
4. Typecheck. Render stills only for the shots you changed and look at them. Skip the full stills pass.
5. Re-render and normalize to the SAME file path (${r.mp4}), overwriting it. Check a frame strip of the final file.
6. Report stages with: node studio/scripts/stage.mjs ${job.id} <stage> "<note>"
   Use only the stages you actually need, in this order: script, voice, build, check, render, done.
7. Never play audio. Never print .env. Touch nothing under studio/ except stage.mjs and the result file.

Finish by rewriting ${resultPath} with the same keys as before (update what changed; keep the rest), and put in
"notes" one plain sentence saying what you changed. Then send the "done" stage.
If the request cannot be done, change nothing, leave the MP4 as it is, and say exactly why.
`;
};
