#!/usr/bin/env node
/**
 * Checks that every interface string has an English translation in src/lib/i18n.ts. Run from studio/:
 *   node scripts/i18n-check.mjs
 * It collects the Tagalog keys from string literals passed to t(), tk(), tSplit(), tr(lang, ...), st() and fail(),
 * plus the label / hint / stage texts in src/lib/types.ts, and prints each key that EN does not have.
 * It also checks that a translation keeps the same {placeholders} as its key. Exit code 1 when something is wrong.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const studio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(studio, "src");
const STR = String.raw`"(?:[^"\\\n]|\\.)*"`;
const rel = (file) => path.relative(studio, file).replaceAll("\\", "/");
const lineOf = (text, index) => text.slice(0, index).split("\n").length;

// The EN dictionary: one "key": "value", per line.
const i18nFile = path.join(src, "lib", "i18n.ts");
const i18n = readFileSync(i18nFile, "utf8");
const block = i18n.match(/const EN: Record<string, string> = \{([\s\S]*?)\n\};/);
if (!block) {
  console.error("Could not find the EN dictionary in src/lib/i18n.ts");
  process.exit(1);
}
const en = new Map();
const duplicates = [];
for (const m of block[1].matchAll(new RegExp(String.raw`^\s*(${STR})\s*:\s*(${STR}),?\s*$`, "gm"))) {
  const key = JSON.parse(m[1]);
  if (en.has(key)) duplicates.push(key);
  en.set(key, JSON.parse(m[2]));
}

// Keys used in the code.
const used = new Map(); // key -> "file:line" of its first use
const add = (key, where) => {
  if (!used.has(key)) used.set(key, where);
};
const files = readdirSync(src, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && /\.(ts|tsx|astro)$/.test(d.name))
  .map((d) => path.join(d.parentPath ?? d.path, d.name))
  .filter((f) => f !== i18nFile);
const CALLS = [new RegExp(String.raw`\b(?:t|tk|tSplit|st|fail)\(\s*(${STR})`, "g"), new RegExp(String.raw`\btr\(\s*[^,()"]+,\s*(${STR})`, "g")];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const re of CALLS) for (const m of text.matchAll(re)) add(JSON.parse(m[1]), `${rel(file)}:${lineOf(text, m.index)}`);
}
// types.ts keeps its option texts in Tagalog as keys; they are translated where they are shown, with t(option.label).
const typesFile = path.join(src, "lib", "types.ts");
const types = readFileSync(typesFile, "utf8");
for (const m of types.matchAll(new RegExp(String.raw`\b(?:label|hint):\s*(${STR})`, "g"))) add(JSON.parse(m[1]), `${rel(typesFile)}:${lineOf(types, m.index)}`);
for (const name of ["STAGE_LABEL", "STAGE_HINT", "IMAGE_STAGE_LABEL", "IMAGE_STAGE_HINT"]) {
  const b = types.match(new RegExp(String.raw`export const ${name}\b[^=]*=\s*\{([\s\S]*?)\n\};`));
  if (!b) {
    console.error(`Could not find ${name} in src/lib/types.ts`);
    process.exit(1);
  }
  for (const m of b[1].matchAll(new RegExp(String.raw`\w+:\s*(${STR})`, "g"))) add(JSON.parse(m[1]), `${rel(typesFile)}:${lineOf(types, b.index + m.index)}`);
}

const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
const missing = [...used].filter(([key]) => !en.has(key));
const mismatched = [...en].filter(([key, value]) => placeholders(key) !== placeholders(value));
const unused = [...en.keys()].filter((key) => !used.has(key));

console.log(`${used.size} keys used in ${files.length} files, ${en.size} entries in EN.`);
for (const [key, where] of missing) console.log(`MISSING  ${where}  ${JSON.stringify(key)}`);
for (const [key, value] of mismatched) console.log(`PLACEHOLDERS DIFFER  ${JSON.stringify(key)} -> ${JSON.stringify(value)}`);
for (const key of duplicates) console.log(`DUPLICATE KEY  ${JSON.stringify(key)}`);
for (const key of unused) console.log(`unused (not an error)  ${JSON.stringify(key)}`);
console.log(`${missing.length} missing, ${mismatched.length} with different placeholders, ${duplicates.length} duplicate, ${unused.length} unused.`);
process.exit(missing.length || mismatched.length || duplicates.length ? 1 : 0);
