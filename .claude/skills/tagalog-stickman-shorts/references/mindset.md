# Mindset comparison ("Sino ka sa dalawa?")

A short, dark, almost wordless piece: two stick figures do the same thing with two different habits of mind, time
passes, and the picture shows who ends up where. The viewer recognises themself in one of them. That recognition
is the whole hook, so the picture must carry it: if the video still works with the sound off, it is right.

The idea of comparing two mindsets is a format anyone may use. Everything on screen is ours: our rig, our sets, our
words, our brand. Never reuse another channel's watermark word, labels, layouts shot for shot, or audio.

## What the numbers say (4 videos of this niche studied on 2026-12-27; a small sample, not a guarantee)
| Video | Length | Plays | Saves | Shares | What it is |
|---|---|---|---|---|---|
| "Who reaches the top?" staircase race | 24 s | 3.3M | 22K | 8.2K | 4 traits climb one staircase; obstacles knock them out one by one |
| Overthinker vs Doer + 2 more pairs | 34 s | 9.5K | 44 | 25 | three different comparisons packed into one video |
| Two-figure comparison with counters | 41 s | 8.5K | 42 | 37 | one pair, slow, no question on screen |
| Perfectionism ladder | 17 s | 4K | 5 | 1 | one idea, no race, no stake |

Same look and same niche, 350 times the reach. What the hit does that the others do not:
1. **A question on screen from the first frame, held to the end** ("Sino ang aabot sa taas?"). The viewer places a
   bet in the first second and stays to see if they were right. No slow label introduction.
2. **A race with a field, not a lecture with a pair.** Three or four named traits start together, so the viewer picks
   a side ("team ego" is a real comment). Comments come from taking sides.
3. **An elimination about every 3 seconds.** Each obstacle has a name (inip, palusot, "bukas na lang", perpektong
   sandali, bigo) and takes one runner out in a way that fits him: the fast one trips first, the proud one falls
   hardest, the gifted one simply sits down. Something always just happened or is about to.
4. **One continuous shot in one world.** No cuts: the camera travels with the leader. The eliminated stay in the
   picture, grey, sitting beside the thing that stopped them, and the winner walks past each of them.
5. **The winner is the least impressive at the start** (slowest, last, no light on him). The reversal is the payoff.
6. **A colour payoff:** everything is grey and white until the end, then the winner and the whole frame turn gold.
7. **Two short lines of text as the lesson, the second in the accent colour** ("Hindi tumatakbo ang disiplina.
   / Hindi lang siya tumitigil."). Almost no other words in the video.
8. **Short (about 24 s) and loops cleanly.** The post caption retells the race in one breath and asks a question the
   viewer can answer about themself ("Alin sa mga ito ang madalas magpatumba sa'yo?").
The weak ones are longer, have no bet, split attention across several comparisons, and nothing is at stake.

## Two shapes: prefer the Karera
**Karera (race, the default when the owner gives no pair):** 3-4 traits, one world, one continuous shot, eliminations,
gold payoff, 20-28 seconds. Cast: BIDA is always in the field and is still "ikaw", but he is not always the winner;
Tonton is always in it; fill the rest from `src/kit/cast.json` with characters that look clearly different, each
under a trait label. Title on screen is the question. Narration is at most 3-4 short lines (the question, one line at
the turn, the two-line lesson); the picture and the labels tell the rest. Every obstacle gets a label and a sound.
**Pares (two side by side, when the owner picks "A vs B"):** the table below. Give it the same engine anyway: open on a
question that makes the viewer bet ("Sino ang makakatapos ng pader?"), put something at stake, make something happen
every 3 seconds, keep it under 30 seconds, and end on the colour payoff. One pair per video, never several.

## Shape of a Pares (20-30 seconds, 5-8 lines)
| Beat | What happens | Seconds |
|---|---|---|
| Labels | BIDA on the left ("Ikaw 'to."), Tonton on the right ("Ito si Tonton."), each under a name and a trait label. No hook question. | 0-3 |
| Day 1 | Same starting point, same task. The "loud" one looks better at first. | 3-8 |
| Time | A counter moves (ARAW 1 → 30 → 365, a calendar page, a clock). The quiet one keeps doing the small thing. | 8-18 |
| Split | One picture shows the gap: one figure stuck or gone, the other changed. | 18-26 |
| Line | One sentence, the lesson, on a clean frame. Then the question to the viewer: "Ikaw, sino ka sa dalawa?" | 26-33 |

## Writing
- Pick a pair that is close enough to be confused: Motivated vs Disciplined, Perfectionist vs Action taker,
  Starter vs Finisher, "Kailangan kong manalo" vs "Gusto kong manalo", Planner vs Doer, Sabay sa uso vs Sariling daan.
- Labels in English or Taglish, 1-2 words, all caps, mono. The narration is Taglish, calm, 5-9 words a line,
  about 1.8 words a second. Brian is the default voice. Long silences are fine: let the picture work.
- No facts, so no research and no sources file claims. No mura, no jokes, no tambay slang. Not preachy: show, then
  say one line. Never mock the "wrong" figure; he is the viewer on a bad day.
- One metaphor per video and it must be physical: two holes being dug, a staircase, a bamboo that grows roots first,
  a barbell, a wall being climbed, two boats, two candles, a door. Check `stories/LEDGER.md`: a new pair and a new
  metaphor every time.

## Story and Tagalog (the owner's rule: clear story, clear lines, correct grammar)
- The story must be followable from the lines alone: who (ikaw, si Tonton), what they both start doing, what each one
  does differently, how much time passes, what happens to each, the lesson. One step per line, in that order. A
  viewer who misses one line should still not be lost.
- Every line is a complete, natural sentence a Filipino would actually say. Read each one aloud before voicing.
  Check before spending voice credits:
  - Linkers: `na` / `-ng` / `-g` are there ("magandang simula", "taong masipag", not "maganda simula").
  - `ng` vs `nang`: `ng` before a noun or object ("nagbuhat ng bakal"), `nang` for manner, time or "so that"
    ("nagbuhat nang araw-araw", "nang dumating ang ulan").
  - `din/rin`, `daw/raw`, `dito/rito`: the r-form after a vowel or w/y sound ("ikaw rin", "siya rin"; "pagod din").
  - Verb aspect matches the time: past for what happened (nagsimula, tumigil), ongoing for habit (nagsisimula,
    bumabalik), future for the result still to come (aabot, susuko). Do not mix aspects inside one line.
  - Focus is consistent: "Sinimulan mo ang plano" or "Nagsimula ka ng plano", never "Sinimulan ka ang plano".
  - `si` for names, `ang` for common nouns; `kay` / `sa` likewise ("kay Tonton", "sa kanya").
  - Repeated words are hyphenated (araw-araw, paulit-ulit); "pa rin", "na lang", "kung saan" are two words.
- English only where Filipinos really code-switch (the trait labels, "gym", "goal"). No half-translated sentences.
- If a line is unclear or stiff, rewrite it shorter. Clarity beats cleverness.

### Fixed phrases (the owner corrected these on 2026-12-27; never use the wrong form)
| Wrong | Right |
|---|---|
| Ito ikaw. | **Ikaw 'to.** |
| Araw isa. / Araw uno. | **Sa unang araw,** ... |
| Araw lima. / Ikaw limang araw. | **Sa ikalimang araw,** ... |
| Araw tatlumpu. | **Sa ikatatlumpung araw,** ... or **Makalipas ang tatlumpung araw,** ... |
| Araw 365. | **Makalipas ang isang taon,** ... |
The on-screen counter may stay short (`ARAW 001`), but what the narrator SAYS and what the caption shows is always the
full phrase: ordinal with `ika-` + linker (ikalawang, ikatlong, ikaapat na, ikalimang, ikasampung), `una` for 1, and
"makalipas ang ..." for a jump in time. A time phrase opens a sentence and is followed by what happened:
"Sa unang araw, pareho kayong nagsimula." Never a bare label read aloud as a sentence.

## A different world every video (the owner's rule, 2026-12-27)
The cast is fixed; **everything else changes**. Each video gets its own place, props, light and framing, drawn for
that pair. Two mindset videos must never look like the same template with new labels. Before building, read
`stories/LEDGER.md` and pick a world AND a composition no earlier mindset video used; record both in the lines.tsv header.

| World (new set each time) | The picture that carries the idea | Composition |
|---|---|---|
| Sala at night: floor lamp, sofa, bookshelf | one sits frozen under the thought, one gets up | interior, warm lamp pool, figure above/below |
| Bakanteng lote | two holes: many shallow ones vs one deep one | cross-section, we see under the ground |
| Hagdan / piramide ng mga baitang | each step is labelled; one skips, one climbs | tall vertical frame, camera cranes up |
| Opisina: two desks, monitors, ceiling lights | one polishes the same file, one ships | symmetric two-shot, screens glow |
| Taniman: kawayan | nothing above ground for long, roots spreading below | split by the soil line, roots animate in the accent colour |
| Gym: rack, barbell, kalendaryo sa pader | day counter flips; the bar gains plates | frontal, calendar is the clock |
| Track oval at stadium lights | same race, different reason to run | deep perspective, figures small, crowd in grey |
| Bangin na may mga antas | the crowd waits at the bottom, one climbs level by level | extreme wide, a flag at the top |
| Madilim na kwarto at pinto | a door with light behind it; one opens it | low side angle, light spills across the floor |
| More to draw as needed | dagat at dalawang bangka, tulay na ginagawa, palayan, karinderya, jeep terminal, bundok, ulan at bubong, silid-aralan | choose the framing the picture needs |

Rules for variety:
- **Build the set for the video.** New file or new component in `src/sets/`; reuse only small props. If the world
  needs furniture, a crowd, perspective lines or a cutaway underground, draw it properly: these details are the premium look.
- **Vary the framing, not just the place:** side-by-side two-shot, tall vertical, cross-section, deep perspective,
  extreme wide with small figures, close on hands. BIDA stays screen-left of Tonton whenever both are in frame, but
  they may be on different heights, depths or sides of a divider. A shot may also hold only one of them.
- **Vary the clock:** day counter, calendar page, wall clock, moon phases, seasons, a growing plant, a candle.
- **Vary the labels' furniture:** names and traits stay, but the small extras differ per video (HOLE 1, DAY 001,
  level names on the cliff, step names on the stairs), always in the same small mono type.
- One light idea per video (lamp pool, twin ceiling lights, stadium floods, door light, moonlight) and one accent colour.

## Animation (this format lives or dies on motion)
The pictures are simple, so the movement has to be good. A shot where the two only stand is a failed shot.
- **Both figures always act.** Use the real rig: `walk`/`walkTo`/`gait` for moving, `reach` with `handF`/`handB` to grip
  a tool, a brick, a bar, and `lerpPose` between keyed poses with `ease`. No sliding, no floating, no pose that pops.
- **Weight and timing:** anticipation before a lift or a swing, a 2-3 frame overshoot, then settle. Heavy things take
  longer going up than coming down. Each repeated action (a brick laid, a rep, a dig) lands on a soft SFX.
- **Show the difference in the body, not the label:** the one who quits slows down, shoulders drop (`lean`), looks at
  the other, sits, walks off. The one who continues keeps the same steady rhythm. Offset their cycles by a few frames
  so they never move in sync like copies.
- **The thing they build changes every shot:** the wall gains rows, the hole deepens, the plant grows, the bar gets
  heavier. Animate the growth (rows popping in one by one, roots spreading), never cut to it finished.
- **Time passing is animated:** the counter rolls digit by digit, the moon or sun crosses, light shifts, weeds grow
  on the abandoned side, dust settles. Use `Dust`, `LightRays`, `Shadow` and a slow `Cam` push so the frame breathes.
- **Staging:** captions must never sit on top of the figures or the prop they are working on. Put the action in
  y 560-1300 and keep the caption band clear, or lower the caption for that shot. Labels fade once they are known.
- **Check:** the contact sheet must show a visibly different pose for each figure in every frame sampled, and the
  build visibly further along from shot to shot. If two sampled frames look the same, add motion before rendering.

## Look (dark style only)
- Near-black set, one soft light pool per figure, a thin floor line, lots of empty space. Greys and off-white, with
  **one** accent colour (the brand yellow) used only on the thing that matters in the last beat.
- **Fixed cast, every video (the owner's rule, 2026-12-27):** LEFT is `BIDA`, the host with the red bandana, and he is
  the viewer: his label is `IKAW` and the narration speaks to him as "ikaw" ("Ikaw 'to."). RIGHT is Tonton,
  `lookOf("TONTON")` (green, big build), named "si Tonton" in the narration and on his label. Never swap sides, never
  use two anonymous white sticks, never recolour either one. Same scale, mirrored positions, feet on the same floor.
- Who has which habit changes per video. Sometimes "ikaw" is the one who falls behind (the video is then a warning
  to the viewer), sometimes Tonton is. The trait goes under the name: `IKAW` / `MOTIVATED`, `TONTON` / `DISCIPLINED`.
- Labels sit above the heads (y 520-600), small, letter-spaced. Captions are small and sparse; many shots have none.
  `TopHud` stays, with the counter as its value (ARAW 001). No numbered badges, stamps, comment cards or hook title.
- Slow camera: a held wide for the comparison, one push-in for the Split. Cuts are few (6-9 shots); the motion is
  inside the shot (repetition, growth, a counter ticking).

## Sound
One slow bed (`ph-mystery`, or a piano bed if one exists) at low volume, raised in the silences. Soft, physical SFX
only: a tick on each counter step, a thud, wind. No whoosh on every cut, no card-slam.

## Ending and hand-over
The last line is the lesson, then a question to the viewer on screen with both of them still in place: "Ikaw pa rin ba ito bukas?" when "ikaw" fell behind, or "Ikaw ba talaga ito, o si Tonton ka?" when "ikaw" won. The title names the pair
("Motivated vs Disciplined: sino ang aabot?"). Hashtags: #YourPage #mindset #disiplina #motivation #tagalog.
