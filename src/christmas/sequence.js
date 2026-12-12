import prompts from "./prompts.js";
import colouring from "./colouring.js";
import { textIndex } from "./copy.js";

// One script powers the screen, the recording plan and the review packets.
// A technique can be used twice. The complete instruction belongs to a
// specific part of a specific lesson, while Help may be shared.
export function scriptFor(lesson, locale) {
  const column = textIndex(locale);
  const { id, steps } = lesson;
  const line = (phase, key, cue, text, strokes = 0) => ({
    phase, key: id + "/" + key, cue, caption: text[column], strokes,
  });
  return [
    line("see", "start", "notice", prompts[id].look),
    ...steps.map(({ text, cue, marks }, index) => line("drawing", index + 1, cue, text, marks.length)),
    line("colour", "colour", "colourHelp", colouring[id]),
    line("explore", "finish", "tryAgain", prompts[id].explore),
  ];
}
