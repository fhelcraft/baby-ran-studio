import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api, showLabel } from "@/lib/api";
import { setUiLang, t, type UiLang } from "@/lib/i18n";
import { IMAGE_STAGE_LABEL, isImages, type Job, STAGE_LABEL } from "@/lib/types";

/** Sidebar card: shows the video or picture set being made right now, if any, and links to it. */
export default function ActiveJob({ lang }: { lang: UiLang }) {
  setUiLang(lang);
  const [job, setJob] = useState<Job | null>(null);
  useEffect(() => {
    let stop = false;
    const tick = async () => {
      try {
        const data = await api<{ jobs: Job[]; active: string | null }>("/api/jobs");
        if (!stop) setJob(data.jobs.find((j) => j.id === data.active) ?? null);
      } catch {
        /* the server may be restarting; try again on the next tick */
      }
    };
    tick();
    const timer = setInterval(tick, 4000);
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, []);
  if (!job) return <p className="eyebrow leading-relaxed">{t("Walang ginagawang video ngayon.")}</p>;
  return (
    <a href={`/jobs/${job.id}`} className="block rounded-xl border border-primary/40 bg-primary/5 p-3 outline-none transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring">
      <span className="eyebrow flex items-center gap-2 text-primary">
        <Loader2 className="size-3 animate-spin" aria-hidden /> {t("Ginagawa ngayon")}
      </span>
      <span className="mt-1.5 block truncate text-sm font-semibold">{showLabel(job.label)}</span>
      <span className="mt-0.5 block text-xs text-muted-foreground">{job.stage ? t((isImages(job) ? (IMAGE_STAGE_LABEL as Record<string, string>)[job.stage] : undefined) ?? STAGE_LABEL[job.stage]) : t("Nagsisimula")}</span>
    </a>
  );
}
