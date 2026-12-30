#!/usr/bin/env node
/** One-off: add the videos made before the Studio existed to its library. Safe to re-run (it skips existing ones). */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const studio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const engine = path.resolve(studio, "..");
const ffmpeg = path.join(engine, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const tag = "Ikaw, sino sa tropa mo ang ganito? I-tag mo! 👇";
const VIDEOS = [
  { id: "seed-bagong-taon", slug: "bagong-taon", category: "bagong-taon", tone: "clean", ending: "comments", at: "2026-12-24T16:07:00+08:00",
    title: "Bakit tayo tumatalon tuwing Bagong Taon? 🤔",
    description: "Bakit tayo tumatalon tuwing Bagong Taon? 🤔 Ikaw, anong pamahiin ang ginagawa ninyo? I-comment mo! 👇",
    hashtags: ["#BagongTaon", "#Pamahiin", "#TriviaPH", "#AlamMoBa", "#NewYear2027", "#PinoyTrivia"],
    altHooks: ["Tumatalon ka rin ba tuwing Bagong Taon? Ito pala ang dahilan 😳", "3 pamahiin sa Bagong Taon na ginagawa mo, pero 'di mo alam kung bakit", "Bakit 12 bilog na prutas? May dahilan pala 'yan 🍊"],
    notes: "Test video: isinulat mula sa general knowledge at hindi na-source-check. I-verify muna ang linya tungkol sa impluwensya ng Tsino." },
  { id: "seed-senyas", slug: "senyas", category: "meme", tone: "clean", ending: "comments", at: "2026-12-24T16:29:00+08:00",
    title: "3 senyas ng Pinoy na hindi maintindihan ng foreigner 😂",
    description: "3 senyas ng Pinoy na hindi maintindihan ng foreigner 😂 Nguso, taas-kilay, at \"psst!\" Ikaw, anong senyas ang Pinoy na Pinoy? I-comment mo! 👇",
    hashtags: ["#PinoyTrivia", "#OnlyInThePhilippines", "#Nguso", "#Psst", "#AlamMoBa", "#PinoyHumor", "#TriviaPH"],
    altHooks: ["Hindi 'yan kiss. Turo 'yan. 😂", "Isang \"psst\" lang, lilingon ang buong kalye", "Mga senyas na Pinoy lang ang nakakaintindi"],
    notes: "Sa eyebrow close-up, medyo mukhang masungit ang mukha bago ang \"OO!\"." },
  { id: "seed-jomar", slug: "jomar", category: "kwento", tone: "light", ending: "tag", at: "2026-12-24T17:05:00+08:00",
    title: "Nag-upgrade ng Click para talunin ang NMAX… 'di niya inasahan 'to 💀",
    description: `Tatlong buwan nag-upgrade ng Click si Jomar para makipagkarera… tapos ganito ang nangyari 💀😂 ${tag}`,
    hashtags: ["#HondaClick", "#NMAX", "#MotorPH", "#RiderPH", "#PinoyHumor", "#Laughtrip", "#TropaGoals", "#Savage", "#KwentongMotor", "#PinoyMemes"],
    altHooks: ["₱16,500 sa pyesa, tapos ito lang pala ang ending 😭", "POV: nagpasikat ka sa tropa mong mas mayaman", "Tatlong buwan ng pancit canton para dito 💀"], notes: "" },
  { id: "seed-gym-crush", slug: "gym-crush", category: "kwento", tone: "light", ending: "tag", at: "2026-12-24T17:17:00+08:00",
    title: "Nag-gym para sa crush… 'di niya inasahan 'to 💀",
    description: `6 na buwan nag-gym si Tonton para mapansin ng crush niya… napansin nga 💀😂 ${tag}`,
    hashtags: ["#GymPH", "#Crush", "#PinoyHumor", "#Laughtrip", "#Savage", "#FriendzonePH", "#TropaGoals", "#PinoyMemes", "#KwentongPinoy"],
    altHooks: ["\"Grabe, ang laki mo na!\" (akala niya 'yun na) 😭", "POV: napansin ka na rin sa wakas ng crush mo", "6 na buwan, walang kanin, para dito 💀"], notes: "" },
  { id: "seed-boyet", slug: "boyet", category: "kwento", tone: "tambay", ending: "tag", at: "2026-12-24T17:35:00+08:00",
    title: "\"Sagot ko lahat, tol!\" …hanggang dumating ang listahan 💀",
    description: `"Sagot ko lahat, tol!" …hanggang dumating ang listahan ni Aling Nena 💀😂 ${tag}`,
    hashtags: ["#Tambay", "#Tropa", "#PinoyHumor", "#Laughtrip", "#Savage", "#Inuman", "#AlingNena", "#PinoyMemes", "#KwentongKanto", "#Awit"],
    altHooks: ["\"CR lang ako saglit, tol.\" (3 araw na) 💀", "Nagyabang na sagot niya lahat… bente lang pala ang laman ng bulsa 😭", "POV: 'yung tropa mong malakas manlibre pero walang pambayad"],
    notes: "May inuman sa kwento; minsan nababawasan ang reach ng content na may alak." },
];
const LABEL = { "bagong-taon": "Bagong Taon / 2027", meme: "Funny meme trivia", kwento: "Funny kwento" };

for (const v of VIDEOS) {
  const dir = path.join(studio, "data", "jobs", v.id);
  const mp4 = path.join(engine, "out", `${v.slug}.mp4`);
  if (existsSync(path.join(dir, "job.json"))) { console.log(`skip ${v.id} (already there)`); continue; }
  if (!existsSync(mp4)) { console.log(`skip ${v.id} (no out/${v.slug}.mp4)`); continue; }
  mkdirSync(dir, { recursive: true });
  const banner = spawnSync(ffmpeg, ["-hide_banner", "-i", mp4], { encoding: "utf8" }).stderr ?? "";
  const m = banner.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
  const thumb = path.join(dir, "thumb.jpg");
  spawnSync(ffmpeg, ["-v", "error", "-y", "-ss", "1.2", "-i", mp4, "-frames:v", "1", "-vf", "scale=540:-2", "-q:v", "4", thumb]);
  let script = [];
  try {
    const voice = JSON.parse((await import("node:fs")).readFileSync(path.join(engine, "src", "stories", { "bagong-taon": "bt", senyas: "sy", jomar: "jm", "gym-crush": "gy", boyet: "by" }[v.slug], "voice.json"), "utf8"));
    script = voice.map((l) => l.text);
  } catch { /* script is optional */ }
  writeFileSync(path.join(dir, "job.json"), JSON.stringify({
    id: v.id, status: "done", seeded: true, label: LABEL[v.category], createdAt: new Date(v.at).toISOString(), finishedAt: new Date(v.at).toISOString(),
    input: { category: v.category, idea: "", length: 45, ending: v.ending, tone: v.tone, voice: "TX3LPaxmHKxFdv7VOQHJ", handle: "YOUR PAGE" },
    stage: "done", stageLog: [], durationSec: m ? Math.round((Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 10) / 10 : undefined, hasThumb: existsSync(thumb),
    result: { slug: v.slug, mp4: `out/${v.slug}.mp4`, title: v.title, description: v.description, hashtags: v.hashtags, altHooks: v.altHooks, script, sources: [], notes: v.notes },
  }, null, 2));
  console.log(`added ${v.id}`);
}
