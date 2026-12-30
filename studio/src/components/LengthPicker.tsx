import { Clock } from "lucide-react";
import { t } from "@/lib/i18n";
import { LENGTHS, lengthLabel, linesFor, makeMinutes } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Video length: short Reels on the first row, long pieces on the second, with what each one costs in time. */
export function LengthPicker({ value, onChange, note }: { value: number; onChange: (v: number) => void; note?: string }) {
  const groups = [
    { title: t("Reel / Short"), items: LENGTHS.filter((s) => s <= 60) },
    { title: t("Mahabang video"), items: LENGTHS.filter((s) => s > 60) },
  ];
  const all = LENGTHS as readonly number[];
  const [a, b] = linesFor(value);
  const move = (d: number, from: HTMLElement) => {
    const next = all[(all.indexOf(value) + d + all.length) % all.length];
    onChange(next);
    from.closest("[role=radiogroup]")?.querySelector<HTMLElement>(`[data-len="${next}"]`)?.focus();
  };
  return (
    <fieldset className="min-w-0">
      <legend className="eyebrow mb-2">{t("Haba")}</legend>
      <div role="radiogroup" aria-label={t("Haba ng video")} className="rounded-xl border border-border bg-card p-3">
        {groups.map((g, gi) => (
          <div key={g.title} className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", gi ? "mt-3 border-t border-border pt-3" : "")}>
            <span className="w-28 shrink-0 text-xs font-semibold text-muted-foreground">{g.title}</span>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => {
                const on = s === value;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={s <= 60 ? t("{s} segundo", { s }) : s % 60 === 0 ? t("{m} minuto", { m: s / 60 }) : s < 120 ? t("1 minuto at {s} segundo", { s: s % 60 }) : t("{m} minuto at {s} segundo", { m: Math.floor(s / 60), s: s % 60 })}
                    data-len={s}
                    tabIndex={on ? 0 : -1}
                    onClick={() => onChange(s)}
                    onKeyDown={(e) => {
                      const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                      if (!d) return;
                      e.preventDefault();
                      move(d, e.currentTarget);
                    }}
                    className={cn(
                      "min-w-[3.25rem] rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-input hover:text-foreground",
                    )}
                  >
                    {lengthLabel(s)}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 flex min-h-4 flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
        <Clock className="size-3.5" aria-hidden />
        <span>{note ?? (value > 120 ? t("{a}-{b} linya. Mga {min} minuto gawin, at mas malakas sa Claude usage at ElevenLabs credits.", { a, b, min: makeMinutes(value) }) : t("{a}-{b} linya. Mga {min} minuto gawin.", { a, b, min: makeMinutes(value) }))}</span>
      </p>
    </fieldset>
  );
}
