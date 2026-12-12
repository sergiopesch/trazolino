import prompts from "./prompts.js";
import { voice } from "./voices.js";
import { textIndex } from "./copy.js";

// Choose a colouring move for the picture rather than using a blanket fill.
const colourMoves = [
  "colour", "white", "colourInside", "light", "patch", "sparkle", "turnPage", "layer", "shade", "colourTip",
  "colourInside", "shade", "light", "white", "layer", "overlap", "sparkle", "colourSlow", "colourDepth", "patch",
  "layer", "white", "overlap", "colourInside", "colourTip", "colourDepth", "shade", "light", "colourSlow", "layer",
];
const lookingMoves = [
  "look","compare","outline","smallInside","look","outline","look","big","compare","look",
  "outline","compare","look","smallInside","outline","height","look","height","compare","big",
  "compare","smallInside","look","height","compare","big","outline","look","smallInside","near",
];

export function stagesFor(lesson, index, locale) {
  const column = textIndex(locale);
  const prompt = prompts[lesson.id];
  function step(phase, cue, text, marks = []) {
    const take = voice(locale, cue);
    return { phase, cue, caption: text?.[column] ?? take.text, take, strokes: marks.length };
  }
  return [
    step("see", lookingMoves[index], prompt.look),
    ...lesson.steps.map(({ cue, text, marks }) => step("drawing", cue, text, marks)),
    step("colour", colourMoves[index]),
    step("explore", index % 3 === 1 ? "celebrate" : "explore", prompt.explore),
  ];
}
