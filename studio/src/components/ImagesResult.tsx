import { Download, FolderOpen, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { t } from "@/lib/i18n";
import { GOALS, type Job, type PictureSet, SIZES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CopyField } from "./CopyField";

/** How many columns the gallery gets: wide covers need room, tall stories can sit four across. */
const COLUMNS: Record<string, string> = {
  post: "sm:grid-cols-2 lg:grid-cols-3",
  square: "sm:grid-cols-2 lg:grid-cols-3",
  story: "grid-cols-2 sm:grid-cols-3",
  cover: "lg:grid-cols-2",
};

/**
 * The finished pictures of a set: each one opens full size in a new tab, and has its own Download and its own
 * caption (with hashtags) ready to copy. `stamp` changes after an edit so the browser fetches the new render.
 */
export function ImagesResult({ job, set, stamp }: { job: Job; set: PictureSet; stamp: string }) {
  const size = SIZES.find((s) => s.id === job.input.size) ?? SIZES[0];
  const total = set.pictures.length;
  return (
    <div>
      <ul className={cn("grid gap-x-5 gap-y-8", COLUMNS[size.id])}>
        {set.pictures.map((p, i) => {
          const n = i + 1;
          const src = `/api/pictures/${job.id}?n=${n}${stamp ? `&${stamp}` : ""}`;
          const goal = GOALS.find((g) => g.id === p.goal);
          const caption = [p.caption, p.hashtags.join(" ")].filter(Boolean).join("\n\n");
          return (
            <li key={p.file} className="flex min-w-0 flex-col">
              <a href={src} target="_blank" rel="noreferrer" aria-label={t("Buksan ang larawan {n} nang buo sa bagong tab", { n })} className="group block overflow-hidden rounded-xl border border-border bg-black outline-none transition-colors hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring">
                <img src={src} alt={p.headline || t("Larawan {n}", { n })} loading={i < 3 ? "eager" : "lazy"} width={size.w} height={size.h} style={{ aspectRatio: `${size.w} / ${size.h}` }} className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
              </a>
              <div className="mt-3 flex min-h-8 items-center gap-2">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">{n}/{total}</span>
                {goal ? <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">{t(goal.label)}</span> : null}
                <a href={`${src}&download=1`} aria-label={t("I-download ang larawan {n}", { n })} className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-semibold outline-none transition-colors hover:border-input hover:bg-raise focus-visible:ring-2 focus-visible:ring-ring">
                  <Download className="size-3.5 text-primary" aria-hidden /> {t("Download")}
                </a>
              </div>
              {p.headline ? <p className="mt-2 text-balance text-[15px] font-bold leading-snug">{p.headline}</p> : null}
              {caption ? <CopyField label={t("Caption {n}", { n })} text={caption} className="mt-3" /> : null}
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-5">
        <p className="mr-auto text-xs leading-relaxed text-muted-foreground">{t("I-click ang larawan para makita nang buo. Tingnan muna ang bawat isa bago i-post.")}</p>
        <Button variant="outline" className="h-10 border-border bg-card font-semibold" onClick={() => api(`/api/jobs/${job.id}/open`, { method: "POST" }).catch((e) => toast.error((e as Error).message))}>
          <FolderOpen className="size-4" aria-hidden /> {t("Open folder")}
        </Button>
        <Button variant="ghost" asChild className="h-10 font-semibold text-muted-foreground"><a href="/larawan"><Plus className="size-4" aria-hidden /> {t("Gumawa ng bago")}</a></Button>
      </div>
    </div>
  );
}
