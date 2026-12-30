# The quality bar

the owner's standard: the videos must not look like AI slop. That look has specific causes, and each one below has a
rule. This applies to every style. Read it before building shots, and run the last section before rendering.

## What makes a video look cheap, and the rule against it

| Cheap | Do this instead |
| --- | --- |
| Characters standing like cut-outs while the narrator talks | Every character on screen is doing something tied to the line: reaching, turning, reacting. The rig already blinks and breathes; you add the acting. A listener reacts (brows, head tilt, a step back) on the key word |
| Things appear with no cause | Everything enters with motion and a sound: `Pop`, `Stamp`, a slide, a drop. Nothing important is simply "there" on frame 0 of a shot unless it was there in the previous one |
| Every shot framed the same | Change at least two of: set, shot size (wide / medium / close-up / insert), camera move, who is in frame. Never two shots in a row with the same framing |
| The frame is full of stuff | One idea per shot. If a shot has a title, a tag and a label at once, cut two of them. Empty space around the subject is what makes it read as designed |
| Text over busy detail, text over faces, text cut by the edge | Titles and stamps sit on calm areas (sky, wall, dark). Keep 60 px clear of every frame edge after the camera move. Nothing covers a face |
| Random colours | Each style has a palette; use it. One accent colour per shot. Caption yellow (`C.capYellow`) is for the keyword and the one thing that matters, not decoration |
| Actions that miss the voice | Every action starts on its word via `word(n, "...")`. An action two frames early feels sharp; six frames late feels broken |
| A long line over a frozen picture | Any shot over 4 seconds gets a second beat: a new element, a reaction, or a camera change at a word |
| The same reaction every time | Vary them: a step back, a head drop, sweat, a prop falling, a slow blink (`eyesClosed` for a few frames), a look to camera |
| A flat ending | The last shot is composed like a poster: the host (BIDA) centred, the card above, nothing else competing |

## Backgrounds fit the story
the owner's note: the settings must not repeat from video to video, and each must belong to the story being told.
- **Plan locations from the script before writing any shot.** For each line write where it happens. A story about
  a wake needs a lamay; a story about a jeepney needs the inside of one. If you catch yourself writing "kalsada"
  or "sala" for a line that could be somewhere more specific, pick the specific place.
- **Build the place if it does not exist.** New sets are expected, not a last resort: roughly half of the sets in
  a video should be made for that story. Put them in a new file under `src/sets/` (dark) or in
  `src/sets/Cinematic.tsx` (makasaysayan / pop).
- **No set carries more than three shots** in one video, and the same set never appears in two shots in a row
  unless the framing changes completely (wide to close-up). A 45-second video shows at least four distinct
  backgrounds, counting inserts.
- **`Kalsada` and `Tambayan` are not defaults.** They appear in several finished videos already. Use them only
  when the story is actually set on that street or at that store.
- **Dress the set for this story:** the sign says this shop's name, the calendar shows this month, the wall has
  this family's things. One or two specific props do more than a new background.
- Time and weather are part of the place: night, noon, rain, brownout. Change the light when the story's time changes.
- Detail level to match: the engine's own `src/sets/Store.tsx`, `Train.tsx` and `Tunnel.tsx` (shelving, signage,
  fixtures, two tones per surface for light and shadow sides). A set made of three rectangles is not finished.

## Follow the engine's own style
The reference for "premium" is the engine this project is built on (SyedBahjat/claude-stickman-shorts). Its rules
are in `skills/stickman-shorts/references/STYLE.md` in the project. Read it; the dark style follows it exactly:
- **A HUD on every frame** (`TopHud` in src/kit/Trivia.tsx): brand, a title line, and a place line that changes
  with each shot; a yellow value on the right when the story has a number that moves (a count, a total, a day).
- **Atmosphere:** strong vignette, light pools from every lamp, window and screen, and one saturated accent
  against a muted palette.
- **Depth of field:** in a close-up or an insert (a phone, a list, a hand), the background is the previous set,
  blurred and dimmed (`Blurred`), not an empty colour.
- **Hard cuts, slow push-ins**, an ease-out settle at the start of a shot (`ShotIn`).
- **Its components, used where the story calls for them:** `Phone` and `HandPhone` (a text arrives), `RuleCard`
  (a rule or a fact pinned up), `ChoiceCards` (viewers choose A or B), `MostOfYouSaid` (Part 2 opener), `WallMap`,
  `AlertScreen`, `Dog`. A viewer choice ending ("A o B? I-comment mo") is this engine's signature: prefer it for
  kwento with a Part 2.
- **Captions** are its captions: Montserrat Black, white, black stroke, yellow keywords, a tiny 3-frame pop.
- Do not "improve" the dark look with new colours or effects. Consistency is the brand.

## Motion
- Ease everything. `ease(ramp(...))` or a spring; never a linear move for a character or a card.
- Anticipation: before a big action, 4-6 frames the other way (a crouch before a jump, a lean back before a point).
- Overshoot then settle on things that land (`Pop`, `Stamp`, `NumberBadge` already do).
- Hold after a punchline: at least 20 frames where nothing new starts, so it can land.
- Wrap each shot in `<ShotIn>` (src/kit/Trivia.tsx) so cuts settle instead of snapping, and put one `<Grain />`
  over the whole composition, drawn last. `<TopHud>` replaces the old centred `Handle` text.
- The camera never stops: a slow `Cam` push in the dark style, a `move.*` in the cinematic styles.

## Layout
- Safe areas on the 1080 x 1920 frame: top 190 px and bottom 380 px belong to the app's UI. Titles and cards live
  between y 230 and 620; captions sit at 74%; faces and the action stay between y 620 and 1380.
- Sizes that work: `HookTitle` 120-150, `Stamp` as is, labels 54, on-screen numbers 100-130. Do not invent a new
  text size when one of these fits.
- Align things: a label sits centred over what it names; two cards share a left edge; a row of props sits on one
  floor line.
- Characters need room: no head closer than 80 px to the top safe line, no two characters overlapping unless
  they are meant to touch. Give the speaker the larger share of the frame.

## Sound
- A cut has a whoosh, a landing has a slam, a small appearance has a pop. Silence is used on purpose, once, at the
  punchline, never by accident.
- Music changes with the story (set-up, tension, release), not one loop from start to end.

## Writing
- One idea per line. If a line needs a comma and an "at", it is two shots.
- The joke is in the situation, not in an adjective. Cut "sobrang", "talagang", "grabe" unless a character says it.
- Specifics beat generalities: "₱2,450" not "malaking utang"; "pancit canton" not "murang pagkain".
- No line that only repeats what the picture already shows.

## Before rendering: look at your stills as a stranger would
For each shot, at one frame early and one frame late:
1. Can I tell in one second what this shot is about?
2. Is every character doing something, or reacting?
3. Is any text cut off, overlapping other text, or sitting on a face or on busy detail?
4. Is it framed differently from the shot before?
5. Is there anything on screen that the line does not need? Remove it.
6. Would this frame still look deliberate as a thumbnail?
A "no" on any of these is a fix, not a note for the owner. Write in `notes` only what you could not fix.
