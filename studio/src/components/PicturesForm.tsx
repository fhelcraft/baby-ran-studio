import { ArrowRight, AtSign, Bookmark, Check, Clock, Loader2, MessageCircle, Share2, Shuffle } from "lucide-react";
import { type ComponentType, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { setUiLang, t, type UiLang } from "@/lib/i18n";
import { GOALS, LANGS, MAX_PICTURES, picturesMinutes, type Settings, SIZES, TONES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PictureTray, usePictures } from "./Attach";
import { Choice } from "./Choice";
import { RadioCards } from "./RadioCards";

const GOAL_ICON: Record<string, ComponentType<{ className?: string }>> = { mix: Shuffle, comments: MessageCircle, tags: AtSign, shares: Share2, saves: Bookmark };
const COUNTS = Array.from({ length: MAX_PICTURES }, (_, i) => ({ id: i + 1 }));
/**
 * Idea starters. The text goes into the idea box and is SENT to the AI as the idea, so it is never translated
 * (like PAIRS in CreateForm). A starter that names a number also sets the count.
 */
const STARTERS: { text: string; count?: number }[] = [
  { text: "5 relatable na post tungkol sa sweldo at petsa de peligro", count: 5 },
  { text: "Mga uri ng tao sa GC ng tropa" },
  { text: "Tanong na emoji lang ang sagot, tungkol sa ulan at baha" },
  { text: "I-tag ang tropa: mga ugali sa inuman" },
  { text: "Mga linya ni Nanay na alam ng lahat ng Pinoy" },
  { text: "Tipid tips bago sumapit ang sweldo, pang-save" },
];

export default function PicturesForm({ lang: uiLang, settings, busy }: { lang: UiLang; settings: Settings; busy: string | null }) {
  setUiLang(uiLang);
  const [idea, setIdea] = useState("");
  const [count, setCount] = useState(3);
  const [size, setSize] = useState<string>(SIZES[0].id);
  const [goal, setGoal] = useState<string>(GOALS[0].id);
  const [lang, setLang] = useState(settings.lang ?? "taglish");
  const [tone, setTone] = useState(settings.tone);
  const pics = usePictures();
  const [sending, setSending] = useState(false);
  const [activeId, setActiveId] = useState(busy);
  const [a, b] = picturesMinutes(count);

  const submit = async () => {
    if (sending || activeId) return;
    setSending(true);
    if (typeof Notification !== "undefined" && Notification.permission === "default") Notification.requestPermission().catch(() => {});
    try {
      const { id } = await api<{ id: string }>("/api/images", { method: "POST", body: { idea, count, size, goal, lang, tone, images: pics.dataUrls } });
      window.location.href = `/jobs/${id}`;
    } catch (err) {
      toast.error((err as Error).message);
      setSending(false);
      api<{ active: string | null }>("/api/jobs").then((d) => setActiveId(d.active)).catch(() => {});
    }
  };

  return (
    <form
      className="mx-auto max-w-4xl"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p className="eyebrow">{t("Mga larawan para sa page")}</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">
        {t("ANONG POST")} <span className="text-primary">{t("NGAYON?")}</span>
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{t("Isulat ang idea, piliin kung ilan, i-click ang Gawin. Si Claude na ang bahala sa banat, drawing at pag-check ng bawat larawan, kasama ang caption na handa nang i-copy.")}</p>

      {activeId ? (
        <a href={`/jobs/${activeId}`} className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 text-sm outline-none hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex items-center gap-2.5 font-semibold">
            <Loader2 className="size-4 animate-spin text-primary" aria-hidden /> {t("May ginagawa pa. Isa-isa lang muna.")}
          </span>
          <span className="flex items-center gap-1 text-primary">{t("Tingnan")} <ArrowRight className="size-4" aria-hidden /></span>
        </a>
      ) : null}

      <div className="mt-10">
        <label htmlFor="pics-idea" className="eyebrow mb-2 block">{t("Tungkol saan ang mga post? (optional)")}</label>
        <Textarea id="pics-idea" value={idea} onChange={(e) => setIdea(e.target.value)} rows={3} placeholder={t("Hal. Mga uri ng pasahero sa jeep. Kapag blangko, si Claude ang pipili ng napapanahong tema.")} onPaste={pics.onPaste} onDrop={pics.onDrop} className="max-h-[60vh] resize-y overflow-y-auto border-border bg-card text-[15px] placeholder:text-muted-foreground/60" />
        <PictureTray p={pics} hint={t("O i-paste (Ctrl+V) o i-drag dito. Titingnan ito ng AI bilang reference: screenshot, produkto, lugar, itsura.")} />
        <p className="eyebrow mb-2 mt-5">{t("O magsimula sa isa sa mga ito")}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {STARTERS.map((s) => {
            const on = idea.trim() === s.text;
            return (
              <button
                key={s.text}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setIdea(on ? "" : s.text);
                  if (!on && s.count) setCount(s.count);
                }}
                className={cn("rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-input hover:bg-raise")}
              >
                {s.text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <RadioCards
          label={t("Ilang larawan")}
          value={count}
          onChange={setCount}
          options={COUNTS}
          className="grid grid-cols-4 gap-1.5 rounded-xl border border-border bg-card p-3 sm:flex"
          itemLabel={(o) => t("{n} larawan", { n: o.id })}
          itemClass={(on) => cn("grid h-11 place-items-center rounded-lg border text-base font-bold tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:w-16", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-input hover:text-foreground")}
        >
          {(o) => o.id}
        </RadioCards>
        <p className="mt-2 flex min-h-4 items-start gap-1.5 text-xs text-muted-foreground">
          <Clock className="mt-px size-3.5 shrink-0" aria-hidden />
          <span>{count === 1 ? t("Isang larawan. Tantiya: {a}-{b} minuto.", { a, b }) : t("{n} larawan sa isang takbo, iba-iba ang layout. Tantiya: {a}-{b} minuto.", { n: count, a, b })}</span>
        </p>
      </div>

      <div className="mt-8">
        <RadioCards
          label={t("Sukat")}
          value={size}
          onChange={setSize}
          options={SIZES}
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          itemClass={(on) => cn("group relative flex flex-col rounded-xl border p-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/[0.07]" : "border-border bg-card hover:border-input hover:bg-raise")}
        >
          {(s, on) => (
            <>
              {/* The shape itself, to scale: 1920 px is the full height of the box. */}
              <span aria-hidden className="flex h-16 items-end">
                <span className={cn("block rounded-[3px] border-2 transition-colors", on ? "border-primary bg-primary/25" : "border-input bg-secondary group-hover:border-muted-foreground")} style={{ width: `${(s.w / 1920) * 4}rem`, height: `${(s.h / 1920) * 4}rem` }} />
              </span>
              <span className="mt-3 block text-[15px] font-bold leading-tight">{t(s.label)}</span>
              <span className="mt-1 block font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">{s.w} × {s.h}</span>
              <span className="mt-1.5 block text-[12px] leading-snug text-muted-foreground">{t(s.hint)}</span>
              {on ? <Check className="absolute right-3 top-3 size-4 text-primary" aria-hidden /> : null}
            </>
          )}
        </RadioCards>
      </div>

      <div className="mt-8">
        <RadioCards
          label={t("Pakay ng post")}
          value={goal}
          onChange={setGoal}
          options={GOALS}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
          itemClass={(on) => cn("group relative flex items-start gap-3 rounded-xl border p-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/[0.07]" : "border-border bg-card hover:border-input hover:bg-raise")}
        >
          {(g, on) => {
            const Icon = GOAL_ICON[g.id];
            return (
              <>
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg border transition-colors", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-muted-foreground group-hover:text-foreground")}>
                  <Icon className="size-[18px]" />
                </span>
                <span className="min-w-0 pr-5">
                  <span className="block text-[15px] font-bold leading-tight">{t(g.label)}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{t(g.hint)}</span>
                </span>
                {on ? <Check className="absolute right-3 top-3 size-4 text-primary" aria-hidden /> : null}
              </>
            );
          }}
        </RadioCards>
      </div>

      <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <Choice label={t("Wika ng larawan")} value={lang} onChange={setLang} options={LANGS.map((l) => ({ id: l.id, label: l.label }))} hint={t("Wika ng mga salita sa larawan at ng caption.")} />
        <Choice label={t("Tono")} value={tone} onChange={setTone} options={TONES} />
      </div>

      <div className="sticky bottom-0 -mx-5 mt-10 flex flex-wrap items-center gap-3 border-t border-border bg-background/95 px-5 py-4 backdrop-blur lg:-mx-12 lg:px-12">
        <p className="mr-auto text-[13px] leading-snug text-muted-foreground">{activeId ? t("Hintaying matapos ang kasalukuyang ginagawa.") : t("Gumagamit ito ng Claude plan mo. Walang ElevenLabs credits.")}</p>
        <Button type="submit" size="lg" disabled={Boolean(activeId) || sending} className="h-12 px-7 text-base font-bold">
          {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
          {sending ? t("Sinisimulan...") : count === 1 ? t("Gawin ang larawan") : t("Gawin ang {n} larawan", { n: count })}
          {sending ? null : <ArrowRight className="size-4" aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
