// The Christmas course has its own script and locally generated audio.
// Check the product that families actually play against its authoring data.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { LOCALES } from "../src/locale-registry.js";
import beginner from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";
import { musicUrl } from "../src/christmas/music.js";
import { PAGE, paint } from "../src/christmas/geometry.js";
import { messages, textIndex } from "../src/christmas/copy.js";
import { stagesFor } from "../src/christmas/stages.js";
import prompts from "../src/christmas/prompts.js";
import directory from "../src/christmas/directory.json" with { type: "json" };
import { identity, speakers, greetings } from "../src/christmas/speakers.js";
import colouring from "../src/christmas/colouring.js";
import guidance from "../src/christmas/guidance.js";
import { voice } from "../src/christmas/voices.js";
import voices from "../src/christmas/voices.json" with { type: "json" };

const written = ["en-GB", "es-419", "es-ES", "fr-FR", "de-DE", "it-IT", "nl-NL"];
const text = (value, label) => assert(typeof value === "string" && value.trim(), label);
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const readAsset = src => readFileSync(new URL("../public" + src, import.meta.url));

function translations(values, label) {
  assert(Array.isArray(values) && values.length === written.length, label);
  written.forEach((locale, i) => text(values[i], `${label} / ${locale}`));
}

// One move per pen contact. Check the course's SVG command subset before
// browsers can silently discard a malformed suffix. Bézier controls can sit
// outside the paper, so sample the curve itself, including both endpoints.
const arity = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, Z: 0 };
function interpolate(values, t) {
  while (values.length > 1) {
    values = values.slice(1).map((value, i) => values[i] * (1 - t) + value * t);
  }
  return values[0];
}

export function checkPath(d, margin, label) {
  assert(typeof d === "string" && /^M/.test(d) && !/,[\s]*(?:,|[a-z]|$)|[a-z]\s*,/i.test(d), label);
  const commands = d.match(/[a-z][^a-z]*/gi);
  let x = 0, y = 0, moved = false;
  for (const [i, command] of commands.entries()) {
    const kind = command[0].toUpperCase();
    const values = (command.slice(1).match(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)|[^\s,]/g) ?? []).map(Number);
    assert(values.length === arity[kind] && values.every(Number.isFinite), `${label}: ${command}`);
    if (kind === "Z") {
      assert.equal(i, commands.length - 1, label);
      break;
    }
    assert(i === 0 || kind !== "M", `${label}: split distinct gestures`);
    const relative = command[0] !== kind;
    const xs = [x], ys = [y];
    for (let n = 0; n < values.length; n += 2) {
      xs.push(kind === "V" ? x : values[n] + (relative ? x : 0));
      ys.push(kind === "H" ? y : values[kind === "V" ? n : n + 1] + (relative ? y : 0));
    }
    for (let k = i && xs.length > 2 ? 0 : 24; k <= 24; k++) {
      const px = interpolate(xs, k / 24), py = interpolate(ys, k / 24);
      assert(px >= margin && px <= PAGE.w - margin && py >= margin && py <= PAGE.h - margin,
        `${label}: outside paper at ${px}, ${py}`);
      if (i && (px !== x || py !== y)) moved = true;
    }
    x = xs.at(-1);
    y = ys.at(-1);
  }
  assert(moved, `${label}: empty gesture`);
}

export function checkLesson({ id, title, steps }) {
  assert.match(id, /^[a-z][a-z0-9-]*$/);
  translations(title, id + " title");
  assert(Array.isArray(steps) && steps.length > 1, id);
  for (const [i, step] of steps.entries()) {
    const label = `${id} step ${i + 1}`;
    translations(step.text, label);
    text(step.cue, label + " cue");
    assert(Array.isArray(step.marks) && step.marks.length, label + " gestures");
    for (const [n, tuple] of step.marks.entries()) {
      const context = `${label} mark ${n + 1}`;
      assert(Array.isArray(tuple) && tuple.length <= 5, context);
      const [d, fill, stroke, , paintD] = tuple;
      const width = paint(tuple).strokeWidth;
      assert(Number.isFinite(width) && width > 0, context + " width");
      for (const colour of [fill, stroke]) {
        if (colour != null) assert.match(colour, /^#[a-f0-9]{6}$/i, context);
      }
      checkPath(d, width / 2, context);
      if (paintD !== undefined) {
        assert(fill, context + " missing fill");
        checkPath(paintD, 0, context + " paint");
      }
    }
  }
}

// The offline renderer emits MPEG-1 Layer III with a frame-count/byte-count
// Info header. Verify the declared stream length without requiring FFmpeg in CI.
export function checkScore(bytes, label) {
  const info = bytes.indexOf("Info");
  assert(info > 0 && info < 128 && info + 16 <= bytes.length, label);
  assert.equal(bytes.readUInt16BE(0) & 0xfffe, 0xfffa, label);
  assert.equal(bytes.readUInt32BE(info + 4) & 3, 3, label);
  assert(bytes.readUInt32BE(info + 8) > 1, label);
  assert.equal(bytes.readUInt32BE(info + 12), bytes.length, label + " truncated score");
  // The Info frame precedes the declared audio frames. Check every sync word
  // and length so a damaged frame can't hide behind a plausible file size.
  const rates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  const samples = [44100, 48000, 32000];
  let offset = 0;
  for (let n = 0; n <= bytes.readUInt32BE(info + 8); n++) {
    assert(offset + 4 <= bytes.length, label + " missing frame");
    assert.equal(bytes.readUInt16BE(offset) & 0xfffe, 0xfffa, label + " damaged frame");
    const descriptor = bytes[offset + 2];
    const rate = rates[descriptor >> 4], sampleRate = samples[(descriptor >> 2) & 3];
    assert(rate && sampleRate, label);
    offset += Math.floor(144000 * rate / sampleRate) + ((descriptor >> 1) & 1);
  }
  assert.equal(offset, bytes.length, label + " frame count mismatch");
}

function checkClip(clip, locale, hashes, key, expectedText) {
  const { src, text: spoken, durationMs } = clip;
  const [expectedHash, length] = voices[locale].clips[key];
  assert.equal(spoken, expectedText, locale + " transcript " + key);
  assert(Number.isSafeInteger(durationMs) && durationMs > 0 && durationMs === length, key);
  assert.match(expectedHash, /^[a-f0-9]{64}$/);
  assert.equal(src, "/christmas/voices/" + locale + "/" + expectedHash + ".mp3", key);
  if (!hashes.has(src)) hashes.set(src, digest(readAsset(src)));
  assert.equal(hashes.get(src), expectedHash, src);
}

export function checkChristmas() {
  const courses = [beginner, intermediate, expert];
  assert.deepEqual(courses.map(group => group.length), [10, 10, 10]);
  const lessons = courses.flat();
  const ids = new Set(lessons.map(lesson => lesson.id));
  assert.equal(ids.size, lessons.length, "Duplicate Christmas lesson");
  assert.deepEqual(new Set(Object.keys(prompts)), ids, "Missing or stale family prompts");
  assert.equal(LOCALES.length, 9);
  assert.deepEqual(new Set(Object.keys(voices)), new Set(LOCALES.map(locale => locale.id)));
  assert.equal(new Set(Object.values(voices).map(bank => bank.voiceId)).size, LOCALES.length);
  assert.deepEqual(new Set(Object.keys(colouring)), ids, "Missing or stale colour demonstration");
  for (const [key, labels] of Object.entries(guidance)) translations(labels, key);
  for (const [key, labels] of Object.entries(messages)) translations(labels, key);

  const recordings = new Map(), scores = new Set();
  for (const [index, lesson] of lessons.entries()) {
    checkLesson(lesson);
    const prompt = prompts[lesson.id];
    translations(colouring[lesson.id], lesson.id + " colour");
    translations(prompt.look, lesson.id + " observation");
    translations(prompt.explore, lesson.id + " exploration");
    const src = musicUrl(index);
    assert.match(src, /^\/christmas\/music\/\d+\.mp3$/);
    const bytes = readAsset(src);
    checkScore(bytes, src);
    scores.add(digest(bytes));
  }
  assert.equal(scores.size, lessons.length, "Each drawing needs its own score");

  const listings = directory.flat();
  let combinations = 0, stages = 0;
  for (const { id: locale, textLocale } of LOCALES) {
    const column = textIndex(locale);
    assert.equal(written[column], textLocale, locale);
    assert.equal(voices[locale].voiceId, identity(speakers[locale]), locale);
    assert.equal(new Set(lessons.map(lesson => lesson.title[column])).size, lessons.length, locale);
    checkClip(voice(locale, "welcome"), locale, recordings, "welcome", greetings[column]);
    for (const [index, lesson] of lessons.entries()) {
      const label = locale + " " + lesson.id;
      const sequence = stagesFor(lesson, index, locale);
      const listing = listings[index];
      assert.equal(listing.id, lesson.id, label);
      assert.equal(listing.title[column], lesson.title[column], label);
      assert.equal(listing.count, sequence.length, label);
      assert.deepEqual(sequence.map(s => s.phase),
        ["see", ...lesson.steps.map(() => "drawing"), "colour", "explore"], label);
      assert.equal(new Set(sequence.map(s => s.take.src)).size, sequence.length,
        label + " repeats a recording");
      assert.equal(sequence[0].caption, prompts[lesson.id].look[column], label);
      assert.equal(sequence.at(-1).caption, prompts[lesson.id].explore[column], label);
      for (const [i, stage] of sequence.entries()) {
        const { cue, take, caption, strokes, key } = stage;
        const context = `${label}, stage ${i + 1}`;
        text(caption, context);
        if (stage.phase === "drawing") {
          const authored = lesson.steps[i - 1];
          assert.equal(cue, authored.cue, context);
          assert.equal(caption, authored.text[column], context);
          assert.equal(strokes, authored.marks.length, context);
        }
        assert.notEqual(take.src, take.hint.src, context);
        checkClip(take, locale, recordings, key, caption);
        checkClip(take.hint, locale, recordings, "help/" + cue, guidance[cue][column]);
      }
      combinations++;
      stages += sequence.length;
    }
  }
  return { lessons: lessons.length, combinations, stages, recordings: recordings.size, scores: scores.size };
}

if (import.meta.main) {
  const report = checkChristmas();
  console.log(`Christmas checks passed for ${report.combinations} lesson and voice combinations, ` +
    `${report.stages} stages, ${report.recordings} voice files and ${report.scores} scores.`);
}
