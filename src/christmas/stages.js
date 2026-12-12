import { scriptFor } from "./sequence.js";
import { voice } from "./voices.js";

export function stagesFor(lesson, _index, locale) {
  return scriptFor(lesson, locale).map(stage => ({
    ...stage, take: voice(locale, stage.key, stage.caption, stage.cue),
  }));
}
