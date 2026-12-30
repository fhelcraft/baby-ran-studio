import type { Look } from "./Stick";
import { C } from "./style";

/** Recurring cast for the Tagalog trivia shorts. Identity = body colour + one accessory (STYLE.md). */
/** The old host (red arm band). Kept so earlier episodes render as they were; new videos use BIDA from ./Cast. */
export const KUYA: Look = { body: C.skin, band: true };
export { BIDA } from "./Cast";
export const LOLA: Look = { body: C.momPurple, bun: true, hair: "#b9b6ae", glasses: true };
export const TATAY: Look = { body: "#8fa9c2", flatCap: "#6b5a44" };
export const ATE: Look = { body: "#c9566b", bun: true };
export const BUNSO: Look = { body: "#3f7a4a", shortHair: "#2a1c14" }; // the kid: draw at scale 0.7
export const PROF: Look = { body: "#e4e9ec", glasses: true, tie: "#28518b" }; // scientist / expert
export const TINDERA: Look = { body: "#e2a748", shortHair: "#2a1c14" };
export const FOREIGNER: Look = { body: "#e07b39", shortHair: "#e9cf6a" }; // the confused tourist
