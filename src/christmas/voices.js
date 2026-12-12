import catalogue from "./voices.json" with { type: "json" };
import guidance from "./guidance.js";
import { greetings } from "./speakers.js";
import { textIndex } from "./copy.js";

export function voice(locale, key, text, cue) {
  const clips = catalogue[locale]?.clips;
  const column = textIndex(locale);
  const clip = (id, words) => {
    if (!Object.hasOwn(clips ?? {}, id) || !words) throw new RangeError("Missing speech " + locale + "/" + id);
    const [hash, durationMs] = clips[id];
    return { src: "/christmas/voices/" + locale + "/" + hash + ".mp3", durationMs, text: words };
  };
  if (key === "welcome") return clip(key, greetings[column]);
  return { ...clip(key, text), hint: clip("help/" + cue, guidance[cue]?.[column]) };
}
