// Offline planner, importer and integrity check. The build never runs TTS.
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import beginner from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";
import { scriptFor } from "../src/christmas/sequence.js";
import { textIndex } from "../src/christmas/copy.js";
import { speakers, greetings, identity } from "../src/christmas/speakers.js";
import guidance from "../src/christmas/guidance.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const target = join(root, "src/christmas/voices.json");
const output = join(root, "public/christmas/voices");
const digest = value => createHash("sha256").update(value).digest("hex");
const read = path => JSON.parse(readFileSync(path, "utf8"));
const { values: options } = parseArgs({ options: {
  plan: { type: "string" }, import: { type: "string" }, check: { type: "boolean" },
}});
assert.equal(Object.keys(options).length, 1, "Use --plan file, --import directory or --check");

const plan = {};
const proposed = {};
const changed = [];
const installed = options.check && read(target);
const ids = new Set();
const lessons = [...beginner, ...intermediate, ...expert];
for (const [locale, spec] of Object.entries(speakers)) {
  const column = textIndex(locale);
  const requests = { welcome: greetings[column] };
  for (const lesson of lessons) {
    for (const { key, cue, caption } of scriptFor(lesson, locale)) {
      assert(!Object.hasOwn(requests, key), key);
      requests[key] = caption;
      requests["help/" + cue] = guidance[cue]?.[column];
    }
  }
  for (const [key, words] of Object.entries(requests)) assert(words?.trim(), locale + "/" + key);
  plan[locale] = { ...spec, texts: [...new Set(Object.values(requests))] };
  if (options.plan) continue;
  const voiceId = identity(spec);
  const binding = digest(JSON.stringify([spec, requests]));
  const clips = {};
  const hashes = new Map();
  for (const [key, text] of Object.entries(requests)) {
    const request = JSON.stringify([spec.model, spec.speaker, Math.round(spec.pace * 100), text]);
    const fingerprint = digest(request);
    let hash, durationMs, bytes;
    if (options.import) {
      const base = resolve(options.import, locale, fingerprint);
      const take = read(base + ".json");
      for (const [field, value] of Object.entries({ ...spec, text })) assert.equal(take[field], value, base);
      assert(take.peak > 0.04 && take.peak < .97 && take.lufs > -24 && take.lufs < -17, base);
      bytes = readFileSync(base + ".mp3");
      hash = take.sha256;
      durationMs = take.durationMs;
    } else {
      assert.equal(installed[locale]?.binding, binding, "Stale Christmas script for " + locale);
      [hash, durationMs] = installed[locale].clips[key];
    }
    assert.match(hash, /^[a-f0-9]{64}$/);
    assert(Number.isInteger(durationMs) && durationMs >= 500 && durationMs < 30000, key);
    const file = join(output, locale, hash + ".mp3");
    if (!hashes.has(hash)) {
      const mp3 = bytes ?? readFileSync(file);
      assert.equal(digest(mp3), hash, key);
      if (bytes) changed.push([file, bytes]);
      // Hash the text and the measured duration with this exact speaker and file.
      hashes.set(hash, [text, durationMs]);
    } else assert.deepEqual(hashes.get(hash), [text, durationMs]);
    ids.add(hash);
    clips[key] = [hash, durationMs];
  }
  const signature = digest(JSON.stringify([binding, clips]));
  proposed[locale] = { voiceId, binding, signature, clips };
  if (options.check) {
    const files = readdirSync(join(output, locale)).filter(file => file.endsWith(".mp3"));
    assert.deepEqual(new Set(files), new Set([...hashes.keys()].map(id => id + ".mp3")), locale);
  }
}
if (options.plan) {
  writeFileSync(options.plan, JSON.stringify(plan, null, 2) + "\n");
} else if (options.import) {
  // Stage all inputs successfully before writing a single indexed file.
  for (const locale of Object.keys(speakers)) mkdirSync(join(output, locale), { recursive: true });
  for (const [file, bytes] of changed) writeFileSync(file, bytes);
  writeFileSync(target, JSON.stringify(proposed, null, 2) + "\n");
} else {
  assert.deepEqual(installed, proposed, "Speech catalogue changed. Re-import from checked audio.");
}
const total = Object.values(plan).reduce((n, group) => n + group.texts.length, 0);
if (!options.plan) assert.equal(ids.size, total, "Unintended reuse of one voice for another region");
console.log(total, "unique Christmas recordings for", Object.keys(speakers).length, "voices");
