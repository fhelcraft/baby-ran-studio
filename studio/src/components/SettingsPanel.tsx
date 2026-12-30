import { Check, KeyRound, Loader2, RefreshCw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { setUiLang, t, tk, tSplit, type UiLang } from "@/lib/i18n";
import type { Settings } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BrandArt, showBrand } from "./BrandArt";
import { Choice } from "./Choice";

interface Health {
  checks: { id: string; label: string; ok: boolean; detail: string }[];
  eleven: { used: number; limit: number; resetsAt?: string; tier?: string } | { problem: "permission" | "unreachable" | "nokey" } | null;
}
const MODELS = [
  { id: "", label: tk("Default"), hint: tk("Ang default na model ng Claude Code mo.") },
  { id: "opus", label: tk("Opus"), hint: tk("Pinakamahusay sa mahirap na animation, mas malakas sa usage.") },
  { id: "sonnet", label: tk("Sonnet"), hint: tk("Mas mabilis at mas tipid sa usage.") },
];
/** Language of the Studio's own interface (not of the videos). */
const UI_LANGS = [
  { id: "tl", label: tk("Tagalog") },
  { id: "en", label: tk("English") },
] as const;

export default function SettingsPanel({ lang, initial, planUsage }: { lang: UiLang; initial: Settings; planUsage: { fiveHour?: number; sevenDay?: number } | null }) {
  // The page's language, not the one being picked in the form: the text only switches after Save reloads the page.
  setUiLang(lang);
  const [s, setS] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [health, setHealth] = useState<Health | null>(null);
  const [checking, setChecking] = useState(true);
  const [newKey, setNewKey] = useState("");
  const [savingKey, setSavingKey] = useState(false);
  const [last4, setLast4] = useState<string | null>(null);

  const check = async () => {
    setChecking(true);
    try {
      setHealth(await api<Health>("/api/health"));
    } catch (err) {
      toast.error((err as Error).message);
    }
    setChecking(false);
  };
  useEffect(() => {
    check();
    api<{ last4: string | null }>("/api/eleven-key").then((d) => setLast4(d.last4)).catch(() => {});
  }, []);

  const saveKey = async () => {
    if (!newKey.trim() || savingKey) return;
    setSavingKey(true);
    try {
      const d = await api<{ last4: string; limited: boolean }>("/api/eleven-key", { method: "PUT", body: { key: newKey } });
      setLast4(d.last4);
      setNewKey("");
      toast.success(t("Na-save ang key na nagtatapos sa {last4}.", { last4: d.last4 }));
      check();
    } catch (err) {
      toast.error((err as Error).message);
    }
    setSavingKey(false);
  };

  const dirty = JSON.stringify(s) !== JSON.stringify(saved);
  const save = async () => {
    setSaving(true);
    try {
      const next = await api<Settings>("/api/settings", { method: "PUT", body: s });
      setS(next);
      setSaved(next);
      showBrand(next.handle);
      setJustSaved(true);
      // A new interface language needs every part of the page redrawn: show the tick, then reload.
      if (next.uiLang !== lang) setTimeout(() => window.location.reload(), 600);
      else setTimeout(() => setJustSaved(false), 1800);
    } catch (err) {
      toast.error((err as Error).message);
    }
    setSaving(false);
  };
  const set = <K extends keyof Settings>(k: K) => (v: Settings[K]) => setS((p) => ({ ...p, [k]: v }));
  const bad = health?.checks.filter((c) => !c.ok) ?? [];
  const eleven = health?.eleven && "used" in health.eleven ? health.eleven : null;
  const elevenProblem = health?.eleven && "problem" in health.eleven ? health.eleven.problem : null;
  const videosLeft = eleven ? Math.max(0, Math.floor((eleven.limit - eleven.used) / 650)) : 0;
  const keyNow = tSplit("Ang gamit ngayon ay nagtatapos sa {last4}.");
  const pct = eleven ? Math.min(100, Math.round((eleven.used / Math.max(1, eleven.limit)) * 100)) : 0;

  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Studio</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">{t("SETTINGS")}</h1>

      <section className="mt-10" aria-labelledby="page">
        <h2 id="page" className="text-lg font-bold">{t("Ang page mo")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t("Ang pangalan at logo. Ang haba, wika, tono at boses ay pinipili na sa Gumawa, at natatandaan ang huli mong ginamit.")}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <form
            className="rounded-xl border border-border bg-card p-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (dirty && !saving) save();
            }}
          >
            <label htmlFor="handle" className="eyebrow mb-3 block">{t("Pangalan ng page sa video")}</label>
            <Input id="handle" value={s.handle} maxLength={40} onChange={(e) => set("handle")(e.target.value)} className="h-11 border-border bg-background text-[15px]" />
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t("Lumalabas ito sa itaas ng bawat bagong video at sa gilid ng Studio.")}</p>
            <div className="mt-5">
              <Choice label={t("Claude model")} value={s.model} onChange={set("model")} options={MODELS} />
            </div>
            <div className="mt-4">
              <Choice label={t("Wika ng Studio")} hint={t("Wika ng mga menu at button ng Studio. Hindi nito binabago ang wika ng mga video.")} value={s.uiLang} onChange={set("uiLang")} options={UI_LANGS} />
            </div>
            <Button type="submit" disabled={!dirty || saving} className={cn("mt-4 h-11 min-w-28 px-6 font-bold", justSaved ? "saved-pop" : "")}>
              {saving ? <Loader2 className="size-4 animate-spin" aria-hidden /> : justSaved ? <Check className="size-4" aria-hidden /> : null} {justSaved ? t("Na-save") : t("I-save")}
            </Button>
          </form>
          <BrandArt />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="usage">
        <h2 id="usage" className="text-lg font-bold">{t("Credits at usage")}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="eyebrow">{t("ElevenLabs ngayong buwan")}</p>
            {eleven ? (
              <>
                <p className="mt-3 text-2xl font-bold tabular-nums">{eleven.used.toLocaleString()} <span className="text-base font-semibold text-muted-foreground">{t("/ {limit} characters", { limit: eleven.limit.toLocaleString() })}</span></p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t("ElevenLabs characters na nagamit")}>
                  <div className={pct > 85 ? "h-full bg-destructive" : "h-full bg-primary"} style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{eleven.resetsAt ? t("Mga {n} pang video ang kasya (halos 650 characters kada video). Magre-reset sa {date}.", { n: videosLeft, date: new Date(eleven.resetsAt).toLocaleDateString("en-PH", { month: "long", day: "numeric" }) }) : t("Mga {n} pang video ang kasya (halos 650 characters kada video).", { n: videosLeft })}</p>
              </>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {checking && !health ? t("Tinitingnan...") : elevenProblem === "permission" ? t("Gumagana ang key mo sa paggawa ng boses, pero wala itong pahintulot na basahin ang usage. Para makita ito dito, i-on ang \"User: Read\" sa key sa ElevenLabs dashboard, o tingnan ang usage doon.") : elevenProblem === "nokey" ? t("Walang ElevenLabs key sa .env ng project.") : t("Hindi makuha ang usage mula sa ElevenLabs ngayon.")}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="eyebrow">{t("Claude plan (huling takbo)")}</p>
            {planUsage?.fiveHour != null ? (
              <>
                <p className="mt-3 text-2xl font-bold tabular-nums">{Math.round(planUsage.fiveHour * 100)}% <span className="text-base font-semibold text-muted-foreground">{t("ng 5-oras na limit")}</span></p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{planUsage.sevenDay != null ? `${t("{pct}% ng lingguhang limit.", { pct: Math.round(planUsage.sevenDay * 100) })} ` : ""}{t("Sukat ito noong huling video, hindi live.")}</p>
              </>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t("Lalabas ito pagkatapos ng unang video na ginawa dito sa Studio.")}</p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="elevenkey">
        <h2 id="elevenkey" className="flex items-center gap-2 text-lg font-bold"><KeyRound className="size-4 text-primary" aria-hidden /> {t("ElevenLabs API key")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t("Ito ang gumagawa ng boses.")} {last4 ? <>{keyNow[0]}<span className="font-mono font-semibold text-foreground">{last4}</span>{keyNow[1]}</> : t("Wala pang naka-save na key.")}</p>
        <form
          className="mt-4 flex max-w-xl flex-wrap items-start gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            saveKey();
          }}
        >
          <div className="min-w-0 flex-1">
            <label htmlFor="eleven-key" className="sr-only">{t("Bagong ElevenLabs API key")}</label>
            <Input id="eleven-key" type="password" autoComplete="off" spellCheck={false} value={newKey} onChange={(e) => setNewKey(e.target.value)} placeholder={t("I-paste ang bagong key (sk_...)")} className="h-11 border-border bg-card font-mono text-[14px]" />
          </div>
          <Button type="submit" disabled={!newKey.trim() || savingKey} className="h-11 px-5 font-bold">
            {savingKey ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null} {t("Palitan ang key")}
          </Button>
        </form>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground">{t("Iche-check muna ito sa ElevenLabs bago i-save; kapag tinanggihan, mananatili ang dati. Naka-save ito sa .env ng project sa PC na ito lang at hindi ipinapakita ulit dito.")}</p>
      </section>

      <section className="mt-14" aria-labelledby="health">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="health" className="text-lg font-bold">{t("Kalagayan ng makina")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{checking ? t("Tinitingnan...") : bad.length ? t("{n} ang kailangang ayusin bago makagawa ng video.", { n: bad.length }) : t("Handa ang lahat.")}</p>
          </div>
          <Button variant="outline" onClick={check} disabled={checking} className="border-border bg-card">
            <RefreshCw className={checking ? "size-4 animate-spin" : "size-4"} aria-hidden /> {t("I-check ulit")}
          </Button>
        </div>
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
          {(health?.checks ?? []).map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-4 py-3">
              <span className={c.ok ? "grid size-6 shrink-0 place-items-center rounded-full bg-success/15 text-success" : "grid size-6 shrink-0 place-items-center rounded-full bg-destructive/15 text-destructive"}>
                {c.ok ? <Check className="size-3.5" aria-hidden /> : <X className="size-3.5" aria-hidden />}
              </span>
              <span className="w-40 shrink-0 text-sm font-semibold">{c.label}<span className="sr-only">: {c.ok ? t("ayos") : t("may problema")}</span></span>
              <span className="min-w-0 truncate font-mono text-xs text-muted-foreground" title={c.detail}>{c.detail}</span>
            </li>
          ))}
          {!health ? <li className="px-4 py-6 text-sm text-muted-foreground">{t("Tinitingnan ang makina...")}</li> : null}
        </ul>
      </section>
    </div>
  );
}
