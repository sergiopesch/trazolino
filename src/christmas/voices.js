// Built by scripts/christmas-voices.mjs. The spoken technique complements the
// lesson-specific caption. Every accent, including the shared-English trio,
// has its own recordings and durations. Never substitute a different speaker.
import catalogue from "./voices.json" with { type: "json" };

export function voice(locale, cue) {
  const bank = catalogue[locale];
  const take = bank?.cues?.[cue];
  const hint = bank?.hints?.[take?.hintId];
  if (!take || !hint) throw new RangeError(`Unknown voice cue: ${locale}/${cue}`);
  return { src: take.src, text: take.text, durationMs: take.durationMs, hint };
}
