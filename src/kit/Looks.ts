import { BIDA_BRIGHT } from "./Cast";
import type { Look } from "./Stick";

/**
 * The three visual styles ("estilo") a video can be made in, and a ready cast for the two cinematic ones.
 *   dark         the original: night scenes, muted palette, flat camera (src/sets/Pinoy.tsx and friends)
 *   makasaysayan colourful period settings by day, white round heads, 2.5D camera (src/sets/Cinematic.tsx)
 *   pop          bright, saturated, modern, 2.5D camera (src/sets/Cinematic.tsx)
 * The cinematic styles are built with <Cine> + <Layer> from src/kit/Cine.tsx instead of <Svg> + <Cam>.
 */
export type Estilo = "dark" | "makasaysayan" | "pop";

/** Head colour for the cinematic styles: near-white, so faces read against colourful backgrounds. */
export const PUTI = "#fbf8ee";

/** Period cast. Identity = body colour + one accessory, as in the dark style. */
export const MAKA = {
  BIDA: BIDA_BRIGHT, // the host can step into the past to explain
  BINATA: { body: "#f3e6c4", skin: PUTI, salakot: "#c9a66a" } as Look, // farmer / common man
  DALAGA: { body: "#c9566b", skin: PUTI, bun: true, hair: "#2a1c14" } as Look,
  PRAYLE: { body: "#5a4636", skin: PUTI, hood: "#4a382a" } as Look,
  GUWARDIA: { body: "#2f4f7f", skin: PUTI, cap: "#1f3355" } as Look,
  ILUSTRADO: { body: "#2a2a33", skin: PUTI, tie: "#b3352b", glasses: true } as Look,
  LOLA: { body: "#7a5a8f", skin: PUTI, bun: true, hair: "#c9c4b4" } as Look,
  BATA: { body: "#5f9550", skin: PUTI, shortHair: "#2a1c14" } as Look, // draw at scale 0.7
};

/** Modern cast in saturated colours. */
export const POP = {
  BIDA: BIDA_BRIGHT, // the main character: red bandana on the forehead
  TROPA: { body: "#27c9b8", skin: PUTI, flatCap: "#1f7f76" } as Look,
  ATE: { body: "#9b5de5", skin: PUTI, bun: true, hair: "#2a1c14" } as Look,
  KUYA: { body: "#ff9f1c", skin: PUTI, glasses: true } as Look,
  NANAY: { body: "#ff8ad0", skin: PUTI, bun: true, hair: "#5a3a26" } as Look,
  BUNSO: { body: "#ffd23f", skin: PUTI, shortHair: "#5a3a26" } as Look, // draw at scale 0.7
};
