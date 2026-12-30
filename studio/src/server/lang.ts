import { tr } from "../lib/i18n";
import { readSettings } from "./store";

/**
 * Server-side translate: a Tagalog source string in the Studio's saved interface language (Settings > Wika ng Studio).
 * Used for API errors and for the activity / error lines the runner writes to disk, which stay in the language
 * that was chosen when they were written.
 */
export const st = (s: string, vars?: Record<string, string | number>): string => tr(readSettings().uiLang, s, vars);
