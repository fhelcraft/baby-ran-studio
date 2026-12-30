import { AlertTriangle, ArrowLeft, Check, Download, FolderOpen, Loader2, Pencil, Plus, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PictureTray, usePictures } from "./Attach";
import { api, fmtDate, fmtDuration, fmtElapsed, picturesLabel, showLabel } from "@/lib/api";
import { setUiLang, t, tk, type UiLang } from "@/lib/i18n";
import { IMAGE_STAGE_HINT, IMAGE_STAGE_LABEL, IMAGE_STAGES, isImages, type Job, type Stage, STAGE_HINT, STAGE_LABEL, STAGES, titleOf } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CopyField } from "./CopyField";
import { ImagesResult } from "./ImagesResult";
import { UsageCard } from "./UsageCard";

const STATUS: Record<Job["status"], { label: string; tone: string }> = {
  running: { label: tk("Ginagawa"), tone: "border-primary/50 bg-primary/10 text-primary" },
  done: { label: tk("Tapos"), tone: "border-success/40 bg-success/10 text-success" },
  failed: { label: tk("Hindi natapos"), tone: "border-destructive/50 bg-destructive/10 text-destructive" },
  cancelled: { label: tk("Kinansela"), tone: "border-border bg-secondary text-muted-foreground" },
  interrupted: { label: tk("Naputol"), tone: "border-destructive/50 bg-destructive/10 text-destructive" },
};

/** The sentences that differ between a video and a picture set. All are translation keys: show them with t(). */
const WORDS = {
  video: {
    editCancelled: tk("Kinansela ang edit. Nandito pa rin ang dating video."),
    editFailed: tk("Hindi na-apply ang edit. Nandito pa rin ang dating video."),
    ready: tk("Handa na ang video."),
    editing: tk("Karaniwang 3 hanggang 8 minuto, mas mabilis kung text lang ang babaguhin. Ligtas ang dating video hanggang matapos ito."),
    making: tk("Karaniwang 15 hanggang 25 minuto. Puwede mong iwan ang page na ito; tuloy pa rin ito sa background at may notification pag tapos."),
    cancelled: tk("Kinansela ang video na ito."),
    failed: tk("Hindi natapos ang video."),
    fresh: tk("Bagong video"),
    home: "/",
    editIntro: tk("Sabihin lang kung ano. Ang babaguhin lang ang gagalawin, kaya mas mabilis ito kaysa bagong video."),
    editExample: tk("Hal. Palitan ang punchline sa dulo ng mas savage. O: Masyadong mabagal ang linya 2, paikliin."),
    editPaste: tk("O i-paste (Ctrl+V): screenshot ng frame na aayusin, o reference ng gusto mong itsura."),
    editChips: [tk("Paikliin: alisin ang pinakamahinang linya"), tk("Palitan ang punchline: "), tk("Palitan ang title at caption lang"), tk("Bagalan nang kaunti ang ending")],
    editTime: tk("Mga 3-8 minuto. Text lang (title, caption): wala pang isang minuto."),
    untouched: tk("Hindi nagalaw ang video."),
  },
  images: {
    editCancelled: tk("Kinansela ang edit. Nandito pa rin ang dating mga larawan."),
    editFailed: tk("Hindi na-apply ang edit. Nandito pa rin ang dating mga larawan."),
    ready: tk("Handa na ang mga larawan."),
    editing: tk("Karaniwang 2 hanggang 6 na minuto, mas mabilis kung caption lang ang babaguhin. Ligtas ang dating mga larawan hanggang matapos ito."),
    making: tk("Mga ilang minuto kada larawan. Puwede mong iwan ang page na ito; tuloy pa rin ito sa background at may notification pag tapos."),
    cancelled: tk("Kinansela ang set ng larawan na ito."),
    failed: tk("Hindi natapos ang mga larawan."),
    fresh: tk("Bagong larawan"),
    home: "/larawan",
    editIntro: tk("Sabihin kung aling larawan at ano ang babaguhin. Iyon lang ang gagalawin at ire-render ulit."),
    editExample: tk("Hal. Larawan 3: palitan ang headline ng mas maikli. O: Larawan 1: ilipat si Bida sa kaliwa."),
    editPaste: tk("O i-paste (Ctrl+V): screenshot ng larawang aayusin, o reference ng gusto mong itsura."),
    editChips: [tk("Larawan 1: palitan ang headline: "), tk("Larawan 2: palakihin ang text"), tk("Palitan ang mga caption lang"), tk("Larawan 3: gawing mas nakakatawa")],
    editTime: tk("Mga 2-6 na minuto. Caption lang: wala pang isang minuto."),
    untouched: tk("Hindi nagalaw ang mga larawan."),
  },
} as const;

export default function JobView({ lang, initial, initialLog }: { lang: UiLang; initial: Job; initialLog: string[] }) {
  setUiLang(lang);
  const [job, setJob] = useState(initial);
  const [log, setLog] = useState(initialLog);
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [note, setNote] = useState("");
  const [sendingEdit, setSendingEdit] = useState(false);
  const pics = usePictures();
  const wasRunning = useRef(initial.status === "running");
  const images = isImages(job);
  const w = WORDS[images ? "images" : "video"];

  useEffect(() => {
    if (job.status !== "running") return;
    let stop = false;
    const tick = async () => {
      try {
        const data = await api<{ job: Job; log: string[] }>(`/api/jobs/${job.id}`);
        if (stop) return;
        setJob(data.job);
        setLog(data.log);
      } catch {
        /* keep the last known state; the next tick retries */
      }
    };
    const poll = setInterval(tick, 1500);
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      stop = true;
      clearInterval(poll);
      clearInterval(clock);
    };
  }, [job.id, job.status]);

  useEffect(() => {
    if (!wasRunning.current || job.status === "running") return;
    wasRunning.current = false;
    const lastEdit = job.edits?.[job.edits.length - 1];
    if (job.status === "done" && lastEdit && lastEdit.status !== "done") {
      toast.error(lastEdit.status === "cancelled" ? t(w.editCancelled) : t(w.editFailed));
    } else if (job.status === "done") {
      toast.success(lastEdit ? t("Na-apply ang edit.") : t(w.ready));
      if (typeof Notification !== "undefined" && Notification.permission === "granted" && document.hidden) new Notification("Studio", { body: t("Handa na: {title}", { title: titleOf(job) || showLabel(job.label) }), icon: "/logo.png" });
    }
  }, [job.status, job.result?.title, job.pictures?.title, job.label]);

  const cancel = async () => {
    try {
      await api(`/api/jobs/${job.id}/cancel`, { method: "POST" });
      toast(t("Kinakansela..."));
    } catch (err) {
      toast.error((err as Error).message);
    }
    setConfirming(false);
  };
  const retry = async () => {
    try {
      const { idea, count, size, goal, lang, tone } = job.input;
      const { id } = images ? await api<{ id: string }>("/api/images", { method: "POST", body: { idea, count, size, goal, lang, tone } }) : await api<{ id: string }>("/api/jobs", { method: "POST", body: job.input });
      window.location.href = `/jobs/${id}`;
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const sendEdit = async () => {
    if (note.trim().length < 5 || sendingEdit) return;
    setSendingEdit(true);
    try {
      await api(`/api/jobs/${job.id}/edit`, { method: "POST", body: { note, images: pics.dataUrls } });
      setNote("");
      pics.clear();
      wasRunning.current = true;
      const data = await api<{ job: Job; log: string[] }>(`/api/jobs/${job.id}`);
      setJob(data.job);
      setLog(data.log);
      setNow(Date.now());
    } catch (err) {
      toast.error((err as Error).message);
    }
    setSendingEdit(false);
  };

  const running = job.status === "running";
  const editing = running && job.mode === "edit";
  const lastEdit = job.edits?.[job.edits.length - 1];
  // A picture set has its own four stages. A video edit skips research, so its checklist starts at Script.
  const stages: readonly Stage[] = images ? IMAGE_STAGES : editing ? STAGES.filter((s) => s !== "research") : STAGES;
  const stageLabel = (s: Stage) => t((images ? (IMAGE_STAGE_LABEL as Partial<Record<Stage, string>>)[s] : undefined) ?? STAGE_LABEL[s]);
  const stageHint = (s: Stage) => t((images ? (IMAGE_STAGE_HINT as Partial<Record<Stage, string>>)[s] : undefined) ?? STAGE_HINT[s]);
  const stageIndex = job.stage ? stages.indexOf(job.stage) : -1;
  const startedAt = editing && lastEdit ? new Date(lastEdit.at).getTime() : new Date(job.createdAt).getTime();
  const elapsed = (running ? now : job.finishedAt ? new Date(job.finishedAt).getTime() : now) - startedAt;
  const stamp = job.finishedAt ? `v=${new Date(job.finishedAt).getTime()}` : "";
  const r = job.result;
  const set = job.pictures;
  const caption = r ? `${r.description}\n\n${r.hashtags.join(" ")}` : "";
  const notes = r?.notes || set?.notes;
  const sources = r?.sources ?? set?.sources ?? [];

  // The parts of a finished job that a video and a picture set share: the edit box, its outcome, notes, sources, history.
  const editBox = (
    <form
      className="rounded-xl border border-border bg-card p-4"
      onSubmit={(e) => {
        e.preventDefault();
        sendEdit();
      }}
    >
      <label htmlFor="edit-note" className="flex items-center gap-2 text-[15px] font-bold"><Pencil className="size-4 text-primary" aria-hidden /> {t("May gusto kang baguhin?")}</label>
      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{t(w.editIntro)}</p>
      <Textarea id="edit-note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} onPaste={pics.onPaste} onDrop={pics.onDrop} placeholder={t(w.editExample)} className="mt-3 max-h-[50vh] resize-y overflow-y-auto border-border bg-background text-[15px] placeholder:text-muted-foreground/60" />
      <PictureTray p={pics} hint={t(w.editPaste)} />
      <div className="mt-3 flex flex-wrap gap-1.5">
        {w.editChips.map((key) => {
          const chip = t(key);
          return <button key={key} type="button" onClick={() => setNote(chip)} className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:border-input hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{chip.replace(/: $/, "...")}</button>;
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">{t(w.editTime)}</span>
        <Button type="submit" disabled={note.trim().length < 5 || sendingEdit} className="h-10 px-5 font-bold">
          {sendingEdit ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null} {t("I-apply ang edit")}
        </Button>
      </div>
    </form>
  );
  const editAlert =
    lastEdit && lastEdit.status !== "done" && lastEdit.status !== "running" ? (
      <div className="flex gap-3 rounded-xl border border-destructive/40 bg-destructive/[0.06] px-4 py-3">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
        <p className="min-w-0 break-words text-[13px] leading-relaxed"><span className="font-bold">{lastEdit.status === "cancelled" ? t("Kinansela ang huling edit.") : t("Hindi na-apply ang huling edit.")} </span>{t(w.untouched)} {lastEdit.status === "failed" ? lastEdit.error : ""}</p>
      </div>
    ) : null;
  const notesBox = notes ? (
    <div className="flex gap-3 rounded-xl border border-primary/40 bg-primary/[0.06] px-4 py-3">
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <p className="text-[13px] leading-relaxed"><span className="font-bold">{lastEdit?.status === "done" ? t("Ang binago:") : t("Tingnan bago i-post:")} </span>{notes}</p>
    </div>
  ) : null;
  const sourcesBox = sources.length ? (
    <details className="rounded-xl border border-border bg-card">
      <summary className="eyebrow cursor-pointer rounded-xl px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">{t("Sources ({n})", { n: sources.length })}</summary>
      <ul className="space-y-1.5 border-t border-border px-4 py-3 text-[13px]">{sources.map((s, i) => <li key={i} className="break-all">{/^https?:\/\//.test(s) ? <a className="text-primary underline-offset-2 hover:underline" href={s} target="_blank" rel="noreferrer noopener">{s}</a> : s}</li>)}</ul>
    </details>
  ) : null;
  const editsBox = job.edits?.length ? (
    <details className="rounded-xl border border-border bg-card">
      <summary className="eyebrow cursor-pointer rounded-xl px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">{t("Mga edit ({n})", { n: job.edits.length })}</summary>
      <ul className="space-y-2 border-t border-border px-4 py-3 text-[13px] leading-relaxed">
        {job.edits.map((e, i) => (
          <li key={i}>
            <span className={e.status === "done" ? "font-bold text-success" : "font-bold text-destructive"}>{e.status === "done" ? t("Na-apply") : e.status === "cancelled" ? t("Kinansela") : t("Hindi na-apply")}</span>
            {e.seconds ? <span className="text-muted-foreground"> · {fmtElapsed(e.seconds * 1000)}</span> : null}
            <span className="block">{e.note}</span>
          </li>
        ))}
      </ul>
    </details>
  ) : null;

  return (
    <div className="mx-auto max-w-5xl">
      <a href="/library" className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        <ArrowLeft className="size-4" aria-hidden /> {t("Library")}
      </a>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]", STATUS[job.status].tone)}>
            {running ? <Loader2 className="size-3 animate-spin" aria-hidden /> : null}
            {editing ? t("Ine-edit") : t(STATUS[job.status].label)}
          </span>
          <h1 className="mt-3 text-balance text-2xl font-bold leading-tight sm:text-3xl">{titleOf(job) || showLabel(job.label)}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {fmtDate(job.createdAt)}
            {job.durationSec ? ` · ${t("{d} ang haba", { d: fmtDuration(job.durationSec) })}` : ""}
            {set ? ` · ${picturesLabel(set.pictures.length)}` : ""}
            {running ? ` · ${t("{t} na", { t: fmtElapsed(elapsed) })}` : !job.seeded && !job.edits?.length ? ` · ${t("{t} ginawa", { t: fmtElapsed(elapsed) })}` : ""}
          </p>
        </div>
        {running ? (
          confirming ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t("Sigurado ka?")}</span>
              <Button variant="destructive" size="sm" onClick={cancel}>{t("Oo, i-cancel")}</Button>
              <Button variant="outline" size="sm" onClick={() => setConfirming(false)}>{t("Hindi")}</Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => setConfirming(true)} className="border-border bg-card"><X className="size-4" aria-hidden /> {t("Cancel")}</Button>
          )
        ) : null}
      </div>

      {job.status !== "done" ? (
        <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" aria-label={t("Progress")}>
          <ol className="relative">
            {stages.map((s, i) => {
              const state = !running && i === stageIndex ? "stopped" : i < stageIndex || job.stage === "done" ? "done" : i === stageIndex ? "now" : "todo";
              const note = [...job.stageLog].reverse().find((e) => e.stage === s)?.note;
              return (
                <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < stages.length - 1 ? <span aria-hidden className={cn("absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px", state === "done" ? "bg-primary/60" : "bg-border")} /> : null}
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border text-xs font-bold", state === "done" && "border-primary bg-primary text-primary-foreground", state === "now" && "border-primary text-primary", state === "todo" && "border-border text-muted-foreground", state === "stopped" && "border-destructive text-destructive")}>
                    {state === "done" ? <Check className="size-4" aria-hidden /> : state === "now" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : state === "stopped" ? <X className="size-4" aria-hidden /> : i + 1}
                  </span>
                  <div className="min-w-0 pt-1">
                    <p className={cn("text-[15px] font-bold leading-none", state === "todo" && "text-muted-foreground")}>{stageLabel(s)}</p>
                    <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">{state === "todo" ? stageHint(s) : note || stageHint(s)}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="min-w-0 space-y-4">
            {running ? (
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="eyebrow">{t("Ginagawa ngayon")}</p>
                <p className="mt-2 break-words font-mono text-[13px] leading-relaxed" aria-live="polite">{job.activity ?? t("Nagsisimula...")}</p>
                {editing && lastEdit ? <p className="mt-4 rounded-lg border border-border bg-background px-3 py-2 text-[13px] leading-relaxed"><span className="font-bold">{t("Edit mo:")} </span>{lastEdit.note}</p> : null}
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{editing ? t(w.editing) : t(w.making)}</p>
              </div>
            ) : (
              <div className="rounded-xl border border-destructive/40 bg-destructive/[0.06] p-5">
                <p className="flex items-center gap-2 text-[15px] font-bold"><AlertTriangle className="size-4 text-destructive" aria-hidden /> {job.status === "cancelled" ? t(w.cancelled) : t(w.failed)}</p>
                {job.error && job.status !== "cancelled" ? <p className="mt-2 break-words text-[13px] leading-relaxed text-muted-foreground">{job.error}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button onClick={retry}><RotateCcw className="size-4" aria-hidden /> {t("Subukan ulit")}</Button>
                  <Button variant="outline" asChild className="border-border bg-card"><a href={w.home}>{t(w.fresh)}</a></Button>
                </div>
              </div>
            )}
            {log.length ? (
              <div className="rounded-xl border border-border bg-card">
                <button type="button" onClick={() => setShowLog((v) => !v)} aria-expanded={showLog} className="flex w-full items-center justify-between rounded-xl px-5 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="eyebrow">{t("Activity log")}</span>
                  <span className="text-xs font-semibold text-muted-foreground">{showLog ? t("Itago") : t("Ipakita")}</span>
                </button>
                {showLog ? <pre className="max-h-72 overflow-auto border-t border-border px-5 py-3 font-mono text-[12px] leading-relaxed text-muted-foreground">{log.join("\n")}</pre> : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {job.status === "done" && r ? (
        <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]" aria-label={t("Resulta")}>
          <div>
            <div className="overflow-hidden rounded-2xl border border-border bg-black">
              <video key={`${job.id}-${stamp}`} controls playsInline preload="metadata" poster={job.hasThumb ? `/api/videos/${job.id}?thumb=1&${stamp}` : undefined} className="aspect-[9/16] w-full bg-black" src={`/api/videos/${job.id}?${stamp}`}>
                {t("Hindi ma-play ang video sa browser na ito.")}
              </video>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button asChild className="h-11 font-bold"><a href={`/api/videos/${job.id}?download=1&${stamp}`}><Download className="size-4" aria-hidden /> {t("Download")}</a></Button>
              <Button variant="outline" className="h-11 border-border bg-card font-semibold" onClick={() => api(`/api/jobs/${job.id}/open`, { method: "POST" }).catch((e) => toast.error((e as Error).message))}>
                <FolderOpen className="size-4" aria-hidden /> {t("Open folder")}
              </Button>
            </div>
            <Button variant="ghost" asChild className="mt-2 h-11 w-full font-semibold text-muted-foreground"><a href="/"><Plus className="size-4" aria-hidden /> {t("Gumawa ng bago")}</a></Button>
          </div>

          <div className="min-w-0 space-y-4">
            {editBox}
            {editAlert}
            {notesBox}
            <CopyField label={t("Title")} text={r.title} />
            <CopyField label={t("Caption (description + hashtags)")} text={caption} />
            {r.altHooks.length ? (
              <div>
                <p className="eyebrow mb-2">{t("Ibang title hooks")}</p>
                <div className="space-y-2">{r.altHooks.map((h, i) => <CopyField key={i} label={t("Hook {n}", { n: i + 1 })} text={h} />)}</div>
              </div>
            ) : null}
            <UsageCard job={job} />
            {r.script.length ? (
              <details className="rounded-xl border border-border bg-card">
                <summary className="eyebrow cursor-pointer rounded-xl px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">{t("Script ({n} linya)", { n: r.script.length })}</summary>
                <ol className="list-decimal space-y-1.5 border-t border-border py-3 pl-10 pr-4 text-[14px] leading-relaxed marker:font-mono marker:text-xs marker:text-muted-foreground">{r.script.map((l, i) => <li key={i}>{l}</li>)}</ol>
              </details>
            ) : null}
            {sourcesBox}
            {editsBox}
            <p className="text-xs leading-relaxed text-muted-foreground">
              {r.charactersBilled ? `${t("{n} ElevenLabs characters.", { n: r.charactersBilled.toLocaleString() })} ` : ""}
              {t("Hindi pa ito napapakinggan ng tao: panoorin muna nang may sound bago i-post.")}
            </p>
          </div>
        </section>
      ) : null}

      {job.status === "done" && set ? (
        <section className="mt-8" aria-label={t("Resulta")}>
          <ImagesResult job={job} set={set} stamp={stamp} />
          <div className="mt-10 grid items-start gap-x-8 gap-y-4 lg:grid-cols-2">
            <div className="min-w-0 space-y-4">
              {editBox}
              {editAlert}
            </div>
            <div className="min-w-0 space-y-4">
              {notesBox}
              <UsageCard job={job} />
              {sourcesBox}
              {editsBox}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
