import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** A block of text with one Copy button. Shows a tick for a moment after copying. */
export function CopyField({ label, text, mono, className }: { label: string; text: string; mono?: boolean; className?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      toast.error(t("Hindi na-copy. I-select at i-copy na lang nang mano-mano."));
    }
  };
  return (
    <div className={cn("rounded-xl border border-border bg-card", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <span className="eyebrow">{label}</span>
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring" aria-label={t("I-copy ang {label}", { label })}>
          {done ? <Check className="size-3.5 text-success" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          <span aria-live="polite">{done ? t("Na-copy") : t("Copy")}</span>
        </button>
      </div>
      <p className={cn("whitespace-pre-wrap break-words px-4 py-3 text-[15px] leading-relaxed", mono && "font-mono text-[13px]")}>{text}</p>
    </div>
  );
}
