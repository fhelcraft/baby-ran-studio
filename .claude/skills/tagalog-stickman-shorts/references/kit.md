# Kit: what exists in the project folder

## Our additions

| File | What |
| --- | --- |
| `scripts/voice_el.mjs` | ElevenLabs voice + exact word timings for a whole lines.tsv |
| `scripts/audio/pinoy_sfx.py` | Synthesized `ph-*` sounds and music beds (`python scripts/audio/pinoy_sfx.py` rebuilds all) |
| `src/kit/Trivia.tsx` | `buildTimeline`, `jump`, `ramp`, `ease`, `HookTitle`, `NumberBadge`, `Stamp`, `PaperTag`, `CommentCard`, `ProgressBar`, `Handle` |
| `src/kit/PinoyCast.ts` | `KUYA` (the old host; new videos use `BIDA`), `LOLA`, `TATAY`, `ATE`, `BUNSO` (draw at scale 0.7), `PROF`, `TINDERA` |
| `src/sets/Pinoy.tsx` | Sets `Kalsada`, `Sala`; `Fireworks`, `Fruits`, `Parol`; hand props `Torotot`, `Kaldero`, `Sandok`; `Coin`; anchors in `PF` |
| `src/sets/Sasakyan.tsx` | `Scooter` (with `maxi` body and `Mods` upgrades), `Rider` (stick figure seated on a scooter), `Kotse` (sedan with a driver), sets `DaanGabi` (night road) and `Talyer` (motor shop) |
| `src/stories/bt/` | Worked example: list trivia (Bagong Taon pamahiin) |
| `src/stories/sy/` | Worked example: trivia with face gags (nguso, taas-kilay, psst) |
| `src/stories/jm/` | Worked example: funny story with 3 voices and a punchline (Jomar's Click) |
| `src/promo/Page.tsx` | Facebook page art: `PageProfile` (still) and `PageCover` (render `--frame=40`) |
| `src/kit/Trivia.tsx` (HUD) | `TopHud` (brand, title, place per shot, optional yellow value): on every frame, in every style. The page is **Your Page** (renamed 2026-12-26); `Handle` is the old centred watermark and is not used in new videos |
| `src/kit/Trivia.tsx` (polish) | `ShotIn` (wrap each shot so the cut settles) and `Grain` (film grain over everything, drawn last). Characters blink and breathe by themselves; pass `still` to `Stick` to switch that off |
| `src/kit/Cine.tsx` | 2.5D camera: `Cine`, `Layer`, `move` (push, pull, track, crane, snap), `Shadow`, `LightRays`, `Dust`, `Clouds`, `Grade` |
| `src/kit/Looks.ts` | `MAKA` and `POP` casts (near-white heads) for the cinematic styles |
| `src/sets/Cinematic.tsx` | Layered sets: `PlazaLuma`, `Baryo`, `PopKalye`, `PopKwarto` (see references/styles.md) |
| `remotion.config.ts` | Uses the installed Chrome (Remotion's own browser download is very slow here) |

## The fast-path tools
| Tool | What it does |
| --- | --- |
| `scripts/ledger.mjs` | Rewrites `stories/LEDGER.md`: every episode's hook, ending, title, sets, HUD places and stamps, plus a "used a lot" list. Run first |
| `scripts/voice_el.mjs` | ElevenLabs voices and exact word timings for a whole `lines.tsv` (`--voice`, `--voices N=..,J=..`, `--only 03`, `--list`) |
| `scripts/new-episode.mjs <ep> <Name> --style <s> --title "<HUD>"` | Scaffolds `src/stories/<ep>/<Name>.tsx` from `voice.json` (one stub shot per line, with the line and its word frames in a comment) and registers the composition |
| `src/kit/Episode.tsx` | `<Episode ep voice t title shots sfx beds />`: sequences the shots (each wrapped in `ShotIn`), plays voices, music beds (ducked and faded) and sfx, and draws vignette, `TopHud` (place from the current shot), progress bar, captions and grain. Also `cut(T, n)` for a whoosh into line n, and the `ShotDef`, `Fx`, `Bed` types. Optional props: `hud={(frame) => ({ label, value })}` for a moving number, `vignette`, `grain`, `captionsLowFrom`, `over` |
| `scripts/check.mjs <Name> --frames a,b,c` | One fast silent draft render, then a contact sheet at `out/check/<Name>-sheet.png` |
| `scripts/finish.mjs <Name> <slug>` | Full render, loudnorm to -17 LUFS, measurement, frame strip at `out/check/<slug>-strip.png`; prints one JSON line |

Older episodes (`bt`, `sy`, `jm`, `gy`, `by`, `un`, `pl`...) were written before `Episode` existed and carry their own
sequencing code. Read them for shot ideas, not for structure. `src/stories/dg/Dodong.tsx` is the closest to the
current way of building a pop-style kwento.

## The cast (`src/kit/cast.json`, `src/kit/Cast.ts`)
One registry for every recurring character: id, name, role, the mark that identifies them, and the look.
- **The main character is `BIDA`: white shirt, red bandana tied across the forehead** (`look.bandana`). He is the
  page's host and face (profile photo, cover). He appears whenever the video addresses the viewer and in every
  ending shot. `BIDA` for dark sets, `BIDA_BRIGHT` for makasaysayan / pop sets. (`Look.stick` exists in `Stick.tsx` but the owner tried it and undid it on 2026-12-27: do not set it.) The old host `KUYA` (red arm band)
  exists only so earlier episodes still render; do not use him in new videos.
- Get any character with `lookOf("NENA")` (or `lookOf(id, true)` for a bright set). Do not redefine a look that is
  already in the registry: Aling Nena must look like Aling Nena in every video.
- A character = body colour + one accessory. Before adding one, check that no existing character has the same pair.
  Accessories: `bandana`, `salakot`, `cap`, `flatCap`, `hood`, `bun` (+ `hair`), `shortHair`, `glasses`, `tie`,
  `helmet`, `headlamp`, `buff`.
- A new recurring character goes into `cast.json` (id, name, role, mark, group, look), then run
  `node studio/scripts/cast-sheet.mjs` so the Studio's "Mga Tauhan" page shows them. One-off extras can stay local
  to the episode.

## Timeline helpers (`buildTimeline(VOICE, GAPS, YELLOW)`)
- `st(n)`: first frame of line n (1-based). `word(n, "pera")`: frame that word is spoken. `wf(n, i)`: by index.
- `caps`: pass to `<Captions lines={T.caps} />`. `duck(f)`: multiply music volume by it. `TOTAL`: composition length.
- Inside a shot, frames are local: subtract the shot's start (`f0`) from `word()`.

## Sets
- `Kalsada`: night street, houses, sari-sari store, pole, banderitas, fireworks. Props: `fireworks`, `sky`, `store`.
- `Sala`: wall clock (`minute` past 11 PM), window with parol and fireworks, bulb, media noche table (`fruits` 0-12, `table`).
- Engine sets still usable: `Bedroom`, `City`, `Hallway`, `Stairwell`, `Office`, `Checkout` (store), `DockDawn`.
- Not built yet (add to `src/sets/Pinoy.tsx` when a script needs one): palengke, classroom, jeepney interior,
  simbahan, bukid, opisina ng gobyerno, karinderya.

## Adding a set or prop
Draw in the 1080 x 1920 space inside `<Svg>`. Use the `ink` stroke object, colours from `C` in
`src/kit/style.ts`, a warm light pool (`url(#phWarm)`), floor at `PF.floor` (1660). Export anchor points for
anything a hand touches, and use `reach={{ handF: [x, y] }}` to touch it. Render a still and look at it.

## Characters
`<Stick x floor look pose facing scale lookAt reach holdF holdB />`. Angles in radians, 0 = arm hanging down,
about 2.8 = raised overhead. `jump(frame, period, height)` returns `{ dy, pose }`: add `dy` to `floor`.
Walking: `walk(phase, amp)` with `phase = distance / walkCycle(amp, scale)`.

## Faces
`<Stick brows={0..1} pout={0..1} />`: eyebrows (0 = flat and stern, 1 = raised) and a nguso / small "o" mouth.
Caps and dark hair hide eyebrows: use a bare-headed look for eyebrow shots. Close-up: `scale={2.2} floor={2110} hideLegs`.

## Sounds
`public/audio/sfx/`: ph-firework, ph-firework-2, ph-torotot, ph-kaldero, ph-coin, ph-pop, ph-boing, ph-wrong,
ph-riser, ph-psst, ph-idle, ph-idle-pipe, ph-rev, ph-ride, ph-ratchet, ph-horn, ph-crickets, ph-sad-trombone, plus the engine's whoosh, card-slam, ding, sparkle, tick, sub-hit, heartbeat, footsteps, phone-buzz, murmur, sirens.
`public/audio/music/`: ph-curious (10.0 s loop = 300 frames), ph-mystery (12.0 s = 360 frames), drone.
New sound: add a function to `scripts/audio/pinoy_sfx.py` and a `save(...)` line, then run it.

## Voices (ElevenLabs premade, usable on this account)
Liam `TX3LPaxmHKxFdv7VOQHJ` (energetic male, the narrator) · Charlie `IKne3meq5aSn9XLyUdCD` (cocky young male character) · Roger `CwhRBWXzGAHq8TQ4Fs17` (laid-back male character) · Jessica `cgSgspJ2msm6clMCkdW9` (playful female) ·
George `JBFqnCBsd6RMkjVDRZzb` (storyteller) · Brian `nPczCjzI2devNBz1zQrb` (deep). Model `eleven_v4`, language `fil`.
These are not native Filipino voices; a Filipino voice from the Voice Library needs a paid plan.
