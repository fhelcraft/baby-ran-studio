---
name: tagalog-stickman-shorts
description: Use when the owner wants a Tagalog / Taglish stick-figure short (9:16) for his "Your Page" page on Facebook Reels or YouTube Shorts, made with the stickman engine in the project folder - Filipino wow-fact trivia, traditions and pamahiin, an issue happening right now, funny meme trivia, a made-up funny kwento with a savage punchline, a mindset comparison (two habits side by side), or his own topic, in the dark, makasaysayan or pop style. Covers the topic, research, Taglish script, ElevenLabs voices with word-synced captions, code-drawn scenes, synthesized sound, render, and the title / description / hashtags. Trigger on "gawa tayo ng video", "new stickman video", "trivia video", "funny kwento", "viral video", "next video", a topic handed over for a short, or a prompt containing STUDIO JOB or STUDIO EDIT.
---

# Tagalog Stickman Shorts ("Your Page")

Stick-figure shorts in Tagalog, drawn in code with Remotion. The page is **Your Page** (renamed from "Gulat ka
no?" on 2026-12-26; the old name must not appear in anything new). The host is **BIDA**, the one with the red
bandana on his forehead.

**Engine:** `the project folder` (SyedBahjat/claude-stickman-shorts, MIT, plus our additions). Run every command from
there. If `src/kit/Episode.tsx` is missing, stop and say the engine is not set up.

## References (read the ones the job needs)
| File | Read it when |
| --- | --- |
| [references/craft.md](references/craft.md) | **Always.** The quality bar: what makes a video look cheap and the rule against each cause; backgrounds that fit the story; following the engine's own style; the stills review |
| [references/kit.md](references/kit.md) | **Always.** What exists: Episode wrapper, timeline helpers, HUD, cast registry, sets, props, sounds, voices |
| [references/hooks-tl.md](references/hooks-tl.md) | Writing: hook patterns, endings, wording, current tambay slang |
| [references/format.md](references/format.md) | Structure and numbers: beats, pacing, shot length, mix levels |
| [references/mindset.md](references/mindset.md) | The video type is **Mindset** (two habits side by side, dark, few words): it replaces the trivia format |
| [references/styles.md](references/styles.md) | The style is `makasaysayan` or `pop` (the 2.5D camera and layered sets) |
| `skills/stickman-shorts/references/STYLE.md` (in the project) | The dark style: it follows this document exactly |
| `stories/LEDGER.md` (in the project) | **Always, before choosing anything.** What every past episode used |

## The fast path
Five commands do the mechanical work. Your time goes into the script and the shots.

```
node scripts/ledger.mjs                                                     # 1. what has been done (do not repeat it)
node scripts/voice_el.mjs <ep> stories/<slug>/lines.tsv --voices N=<id>,..  # 2. voices + word timings
node scripts/new-episode.mjs <ep> <Name> --style <style> --title "<HUD>"    # 3. scaffold: one stub shot per line
node scripts/check.mjs <Name> --frames <one frame ~1 s into each shot>      # 4. one draft render -> one contact sheet
node scripts/finish.mjs <Name> <slug>                                       # 5. render, normalise, measure, strip
```

- `new-episode.mjs` writes `src/stories/<ep>/<Name>.tsx` with the timeline, a stub component per line (its text
  and word frames in a comment), `SHOTS` / `SFX` / `BEDS`, and the `<Episode>` wrapper (voices, music ducking, HUD,
  captions, progress bar, grain, cut settle). It also registers the composition. It typechecks as written:
  replace every `TODO`. Do not hand-write sequencing or audio code; that is what the wrapper is for.
- `check.mjs` replaces a dozen `remotion still` calls. Use `remotion still` only to look at one frame at full size.
- `finish.mjs` prints one JSON line (path, seconds, LUFS, peak, strip path). Read the strip before reporting.
- `npm run typecheck` after writing the shots and after every fix.
- ffmpeg is not on PATH and there is no ffprobe: the scripts use `node_modules/ffmpeg-static/ffmpeg.exe`.

Work in this order and do not loop back: ledger -> topic and locations -> script -> voice (once) -> scaffold ->
all shots -> typecheck -> check sheet -> fixes -> re-check only the changed shots -> finish.

## Do not repeat
Run `node scripts/ledger.mjs` and read `stories/LEDGER.md` first. Then make this video differ from the list in:
- **Topic and premise.** Not a second "rider upgrades his bike", not a second utang story, unless the owner asks.
- **Setting.** Sets under "Used a lot" are off the table unless the story is truly set there. Build the places
  this story needs (craft.md, "Backgrounds fit the story").
- **Ending.** If an ending line is listed as repeated, write a different one: a specific question about this
  story ("Ikaw, magkano na ang utang mo sa tindahan?"), an A-or-B choice, a dare, a Part 2 hook.
- **Punchline staging.** If the last three kwento all ended with a red `Stamp` and a sad trombone, stage this one
  differently: a slow reveal, a silent beat, a camera snap, a prop that says it.
- **Hook shape and title style.** Vary question / claim / number / "akala mo".
- **Cast.** Recurring characters are welcome (that is why they exist), but do not put the same pair in the same
  situation twice.

## Workflow

### 1. Intake (interactive sessions only; a STUDIO JOB brief already contains the answers)
One AskUserQuestion call. the owner should only have to pick.
1. **Anong video?** Trivia na wow · Tradisyon at pamahiin · Isyu ngayon · Funny meme trivia · Bagong Taon / next
   year · Funny kwento · Mindset (sino ka sa dalawa?) · Other = his own topic
2. **Estilo:** Dark Stickman · Makasaysayan · Makulay na Pop
3. **Haba:** ~30 s (6-7 lines) · ~45 s (9-11 lines, Recommended) · ~60 s (12-14 lines)
4. **Ending at tono:** tanong sa comments / A o B / Part 2 / aral; clean / light mura / tambay

### 2. Topic, research, locations
- Trivia, tradisyon, isyu: several WebSearch queries in one turn (today's date for news). Pick a topic that can be
  **shown**. Save `stories/<slug>/sources.md` (line -> fact -> link). Numbers, names and dates only from what you
  read; beliefs stated as beliefs ("daw", "sinasabing"); unverified claims dropped; no accusation a source has
  not made.
- Funny kwento: fiction. Say so in the `lines.tsv` header, invent the names (or use registry characters), no
  research. Shape: who he is and what he wants, the obstacle or rival, the effort (montage), the tense build-up,
  the punchline on one word, a one-word reaction, the aftermath, the ending.
- **Write the location plan now:** for each line, where it happens. Check it against the ledger.
- Interactive only: offer 3-4 hooks with a second AskUserQuestion. Unattended: choose the one with the clearest
  visual payoff.

### 3. Script: `stories/<slug>/lines.tsv`
Tab separated: `id  speaker  text  [say]`.
- One line = one shot, 5-12 words, Taglish as people speak. Line 1 is the hook; the last line is the ending.
- `say` = how the voice should read it when the caption text would be misread: numbers and years as words,
  "IT" as "Ay-tee".
- Interactive: show the owner the script and get an OK before spending voice credits.

### 4. Voice
- One voice: `--voice <id>`. Characters: a speaker letter in column 2 and `--voices N=<id>,J=<id>` (ids in kit.md).
- Run it once on a script you are happy with. `--only 03,07` re-voices single lines. Report the characters billed.
- The key is in `the project folder\.env`. Never print it. Never play audio.

### 5. Build
Scaffold, then write the shots. The rules live in craft.md; the ones that cost the most time when missed:
- Every action is timed with `word(n, "...") - f0`. `word()` throws when the text is not in that line.
- An effect like `1 - (frame - at) / 8` must be gated with `frame >= at`, or it is fully on before `at`.
- Captions sit at 74% of the frame (y about 1420-1480): no face, prop or label there. Titles, tags and stamps live
  between y 230 and 620, below the HUD. Faces and action between y 620 and 1380.
- The camera crops: keep what matters 90 px inside the left and right edges at the END of the move.
- Every `SHOTS` entry has a real `place` for the HUD ("TALYER · GABI"), and the HUD `title` is one or two words.
- Characters come from the registry: `BIDA` / `BIDA_BRIGHT`, `lookOf("NENA")`. New recurring ones go into
  `src/kit/cast.json`, then `node studio/scripts/cast-sheet.mjs`.
- New sets and props go in their own file under `src/sets/` (or `Cinematic.tsx` for the bright styles). Existing
  episodes and existing exports in shared files stay as they are; add, do not change.

### 6. Check and finish
- `check.mjs` with one frame per shot (about 1 s in; for a shot with a late action, add a second frame near its
  end). Read the sheet and run the six questions at the end of craft.md on every shot. Fix, then re-check only
  what changed.
- `finish.mjs`, then read the strip: every shot present and in order, no blank or white frames, the HUD says
  YOUR PAGE.
- Deliver: the MP4 path, a Tagalog **title** that does not give away the punchline, a **description** ending with
  the question, 8-10 **hashtags** (include `#YourPage`), three alternate hooks. Say plainly what was checked and
  what the owner still has to judge by ear.

## Studio job (unattended run from the web app)
The prompt has a line starting `STUDIO JOB <id>`. Nobody is there to answer.
- Take every choice from the brief. No AskUserQuestion, no waiting for an OK.
- At the start of each stage: `node studio/scripts/stage.mjs <id> <stage> "<note>"`. Stages in order: `research`,
  `script`, `voice`, `build`, `check`, `render`, `done`.
- When the normalised MP4 exists, write `studio/data/jobs/<id>/result.json` with the keys the brief lists, then
  send `done`. Never write a result file for a video that did not render.
- Touch nothing else under `studio/`.
- No person looks at the stills, so the craft.md review is the only review. A shot that fails it gets fixed.

## Studio edit (a change to a finished video)
The prompt has `STUDIO EDIT <id>`. the owner is waiting on the page: be fast.
- Change only what he asked for. No extra rewrites, no restyling of shots he did not mention.
- Title, description, hashtags or hooks only: rewrite the result file and render nothing.
- Spoken lines changed: re-voice only those lines (`--only <ids>`, same voices).
- Typecheck, `check.mjs --frames` for the shots you touched, then `finish.mjs` to the same slug.
- Report only the stages you use with `stage.mjs`. Rewrite `result.json` with the same keys; `notes` = one plain
  sentence on what changed. Then send `done`.
- If it cannot be done, leave the MP4 alone and say why. The Studio keeps the previous video either way.

## Common mistakes
- Skipping the ledger, then making the fourth video on the same street with the same ending.
- Hand-writing the sequencing and audio instead of scaffolding with `new-episode.mjs`.
- Rendering stills one by one instead of `check.mjs`.
- Inventing a fact to make a line land, or leaving a claim without a source.
- Guessing frame numbers instead of `word()`.
- Lines over 12 words: split into two shots.
- A card over a face, text in the bottom 20%, or text cut by the frame edge after a camera move.
- Writing the old page name, or hard-coding a brand string instead of the `TopHud` default.
- Copying another channel's characters, script or audio. Borrow pacing and structure only.
- Promising views. Say what the format does for retention, never a number.
