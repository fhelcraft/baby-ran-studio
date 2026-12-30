import castJson from "./cast.json";
import type { Look } from "./Stick";

/**
 * Every recurring character, in one place (cast.json). The Studio's "Mga Tauhan" page is generated from the same
 * file, so a character added here shows up there after `node studio/scripts/cast-sheet.mjs`.
 * A character is recognised by body colour + one accessory. Do not give two characters the same pair.
 */
export interface CastMember {
  id: string;
  name: string;
  role: string;
  mark: string; // what makes them recognisable, in a few words
  group: "Bida" | "Pamilya" | "Mga kwento" | "Makasaysayan" | "Pop";
  scale?: number;
  bright?: boolean; // made for the bright cinematic sets (near-white head)
  look: Look;
}
export const CAST = castJson as CastMember[];

const DARK_HEAD = "#ece8d3";
const BRIGHT_HEAD = "#fbf8ee";
/** A character's look. `bright` = on a makasaysayan / pop set (near-white head); default follows the character. */
export const lookOf = (id: string, bright?: boolean): Look => {
  const m = CAST.find((c) => c.id === id);
  if (!m) throw new Error(`No character "${id}" in cast.json`);
  return { ...m.look, skin: (bright ?? m.bright) ? BRIGHT_HEAD : DARK_HEAD };
};

/** The main character and host of the page: red bandana on the forehead. Use him whenever the video talks to the viewer. */
export const BIDA: Look = lookOf("BIDA");
export const BIDA_BRIGHT: Look = lookOf("BIDA", true);
