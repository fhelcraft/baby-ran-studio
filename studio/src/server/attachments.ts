import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { jobFile } from "./store";

/** Pictures the user attached to an idea or an edit request. They arrive as data URLs inside the JSON body. */
export const MAX_IMAGES = 6;
const MAX_BYTES = 8 * 1024 * 1024;
const KINDS: Record<string, { ext: string; magic: number[] }> = {
  png: { ext: "png", magic: [0x89, 0x50, 0x4e, 0x47] },
  jpeg: { ext: "jpg", magic: [0xff, 0xd8, 0xff] },
  webp: { ext: "webp", magic: [0x52, 0x49, 0x46, 0x46] },
};

/** Decode one data URL. Returns null unless it really is a PNG, JPEG or WebP of a sane size. */
export const decodeImage = (value: unknown): { bytes: Buffer; ext: string } | null => {
  if (typeof value !== "string") return null;
  const m = value.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!m) return null;
  const bytes = Buffer.from(m[2], "base64");
  const kind = KINDS[m[1]];
  if (!bytes.length || bytes.length > MAX_BYTES || !kind.magic.every((b, i) => bytes[i] === b)) return null;
  return { bytes, ext: kind.ext };
};

/** Save the valid pictures under the job's folder and return their absolute paths. Invalid entries are skipped. */
export const saveImages = (jobId: string, prefix: string, list: unknown): string[] => {
  if (!Array.isArray(list)) return [];
  const out: string[] = [];
  for (const item of list.slice(0, MAX_IMAGES)) {
    const img = decodeImage(item);
    if (!img) continue;
    const file = jobFile(jobId, path.join("attachments", `${prefix}-${out.length + 1}.${img.ext}`));
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, img.bytes);
    out.push(file);
  }
  return out;
};
