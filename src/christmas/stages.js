import prompts from "./prompts.js";
import { voice } from "./voices.js";
import { textIndex } from "./copy.js";

// Bind observation, colouring and independent variation to the drawing ID.
// Inserting a drawing in the catalogue must never move another lesson's audio.
export const lessonCues = {
  tree: ["taperLook", "colour", "explore"],
  snowman: ["bodyLook", "snowColour", "explore"],
  cane: ["outline", "colourPattern", "explore"],
  ornament: ["smallInside", "colourSpots", "explore"],
  gift: ["height", "patch", "explore"],
  hat: ["outline", "sparkle", "explore"],
  mitten: ["look", "turnPage", "celebrate"],
  stocking: ["big", "white", "explore"],
  holly: ["compare", "colourInside", "explore"],
  bell: ["taperLook", "colourTip", "celebrate"],
  gingerbread: ["outline", "colourInside", "explore"],
  reindeer: ["faceLook", "light", "explore"],
  cocoa: ["cupLook", "cupColour", "cupExplore"],
  santa: ["outline", "white", "explore"],
  wreath: ["smallInside", "colourSpots", "explore"],
  penguin: ["height", "white", "explore"],
  snowflake: ["look", "sparkle", "celebrate"],
  nutcracker: ["height", "colourSlow", "explore"],
  candle: ["compare", "colourTip", "explore"],
  elf: ["faceLook", "patch", "explore"],
  cottage: ["cottageLook", "houseColour", "houseExplore"],
  globe: ["smallInside", "white", "landscapeExplore"],
  sleigh: ["look", "overlap", "explore"],
  bear: ["faceLook", "colourInside", "explore"],
  train: ["trainLook", "trainColour", "trainExplore"],
  village: ["houseLook", "houseColour", "houseExplore"],
  horse: ["outline", "colourSlow", "explore"],
  robin: ["birdLook", "birdColour", "birdExplore"],
  hearth: ["smallInside", "turnPage", "explore"],
  aurora: ["near", "snowColour", "landscapeExplore"],
};

export function stagesFor(lesson, _index, locale) {
  const column = textIndex(locale);
  const prompt = prompts[lesson.id];
  const [see, colour, explore] = lessonCues[lesson.id];
  function step(phase, cue, text, marks = []) {
    const take = voice(locale, cue);
    return { phase, cue, caption: text?.[column] ?? take.text, take, strokes: marks.length };
  }
  return [
    step("see", see, prompt.look),
    ...lesson.steps.map(({ cue, text, marks }) => step("drawing", cue, text, marks)),
    step("colour", colour),
    step("explore", explore, prompt.explore),
  ];
}
