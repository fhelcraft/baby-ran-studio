import { Check, ImageUp, Loader2, RotateCcw } from "lucide-react";
import { type DragEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Square, at most 512 px, as a PNG data URL: enough for a logo, small enough to send as JSON. */
const squareLogo = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const size = Math.min(512, side);
      const c = document.createElement("canvas");
      c.width = c.height = size;
      c.getContext("2d")?.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/png"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(t("Hindi mabasa ang larawan.")));
    };
    img.src = url;
  });

/** Replay a CSS animation on an element that is outside React (the sidebar is server-rendered). */
const replay = (el: Element | null, name: string) => {
  if (!el) return;
  el.classList.remove(name);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(name);
};

/** Put a newly saved page name in the sidebar at once, last word in the accent colour, with a short swap animation. */
export const showBrand = (name: string) => {
  const el = document.querySelector("[data-studio-brand]");
  if (!el) return;
  const words = name.trim().split(/\s+/);
  const tail = words.length > 1 ? words.pop() ?? "" : "";
  el.textContent = `${words.join(" ")} `;
  const accent = document.createElement("span");
  accent.className = "text-primary";
  accent.textContent = tail;
  el.appendChild(accent);
  replay(el, "brand-swap");
};
const showLogo = (stamp: number) => {
  const el = document.querySelector<HTMLImageElement>("[data-studio-logo]");
  if (!el) return;
  el.src = `/api/logo?v=${stamp}`;
  replay(el, "logo-pop");
};

/** Settings: the Studio's logo. Click, or drop a picture on it. */
export function BrandArt() {
  const [stamp, setStamp] = useState(0); // bumps the image URL so the new picture shows at once
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const preview = useRef<HTMLImageElement>(null);
  const run = async (fn: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    try {
      await fn();
      const now = Date.now();
      setStamp(now);
      showLogo(now);
      replay(preview.current, "logo-pop");
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch (err) {
      toast.error((err as Error).message);
    }
    setBusy(false);
  };
  const upload = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return void toast.error(t("Larawan lang (PNG, JPG o WebP)."));
    run(async () => { await api("/api/logo", { method: "PUT", body: { dataUrl: await squareLogo(file) } }); });
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    upload(e.dataTransfer.files?.[0]);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={cn("rounded-xl border bg-card p-5 transition-colors duration-200", over ? "border-primary bg-primary/[0.06]" : "border-border")}
    >
      <p className="eyebrow">{t("Logo ng Studio")}</p>
      <div className="mt-4 flex items-center gap-5">
        <span className="relative shrink-0">
          <img ref={preview} src={`/api/logo?v=${stamp}`} alt={t("Kasalukuyang logo")} width={88} height={88} className={cn("size-[88px] rounded-full border border-border object-cover transition-opacity duration-200", busy ? "opacity-40" : "")} />
          {busy ? <Loader2 className="absolute inset-0 m-auto size-6 animate-spin text-primary" aria-hidden /> : null}
          {done ? <span className="saved-pop absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full bg-success text-background"><Check className="size-4" aria-hidden /></span> : null}
        </span>
        <div className="flex flex-wrap gap-2">
          <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
          <Button type="button" variant="outline" onClick={() => input.current?.click()} disabled={busy} className="h-10 border-border bg-background font-semibold">
            <ImageUp className="size-4" aria-hidden /> {t("Palitan")}
          </Button>
          <Button type="button" variant="ghost" onClick={() => run(async () => { await api("/api/logo", { method: "DELETE" }); })} disabled={busy} className="h-10 font-semibold text-muted-foreground">
            <RotateCcw className="size-4" aria-hidden /> {t("Ibalik")}
          </Button>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground" aria-live="polite">{done ? t("Napalitan na ang logo.") : t("I-click ang Palitan, o i-drag ang larawan dito. Kukunin ang gitnang parisukat. Lumalabas ito sa gilid ng Studio at sa tab ng browser.")}</p>
    </div>
  );
}
