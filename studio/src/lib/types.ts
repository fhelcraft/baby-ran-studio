import type { UiLang } from "./i18n";

/**
 * Shared between the server and the React screens.
 * The label / hint texts below are Tagalog and double as translation keys: show them with t(x.label), see i18n.ts.
 */
export const STAGES = ["research", "script", "voice", "build", "check", "render", "done"] as const;
export type Stage = (typeof STAGES)[number];
export const STAGE_LABEL: Record<Stage, string> = {
  research: "Research",
  script: "Script",
  voice: "Boses",
  build: "Animation",
  check: "Check",
  render: "Render",
  done: "Tapos",
};
export const STAGE_HINT: Record<Stage, string> = {
  research: "Hinahanap ang kwento at ang hook",
  script: "Sinusulat ang mga linya",
  voice: "Ginagawa ang boses sa ElevenLabs",
  build: "Dinodrawing ang bawat shot",
  check: "Tinitingnan ang bawat frame",
  render: "Nire-render ang buong video",
  done: "Handa na ang video",
};

/** A picture-post run (the Larawan page) reports only these four. */
export const IMAGE_STAGES = ["script", "build", "check", "done"] as const;
export type ImageStage = (typeof IMAGE_STAGES)[number];
export const IMAGE_STAGE_LABEL: Record<ImageStage, string> = {
  script: "Ideya at salita",
  build: "Drawing",
  check: "Check",
  done: "Tapos",
};
export const IMAGE_STAGE_HINT: Record<ImageStage, string> = {
  script: "Iniisip ang banat at ang salita ng bawat larawan",
  build: "Dinodrawing ang bawat larawan",
  check: "Tinitingnan ang bawat larawan at inaayos ang mali",
  done: "Handa na ang mga larawan",
};

export type JobStatus = "running" | "done" | "failed" | "cancelled" | "interrupted";

export interface JobInput {
  category: string;
  idea: string;
  /** Target length in seconds: one of LENGTHS. */
  length: number;
  ending: string;
  tone: string;
  voice: string;
  handle: string;
  /** Language id from LANGS. Jobs made before the choice existed are "taglish". */
  lang?: string;
  /** Pictures attached to the idea (absolute paths on this PC), for Claude to look at. */
  images?: string[];
  /** Visual style id from ESTILO. Jobs made before styles existed have none and are "dark". */
  style?: string;
  /** Picture posts only (Job.kind "images"): how many pictures, 1 to MAX_PICTURES. */
  count?: number;
  /** Picture posts only: an id from SIZES. */
  size?: string;
  /** Picture posts only: an id from GOALS. */
  goal?: string;
}

export interface JobResult {
  slug: string;
  mp4: string; // path relative to the engine root
  title: string;
  description: string;
  hashtags: string[];
  altHooks: string[];
  script: string[];
  sources: string[];
  charactersBilled?: number;
  notes?: string;
}

/** One finished picture of a set. */
export interface PostPicture {
  file: string; // path relative to the engine root, a PNG
  goal: string; // an id from GOALS (never "mix"): the one reaction this picture asks for
  headline: string;
  caption: string;
  hashtags: string[];
}

/** What a picture-post run produced: the result of a job whose kind is "images". */
export interface PictureSet {
  slug: string;
  title: string; // a short name for the set
  pictures: PostPicture[];
  sources: string[];
  notes?: string;
}

export interface Job {
  id: string;
  /** What the run makes. Absent on every job made before picture posts existed: a video. */
  kind?: "video" | "images";
  status: JobStatus;
  input: JobInput;
  label: string; // short human label shown in lists
  createdAt: string;
  finishedAt?: string;
  stage: Stage | null;
  stageNote?: string;
  stageLog: { stage: Stage; note: string; at: string }[];
  activity?: string; // what Claude is doing right now
  sessionId?: string;
  /** Process id of the Studio server running this job, so another Studio process never mistakes it for dead. */
  ownerPid?: number;
  error?: string;
  costUsd?: number; // API-equivalent cost Claude Code reports; on a subscription this is usage, not a bill
  planUsage?: { fiveHour?: number; sevenDay?: number };
  /** The plan's level when this run started, so the page can show how much this video itself used. */
  planUsageStart?: { fiveHour?: number; sevenDay?: number };
  /** Tokens Claude used making (and editing) this video. */
  tokens?: { input: number; output: number; cacheRead: number; cacheWrite: number };
  durationSec?: number;
  hasThumb?: boolean;
  /** The finished video (kind "video"). */
  result?: JobResult;
  /** The finished picture set (kind "images"). A job has `result` or `pictures`, never both. */
  pictures?: PictureSet;
  seeded?: boolean;
  /** "edit" while a requested change is being applied to an already finished video. */
  mode?: "create" | "edit";
  edits?: JobEdit[];
}

export const isImages = (job: Pick<Job, "kind">) => job.kind === "images";
/** The name shown for a finished job of either kind ("" while it has none). */
export const titleOf = (job: Pick<Job, "result" | "pictures">) => job.result?.title || job.pictures?.title || "";

/** One change the owner asked for after watching the video. */
export interface JobEdit {
  note: string;
  at: string;
  status: "running" | "done" | "failed" | "cancelled";
  images?: number; // how many pictures came with the request
  seconds?: number;
  summary?: string; // what Claude says it changed
  error?: string;
}

export interface Settings {
  handle: string;
  style: string;
  voice: string;
  tone: string;
  length: number;
  ending: string;
  /** Language of the VIDEOS: an id from LANGS. */
  lang: string;
  /** Language of the Studio's own interface. */
  uiLang: UiLang;
  model: string; // "" = Claude Code's default
}

export const CATEGORIES = [
  { id: "trivia", label: "Trivia na wow", hint: "Nakakagulat na facts tungkol sa Pinoy", kind: "trivia" },
  { id: "tradisyon", label: "Tradisyon at pamahiin", hint: "Bakit natin ginagawa ang ginagawa natin", kind: "trivia" },
  { id: "isyu", label: "Isyu ngayon", hint: "Balita ngayong linggo, ipinaliwanag nang simple", kind: "trivia" },
  { id: "meme", label: "Funny meme trivia", hint: "Mga ugali at meme ng Pinoy, may paliwanag", kind: "trivia" },
  { id: "bagong-taon", label: "Bagong Taon / 2027", hint: "Mga kaugalian at darating sa susunod na taon", kind: "trivia" },
  { id: "kwento", label: "Funny kwento", hint: "Gawa-gawang kwento na may savage na punchline", kind: "story" },
  { id: "mindset", label: "Mindset: sino ka sa dalawa?", hint: "Dalawang ugali, magkatabi, isang aral. Madilim, kaunting salita", kind: "mindset" },
  { id: "sarili", label: "Sariling topic", hint: "Ikaw ang magbibigay ng idea", kind: "own" },
] as const;

/** Video lengths in seconds. Up to 60 is a Reel / Short; longer pieces take much longer to make. */
export const LENGTHS = [30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300] as const;
export const isLength = (v: unknown): v is number => typeof v === "number" && (LENGTHS as readonly number[]).includes(v);
export const lengthLabel = (s: number) => (s <= 60 ? `${s} s` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`);
/** About 12 spoken lines a minute. */
export const linesFor = (s: number): [number, number] => (s <= 30 ? [6, 7] : s <= 45 ? [9, 11] : [Math.round(s / 5), Math.round(s / 5) + 2]);
/** Rough minutes Claude needs to make it (measured: 45 s about 20 min, 2:36 about 50 min). */
export const makeMinutes = (s: number) => Math.round((10 + s * 0.26) / 5) * 5;

export const LANGS = [
  { id: "tagalog", label: "Tagalog", hint: "Purong Tagalog, halos walang halong English" },
  { id: "taglish", label: "Taglish", hint: "Tagalog na may halong English, gaya ng totoong usapan" },
  { id: "english", label: "English", hint: "English ang boses, caption, title at description" },
] as const;

export const ENDINGS = [
  { id: "comments", label: "Tanong sa comments" },
  { id: "tag", label: "I-tag ang tropa" },
  { id: "part2", label: "Follow para sa Part 2" },
  { id: "aral", label: "Aral" },
] as const;

export const TONES = [
  { id: "clean", label: "Clean", hint: "Walang mura, pinaka-safe sa reach" },
  { id: "light", label: "Light mura", hint: "Pucha, leche, awit" },
  { id: "tambay", label: "Tambay", hint: "Salitang kanto ngayon: ulti agad, sheesh, aray ko po, awit" },
] as const;

/** Picture posts: how many in one run. */
export const MAX_PICTURES = 8;
export const isCount = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= MAX_PICTURES;
/** Rough minutes for a set of n pictures (an estimate until real runs are measured). */
export const picturesMinutes = (n: number): [number, number] => [3 + n * 2, 6 + n * 4];

export const SIZES = [
  { id: "post", label: "Post", hint: "Feed ng Facebook at Instagram", w: 1080, h: 1350 },
  { id: "square", label: "Square", hint: "Parisukat: feed, group, Marketplace", w: 1080, h: 1080 },
  { id: "story", label: "Story", hint: "My Day, Story at Reels cover", w: 1080, h: 1920 },
  { id: "cover", label: "Cover", hint: "Cover photo ng Facebook page", w: 1640, h: 624 },
] as const;

export const GOALS = [
  { id: "mix", label: "Halo-halo", hint: "Iba-ibang pakay sa isang set" },
  { id: "comments", label: "Comments", hint: "Tanong na maikli lang ang sagot" },
  { id: "tags", label: "Tags", hint: "Mga uri ng tao: i-tag ang tropa" },
  { id: "shares", label: "Shares", hint: "Relatable na totoo, ipapasa sa iba" },
  { id: "saves", label: "Saves", hint: "Listahan o tips na ise-save" },
] as const;

/** ElevenLabs premade voices this account can use. */
export const VOICES = [
  { id: "TX3LPaxmHKxFdv7VOQHJ", label: "Liam", hint: "Energetic na lalaki" },
  { id: "cgSgspJ2msm6clMCkdW9", label: "Jessica", hint: "Masayahing babae" },
  { id: "JBFqnCBsd6RMkjVDRZzb", label: "George", hint: "Mahinahong storyteller" },
  { id: "nPczCjzI2devNBz1zQrb", label: "Brian", hint: "Malalim, seryoso" },
  { id: "EXAVITQu4vr4xnSDxMaL", label: "Sarah", hint: "Malinaw na babae, bagay sa English" },
  { id: "CwhRBWXzGAHq8TQ4Fs17", label: "Roger", hint: "Relaks na lalaki, bagay sa English" },
  { id: "IKne3meq5aSn9XLyUdCD", label: "Charlie", hint: "Bata-batang lalaki, palabiro" },
] as const;

/** Visual styles. All are drawn in code (no AI images, no extra cost); the last two use the 2.5D camera. */
export const ESTILO = [
  { id: "dark", label: "Dark Stickman", hint: "Ang orihinal: gabi, madilim, simple ang camera", thumb: "/styles/dark.jpg" },
  { id: "makasaysayan", label: "Makasaysayan", hint: "Makulay na lumang panahon, may lalim at zoom ang camera", thumb: "/styles/makasaysayan.jpg" },
  { id: "pop", label: "Makulay na Pop", hint: "Maliwanag at matingkad, may lalim at snap-zoom", thumb: "/styles/pop.jpg" },
] as const;

export const DEFAULT_SETTINGS: Settings = { style: "dark", handle: "YOUR PAGE", voice: VOICES[0].id, tone: "clean", length: 45, ending: "comments", lang: "taglish", uiLang: "tl", model: "" };
