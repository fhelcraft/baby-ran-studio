# Picture posts (Studio "Larawan" page, prompt contains STUDIO IMAGES)

Still pictures for the page's feed, drawn by the same engine as the videos: the cast, the fonts, the colours. No AI
image generation and no stock photos. A set is 1 to 8 pictures made in one run; every picture has its own job.

Worked example: `src/promo/Posts2.tsx` (three posts) with its entry file `src/promo/posts-entry.tsx`.

## One picture, one job
Each picture is built to get ONE reaction. Say which in the plan, and make the footer line ask for exactly that:
| Goal | What works | Footer asks for |
|---|---|---|
| Comments | a question with a tiny answer (emoji, one word, a number), a "level" scale, fill in the blank | the tiny answer |
| Tags | "types of people" grids, "that one friend who...", a role everyone knows | tag the person |
| Shares | a relatable truth said well, a small checklist, a seasonal joke people forward | nothing, or "share kung relate" |
| Saves | a useful list (steps, tips, dates), a cheat sheet | "i-save para hindi makalimutan" |
In a set, mix the goals unless the idea asks for one kind. Never two pictures with the same layout in one set.

## Writing
- One idea per picture, readable in two seconds on a phone: a headline of 3-8 words, one supporting line at most,
  list items of 2-4 words. If it needs a paragraph, it is a video, not a picture.
- Timely beats generic: tie it to the date, the season, payday, the weather, a holiday, when that is natural.
- Same language rules as the videos (Tagalog, Taglish or English as the brief says), same tone setting, same
  grammar checks. Mura never aimed at a real person. Beliefs are marked as beliefs ("daw").
- Facts need a source exactly as in a video; most posts are jokes and questions and need none.
- Each picture gets a caption for the post (one or two lines, ends with the same ask as the footer).

## Look
- Sizes: `post` 1080 x 1350 (feed, the default), `square` 1080 x 1080, `story` 1080 x 1920, `cover` 1640 x 624.
- The house look: dark warm background (`#17121b` with the `phWarm` glow) or a night scene; Anton headline in
  white with one line in the brand yellow, ink outline; mono for small text; one accent besides yellow at most.
- The cast carries it. `BIDA` (red bandana) for anything said to the viewer; `lookOf("<ID>")` from
  `src/kit/cast.json` for everyone else, each recognisable by their colour and mark. A picture of only text is a
  last resort. Give each character a prop or pose that tells the joke (empty wallet, phone, kaldero).
- Layout zones for `post`: headline y 80-540, picture y 420-1130, footer band y 1150-1350 holding the ask and the
  small brand wordmark (`BRAND_HEAD` / `BRAND_TAIL` from `src/kit/style.ts`, never a hard-coded page name).
- Nothing covers a face. Text never sits on a figure. Check stamps and long words against the right edge.

## Build
1. `src/posts/<slug>.tsx`: one exported component per picture, plus small local helpers. Reuse kit and set pieces.
2. `src/posts/<slug>.entry.tsx`: `registerRoot` with one `<Still>` per picture. Do NOT touch `src/Root.tsx`.
3. Typecheck, then render each: `npx remotion still src/posts/<slug>.entry.tsx <Id> out/posts/<slug>-<n>.png`.
4. Read every PNG. Fix overlaps, clipped text, arms through text, an empty-looking frame. Render again. A picture
   that fails this look is fixed, not reported.
