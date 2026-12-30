import { ArrowRight, CalendarDays, Check, Drama, Laugh, Lightbulb, Loader2, Newspaper, PartyPopper, PenLine, Scale, Shuffle } from "lucide-react";
import { type ComponentType, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { setUiLang, t, tk, type UiLang } from "@/lib/i18n";
import { CATEGORIES, ENDINGS, ESTILO, LANGS, type Settings, TONES, VOICES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PictureTray, usePictures } from "./Attach";
import { Choice } from "./Choice";
import { LengthPicker } from "./LengthPicker";

const ICON: Record<string, ComponentType<{ className?: string }>> = {
  trivia: Lightbulb, tradisyon: PartyPopper, isyu: Newspaper, meme: Laugh, "bagong-taon": CalendarDays, kwento: Drama, mindset: Scale, sarili: PenLine,
};
const IDEA_LABEL: Record<string, [string, string]> = {
  trivia: [tk("May naiisip ka bang topic? (optional)"), tk("Hal. Bakit 'para' ang sigaw sa jeep?")],
  tradisyon: [tk("May partikular na kaugalian? (optional)"), tk("Hal. Bakit bawal magwalis sa gabi?")],
  isyu: [tk("Anong isyu? (optional, hahanapin ko kung wala)"), tk("Hal. Presyo ng bigas ngayong linggo")],
  meme: [tk("Anong ugali o meme? (optional)"), tk("Hal. Bakit 'Filipino time'?")],
  "bagong-taon": [tk("May partikular na topic? (optional)"), tk("Hal. Mga holiday sa 2027")],
  kwento: [tk("Ano ang kwento o punchline? (optional)"), tk("Hal. Nag-ipon si Dodong para sa reunion, tapos...")],
  mindset: [tk("Anong dalawang ugali? (optional)"), tk("Hal. Motivated vs Disciplined. O: Perfectionist vs Action taker")],
  sarili: [tk("Ano ang topic mo?"), tk("Isulat ang idea, kahit isang pangungusap lang")],
};
/**
 * Ready-made pairs for the Mindset type: [left trait (ikaw), right trait (Tonton), what the pair is about].
 * The two traits go into the idea box and are SENT to the AI as the video idea, so they are never translated;
 * only the tooltip (third item) is.
 */
const PAIRS: [string, string, string][] = [
  ["Motivated", "Disciplined", tk("Ganado sa umpisa laban sa tuloy-tuloy araw-araw")],
  ["Starter", "Finisher", tk("Mahilig magsimula laban sa tumatapos")],
  ["Perfectionist", "Action taker", tk("Naghihintay ng perpekto laban sa kumikilos na")],
  ["Planner", "Doer", tk("Puro plano laban sa gumagawa")],
  ["Mabilis", "Matiyaga", tk("Gusto agad ang resulta laban sa marunong maghintay")],
  ["Reklamador", "Solusyon", tk("Puro reklamo laban sa naghahanap ng paraan")],
  ["Gastador", "Mapag-ipon", tk("Ubos-biyaya laban sa nagtatabi kahit kaunti")],
  ["Sabay sa uso", "Sariling daan", tk("Ginagaya ang lahat laban sa may sariling direksyon")],
  ["Takot magkamali", "Natututo sa mali", tk("Hindi sumusubok laban sa sumusubok ulit")],
  ["Busy", "Productive", tk("Laging abala laban sa may natatapos")],
  ["Mamaya na", "Ngayon na", tk("Laging ipinagpapaliban laban sa inuuna agad")],
  ["Inggit", "Inspirado", tk("Naiinis sa tagumpay ng iba laban sa natututo rito")],
];
/** Race ideas for the Mindset type: several traits, one finish line. Sent to the AI as the idea: never translated. */
const RACES = [
  "Karera sa hagdan: Motivation, Talento, Yabang, Disiplina. Sino ang aabot sa taas?",
  "Karera sa bundok: Swerte, Diskarte, Tiyaga, Reklamo. Sino ang makakarating sa tuktok?",
  "Tawid-ilog: Takot, Plano, Tapang, Tiyaga. Sino ang makakatawid?",
  "Marathon ng ipon: Luho, Utang, Raket, Tipid. Sino ang may matitira?",
];
export default function CreateForm({ lang: uiLang, settings, busy, preset = "" }: { lang: UiLang; settings: Settings; busy: string | null; preset?: string }) {
  setUiLang(uiLang);
  // `preset` comes from /?type=<id>, so a link can open the form with a video type already chosen.
  const [category, setCategory] = useState<string>(CATEGORIES.some((c) => c.id === preset) ? preset : "");
  const [idea, setIdea] = useState("");
  const [length, setLength] = useState<number>(settings.length);
  const [lang, setLang] = useState(settings.lang ?? "taglish");
  const pics = usePictures();
  const [ending, setEnding] = useState(settings.ending);
  const [tone, setTone] = useState(settings.tone);
  const [voice, setVoice] = useState(settings.voice);
  const [style, setStyle] = useState(settings.style);
  const [sending, setSending] = useState(false);
  const [activeId, setActiveId] = useState(busy);

  // A funny kwento reads best with the tag ending; nudge it once when the category is chosen.
  useEffect(() => {
    if (category === "kwento") setEnding("tag");
    // A mindset piece is always the dark style and ends on its lesson.
    if (category === "mindset") { setEnding("aral"); setStyle("dark"); }
  }, [category]);

  const needsIdea = category === "sarili";
  const ready = Boolean(category) && (!needsIdea || idea.trim().length >= 8) && !activeId;
  const [labelKey, hintKey] = IDEA_LABEL[category] ?? [tk("May idea ka na ba? (optional)"), tk("Pumili muna ng klase ng video sa itaas")];
  const ideaLabel = t(labelKey);
  const ideaHint = t(hintKey);

  const submit = async (override?: { category: string; idea: string }) => {
    if (sending) return;
    setSending(true);
    if (typeof Notification !== "undefined" && Notification.permission === "default") Notification.requestPermission().catch(() => {});
    try {
      const { id } = await api<{ id: string }>("/api/jobs", { method: "POST", body: { category, idea, length, ending, tone, voice, style, lang, images: override ? [] : pics.dataUrls, ...override } });
      window.location.href = `/jobs/${id}`;
    } catch (err) {
      toast.error((err as Error).message);
      setSending(false);
      api<{ active: string | null }>("/api/jobs").then((d) => setActiveId(d.active)).catch(() => {});
    }
  };
  const surprise = () => {
    const pool = CATEGORIES.filter((c) => c.id !== "sarili");
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setCategory(pick.id);
    setIdea("");
    submit({ category: pick.id, idea: "" });
  };

  return (
    <form
      className="mx-auto max-w-4xl"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) submit();
      }}
    >
      <p className="eyebrow">{t("Bagong video")}</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">
        {t("ANONG VIDEO")} <span className="text-primary">{t("NGAYON?")}</span>
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{t("Pumili ng klase, i-click ang Gawin. Si Claude na ang bahala sa kwento, boses, animation at render.")}</p>

      {activeId ? (
        <a href={`/jobs/${activeId}`} className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 text-sm outline-none hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex items-center gap-2.5 font-semibold">
            <Loader2 className="size-4 animate-spin text-primary" aria-hidden /> {t("May ginagawa pang video. Isa-isa lang muna.")}
          </span>
          <span className="flex items-center gap-1 text-primary">{t("Tingnan")} <ArrowRight className="size-4" aria-hidden /></span>
        </a>
      ) : null}

      <fieldset className="mt-10">
        <legend className="eyebrow mb-3">{t("Klase ng video")}</legend>
        <div role="radiogroup" aria-label={t("Klase ng video")} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = ICON[c.id];
            const on = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "group relative flex items-start gap-3.5 rounded-xl border p-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "border-primary bg-primary/[0.07]" : "border-border bg-card hover:border-input hover:bg-raise",
                )}
              >
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg border transition-colors", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-muted-foreground group-hover:text-foreground")}>
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-bold leading-tight">{t(c.label)}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{t(c.hint)}</span>
                </span>
                {on ? <Check className="absolute right-3 top-3 size-4 text-primary" aria-hidden /> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="eyebrow mb-3">{t("Estilo ng animation")}</legend>
        <div role="radiogroup" aria-label={t("Estilo ng animation")} className="grid grid-cols-3 gap-2.5">
          {ESTILO.map((e) => {
            const on = style === e.id;
            return (
              <button key={e.id} type="button" role="radio" aria-checked={on} onClick={() => setStyle(e.id)} className={cn("group relative overflow-hidden rounded-xl border text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/[0.07]" : "border-border bg-card hover:border-input")}>
                <span className="block aspect-[9/11] overflow-hidden bg-black">
                  <img src={e.thumb} alt="" loading="lazy" className={cn("size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]", on ? "" : "opacity-80")} />
                </span>
                <span className="block p-3">
                  <span className="block text-[14px] font-bold leading-tight">{t(e.label)}</span>
                  <span className="mt-1 block text-[12px] leading-snug text-muted-foreground">{t(e.hint)}</span>
                </span>
                {on ? <span className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" aria-hidden /></span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="idea" className="eyebrow mb-2 block">{ideaLabel}</label>
        <Textarea id="idea" value={idea} onChange={(e) => setIdea(e.target.value)} rows={3} placeholder={ideaHint} aria-required={needsIdea} onPaste={pics.onPaste} onDrop={pics.onDrop} className="max-h-[60vh] resize-y overflow-y-auto border-border bg-card text-[15px] placeholder:text-muted-foreground/60" />
        <PictureTray p={pics} hint={t("O i-paste (Ctrl+V) o i-drag dito. Titingnan ito ng AI bilang reference: screenshot, produkto, lugar, itsura.")} />
        {category === "mindset" ? (
          <div className="mt-3">
            <p className="eyebrow mb-2">{t("Pumili ng pares, o isulat ang sarili mo sa itaas")}</p>
            <div className="flex flex-wrap gap-2">
              {PAIRS.map(([a, b, hint]) => {
                const text = `${a} vs ${b}`;
                const on = idea.trim() === text;
                return (
                  <button key={text} type="button" title={t(hint)} aria-pressed={on} onClick={() => setIdea(on ? "" : text)} className={cn("rounded-full border px-3.5 py-2 text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-input")}>
                    {a} <span className={on ? "opacity-70" : "text-muted-foreground"}>vs</span> {b}
                  </button>
                );
              })}
            </div>
            <p className="eyebrow mb-2 mt-4">{t("O isang karera (mas maraming tauhan, isa lang ang aabot)")}</p>
            <div className="flex flex-col gap-2">
              {RACES.map((text) => {
                const on = idea.trim() === text;
                return (
                  <button key={text} type="button" aria-pressed={on} onClick={() => setIdea(on ? "" : text)} className={cn("rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-input")}>
                    {text}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
        {needsIdea && idea.trim().length > 0 && idea.trim().length < 8 ? <p className="mt-1.5 text-xs text-destructive">{t("Dagdagan pa nang kaunti para maintindihan ang idea.")}</p> : null}
      </div>

      <div className="mt-8">
        <LengthPicker value={length} onChange={setLength} note={category === "mindset" ? t("Ang Mindset ay laging 20 hanggang 35 segundo, anuman ang piliin dito.") : undefined} />
      </div>
      <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <Choice label={t("Wika")} value={lang} onChange={setLang} options={LANGS} />
        <Choice label={t("Ending")} value={ending} onChange={setEnding} options={ENDINGS} />
        <Choice label={t("Tono")} value={tone} onChange={setTone} options={TONES} />
        <Choice label={t("Boses ng narrator")} value={voice} onChange={setVoice} options={VOICES} />
      </div>

      <div className="sticky bottom-0 -mx-5 mt-10 flex flex-wrap items-center gap-3 border-t border-border bg-background/95 px-5 py-4 backdrop-blur lg:-mx-12 lg:px-12">
        <p className="mr-auto text-[13px] leading-snug text-muted-foreground">
          {activeId ? t("Hintaying matapos ang kasalukuyang video.") : !category ? t("Pumili muna ng klase ng video.") : needsIdea && idea.trim().length < 8 ? t("Isulat ang topic mo.") : t("Gumagamit ito ng Claude plan at ElevenLabs credits mo.")}
        </p>
        <Button type="button" variant="outline" size="lg" onClick={surprise} disabled={sending || Boolean(activeId)} className="h-12 border-border bg-card px-5 font-semibold">
          <Shuffle className="size-4" aria-hidden /> {t("Surprise me")}
        </Button>
        <Button type="submit" size="lg" disabled={!ready || sending} className="h-12 px-7 text-base font-bold">
          {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
          {sending ? t("Sinisimulan...") : t("Gawin ang video")}
          {sending ? null : <ArrowRight className="size-4" aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
