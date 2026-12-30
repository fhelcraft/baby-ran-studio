import { Gauge } from "lucide-react";
import { t } from "@/lib/i18n";
import { isImages, type Job } from "@/lib/types";

const compact = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(n >= 1e5 ? 0 : 1)}K` : String(n));
/** Plan limit used by THIS video alone: the level when it finished minus the level when it started, in percent. */
const share = (end?: number, start?: number) => (end == null || start == null ? null : Math.max(0, Math.round((end - start) * 1000) / 10));

function Bar({ label, value, images }: { label: string; value: number; images: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-semibold">{label}</span>
        <span className="font-bold tabular-nums">{value}%</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={images ? t("{label}: {value}% ang nagamit ng set na ito", { label, value }) : t("{label}: {value}% ang nagamit ng video na ito", { label, value })}>
        <div className="bar-grow h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(value, value > 0 ? 1.5 : 0))}%` }} />
      </div>
    </div>
  );
}

/** What making this one video (or picture set) used: its own tokens, and its own share of the Claude plan's limits. Nothing overall. */
export function UsageCard({ job }: { job: Job }) {
  const images = isImages(job);
  const tok = job.tokens;
  const total = tok ? tok.input + tok.output + tok.cacheRead + tok.cacheWrite : 0;
  const five = share(job.planUsage?.fiveHour, job.planUsageStart?.fiveHour);
  const week = share(job.planUsage?.sevenDay, job.planUsageStart?.sevenDay);
  if (!total && five == null && week == null && job.costUsd == null) return null;
  return (
    <section className="rounded-xl border border-border bg-card p-4" aria-labelledby="usage-title">
      <h2 id="usage-title" className="eyebrow flex items-center gap-2"><Gauge className="size-3.5" aria-hidden /> {images ? t("Nagamit ng set na ito") : t("Nagamit ng video na ito")}</h2>
      {total ? (
        <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <p className="text-2xl font-bold tabular-nums">{compact(total)} <span className="text-sm font-semibold text-muted-foreground">{t("tokens")}</span></p>
          <p className="text-xs tabular-nums text-muted-foreground">{t("{out} sinulat · {in} binasa · {cache} mula sa cache", { out: compact(tok!.output), in: compact(tok!.input + tok!.cacheWrite), cache: compact(tok!.cacheRead) })}</p>
        </div>
      ) : (
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{images ? t("Walang naitalang bilang ng tokens para sa set na ito.") : t("Walang naitalang bilang ng tokens para sa video na ito.")}</p>
      )}
      {five != null || week != null ? (
        <div className="mt-4 space-y-3">
          {five != null ? <Bar label={t("Bahagi ng 5-oras na limit")} value={five} images={images} /> : null}
          {week != null ? <Bar label={t("Bahagi ng lingguhang limit")} value={week} images={images} /> : null}
        </div>
      ) : (
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{images ? t("Hindi nasukat ang porsiyento ng plan para sa set na ito.") : t("Hindi nasukat ang porsiyento ng plan para sa video na ito, dahil ginawa ito bago idinagdag ang sukat. Lalabas ito sa mga susunod na video.")}</p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {job.costUsd != null ? `${t("Katumbas ng mga ${cost} kung sa API binayaran; sa plan, bawas lang ito sa limit, walang dagdag na singil.", { cost: job.costUsd.toFixed(2) })} ` : ""}
        {images ? t("Para sa set na ito lang ang mga bilang, kasama ang mga edit nito.") : t("Para sa video na ito lang ang mga bilang, kasama ang mga edit nito.")}
      </p>
    </section>
  );
}
