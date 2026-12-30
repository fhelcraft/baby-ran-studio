# Visual styles (estilo)

Three styles, all drawn in code. The brief names one; with no style named, use `dark`.

| Style | Look | Built with |
| --- | --- | --- |
| `dark` | The original. Night, muted palette, cream heads, flat camera with slow push-ins | `<Svg>` + `<Cam>`, sets in `src/sets/Pinoy.tsx`, `Tambayan.tsx`, `Kasaysayan*.tsx` and the others |
| `makasaysayan` | Colourful period settings by day, near-white round heads, bold ink, real depth | `<Cine>` + `<Layer>`, `PlazaLuma` / `Baryo` in `src/sets/Cinematic.tsx`, `MAKA` cast in `src/kit/Looks.ts` |
| `pop` | Bright, saturated, modern, halftone and sunburst, snap-zooms | `<Cine>` + `<Layer>`, `PopKalye` / `PopKwarto` in `src/sets/Cinematic.tsx`, `POP` cast in `src/kit/Looks.ts` |

Worked example for both cinematic styles: `src/promo/Looks.tsx` (composition `LooksDemo`, four shots, four camera moves).
Captions, `HookTitle`, `NumberBadge`, `Stamp`, `PaperTag`, `CommentCard`, the voice script, sound and music are the
same in every style. Only the scene inside each shot changes.

## The 2.5D camera (`src/kit/Cine.tsx`)
A scene is a stack of depth layers under one camera. Far layers move and zoom less than near ones, so a plain pan
or push reads as depth.

```tsx
<Cine cam={move.push(dur, [520, 1180], 1, 1.28)} shake={3}>
  <StickDefs />
  <PlazaLuma front={/* optional extra foreground */}>
    <Shadow x={330} floor={FLOOR} />
    <Stick x={330} floor={FLOOR} look={MAKA.ILUSTRADO} pose={STAND} />
  </PlazaLuma>
  <Grade tint="#ffb45a" strength={0.12} />
</Cine>
```

- `depth`: 0 = never moves (sky), about 0.3 = far buildings, 0.6 = near buildings, 1 = the subject plane where
  characters stand on `FLOOR` (1660), above 1 = foreground (give it `blur` and `dim`).
- Camera moves in `move`: `push` (default for dialogue), `pull` (reveal), `track` (walking shots; the most
  "3D"-looking), `crane` (establishing), `snap(dur, atFrame, [x, y], zoom)` (the punchline: time `atFrame` with
  `word()`). Or pass your own keyframes `[[frame, { x, y, z }], ...]`.
- Always add a `Shadow` under each standing character and finish the shot with a `Grade`.
- `LightRays`, `Dust` and `Clouds` are free production value: one of them in most outdoor shots.
- A set's far layers are drawn wider than the frame (x from -500 to 1580). Keep the camera's x within about
  250-830 and zoom at or below 1.8, or the edges show.

## Rules for the cinematic styles
- A different camera move on every shot; never two pushes in a row. One `snap` per video, on the punchline.
- Keep characters and anything the line is about on the subject plane, inside x 150-930 after the camera move
  (the camera crops: check the still at the END of the move, not only the start).
- Captions still sit at 74% of the frame. Faces and key props stay above y 1380 on screen.
- Bright backgrounds need the near-white heads (`skin: PUTI`) and a strong body colour: use the `MAKA` / `POP` casts
  or new looks made the same way. Do not reuse the dark-style cast here; cream heads look dirty on bright sets.
- Titles and stamps go over sky, not over busy buildings. If a title lands on detail, move the camera's start.
- Insert shots (a document, a list, a close-up object) can stay flat: a plain bright or period-coloured
  background is fine and gives the eye a rest between moving shots.

## Adding a set
New places go in `src/sets/Cinematic.tsx`, following `PlazaLuma`: a component taking `children` and `front`,
returning `<Layer>`s from far to near: sky (0.03), clouds (0.08), far land (0.15), far buildings (0.35), near
buildings (0.6), the ground plus `{children}` (1), blurred foreground plus `{front}` (1.55). Use the style's
palette object (`M` or `P`) and the shared ink outline. Render a still at the start and end of a pan to check
that no layer runs out.

## Makasaysayan notes
- Period facts still need sources. The look is cartoon; the dates, names and events are real or they are cut.
- Costume = body colour + one accessory: `salakot`, `cap`, `hood`, `tie`, `bun`, `glasses`.
- Sets so far: `PlazaLuma` (Spanish-era plaza, church, bahay na bato) and `Baryo` (volcano, rice terraces, bahay
  kubo). The older dark `Kasaysayan` sets are not layered; do not mix them into a makasaysayan video.

## Pop notes
- Best for funny meme trivia, tambay kwento and anything with a punchline.
- Colour is the style: give each character a different saturated body colour, and let a `Stamp` or `HookTitle` land
  with the `snap` zoom.
- Sets so far: `PopKalye` (street with shops) and `PopKwarto` (room; pass `wall` for another colour).
