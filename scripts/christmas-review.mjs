// Offline review of the Christmas course. Only the ignored review directory
// is written. Use the same lesson sequence, voice lookups and clock as the app.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { checkChristmas } from "./check-christmas.mjs";
import { LOCALES, DEFAULT_LOCALE } from "../src/locale-registry.js";
import { translate } from "../src/ui-translations.js";
import beginner from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";
import { messages, textIndex } from "../src/christmas/copy.js";
import { PAGE, paint } from "../src/christmas/geometry.js";
import { musicUrl } from "../src/christmas/music.js";
import { SPEECH_RATE, stageTiming } from "../src/christmas/playback.js";
import { stagesFor } from "../src/christmas/stages.js";
import { voice } from "../src/christmas/voices.js";
import voices from "../src/christmas/voices.json" with { type: "json" };

const root = fileURLToPath(new URL("../", import.meta.url));
const lessons = [...beginner, ...intermediate, ...expert];
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
const fingerprint = data => sha(JSON.stringify(data));
const json = data => JSON.stringify(data, null, 2) + "\n";
const pending = "Native-speaker review and human listening are pending.";
const audioPath = clip => `media/${clip.sha256}.mp3`;

// The Christmas player has one Replay button and separate Pause and More time
// actions. Include the actual contexts rather than the original Cat controls.
const controls = {
  Setup: ["Ready to draw together?", "I’m the supervising adult. I’ll stay with my child throughout.",
    "Sound options", "Hear a hello", "setup.stopVoicePreview", "Hear the music", "Stop music check", "Let’s begin"],
  "Family settings": ["For grown-ups", "Music", "Music volume", "At our pace",
    "We choose when to start the next step.", "Still demonstrations", "Extra slow"],
  "Drawing and practice": ["Watch here. Draw on paper.", "Teacher demonstration — draw on your paper",
    "Guided lesson progress", "Lesson timeline", "Back", "lesson.pause", "Resume this step",
    "lesson.moreTime", "Continue lesson", "Replay", "Next step", "All the time you need.",
    "Your quiet colouring time.", "Your quiet drawing time."],
  Help: ["Help", "help.playHint", "help.stopHint", "Back to this step"],
  Interruptions: ["The drawing and sound are paused. We’ll stay right here.",
    "Sound couldn’t play. Try again, or read the written steps together.",
    "We paused because playback was interrupted. Nothing has moved ahead.",
    "I’m here with my child and ready to continue."],
  Finish: ["Finish for now", "Finish this little drawing?", "Stay with this drawing", "Finish drawing",
    "A drawing that’s yours.", "Your picture can tell its own story. Talk about it together, if you like.",
    "Choose another drawing", "Keep drawing"],
};

function labels(locale) {
  const rows = Object.entries(messages).map(([key, values]) => ({
    context: "Christmas", key, source: values[0], local: values[textIndex(locale)],
  }));
  for (const [context, keys] of Object.entries(controls)) {
    for (const key of keys) rows.push({ context, key, source: translate(DEFAULT_LOCALE, key), local: translate(locale, key) });
  }
  return rows;
}

// checkChristmas validates each MPEG-1 Layer III score frame first. Read the
// renderer's full Info tag and subtract encoder delay and end padding.
function scoreDuration(bytes) {
  const info = bytes.indexOf("Info");
  assert.equal(bytes.readUInt32BE(info + 4), 15, "Missing score timing metadata");
  const hz = [44100, 48000, 32000][(bytes[2] >> 2) & 3];
  const trim = bytes.readUIntBE(info + 120 + 21, 3);
  return Math.round(1000 * (bytes.readUInt32BE(info + 8) * 1152 - (trim >> 12) - (trim & 4095)) / hz);
}

// Bind each form to the bytes the reviewer can play offline. The voice check
// also verifies script and audio hashes, durations and speaker IDs.
function collectPackets() {
  execFileSync(process.execPath, ["scripts/christmas-voices.mjs", "--check"], { cwd: root });
  const coverage = checkChristmas();
  const assets = new Map();
  function asset(src) {
    if (!assets.has(src)) {
      const bytes = readFileSync(join(root, "public", src));
      const file = { src, bytes: bytes.length, sha256: sha(bytes) };
      if (src.startsWith("/christmas/music/")) file.durationMs = scoreDuration(bytes);
      assets.set(src, file);
    }
    return assets.get(src);
  }
  function script(lesson, index, locale) {
    const { voiceId } = voices[locale];
    function recording(key, { src, durationMs, text }) {
      return { key, voiceId, text, durationMs, playbackRate: SPEECH_RATE, ...asset(src) };
    }
    const stages = stagesFor(lesson, index, locale).map((stage, n) => {
      const { phase, cue, caption, take, strokes } = stage;
      const { demo, total } = stageTiming(stage, false);
      return {
        id: `${lesson.id}/${n + 1}/${cue}`, phase, cue, caption, strokes,
        demoMs: demo, quietMs: Number.isFinite(total) ? total - demo : null,
        instruction: recording(stage.key, take), hint: recording("help/" + cue, take.hint),
      };
    });
    return { locale, voiceId, title: lesson.title[textIndex(locale)],
      greeting: recording("welcome", voice(locale, "welcome")), stages };
  }
  const english = lessons.map((lesson, i) => script(lesson, i, DEFAULT_LOCALE));
  const packets = LOCALES.flatMap(({ id: locale, textLocale, name, region }) => {
    const messages = labels(locale);
    return lessons.map((lesson, index) => {
      const source = english[index];
      const local = locale === DEFAULT_LOCALE ? source : script(lesson, index, locale);
      const level = ["beginner", "intermediate", "expert"][Math.floor(index / 10)];
      const music = asset(musicUrl(index));
      const drawing = lesson.steps.map(step => step.marks.map(paint));
      const identity = {
        sourceSha256: fingerprint(source), localizedSha256: fingerprint(local),
        drawingSha256: fingerprint({ page: PAGE, drawing }), interfaceSha256: fingerprint(messages),
        musicSha256: music.sha256, stageIds: local.stages.map(s => s.id),
      };
      return { locale, lessonId: lesson.id, textLocale, name, region: translate(locale, region),
        level, identity, source, local, music, messages, drawing };
    });
  });
  assert.equal(packets.length, coverage.combinations);
  assert.equal(assets.size, coverage.recordings + coverage.scores);
  return { packets, assets, coverage };
}

function worksheet({ locale, lessonId, identity }) {
  return {
    schemaVersion: 1, edition: "christmas", locale, lessonId, identity, appRevision: "",
    reviews: ["editorial", "native-language", "device-audio", "accessibility", "family"].map(type => ({
      type, status: "pending", reviewer: "", date: "", deviceAndSetup: "", observations: "", issues: [],
    })),
  };
}

export function verifyReviewIdentity(form) {
  const packet = collectPackets().packets.find(p => p.lessonId === form.lessonId && p.locale === form.locale);
  assert(packet, "Unknown Christmas lesson or locale");
  const expected = worksheet(packet);
  for (const field of ["schemaVersion", "edition", "identity"]) {
    assert.deepEqual(form[field], expected[field], `Changed ${field}. Recheck the lesson before using this form.`);
  }
}

// Render as local HTML. Nothing runs on page load, including audio playback.
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const lang = (locale, text) => `<span lang="${esc(locale)}">${esc(text)}</span>`;
const page = (title, body) => `<!doctype html>
<html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Trazolino</title>
<style>
body{max-width:65rem;margin:auto;padding:1rem;background:#f8f6ef;color:#173b31;font:1rem/1.5 system-ui;overflow-wrap:anywhere}
h1,h2{line-height:1.2}a{color:#085850}strong,h2{color:#922438}
section,article{background:white;border:1px solid #c7d4cc;border-radius:1rem;padding:1rem;margin:1rem 0}
article{display:grid;grid-template-columns:1fr 2fr;gap:1.5rem;break-inside:avoid}
svg{width:100%;max-width:20rem}audio{display:block;width:min(100%,24rem);margin:.5rem 0}
small,summary{color:#435c53}summary{cursor:pointer}table{border-collapse:collapse;width:100%}
th,td{text-align:left;vertical-align:top;border-bottom:1px solid #ddd;padding:.5rem}li{margin:.4rem 0}
@media(max-width:42rem){article{display:block}svg{max-width:13rem}td,th{padding:.2rem}table{table-layout:fixed}}
</style><body><main>${body}</main></body></html>\n`;

// Show new marks in red on an outline for editorial comparison. This is a
// stationary annotation of authored strokes, independent of the app renderer.
function picture(drawing, n, phase) {
  const full = phase !== "drawing";
  const visible = full ? drawing : drawing.slice(0, n);
  const fills = full ? visible.flat().filter(m => m.fill !== "none")
    .map(m => `<path d="${esc(m.paintD)}" fill="${esc(m.fill)}"/>`).join("") : "";
  const lines = visible.flatMap((marks, i) => marks.map(({ d, stroke, strokeWidth }) =>
    `<path d="${esc(d)}" fill="none" stroke="${full ? esc(stroke) : i === n - 1 ? "#af1631" : "#647871"}" stroke-width="${strokeWidth}"/>`)).join("");
  return `<svg viewBox="0 0 ${PAGE.w} ${PAGE.h}" stroke-linecap="round" stroke-linejoin="round" role="img"
    aria-label="${full ? "Completed drawing" : "Drawing through this step, new marks in red"}">${fills}${lines}</svg>`;
}

function player(title, clip, locale, source) {
  const transcript = clip.text ? lang(locale, clip.text) : "";
  const original = source && locale !== DEFAULT_LOCALE
    ? `<br><small>English source · ${esc(source.text)} · <a href="../${audioPath(source)}">MP3</a></small>` : "";
  return `<p><strong>${title}</strong> · ${clip.durationMs} ms<br>${transcript}${original}</p>
    <audio controls preload="none" aria-label="${title}" src="../${audioPath(clip)}"></audio>
    <details><summary>Recording and SHA-256</summary><code>${esc(clip.key || "music")}<br>${esc(clip.src)}
    <br>${clip.bytes} bytes · ${clip.sha256}</code></details>`;
}

function render(packet) {
  const { lessonId, locale, source, local, messages, music, drawing } = packet;
  const stages = local.stages.map((stage, i) => {
    const en = source.stages[i];
    const quiet = stage.quietMs === null ? "Open-ended" : `${stage.quietMs / 1000} s of quiet practice`;
    return `<article id="step-${i + 1}"><div>
      <h2>${i + 1}. ${lang(locale, messages.find(m => m.key === stage.phase).local)}</h2>
      <code>${stage.id}</code>${picture(drawing, i, stage.phase)}
      <small>${stage.strokes} new strokes · ${stage.demoMs / 1000} s demonstration · ${quiet}</small></div>
      <div><strong>On screen</strong><p>${lang(locale, stage.caption)}</p>
      ${locale === DEFAULT_LOCALE ? "" : `<small>English source · ${esc(en.caption)}</small>`}
      ${player("Teacher", stage.instruction, locale, en.instruction)}
      ${player("Help", stage.hint, locale, en.hint)}</div></article>`;
  }).join("\n");
  const rows = messages.map(({ context, key, source, local }) =>
    `<tr><th scope="row">${esc(context)}<br><small>${esc(key)}</small></th><td>${esc(source)}</td><td>${lang(locale, local)}</td></tr>`).join("");
  return page(local.title, `<a href="../index.html#${locale}">All lessons</a> ·
    <a href="${lessonId}.review.json">Review form</a> · <a href="${lessonId}.json">Evidence and hashes</a> ·
    <a href="#labels">Controls and adult guidance</a>
    <h1>${lang(locale, local.title)} · ${locale}</h1>
    <p>${esc(source.title)} · ${packet.level} · ${esc(packet.name)} (${esc(packet.region)}) · Voice <code>${esc(local.voiceId)}</code></p>
    <p>${pending} Start quietly. Listen for words cut short and check that each spoken instruction matches the caption and the marks in red.
    The adult and child read the caption together. Check the full sequence and timing in the app too.</p>
    <p>These players use the original speed. The lesson requests ${SPEECH_RATE}× speed with pitch preservation.</p>
    <section>${player("Adult setup greeting", local.greeting, locale, source.greeting)}
    ${player("Lesson music", music, locale)}</section>
    ${stages}
    <section id="labels"><h2>Controls and adult guidance</h2>
    <p>Pause holds the lesson and silences sound. More time keeps the current step open.
    Replay repeats this step. Check the visible wording and accessible names in context.</p>
    <table><thead><tr><th>Context and ID</th><th>English source</th><th>${locale}</th></tr></thead>
    <tbody>${rows}</tbody></table></section><a href="../index.html#${locale}">All lessons</a>`);
}

export function writeReviewPackets({ output = join(root, "output/christmas-review") } = {}) {
  const { packets, assets, coverage } = collectPackets();
  mkdirSync(output, { recursive: true });
  const destination = mkdtempSync(join(output, "catalogue-"));
  const write = (path, data) => writeFileSync(join(destination, path), data);
  mkdirSync(join(destination, "media"));
  for (const asset of assets.values()) {
    const bytes = readFileSync(join(root, "public", asset.src));
    assert.equal(sha(bytes), asset.sha256, asset.src);
    write(audioPath(asset), bytes);
  }
  for (const { id } of LOCALES) mkdirSync(join(destination, id));
  const entries = packets.map(packet => {
    const { locale, lessonId, identity, level, local } = packet;
    const base = `${locale}/${lessonId}`;
    write(base + ".html", render(packet));
    write(base + ".review.json", json(worksheet(packet)));
    write(base + ".json", json(packet));
    return { locale, lessonId, title: local.title, level, stages: local.stages.length,
      packet: base + ".html", evidence: base + ".json", form: base + ".review.json",
      nativeReview: "pending", humanListening: "pending", identity };
  });
  write("catalogue.json", json({ schemaVersion: 1, edition: "christmas", coverage, entries }));
  const list = LOCALES.map(({ id, name, region }) => {
    const items = entries.filter(e => e.locale === id).map(e =>
      `<li>${e.level} · <a href="${e.packet}">${lang(id, e.title)}</a> · <a href="${e.form}">form</a></li>`).join("");
    return `<section id="${id}"><h2>${esc(name)} · ${esc(translate(id, region))} (${id})</h2><ol>${items}</ol></section>`;
  }).join("");
  write("index.html", page("Christmas review", `<h1>Trazolino · Christmas review</h1><p>${pending}</p>
    <p>Choose a lesson, then save its JSON review form. Record the reviewer, date, device, app revision and observations separately for each review type.
    For each issue include the stage or control ID, exact words, audio SHA-256 where relevant, suggested change and reason.
    Keep identifying child data out of the form.</p>
    <p>Use the <a href="acceptance-checklist.md">device and family checklist</a>. These static drawings show the authored marks.
    Try Help, quiet time and a full music loop in the app with an adult present.</p>
    <nav>${LOCALES.map(({id}) => `<a href="#${id}">${id}</a>`).join(" · ")}</nav>${list}`));
  write("README.md", `# Christmas review\n\nOpen [the offline index](index.html) and keep the media folder alongside it.
${pending} Save completed worksheets separately. See [acceptance checklist](acceptance-checklist.md)
and [recording provenance](voices.md). The [catalogue](catalogue.json) lists all packets.\n`);
  write("acceptance-checklist.md", readFileSync(join(root, "docs/localization/acceptance-checklist.md")));
  write("voices.md", readFileSync(join(root, "public/christmas/voices/NOTICE.md"), "utf8")
    .replace("/narration/NOTICE.md", "original-recordings.md"));
  write("original-recordings.md", readFileSync(join(root, "public/narration/NOTICE.md")));
  return { output: destination, packets: entries.length, recordingReferences: coverage.stages * 2, ...coverage };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { output: { type: "string" }, verify: { type: "string" } } });
  if (values.verify) {
    verifyReviewIdentity(JSON.parse(readFileSync(values.verify, "utf8")));
    console.log("This form matches the current Christmas lesson. Human review status remains independent.");
  } else {
    console.log(json(writeReviewPackets(values)));
  }
}
