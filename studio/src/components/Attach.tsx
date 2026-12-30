import { ImagePlus, X } from "lucide-react";
import { type ClipboardEvent, type DragEvent, useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { t } from "@/lib/i18n";

export const MAX_IMAGES = 6;
export interface Picture { name: string; dataUrl: string }

/** Shrink a picture in the browser (longest side 1600 px, JPEG) so a phone screenshot does not become a 10 MB upload. */
const shrink = (file: File, max = 1600): Promise<Picture> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * k));
      c.height = Math.max(1, Math.round(img.height * k));
      const ctx = c.getContext("2d");
      if (!ctx) return reject(new Error("canvas"));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve({ name: file.name || t("larawan"), dataUrl: c.toDataURL("image/jpeg", 0.88) });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(t("Hindi mabasa ang larawan.")));
    };
    img.src = url;
  });

/** Pictures attached to a text box: add by button, by Ctrl+V, or by dropping files on the box. */
export function usePictures() {
  const [pictures, setPictures] = useState<Picture[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const add = useCallback(async (files: File[]) => {
    const images = files.filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    try {
      const next = await Promise.all(images.map((f) => shrink(f)));
      setPictures((cur) => {
        if (cur.length + next.length > MAX_IMAGES) toast.error(t("Hanggang {n} larawan lang.", { n: MAX_IMAGES }));
        return [...cur, ...next].slice(0, MAX_IMAGES);
      });
    } catch (err) {
      toast.error((err as Error).message);
    }
  }, []);
  const onPaste = (e: ClipboardEvent) => {
    const files = [...e.clipboardData.items].filter((i) => i.kind === "file").map((i) => i.getAsFile()).filter((f): f is File => Boolean(f));
    if (!files.some((f) => f.type.startsWith("image/"))) return; // plain text pastes as usual
    e.preventDefault();
    add(files);
  };
  const onDrop = (e: DragEvent) => {
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    add([...e.dataTransfer.files]);
  };
  return { pictures, input, add, onPaste, onDrop, remove: (i: number) => setPictures((cur) => cur.filter((_, k) => k !== i)), clear: () => setPictures([]), dataUrls: pictures.map((p) => p.dataUrl) };
}

/** The "add picture" button, the hidden file input, and the thumbnails. */
export function PictureTray({ p, hint }: { p: ReturnType<typeof usePictures>; hint: string }) {
  return (
    <div className="mt-2">
      <input ref={p.input} type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => { p.add([...(e.target.files ?? [])]); e.target.value = ""; }} />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button type="button" onClick={() => p.input.current?.click()} disabled={p.pictures.length >= MAX_IMAGES} className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-semibold text-foreground outline-none transition-colors hover:border-input focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">
          <ImagePlus className="size-4 text-primary" aria-hidden /> {t("Maglagay ng larawan")}
        </button>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      {p.pictures.length ? (
        <ul className="mt-3 flex flex-wrap gap-2.5" aria-label={t("Mga nakalakip na larawan")}>
          {p.pictures.map((pic, i) => (
            <li key={`${pic.name}-${i}`} className="relative">
              <img src={pic.dataUrl} alt={t("Larawan {n}: {name}", { n: i + 1, name: pic.name })} className="size-20 rounded-lg border border-border object-cover" />
              <button type="button" onClick={() => p.remove(i)} aria-label={t("Alisin ang larawan {n}", { n: i + 1 })} className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full border border-border bg-background text-foreground outline-none hover:bg-destructive hover:text-white focus-visible:ring-2 focus-visible:ring-ring">
                <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
