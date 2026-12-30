import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { GOALS, type Job, SIZES, TONES } from "../lib/types";
import { hashtagOf, imagesText, LANG_TEXT, TONE_TEXT } from "./brief";
import { ENGINE } from "./paths";

/** Briefs for picture posts (the Larawan page). The rules live in the skill's references/posts.md. */
const GOAL_TEXT: Record<string, string> = {
  mix: "mix. Give each picture ONE goal (comments, tags, shares or saves) and spread them across the set, as references/posts.md says",
  comments: "comments. Every picture asks a question with a tiny answer (an emoji, one word, a number, a level)",
  tags: "tags. Every picture makes people tag someone (types of people, \"that one friend who...\")",
  shares: "shares. Every picture is a relatable truth or a small checklist people forward",
  saves: "saves. Every picture is a useful list or cheat sheet worth keeping",
};
const sizeOf = (job: Job) => SIZES.find((s) => s.id === job.input.size) ?? SIZES[0];
const resultKeys = (slug: string) => `{
  "slug": "${slug}",
  "title": "<a short name for the set, 2-6 words, in the pictures' language>",
  "pictures": [
    {
      "file": "out/posts/${slug}-1.png",
      "goal": "<comments | tags | shares | saves>",
      "headline": "<the headline exactly as drawn on the picture>",
      "caption": "<the post's caption: one or two lines, ending with the same ask as the picture's footer>",
      "hashtags": ["#...", "4 to 6 of them"]
    }
  ],
  "sources": ["<URL per researched fact; an empty array when there are none>"],
  "notes": "<one or two plain sentences: anything still imperfect that the owner should look at, or an empty string>"
}`;

/** Slugs already used by earlier sets, so a new set never overwrites one. */
const takenSlugs = (): string[] => {
  const dir = path.join(ENGINE, "src", "posts");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".entry.tsx")).map((f) => f.slice(0, -".entry.tsx".length));
};

/** The prompt for a new picture set. Everything the skill would ask the user is answered here. */
export const buildImagesBrief = (job: Job): string => {
  const { input } = job;
  const size = sizeOf(job);
  const count = input.count ?? 1;
  const idea = input.idea.trim();
  const taken = takenSlugs();
  const resultPath = `studio/data/jobs/${job.id}/result.json`;
  return `/tagalog-stickman-shorts
STUDIO IMAGES ${job.id}

This run was started from the Studio web app's Larawan page. It makes still PICTURES for the page's feed, not a
video. Nobody is watching and nobody can answer questions: take every choice from this brief, decide the rest
yourself, and work through to ${count === 1 ? "one finished PNG" : `${count} finished PNGs`}.

Read first: the skill's references/posts.md (the rules for picture posts) and references/craft.md (the quality bar).

Choices
- Idea from the owner: ${idea ? JSON.stringify(idea) : "none given. Pick the strongest timely theme yourself (today's date, the season, payday, the weather, a holiday) and make it different from the earlier sets."}${imagesText(input.images ?? [], "sent with the idea", "post")}
- How many: exactly ${count} ${count === 1 ? "picture" : "pictures"}${idea && count > 1 ? ". If the idea names a different number, this number wins" : ""}.${count > 1 ? " No two with the same layout." : ""}
- Size: ${size.id}, ${size.w} x ${size.h} px, every picture.${size.id === "post" ? "" : " The layout zones in references/posts.md are for 1080 x 1350: scale them to this size (headline at the top, the picture in the middle, the footer band with the ask and the wordmark at the bottom" + (size.id === "cover" ? "; on the wide cover put the headline on one side and the cast on the other, and keep the footer band thin" : "") + ")."}
- Goal: ${GOAL_TEXT[input.goal ?? "mix"] ?? GOAL_TEXT.mix}.
- Language: ${LANG_TEXT[input.lang ?? "taglish"] ?? LANG_TEXT.taglish} Nothing is voiced for pictures, so ignore the voicing part: the rule covers every word drawn on the pictures and the captions and hashtags in the result file.
- Tone: ${TONE_TEXT[input.tone] ?? TONES[0].label}${input.tone === "tambay" ? " (for pictures: one slang hit per picture at most)" : ""}
- Brand: the page is ${JSON.stringify(input.handle)}. Draw the small wordmark with BRAND_HEAD / BRAND_TAIL from src/kit/style.ts (tail in the brand yellow) and never a hard-coded page name; the old page name must not appear anywhere. Each picture's hashtags include #${hashtagOf(input.handle)}.
- Cast: BIDA (red bandana) for anything said to the viewer; lookOf("<ID>") from src/kit/cast.json for everyone else. If the owner's idea names a character, use that exact one.
- Slugs already used (pick a new short kebab-case slug): ${taken.length ? taken.join(", ") : "none yet"}

Rules for this unattended run
1. Do not ask questions. ${count === 1 ? "Plan it first: its goal" : `Plan all ${count} first: for each picture its goal`}, its headline (3-8 words), its footer
   ask and its layout. Check stories/LEDGER.md so a picture does not repeat a topic or punchline already used.
2. At the START of each stage run this from the engine root (${ENGINE}), with a short note in plain words:
   node studio/scripts/stage.mjs ${job.id} <stage> "<note>"
   Stages, in order, and only these four: script (ideas and wording), build (drawing), check (looking at the
   renders), done. Send "done" only after the result file is written.
3. Write exactly two source files: src/posts/<slug>.tsx (one exported component per picture, plus small local
   helpers) and src/posts/<slug>.entry.tsx (registerRoot with one <Still> per picture, width ${size.w}, height ${size.h}).
   Worked example: src/promo/Posts2.tsx with its entry src/promo/posts-entry.tsx (it draws the wordmark with BRAND_HEAD / BRAND_TAIL; do the same). Reuse kit and set pieces by importing them.
4. Never touch src/Root.tsx, existing episodes, or earlier files in src/posts. Shared kit and set files: add new
   files or new optional props, never change existing exports. Touch nothing under studio/ except running
   stage.mjs and writing the result file.
5. Typecheck, then render each picture from the engine root into out/posts/:
   npx remotion still src/posts/<slug>.entry.tsx <StillId> out/posts/<slug>-<n>.png
   with <n> counting from 1 in the order of the set.
6. READ every PNG with the Read tool. Fix overlaps, clipped text, text on a figure, arms through text, a covered
   face, words running off the right edge, an empty-looking frame; then render that picture again and read it
   again. A picture that fails this look is fixed, not reported.
7. No ElevenLabs, no voice, no audio and no video render in this run. Never play audio. Never print the contents
   of .env.

When every PNG is rendered and checked, write ${resultPath} (UTF-8 JSON, exactly these keys, one entry in
"pictures" per picture, in order):
${resultKeys("<slug>")}
Then run the "done" stage. If something fails and you cannot fix it, stop and say exactly what failed; do not list
a picture that does not exist in the result file.
`;
};

/**
 * The prompt for a change to a finished picture set. Resuming the session that drew it means Claude already has
 * the code of every picture in context.
 */
export const buildImagesEditBrief = (job: Job, note: string, resumed: boolean, images: string[] = []): string => {
  const set = job.pictures!;
  const size = sizeOf(job);
  const resultPath = `studio/data/jobs/${job.id}/result.json`;
  return `/tagalog-stickman-shorts
STUDIO IMAGES EDIT ${job.id}

the owner looked at the finished picture set and asked for a change. Nobody can answer questions: decide and finish.
${resumed ? "You made these pictures earlier in this same session, so use what you already know about them." : `You did not make these pictures in this session. Their code is src/posts/${set.slug}.tsx with the entry src/posts/${set.slug}.entry.tsx; read both first, and the skill's references/posts.md.`}

Set: "${set.title}" (${size.w} x ${size.h} px). "Picture 3" in the request means number 3 in this list:
${set.pictures.map((p, i) => `  ${i + 1}. ${p.file}  ${JSON.stringify(p.headline)}`).join("\n")}
Requested change: ${JSON.stringify(note)}${imagesText(images, "sent with this request (often a screenshot of the picture to fix, or a reference for how it should look)", "post")}
Language of the pictures: ${job.input.lang === "english" ? "English" : job.input.lang === "tagalog" ? "Tagalog" : "Taglish"}

Do it the fastest correct way:
1. Change only what the request needs. Do not reword, restyle or "improve" any other picture.
2. If only a caption, the hashtags or the set title change, update the result file and render nothing.
3. Typecheck. Re-render ONLY the pictures you changed, each to the SAME file path it has in the list above,
   overwriting it: npx remotion still src/posts/${set.slug}.entry.tsx <StillId> <that path>
4. READ each re-rendered PNG and fix what is wrong before finishing.
5. Report stages with: node studio/scripts/stage.mjs ${job.id} <stage> "<note>"
   Use only the stages you actually need, in this order: script, build, check, done.
6. Never touch src/Root.tsx. Never play audio. Never print .env. No ElevenLabs. Touch nothing under studio/ except
   stage.mjs and the result file.

Finish by rewriting ${resultPath} with the same keys as before (update what changed; keep the rest, including the
pictures you did not touch, in the same order), and put in "notes" one plain sentence saying what you changed.
Allowed "goal" values: ${GOALS.filter((g) => g.id !== "mix").map((g) => g.id).join(", ")}. Then send the "done" stage.
If the request cannot be done, change nothing, leave every PNG as it is, and say exactly why.
`;
};
