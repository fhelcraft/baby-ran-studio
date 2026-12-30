import type { ReactNode } from "react";

/**
 * A labelled group of mutually exclusive options where each option draws itself (a card, a number chip).
 * Keyboard as in Choice: Tab lands on the chosen one, arrows move and choose, Home / End jump to the ends.
 * `label` arrives already translated.
 */
export function RadioCards<V extends string | number, T extends { id: V }>({ label, value, onChange, options, className, itemClass, itemLabel, children }: {
  label: string;
  value: V;
  onChange: (id: V) => void;
  options: readonly T[];
  /** Layout of the group (grid or flex). */
  className?: string;
  itemClass: (on: boolean) => string;
  /** Spoken name of an option, when what it draws is not enough (a bare number). */
  itemLabel?: (option: T) => string;
  children: (option: T, on: boolean) => ReactNode;
}) {
  const at = options.findIndex((o) => o.id === value);
  return (
    <fieldset className="min-w-0">
      <legend className="eyebrow mb-3">{label}</legend>
      <div role="radiogroup" aria-label={label} className={className}>
        {options.map((o, i) => {
          const on = o.id === value;
          return (
            <button
              key={String(o.id)}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={itemLabel?.(o)}
              // Nothing chosen yet: the first option takes the Tab stop.
              tabIndex={on || (at < 0 && i === 0) ? 0 : -1}
              onClick={() => onChange(o.id)}
              onKeyDown={(e) => {
                const last = options.length - 1;
                const from = at < 0 ? i : at;
                const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (from + 1) % options.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (from + last) % options.length : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
                if (to < 0) return;
                e.preventDefault();
                onChange(options[to].id);
                (e.currentTarget.parentElement?.children[to] as HTMLElement | undefined)?.focus();
              }}
              className={itemClass(on)}
            >
              {children(o, on)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
