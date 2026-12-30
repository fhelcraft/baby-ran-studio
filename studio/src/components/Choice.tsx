import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * A labelled group of mutually exclusive options, drawn as a segmented control. Keyboard: Tab in, arrows move.
 * `label` and `hint` arrive already translated; each option's own label and hint are translation keys, translated here.
 */
export function Choice<T extends string | number>({ label, hint, value, onChange, options }: {
  label: string;
  hint?: string;
  value: T;
  onChange: (v: T) => void;
  options: readonly { id: T; label: string; hint?: string }[];
}) {
  const current = options.find((o) => o.id === value);
  return (
    <fieldset className="min-w-0">
      <legend className="eyebrow mb-2">{label}</legend>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={String(o.id)}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(o.id)}
              onKeyDown={(e) => {
                const i = options.findIndex((x) => x.id === value);
                const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const next = options[(i + d + options.length) % options.length];
                onChange(next.id);
                (e.currentTarget.parentElement?.children[(i + d + options.length) % options.length] as HTMLElement | undefined)?.focus();
              }}
              className={cn(
                "rounded-lg border px-3.5 py-2 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-input hover:text-foreground",
              )}
            >
              {t(o.label)}
            </button>
          );
        })}
      </div>
      <p className="mt-2 min-h-4 text-xs text-muted-foreground">{current?.hint ? t(current.hint) : (hint ?? "")}</p>
    </fieldset>
  );
}
