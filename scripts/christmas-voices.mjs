// Offline editing only. Run from the repository root with Node 24.
//   node scripts/christmas-voices.mjs --write  (FFmpeg with libmp3lame)
//   node scripts/christmas-voices.mjs --check  (offline hashes, sources, wording, cuts and durations)
//   node scripts/christmas-voices.mjs --decode (also decode the cuts with FFmpeg)
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { LOCALES } from "../src/locale-registry.js";
import basic from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";

const locales = ["en-GB", "en-IE", "en-GB-x-scotland", "es-419", "es-ES", "fr-FR", "de-DE", "it-IT", "nl-NL"];
const mode = process.argv[2] || "--check";
assert(["--check", "--write", "--decode"].includes(mode));
const indexFile = "src/christmas/voices.json";
const checksum = data => createHash("sha256").update(data).digest("hex");

// Last entry is always a separate, on-request hint. Previous entries are
// spoken in order. A #n selects one whole sentence, #n+ runs to the end.
// Unequal lengths and region-specific wording remain intact.
const recipes = {
  look: ["dog/notice/hint", "cat/notice/instruction#3", "rainbow/notice/hint"],
  big: ["turtle/notice/hint", "balloon/lower-dot/instruction#2", "rainbow/notice/hint"],
  outline: ["fox/notice/hint", "rainbow/notice/hint"],
  circle: ["cat/round-head/instruction#2", "sun/round-sun/hint", "cat/round-head/hint"],
  round: ["sun/round-sun/instruction#2", "cat/round-head/hint", "rainbow/sixth-arch/hint"],
  oval: ["ladybird/ladybird-body/hint", "rainbow/sixth-arch/hint", "cat/round-head/hint"],
  wideOval: ["fish/fish-body/hint", "ladybird/ladybird-body/hint", "cat/round-head/hint"],
  flatOval: ["cup/cup-rim/hint", "dog/dog-tail/instruction#2", "cat/round-head/hint"],
  littleCircle: ["coral/first-bubble/hint", "cat/round-head/hint"],
  insideCircle: ["rocket/rocket-window-rim/hint", "rainbow/second-arch/hint", "rainbow/sixth-arch/hint"],
  circles: ["fish/higher-bubble/hint", "balloon/middle-dot/instruction#2", "rainbow/outer-arch/hint"],
  sweep: ["apple/apple-right-side/hint", "cat/round-head/hint"],
  bend: ["rainbow/second-arch/hint", "dog/dog-tail/instruction#2", "rainbow/sixth-arch/hint"],
  doubleBend: ["cat/curved-mouth/hint", "rainbow/sixth-arch/hint"],
  return: ["apple/apple-left-side/hint", "cat/round-head/hint"],
  lowCurve: ["cup/saucer-front-edge/hint", "rainbow/second-arch/hint"],
  bottom: ["mushroom/stalk-base/hint", "rainbow/sixth-arch/hint"],
  doubleCurve: ["elephant/trunk-inner-edge/hint", "rainbow/sixth-arch/instruction#2", "rainbow/second-arch/hint"],
  closeCurve: ["elephant/trunk-tip/hint", "rainbow/sixth-arch/hint"],
  downTurn: ["elephant/trunk-outer-edge/hint", "rainbow/second-arch/hint"],
  loop: ["balloon/left-bow-loop/hint", "rainbow/sixth-arch/hint", "cat/round-head/hint"],
  loops: ["balloon/right-bow-loop/hint", "balloon/right-bow-loop/instruction#2", "ladybird/right-middle-leg/hint"],
  sideLoop: ["apple/apple-left-side/hint", "cat/round-head/hint"],
  band: ["cup/cup-upper-band/hint", "cactus/cactus-upper-pot-band/instruction#2", "rainbow/sixth-arch/hint"],
  bumps: ["coral/rounded-coral/hint", "sailboat/boat-water/instruction#2", "rainbow/sixth-arch/hint"],
  arch: ["rainbow/fourth-arch/hint", "rainbow/sixth-arch/hint", "rainbow/second-arch/hint"],
  archUp: ["lighthouse/lighthouse-door/hint", "rainbow/sixth-arch/hint"],
  archWide: ["mushroom/mushroom-cap/hint", "rainbow/fourth-arch/hint", "rainbow/second-arch/hint"],
  wavy: ["coral/seabed/hint", "sailboat/boat-water/instruction#2", "rainbow/sixth-arch/hint"],
  point: ["fox/near-ear/hint", "cat/right-whisker-lower/instruction#2", "rainbow/sixth-arch/hint"],
  triangle: ["fox/near-ear/instruction#2+", "rainbow/sixth-arch/hint"],
  smallV: ["dog/dog-nose/hint", "rainbow/sixth-arch/hint"],
  leaf: ["rabbit/rabbit-leaf/hint", "rainbow/sixth-arch/hint"],
  leafPoint: ["owl/owl-branch-leaf/hint", "rainbow/sixth-arch/hint"],
  heart: ["cup/cup-decoration/hint", "cat/right-whisker-lower/instruction#2", "rainbow/sixth-arch/hint"],
  lines: ["sun/upper-left-ray/instruction#3", "ladybird/wing-division/hint", "rainbow/outer-arch/hint"],
  parallel: ["train/train-lower-rail/hint", "rainbow/sixth-arch/instruction#2", "rainbow/outer-arch/hint"],
  secondLine: ["mushroom/stalk-right-side/hint", "rainbow/outer-arch/hint"],
  spacedLines: ["cat/right-whisker-middle/hint", "ladybird/wing-division/hint"],
  shortLine: ["fox/cheek-fur/hint", "ladybird/wing-division/hint"],
  lift: ["sun/upper-left-ray/instruction#3", "balloon/middle-dot/instruction#2", "rainbow/sixth-arch/hint"],
  air: ["rainbow/outer-arch/hint", "rainbow/sixth-arch/hint"],
  rays: ["sun/right-ray/hint", "ladybird/wing-division/hint"],
  twig: ["coral/coral-right-twig/hint", "ladybird/wing-division/hint"],
  branches: ["coral/coral-right-fork/hint", "ladybird/right-middle-leg/hint"],
  box: ["house/house-walls/hint", "rainbow/outer-arch/hint"],
  wideBox: ["train/train-base/hint", "rainbow/outer-arch/hint"],
  spread: ["castle/bridge-right-edge/hint", "rainbow/outer-arch/hint"],
  wall: ["house/house-walls/instruction#1", "rainbow/outer-arch/hint"],
  roof: ["lighthouse/lantern-roof/hint", "rainbow/outer-arch/hint"],
  door: ["house/house-door/hint", "rainbow/outer-arch/hint"],
  window: ["castle/right-tower-window/hint", "rainbow/outer-arch/hint"],
  chimney: ["house/house-chimney/hint", "rainbow/outer-arch/hint"],
  path: ["house/house-right-path/hint", "rainbow/outer-arch/hint"],
  dots: ["balloon/middle-dot/hint", "balloon/lower-dot/instruction#2", "ladybird/right-middle-leg/hint"],
  spots: ["ladybird/right-spot/hint", "ice-cream/upper-sprinkle/instruction#2", "ladybird/left-lower-spot/hint"],
  dotPattern: ["balloon/lower-dot/hint", "balloon/middle-dot/instruction#2", "ladybird/left-lower-spot/hint"],
  pattern: ["ladybird/left-lower-spot/hint", "coral/coral-second-ridge/instruction#2", "ladybird/right-middle-leg/hint"],
  tiny: ["ladybird/colour-reflection/hint", "ladybird/right-middle-leg/hint"],
  smallInside: ["house/colour-reflection/hint", "rainbow/notice/hint"],
  inner: ["coral/coral-first-ridge/hint", "rainbow/second-arch/hint", "rainbow/sixth-arch/hint"],
  texture: ["coral/coral-second-ridge/instruction#2", "ladybird/right-middle-leg/hint"],
  hidden: ["fruit-bowl/hidden-fruit-arc/hint", "rainbow/second-arch/hint"],
  distance: ["tree-path/explore/hint", "tree-path/colour-reflect/hint"],
  compare: ["elephant/colour-reflect/hint", "rainbow/notice/hint"],
  height: ["mushroom/colour-reflection/hint", "rainbow/notice/hint"],
  eyes: ["sun/sun-left-eye/hint#1", "robot/robot-right-eye/hint", "cat/right-eye/hint"],
  eye: ["rabbit/rabbit-eye/hint", "ice-cream/right-sprinkle/hint"],
  eyePair: ["cat/right-eye/hint", "robot/robot-right-eye/hint"],
  smile: ["turtle/turtle-mouth/hint", "sun/sun-smile/hint#1", "rainbow/sixth-arch/hint"],
  face: ["sun/sun-left-eye/hint#1", "turtle/turtle-mouth/hint", "cat/right-eye/hint"],
  nose: ["cat/little-nose/hint", "ice-cream/right-sprinkle/hint"],
  ears: ["cat/right-ear/hint", "rainbow/sixth-arch/hint"],
  head: ["dog/dog-head/hint", "apple/apple-right-side/hint", "rainbow/sixth-arch/hint"],
  body: ["robot/robot-head/hint", "rainbow/outer-arch/hint"],
  arms: ["robot/robot-right-arm/hint", "ladybird/right-middle-leg/hint"],
  buttons: ["robot/robot-right-button/hint", "ladybird/right-middle-leg/hint"],
  steam: ["cup/first-steam/instruction", "cup/second-steam/hint"],
  handle: ["cup/handle-inner-loop/hint", "cup/colour-band-handle/hint"],
  colour: ["butterfly/colour-choice/hint", "sun/colour-centre-left/instruction#2+", "sun/colour-choice/hint"],
  choose: ["fish/colour-choice/hint", "flower/colour-choice/hint", "sun/colour-choice/hint"],
  light: ["owl/colour-choice/hint", "cup/colour-cup/hint", "sun/colour-choice/hint"],
  shade: ["dog/colour-ears/hint", "dog/colour-coat/hint", "bird/colour-breast/hint"],
  layer: ["butterfly/colour-wing-edges/hint", "coral/colour-reef-layer/hint", "turtle/colour-small-parts/hint"],
  patch: ["bird/colour-feathers/hint", "cat/colour-fur-right/instruction#2", "dog/colour-coat/hint"],
  white: ["lighthouse/colour-choice/hint", "cup/colour-cup/hint", "sun/colour-centre-right/hint"],
  explore: ["cat/explore/hint", "bird/explore/instruction#2", "cat/colour-reflection/hint"],
  celebrate: ["balloon/explore/instruction#1", "balloon/explore/instruction#3", "cat/colour-reflection/hint"],
  mirror: ["butterfly/butterfly-right-upper-vein/instruction#2", "cat/right-whisker-lower/instruction#2", "rainbow/outer-arch/hint"],
  rhythm: ["house/house-lower-petal/instruction#2", "rainbow/second-arch/hint"],
  textureLine: ["turtle/turtle-upper-right/instruction#2", "ladybird/wing-division/hint"],
  ribbon: ["coral/second-seaweed/instruction#2", "rainbow/second-arch/hint"],
  shine: ["balloon/balloon-shine/instruction", "rainbow/second-arch/hint"],
  stars: ["rocket/rocket-upper-star/instruction", "ladybird/right-middle-leg/hint"],
  near: ["tree-path/colour-reflect/hint", "rainbow/notice/hint"],
  ground: ["turtle/turtle-ground/instruction#1", "rainbow/outer-arch/hint"],
  hiddenPart: ["elephant/far-front-leg/instruction#2", "ladybird/right-middle-leg/hint"],
  insideCurve: ["rainbow/second-arch/instruction#2+", "rainbow/second-arch/hint"],
  sameHeight: ["dog/dog-right-paw/instruction#2", "rainbow/outer-arch/hint"],
  smallLines: ["house/house-right-window-bar/instruction#2", "ladybird/right-middle-leg/hint"],
  littleDetails: ["sun/upper-left-ray/instruction#3", "balloon/lower-dot/instruction#2", "ladybird/right-middle-leg/hint"],
  stepByStep: ["cat/notice/instruction#3", "rainbow/notice/hint"],
  skip: ["turtle/colour-reflection/hint", "cat/colour-reflection/hint"],
  sparkle: ["sun/colour-centre-left/instruction#2+", "sun/colour-choice/hint"],
  overlap: ["elephant/colour-ear-legs/hint", "sun/colour-choice/hint"],
  turnPage: ["cat/colour-fur-right/hint", "sun/colour-choice/hint"],
  colourTip: ["fish/colour-fish-middle/hint", "fish/colour-fish-face/hint", "sun/colour-choice/hint"],
  colourInside: ["house/colour-door-and-glass/hint", "turtle/colour-small-parts/hint", "sun/colour-choice/hint"],
  colourSlow: ["elephant/colour-large-body/hint", "ice-cream/colour-strawberry-scoop/hint", "sun/colour-choice/hint"],
  colourDepth: ["train/colour-glass-and-shadow/hint", "bird/colour-breast/hint"],
  reflect: ["butterfly/colour-reflection/hint", "balloon/colour-reflection/hint", "cat/colour-reflection/hint"],
  pane: ["house/house-left-window-bar/instruction", "house/house-left-window-bar/hint"],
  trainCab: ["train/train-cab/hint", "rainbow/outer-arch/hint"],
  trainRoof: ["train/train-cab-roof/hint", "rainbow/fourth-arch/hint"],
  trainWindow: ["train/train-window/instruction", "castle/right-tower-window/hint"],
  trainChimney: ["train/train-chimney/hint", "ladybird/wing-division/hint"],
  trainWheels: ["train/train-front-wheel/hint", "train/train-back-wheel/hint"],
  trainHub: ["train/train-front-hub/instruction", "train/train-front-hub/hint"],
  cupRim: ["cup/cup-rim/instruction", "cup/cup-rim/hint"],
  cupHandle: ["cup/handle-outer-loop/instruction", "cup/handle-outer-loop/hint"],
  legs: ["rabbit/short-front-leg/hint", "ladybird/left-lower-leg/hint"],
  bowLeft: ["balloon/left-bow-loop/instruction", "balloon/left-bow-loop/hint"],
  bowRight: ["balloon/right-bow-loop/instruction", "balloon/right-bow-loop/hint"],
  shineNose: ["apple/apple-shine/instruction#2", "coral/first-bubble/hint"],
  shineLight: ["balloon/balloon-shine/instruction#2", "rocket/rocket-planet-ring/hint"],
  flame: ["rocket/rocket-inner-flame/instruction", "rocket/rocket-inner-flame/hint"],
  houseWalls: ["house/house-walls/instruction", "house/house-walls/hint"],
  differentSides: ["cat/right-whisker-lower/instruction#2", "rainbow/outer-arch/hint"],
  beak: ["bird/bird-beak/instruction", "bird/bird-beak/hint"],
  birdEye: ["bird/bird-eye/instruction", "bird/bird-eye/hint"],
  wing: ["bird/folded-wing/instruction", "bird/folded-wing/hint"],
  feather: ["bird/wing-feather/instruction", "bird/wing-feather/hint"],
  perch: ["bird/branch-bottom/hint", "rainbow/outer-arch/hint"],
  birdLegs: ["bird/first-leg/instruction", "bird/second-leg/hint"],
  wideBase: ["train/train-base/instruction#1", "train/train-base/hint"],
  welcome: ["sample", "rainbow/notice/hint"],
  hint: ["rainbow/outer-arch/hint", "rainbow/notice/hint"],
  hint2: ["ladybird/right-middle-leg/hint", "rainbow/notice/hint"],
  hint3: ["rainbow/sixth-arch/hint", "rainbow/notice/hint"],
  hint4: ["rainbow/notice/hint", "rainbow/outer-arch/hint"],
  hintColour: ["sun/colour-choice/hint", "rainbow/notice/hint"],
  hintExplore: ["cat/colour-reflection/hint", "rainbow/notice/hint"],
};

// Milliseconds measured at pauses in each source, ordered as in locales.
// Keep per-speaker edits independent. Example: the French version of
// fox/near-ear uses two sentences where the English has a semicolon.
const splits = {
  "cat/notice/instruction": [[1510, 6920], [1460, 6700], [1600, 7080], [1500, 7260], [1380, 6630], [1310, 6290], [1800, 7200], [1780, 7860], [1720, 6950]],
  "cat/round-head/instruction": [[2920, 6830], [2630, 6500], [2820, 6790], [3290, 7730], [2940, 7030], [2330, 6090], [2670, 6510], [2990, 8000], [2730, 6850]],
  "cat/right-whisker-lower/instruction": [[2420], [2400], [2450], [3190], [2810], [1840], [3030], [2450], [3100]],
  "cat/colour-fur-right/instruction": [[2940, 8590], [3090, 8120], [2960, 8240], [3130, 8550], [2890, 7870], [2990, 7320], [2560, 7940], [3200, 8720], [2460, 7000]],
  "sun/round-sun/instruction": [[2320, 6110], [2160, 5740], [2300, 5910], [3180, 8120], [2880, 7210], [2240, 5690], [2390, 5660], [2890, 6760], [2280, 5380]],
  "sun/upper-left-ray/instruction": [[2470, 5460], [2530, 5530], [2530, 5630], [2650, 5710], [2320, 5180], [2010, 3900], [2290, 4730], [2330, 5310], [2520, 4970]],
  "sun/sun-left-eye/hint": [[2400], [2350], [2420], [2960], [2830], [2300], [2650], [2870], [3120]],
  "sun/sun-smile/hint": [[1780], [1740], [1860], [2420], [2230], [1680], [1720], [1750], [1670]],
  "sun/colour-centre-left/instruction": [[3700, 7540], [3850, 7650], [3820, 7710], [4510, 9400], [3950, 8520], [2630, 6920], [4200, 8450], [4440, 10090], [4210, 9080]],
  "rainbow/second-arch/instruction": [[2050, 6400], [1980, 6150], [2140, 6380], [1930, 6500], [1680, 6010], [2210, 5650], [1750, 5360], [2260, 6660], [1900, 6040]],
  "rainbow/sixth-arch/instruction": [[2020], [1960], [1910], [2160], [1860], [1550], [1900], [2180], [1700]],
  "balloon/right-bow-loop/instruction": [[3830], [3610], [3950], [3800], [3560], [3150], [4150], [4080], [3800]],
  "balloon/balloon-shine/instruction": [[3180], [3060], [3120], [3410], [3090], [2850], [3290], [3700], [3150]],
  "balloon/middle-dot/instruction": [[2070], [2160], [2180], [2440], [2250], [2040], [2040], [2320], [2040]],
  "balloon/lower-dot/instruction": [[2420], [2380], [2430], [2870], [2560], [2040], [2770], [2670], [2400]],
  "balloon/explore/instruction": [[2410, 5480], [2310, 5110], [2520, 5530], [2820, 6260], [2710, 5710], [2270, 5240], [2660, 6380], [3310, 6820], [2650, 5900]],
  "apple/apple-shine/instruction": [[3070], [3060], [3180], [3680], [3430], [2760], [3030], [3670], [2990]],
  "ice-cream/upper-sprinkle/instruction": [[2650], [2860], [2790], [3270], [3060], [2800], [3640], [4090], [2990]],
  "dog/dog-right-paw/instruction": [[1650], [1570], [1640], [1660], [1560], [1530], [2250], [1710], [1490]],
  "dog/dog-tail/instruction": [[2560], [2420], [2570], [2700], [2500], [1850], [2690], [2480], [2670]],
  "turtle/turtle-upper-right/instruction": [[2810], [2800], [2900], [2980], [2840], [2660], [3700], [3400], [3130]],
  "turtle/turtle-ground/instruction": [[4180], [4140], [4210], [4140], [3820], [3390], [3710], [4110], [3400]],
  "butterfly/butterfly-right-upper-vein/instruction": [[3070], [2970], [3030], [3050], [2800], [2210], [3150], [3040], [3340]],
  "sailboat/boat-water/instruction": [[3160], [3150], [3190], [3340], [2960], [3010], [2950], [3780], [2820]],
  "house/house-walls/instruction": [[2560], [2410], [2540], [3100], [2750], [1990], [2550], [2740], [2330]],
  "house/house-right-window-bar/instruction": [[2980], [2910], [3050], [3230], [3090], [2730], [3030], [3510], [2540]],
  "house/house-lower-petal/instruction": [[2660], [2730], [2800], [3340], [3050], [2460], [2600], [3180], [2840]],
  "train/train-base/instruction": [[2500], [2300], [2520], [2700], [2580], [2320], [2590], [2630], [2390]],
  "cactus/cactus-upper-pot-band/instruction": [[2460], [2340], [2400], [3100], [2860], [2120], [2340], [3200], [2420]],
  "bird/explore/instruction": [[4050], [4200], [4470], [4990], [4770], [3770], [4290], [5500], [4540]],
  "fox/near-ear/instruction": [[2480], [2450], [2620], [2960], [2900], [2830, 5730], [2510], [3040], [3000]],
  "elephant/far-front-leg/instruction": [[5090], [5010], [5450], [5750], [5450], [4640], [5470], [5770], [4670]],
  "coral/coral-second-ridge/instruction": [[2930], [2840], [3070], [3430], [3170], [2840], [3050], [3530], [2970]],
  "coral/second-seaweed/instruction": [[3400], [3370], [3370], [3720], [3480], [3250], [3370], [4030], [2910]],
};

function excerpt(clips, reference, voiceId, locale) {
  const [key, part] = reference.split("#");
  const clip = clips[key];
  assert(clip && clip.voiceId === voiceId, `Wrong/missing voice: ${locale} ${key}`);
  const src = clip.src;
  assert.equal(src, `/narration/clip-${clip.sha256}.mp3`);
  assert.equal(checksum(readFileSync("public" + src)), clip.sha256);
  const end = Math.round(clip.duration * 1000);
  if (!part) return { src, start: 0, end, text: clip.text };

  const stops = [0, ...splits[key][locales.indexOf(locale)], end];
  const sentences = clip.text.split(/(?<=[.!?])\s+/);
  const begin = parseInt(part, 10) - 1;
  const limit = part.endsWith("+") ? sentences.length : begin + 1;
  assert.equal(stops.length, sentences.length + 1, reference);
  assert(begin >= 0 && limit <= sentences.length);
  assert(stops.every((v, i) => !i || v > stops[i-1]), reference);
  return {
    src, start: stops[begin], end: stops[limit],
    text: sentences.slice(begin,limit).join(" "),
  };
}

function render(parts, target) {
  // Entire original takes stay untouched. At the junction of two takes,
  // allow a short rest in addition to the recorded natural pauses.
  const inputs = parts.flatMap(p => ["-i", "public" + p.src]);
  const trims = parts.map(({ start, end }, i) => {
    const pad = i + 1 === parts.length ? "" : ",apad=pad_dur=0.16";
    const out = (end - start - 8) / 1000;
    return `[${i}:a]atrim=start=${start/1000}:end=${end/1000},asetpts=PTS-STARTPTS,` +
      `afade=t=in:d=0.005,afade=t=out:st=${out}:d=0.008${pad}[v${i}]`;
  });
  const join = parts.map((_, i) => `[v${i}]`).join("") + `concat=n=${parts.length}:v=0:a=1[voice]`;
  execFileSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y", ...inputs,
    "-filter_complex", [...trims, join].join(";"), "-map", "[voice]",
    "-map_metadata", "-1", "-ar", "44100", "-ac", "1", "-codec:a", "libmp3lame",
    "-b:a", "128k", target,
  ]);
}

function verifyAudio(target, durationMs) {
  const buffer = execFileSync("ffmpeg", [
    "-v", "error", "-xerror", "-i", target, "-f", "s16le", "-",
  ], { maxBuffer: 4 * 1024 * 1024 });
  const pcm = new Int16Array(buffer.buffer, buffer.byteOffset, buffer.length / 2);
  assert(Math.abs(pcm.length / 44.1 - durationMs) < 2, target + " wrong duration");
  let peak = 0;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  assert(peak < 32767 && peak > 1000, target + " silent or clipping");
}

let edits = 0;
function catalogue(locale) {
  const { assetSuffix, voiceId } = LOCALES.find(entry => entry.id === locale);
  const { clips } = JSON.parse(readFileSync(`src/narration-manifest${assetSuffix}.json`));
  const cues = {}, hints = {};
  for (const [cue, sequence] of Object.entries(recipes)) {
    // The Spanish wobble hint names a curve. Practise in the air instead
    // when drawing straight edges or lifting a pencil.
    const hintId = locale.startsWith("es-") && ["triangle", "point", "smallV", "lift"].includes(cue)
      ? "rainbow/outer-arch/hint"
      : sequence.at(-1);
    const hint = excerpt(clips, hintId, voiceId, locale);
    hints[hintId] = { src: hint.src, text: hint.text, durationMs: hint.end };
    // The original robot-button labels in Dutch and Italian refer to
    // switches. Use the dot-placement recording for sewn buttons instead.
    let refs = sequence.slice(0, -1);
    if (cue === "buttons" && ["nl-NL", "it-IT"].includes(locale)) refs = ["balloon/middle-dot/hint"];
    // The second sentence refers to "die Kurve" in the original German
    // recording, so it cannot follow the sentence about "das Band".
    if (cue === "band" && locale === "de-DE") refs = ["cup/cup-upper-band/hint"];
    const parts = refs.map(ref => excerpt(clips, ref, voiceId, locale));
    const durationMs = parts.reduce((n, p) => n + p.end - p.start, 160 * (parts.length - 1));
    let src = parts[0].src;
    if (parts.length > 1 || refs[0].includes("#")) {
      edits++;
      const revision = checksum(JSON.stringify(parts)).slice(0, 12);
      src = `/christmas/voices/${locale}/${cue}-${revision}.mp3`;
      const target = "public" + src;
      if (mode === "--write") {
        mkdirSync(`public/christmas/voices/${locale}`, { recursive: true });
        render(parts, target);
      }
      if (mode !== "--check") verifyAudio(target, durationMs);
    }
    const text = parts.map(p => p.text).join(" ");
    assert(text && text !== hint.text, `Missing or repeated prompt for ${cue}`);
    cues[cue] = { src, text, durationMs, hintId };
    if (src.startsWith("/christmas/")) cues[cue].sha256 = checksum(readFileSync("public"+src));
  }
  return { voiceId, cues, hints };
}

assert.deepEqual(new Set(locales), new Set(LOCALES.map(l => l.id)));
const result = Object.fromEntries(locales.map(locale => [locale, catalogue(locale)]));
// Shared English wording must not collapse the different regional takes.
for (const cue of Object.keys(recipes)) {
  const takes = locales.map(id => result[id].cues[cue]);
  const hintUrls = takes.map((take, i) => result[locales[i]].hints[take.hintId].src);
  assert.equal(new Set(takes.map(t => t.src)).size, locales.length, cue);
  assert.equal(new Set(hintUrls).size, locales.length, cue);
  for (const locale of locales.filter(id => id.startsWith("en-"))) {
    assert.equal(result[locale].cues[cue].text, result["en-GB"].cues[cue].text, cue);
  }
}
for (const lesson of [...basic, ...intermediate, ...expert]) {
  for (const locale of locales) {
    const { cues, hints } = result[locale];
    const used = new Set();
    for (const { cue } of lesson.steps) {
      const take = cues[cue];
      assert(take && hints[take.hintId], `Missing cue: ${locale} ${lesson.id}/${cue}`);
      assert(!used.has(take.src), `Repeated take: ${locale} ${lesson.id}/${cue}`);
      used.add(take.src);
    }
  }
}
if (mode === "--write") writeFileSync(indexFile, JSON.stringify(result, null, 2) + "\n");
else assert.deepEqual(JSON.parse(readFileSync(indexFile)), result, "Christmas voice index is out of date.");
console.log(`${locales.length} voices × ${Object.keys(recipes).length} coaching cues with hints. ${edits} local edits.`);
