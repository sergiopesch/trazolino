import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkChristmas, checkLesson, checkPath, checkScore } from "../scripts/check-christmas.mjs";
import { stagesFor } from "../src/christmas/stages.js";
import { stageTiming, SPEECH_RATE, tailGain } from "../src/christmas/playback.js";
import { LOCALES } from "../src/locale-registry.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";
import beginner from "../src/christmas/beginner.js";
import { frameForMark, paint, solidFill } from "../src/christmas/geometry.js";
import { voice } from "../src/christmas/voices.js";
import { musicUrl } from "../src/christmas/music.js";

test("all thirty lessons pair authored gestures, family prompts, local narration, hints and music across nine voices", () => {
  const result = checkChristmas();
  assert.equal(result.lessons, 30);
  assert.equal(result.combinations, 270);
  assert.equal(result.scores, 30);
});

test("a missing caption, cue, gesture or malformed colour cannot silently ship", () => {
  for (const damage of [
    lesson => lesson.title.pop(),
    lesson => { lesson.steps[0].text[2] = " "; },
    lesson => { lesson.steps[0].cue = ""; },
    lesson => { lesson.steps[0].marks = []; },
    lesson => { lesson.steps[0].marks[0][1] = "url(external)"; },
    lesson => { lesson.steps[0].marks[0][3] = NaN; },
  ]) {
    const broken = structuredClone(beginner[0]);
    damage(broken);
    assert.throws(() => checkLesson(broken), assert.AssertionError);
  }
});

test("reject unknown speakers, techniques and out-of-range tracks instead of substituting another lesson", () => {
  assert.throws(() => voice("unknown", "welcome"), RangeError);
  assert.throws(() => voice("en-IE", "missing"), RangeError);
  for (const index of [-1, 30, 0.5]) assert.throws(() => musicUrl(index), RangeError);
  const bytes = readFileSync(new URL("../public" + musicUrl(0), import.meta.url));
  assert.throws(() => checkScore(bytes.subarray(0, -1), "first score"), /truncated score/);
});

test("the board follows one continuous, in-frame gesture and permits curved control handles outside the page", () => {
  checkPath("M10 50 Q60 -10 110 50 h20 v10", 2, "valid curve");
  for (const path of [
    "M10 20", "M10 20L10 20", "M10 20 L40", "M10 20 L50 60 M70 80",
    "M10 20 C0 -200 100 -200 110 20", "M10 20 L319 79", "M10 20 QNaN 40 120 80",
  ]) assert.throws(() => checkPath(path, 2, "test"), assert.AssertionError);
});

test("a fill can meet a previous edge without tracing it again or closing an open pencil line", () => {
  const line = "M10 10 L30 30", contour = line + " H10Z";
  const mark = paint([line, "#ff0000", undefined, 4, contour]);
  assert.equal(solidFill(mark.paintD, mark.fill).d, contour);
  assert.equal(mark.d, line);
  assert.equal(paint([line]).paintD, line);
  assert.equal(solidFill(line, mark.fill).d, line + "Z");
});

test("the pencil moves between gestures by length, hides future steps and rewinds without residual colour", () => {
  const board = { steps: 2, colourWeight: 100 };
  const marks = [
    { index: 0, start: 0, total: 100, weight: 25, coloured: true, colourStart: 0 },
    { index: 0, start: 25, total: 100, weight: 75, coloured: true, colourStart: 25 },
    { index: 1, start: 0, total: 40, weight: 40, coloured: false, colourStart: 100 },
  ];
  const frame = (step, progress) => marks.map(mark => frameForMark(mark, board, step, progress));
  const first = frame(0, 0.125);
  assert.deepEqual(first.map(mark => mark.outline), [0.5, 0, 0]);
  assert.deepEqual(frame(0, 0.25).map(mark => mark.active), [false, true, false]);
  assert.deepEqual(frame(0, 1).map(mark => mark.outline), [1, 1, 0]);
  assert.deepEqual(frame(1, 0.5).map(mark => mark.outline), [1, 1, 0.5]);
  assert.deepEqual(frame(1, 1).map(mark => mark.colour), [0, 0, 0]);
  assert.deepEqual(frame(2, 0.625).map(mark => mark.colour), [1, 0.5, 0]);
  assert.deepEqual(frame(2, 1).map(mark => mark.colour), [1, 1, 0]);
  assert.deepEqual(frame(3, 0), frame(-1, 1));
  assert.deepEqual(frame(0, 0.125), first);
});

test("the pencil travels without drawing for 350 ms between strokes, including at a slower pace", () => {
  const board = { steps: 1, colourWeight: 0 };
  const marks = [0, 1].map(order => ({
    index: 0, order, count: 2, total: 100, start: order * 50, weight: 50, coloured: false,
  }));
  for (const reveal of [5000, 7500]) {
    const frame = ms => marks.map(mark => frameForMark(mark, board, 0, ms / reveal, reveal));
    const half = reveal / 2;
    const [first, second] = frame(half);
    assert.equal(first.outline, 1);
    assert.equal(second.outline, 0);
    assert.ok(Math.abs(first.lift - 0.5) < 1e-6);
    assert.equal(second.lift, null);
    assert.equal(frame(half - 176)[0].active, true);
    assert.equal(frame(half + 176)[1].active, true);
    assert.deepEqual(frame(reveal).map(mark => [mark.outline, mark.lift]), [[1, null], [1, null]]);
  }
});

test("moving a lesson in the library cannot swap its spoken observation, colouring or independent idea", () => {
  const lessons = [...beginner, ...intermediate, ...expert];
  for (const lesson of lessons) {
    const a = stagesFor(lesson, 0, "es-419"), b = stagesFor(lesson, 29, "es-419");
    assert.deepEqual(a, b);
    assert.deepEqual([a[0].key, a.at(-2).key, a.at(-1).key],
      ["start", "colour", "finish"].map(part => lesson.id + "/" + part));
  }
});

test("every movement, observation and colour invitation speaks exactly the visible instruction", () => {
  for (const { id } of LOCALES) {
    const introductions = new Set();
    for (const lesson of [...beginner, ...intermediate, ...expert]) {
      const stages = stagesFor(lesson, 0, id);
      introductions.add(stages[0].take.src);
      assert.equal(stages[0].phase, "see");
      for (const { key, caption, take } of stages) {
        assert.equal(take.text, caption, key);
        assert(take.src.startsWith("/christmas/voices/" + id + "/"));
        assert(take.hint.src.startsWith("/christmas/voices/" + id + "/"));
        assert.notEqual(take.src, take.hint.src);
      }
    }
    assert.equal(introductions.size, 30);
  }
});

test("all regional demonstrations reserve speech time, a pencil lift and a separate practice window", () => {
  for (const {id} of LOCALES) {
    for (const [i, lesson] of [...beginner, ...intermediate, ...expert].entries()) {
      for (const stage of stagesFor(lesson, i, id)) {
        const timing = stageTiming(stage, false), slow = stageTiming(stage, true);
        const duration = stage.take.durationMs / SPEECH_RATE;
        assert.ok(timing.demo >= duration + 1200);
        if (stage.phase === "drawing") {
          assert.ok(timing.lead + timing.reveal + 0.001 >= duration);
          assert.ok(timing.reveal >= stage.strokes * 2000 + (stage.strokes - 1) * 350);
          assert.ok(slow.reveal > timing.reveal);
          assert.ok(timing.total - timing.demo >= 40000);
        }
        if (stage.phase === "explore") assert.equal(timing.total, Infinity);
        else assert.ok(slow.total > timing.total);
      }
    }
  }
});

test("a short speech release mutes the encoder tail and leaves earlier words at full volume", () => {
  assert.equal(tailGain(2), 1);
  assert.equal(tailGain(0.08), 1);
  assert.ok(Math.abs(tailGain(0.046) - 0.5) < 0.00001);
  assert.equal(tailGain(0.02), 0);
  assert.equal(tailGain(-0.01), 0);
});
