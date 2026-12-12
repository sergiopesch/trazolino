import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkChristmas, checkLesson, checkPath, checkScore } from "../scripts/check-christmas.mjs";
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
