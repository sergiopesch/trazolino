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

// [one continuous teaching take, one separately requested Help take].
// #n selects the nth sentence. #n+ keeps the rest of the same recording.
// Preserve each original MP3 unless the rest of that take changes subject.
const recipes = {
  look: ["dog/notice/hint", "turtle/notice/hint"],
  big: ["turtle/notice/hint", "dog/notice/hint"],
  outline: ["fox/notice/hint", "dog/notice/hint"],
  circle: ["sun/round-sun/hint", "cat/round-head/hint"],
  round: ["cat/round-head/hint", "rainbow/sixth-arch/hint"],
  oval: ["ladybird/ladybird-body/hint", "cat/round-head/hint"],
  wideOval: ["fish/fish-body/hint", "ladybird/ladybird-body/hint"],
  flatOval: ["cup/cup-rim/hint", "ladybird/ladybird-body/hint"],
  littleCircle: ["coral/first-bubble/hint", "cat/round-head/hint"],
  insideCircle: ["rocket/rocket-window-rim/hint", "rainbow/second-arch/hint"],
  circles: ["fish/higher-bubble/hint", "coral/first-bubble/hint"],
  sweep: ["apple/apple-right-side/hint", "cat/round-head/hint"],
  bend: ["rainbow/second-arch/hint", "cat/round-head/hint"],
  doubleBend: ["cat/curved-mouth/hint", "cat/round-head/hint"],
  return: ["apple/apple-left-side/hint", "cat/round-head/hint"],
  lowCurve: ["cup/saucer-front-edge/hint", "cat/round-head/hint"],
  bottom: ["mushroom/stalk-base/hint", "sailboat/boat-hull/hint"],
  doubleCurve: ["elephant/trunk-inner-edge/hint", "rainbow/second-arch/hint"],
  closeCurve: ["elephant/trunk-tip/hint", "sailboat/boat-hull/hint"],
  downTurn: ["elephant/trunk-outer-edge/hint", "rainbow/second-arch/hint"],
  loop: ["balloon/left-bow-loop/hint", "cat/round-head/hint"],
  loops: ["balloon/right-bow-loop/hint", "balloon/left-bow-loop/hint"],
  sideLoop: ["apple/apple-left-side/hint", "cat/round-head/hint"],
  band: ["cup/cup-upper-band/hint", "rainbow/second-arch/hint"],
  bumps: ["coral/rounded-coral/hint", "cat/round-head/hint"],
  arch: ["rainbow/fourth-arch/hint", "cat/round-head/hint"],
  archUp: ["lighthouse/lighthouse-door/hint", "rainbow/fourth-arch/hint"],
  archWide: ["rainbow/fourth-arch/hint", "rainbow/second-arch/hint"],
  wavy: ["coral/seabed/hint", "lighthouse/near-wave/hint"],
  point: ["fox/near-ear/hint", "rainbow/sixth-arch/hint"],
  triangle: ["fox/near-ear/instruction#2+", "rainbow/sixth-arch/hint"],
  smallV: ["dog/dog-nose/hint", "rainbow/sixth-arch/hint"],
  leaf: ["rabbit/rabbit-leaf/hint", "bird/twig-leaf/hint"],
  leafPoint: ["owl/owl-branch-leaf/hint", "bird/twig-leaf/hint"],
  heart: ["cup/cup-decoration/hint", "cat/curved-mouth/hint"],
  lines: ["ladybird/wing-division/hint", "rainbow/outer-arch/hint"],
  parallel: ["train/train-lower-rail/hint", "mushroom/stalk-right-side/hint"],
  secondLine: ["mushroom/stalk-right-side/hint", "ladybird/wing-division/hint"],
  spacedLines: ["cat/right-whisker-middle/hint", "ladybird/right-middle-leg/hint"],
  shortLine: ["fox/cheek-fur/hint", "rainbow/outer-arch/hint"],
  lift: ["ladybird/right-middle-leg/hint", "ladybird/wing-division/hint"],
  air: ["rainbow/outer-arch/hint", "rainbow/sixth-arch/hint"],
  rays: ["sun/right-ray/hint", "ladybird/wing-division/hint"],
  twig: ["coral/coral-right-twig/hint", "coral/coral-left-twig/hint"],
  branches: ["coral/coral-right-fork/hint", "coral/coral-left-fork/hint"],
  box: ["house/house-walls/hint", "ladybird/wing-division/hint"],
  wideBox: ["train/train-base/hint", "ladybird/wing-division/hint"],
  spread: ["castle/bridge-right-edge/hint", "lighthouse/notice/hint"],
  wall: ["house/house-walls/instruction#1", "house/house-walls/hint"],
  roof: ["lighthouse/lantern-roof/hint", "house/notice/hint"],
  door: ["house/house-door/hint", "lighthouse/lighthouse-door/hint"],
  window: ["house/house-left-window/instruction", "house/house-right-window/instruction"],
  chimney: ["house/house-chimney/instruction", "house/house-chimney/hint"],
  path: ["house/house-right-path/hint", "house/house-left-path/hint"],
  dots: ["balloon/middle-dot/hint", "ice-cream/right-sprinkle/hint"],
  spots: ["ladybird/right-spot/hint", "balloon/upper-dot/hint"],
  dotPattern: ["balloon/lower-dot/hint", "balloon/middle-dot/hint"],
  pattern: ["ladybird/left-lower-spot/hint", "ladybird/colour-reflection/hint"],
  tiny: ["ladybird/colour-reflection/hint", "ice-cream/right-sprinkle/hint"],
  smallInside: ["house/colour-reflection/hint", "dog/notice/hint"],
  inner: ["coral/coral-first-ridge/hint", "rainbow/second-arch/hint"],
  texture: ["coral/coral-second-ridge/instruction#2", "tree-path/trunk-bark/hint"],
  hidden: ["fruit-bowl/hidden-fruit-arc/hint", "sailboat/boat-hull/hint"],
  distance: ["tree-path/explore/hint", "tree-path/colour-reflect/hint"],
  compare: ["elephant/colour-reflect/hint", "dog/notice/hint"],
  height: ["mushroom/colour-reflection/hint", "turtle/notice/hint"],
  eyes: ["robot/robot-right-eye/hint", "cat/right-eye/hint"],
  eye: ["rabbit/rabbit-eye/hint", "bird/bird-eye/hint"],
  eyePair: ["dog/dog-right-eye/instruction", "dog/dog-right-eye/hint"],
  smile: ["sun/sun-smile/hint", "turtle/turtle-mouth/hint"],
  face: ["robot/robot-right-eye/hint", "sun/sun-smile/hint"],
  nose: ["cat/little-nose/hint", "rainbow/outer-arch/hint"],
  ears: ["cat/right-ear/hint", "rainbow/outer-arch/hint"],
  head: ["dog/dog-head/hint", "cat/round-head/hint"],
  body: ["robot/robot-head/hint", "elephant/notice/hint"],
  arms: ["robot/robot-right-arm/hint", "robot/robot-left-arm/hint"],
  buttons: ["robot/robot-right-button/hint", "ice-cream/right-sprinkle/hint"],
  steam: ["cup/first-steam/instruction", "cup/first-steam/hint"],
  handle: ["cup/handle-inner-loop/instruction", "cup/handle-inner-loop/hint"],
  colour: ["butterfly/colour-choice/hint", "fish/colour-choice/hint"],
  choose: ["fish/colour-choice/hint", "sun/colour-choice/hint"],
  light: ["owl/colour-choice/hint", "cup/colour-cup/hint"],
  shade: ["dog/colour-ears/hint", "dog/colour-coat/hint"],
  layer: ["coral/colour-reef-layer/hint", "butterfly/colour-wing-edges/hint"],
  patch: ["bird/colour-feathers/hint", "sun/colour-centre-left/hint"],
  white: ["lighthouse/colour-choice/hint", "cup/colour-cup/hint"],
  explore: ["cat/explore/hint", "cat/colour-reflection/hint"],
  celebrate: ["balloon/colour-reflection/hint", "cat/explore/hint"],
  mirror: ["fox/fallen-leaf/hint", "tree-path/fallen-tree-leaf/hint"],
  rhythm: ["house/house-lower-petal/instruction#2", "rainbow/second-arch/hint"],
  textureLine: ["turtle/turtle-upper-right/instruction#2", "ladybird/wing-division/hint"],
  ribbon: ["coral/second-seaweed/instruction#2", "rainbow/second-arch/hint"],
  shine: ["balloon/balloon-shine/instruction", "apple/apple-shine/hint"],
  stars: ["rocket/rocket-upper-star/instruction", "rocket/rocket-lower-star/hint"],
  near: ["tree-path/colour-reflect/hint", "turtle/notice/hint"],
  ground: ["turtle/turtle-ground/instruction#1", "ladybird/wing-division/hint"],
  hiddenPart: ["elephant/far-front-leg/instruction#2", "ladybird/wing-division/hint"],
  insideCurve: ["rainbow/second-arch/instruction#2+", "rainbow/second-arch/hint"],
  sameHeight: ["dog/dog-right-paw/instruction#2", "rainbow/outer-arch/hint"],
  smallLines: ["house/house-right-window-bar/instruction#2", "ladybird/wing-division/hint"],
  littleDetails: ["ladybird/colour-reflection/hint", "ice-cream/right-sprinkle/hint"],
  stepByStep: ["cat/notice/instruction#3", "rainbow/notice/hint"],
  skip: ["turtle/colour-reflection/hint", "cat/colour-reflection/hint"],
  sparkle: ["sun/colour-centre-left/instruction", "sun/colour-centre-right/hint"],
  overlap: ["elephant/colour-ear-legs/hint", "fruit-bowl/colour-choice/hint"],
  turnPage: ["cat/colour-fur-right/hint", "fish/colour-choice/hint"],
  colourTip: ["fish/colour-fish-middle/hint", "fish/colour-fish-face/hint"],
  colourInside: ["house/colour-door-and-glass/hint", "turtle/colour-small-parts/hint"],
  colourSlow: ["elephant/colour-large-body/hint", "ice-cream/colour-strawberry-scoop/hint"],
  colourDepth: ["train/colour-glass-and-shadow/hint", "bird/colour-breast/hint"],
  reflect: ["butterfly/colour-reflection/hint", "balloon/colour-reflection/hint"],
  pane: ["house/house-left-window-bar/instruction", "house/house-left-window-bar/hint"],
  trainCab: ["train/train-cab/instruction", "train/train-cab/hint"],
  trainRoof: ["train/train-cab-roof/instruction", "train/train-cab-roof/hint"],
  trainWindow: ["train/train-window/instruction", "train/train-window/hint"],
  trainChimney: ["train/train-chimney/instruction", "train/train-chimney/hint"],
  trainWheels: ["train/train-front-wheel/hint", "train/train-back-wheel/hint"],
  trainHub: ["train/train-front-hub/instruction", "train/train-front-hub/hint"],
  cupRim: ["cup/cup-rim/instruction", "cup/cup-rim/hint"],
  cupHandle: ["cup/handle-outer-loop/instruction", "cup/handle-outer-loop/hint"],
  legs: ["rabbit/short-front-leg/hint", "rainbow/outer-arch/hint"],
  bowLeft: ["balloon/left-bow-loop/instruction", "balloon/left-bow-loop/hint"],
  bowRight: ["balloon/right-bow-loop/instruction", "balloon/right-bow-loop/hint"],
  shineNose: ["apple/apple-shine/instruction#2", "apple/apple-shine/hint"],
  shineLight: ["balloon/balloon-shine/instruction#2", "apple/apple-shine/hint"],
  flame: ["rocket/rocket-inner-flame/instruction", "rocket/rocket-inner-flame/hint"],
  houseWalls: ["house/house-walls/instruction", "house/house-walls/hint"],
  differentSides: ["cat/right-whisker-lower/instruction#2", "rainbow/outer-arch/hint"],
  beak: ["bird/bird-beak/instruction", "bird/bird-beak/hint"],
  birdEye: ["bird/bird-eye/instruction", "bird/bird-eye/hint"],
  wing: ["bird/folded-wing/instruction", "bird/folded-wing/hint"],
  feather: ["bird/wing-feather/instruction", "bird/wing-feather/hint"],
  perch: ["bird/branch-bottom/instruction", "bird/branch-bottom/hint"],
  birdLegs: ["bird/first-leg/instruction", "bird/first-leg/hint"],
  wideBase: ["train/train-base/instruction#1", "train/train-base/hint"],
  welcome: ["sample", "rainbow/notice/hint"],
  hint: ["rainbow/outer-arch/hint", "rainbow/notice/hint"],
  hint2: ["ladybird/right-middle-leg/hint", "rainbow/notice/hint"],
  hint3: ["rainbow/sixth-arch/hint", "rainbow/notice/hint"],
  hint4: ["rainbow/notice/hint", "rainbow/outer-arch/hint"],
  hintColour: ["sun/colour-choice/hint", "rainbow/notice/hint"],
  hintExplore: ["cat/colour-reflection/hint", "rainbow/notice/hint"],
  cupInner: ["cup/inner-rim/hint", "cup/cup-rim/hint"],
  cupSide: ["cup/cup-right-edge/hint", "rainbow/second-arch/hint"],
  trunk: ["tree-path/colour-tree-trunk/hint", "tree-path/trunk-left-edge/hint"],
  treeEdges: ["tree-path/trunk-left-edge/hint", "tree-path/trunk-right-edge/hint"],
  wavyLine: ["tree-path/trunk-bark/hint", "lighthouse/near-wave/hint"],
  smileSoft: ["rabbit/rabbit-mouth/instruction", "sun/sun-smile/hint"],
  softStripe: ["lighthouse/tower-upper-stripe/hint", "coral/fish-stripe/hint"],
  armPair: ["robot/robot-left-arm/hint", "robot/robot-right-arm/hint"],
  joinLeft: ["bird/branch-left-end/hint", "elephant/trunk-tip/hint"],
  leafRight: ["flower/right-leaf/instruction", "fox/fallen-leaf/hint"],
  stalk: ["mushroom/stalk-right-side/hint", "ladybird/wing-division/hint"],
  downPoint: ["ice-cream/pointed-cone/hint", "rainbow/outer-arch/hint"],
  firstEye: ["dog/dog-left-eye/instruction", "ice-cream/right-sprinkle/hint"],
  secondEye: ["dog/dog-right-eye/instruction", "dog/dog-right-eye/hint"],
  bowl: ["fruit-bowl/bowl-body/hint", "cat/round-head/hint"],
  curlInside: ["fox/sleepy-eye/hint", "turtle/turtle-mouth/hint"],
  cupBottom: ["cup/cup-bottom/instruction", "mushroom/stalk-base/hint"],
  stone: ["castle/castle-stone/instruction", "castle/castle-stone/hint"],
  leafLine: ["apple/leaf-vein/instruction", "apple/leaf-vein/hint"],
  sideWindow: ["house/house-left-window/instruction", "house/house-left-window/hint"],
  houseDoor: ["house/house-door/instruction", "house/house-door/hint"],
  doorHandle: ["house/house-door-handle/instruction", "house/house-door-handle/hint"],
  roofLeft: ["house/house-left-roof/instruction", "house/house-left-roof/hint"],
  roofRight: ["house/house-right-roof/instruction", "house/house-right-roof/hint"],
  windowRight: ["house/house-right-window/instruction", "house/house-right-window/hint"],
  pathLeft: ["house/house-left-path/instruction", "house/house-left-path/hint"],
  pathRight: ["house/house-right-path/instruction", "house/house-right-path/hint"],
  trainBase: ["train/train-base/instruction", "train/train-base/hint"],
  trainBoiler: ["train/train-boiler/instruction", "train/train-boiler/hint"],
  trainFirstWheel: ["train/train-front-wheel/instruction", "train/train-front-wheel/hint"],
  trainSecondWheel: ["train/train-back-wheel/instruction", "train/train-back-wheel/hint"],
  trainBackHub: ["train/train-back-hub/instruction", "train/train-back-hub/hint"],
  trainRail: ["train/train-upper-rail/instruction", "train/train-upper-rail/hint"],
  branchTop: ["bird/branch-top/instruction", "bird/branch-top/hint"],
  birdBody: ["bird/bird-body/instruction", "bird/bird-body/hint"],
  birdHead: ["bird/bird-head/instruction", "bird/bird-head/hint"],
  birdTail: ["bird/long-tail/instruction", "bird/long-tail/hint"],
  birdSecondLeg: ["bird/second-leg/instruction", "bird/second-leg/hint"],
  birdChest: ["bird/chest-patch/instruction", "bird/chest-patch/hint"],
  birdLeaf: ["bird/twig-leaf/instruction", "bird/twig-leaf/hint"],
  leftCup: ["cup/cup-left-edge/instruction", "cup/cup-left-edge/hint"],
  cupSteam: ["cup/second-steam/instruction", "cup/second-steam/hint"],
  trainLook: ["train/notice/instruction", "train/notice/hint"],
  trainExplore: ["train/explore/instruction", "train/explore/hint"],
  birdLook: ["bird/notice/instruction", "bird/notice/hint"],
  birdExplore: ["bird/explore/instruction", "bird/explore/hint"],
  houseLook: ["house/notice/instruction", "house/notice/hint"],
  cupColour: ["cup/colour-cup/instruction", "cup/colour-cup/hint"],
  cupExplore: ["cup/explore/instruction", "cat/explore/hint"],
  trainColour: ["train/colour-choice/hint", "train/colour-base-and-wheels/hint"],
  birdColour: ["bird/colour-feathers/instruction", "bird/colour-choice/hint"],
  cottageLook: ["house/notice/hint", "house/colour-reflection/hint"],
  houseColour: ["castle/colour-choice/hint", "house/colour-walls/hint"],
  houseExplore: ["house/explore/hint", "cat/explore/hint"],
  cupLook: ["cup/notice/hint", "cup/colour-reflect/hint"],
  faceLook: ["cat/notice/hint", "cat/right-ear/hint"],
  bodyLook: ["elephant/notice/hint", "dog/notice/hint"],
  taperLook: ["lighthouse/notice/hint", "apple/notice/hint"],
  snowColour: ["ladybird/colour-right-wing/hint", "sun/colour-centre-right/hint"],
  colourPattern: ["rainbow/colour-choice/hint", "rainbow/colour-red/hint"],
  colourSpots: ["ladybird/colour-left-wing/hint", "ladybird/colour-ladybird-spots/hint"],
  landscapeExplore: ["elephant/explore/hint", "cat/explore/hint"],
  tilt: ["mushroom/cap-right-spot/hint", "ladybird/ladybird-body/hint"],
  roundArm: ["robot/robot-left-arm/hint", "dog/dog-tail/hint"],
};

// Milliseconds in the original pause for each regional speaker in locales order.
// The French near-ear take contains two sentences after the first pause.
const splits = {
  "cat/notice/instruction": [[1510, 6920], [1460, 6700], [1600, 7080], [1500, 7260], [1380, 6630], [1310, 6290], [1800, 7200], [1780, 7860], [1720, 6950]],
  "cat/right-whisker-lower/instruction": [[2420], [2400], [2450], [3190], [2810], [1840], [3030], [2450], [3100]],
  "rainbow/second-arch/instruction": [[2050, 6400], [1980, 6150], [2140, 6380], [1930, 6500], [1680, 6010], [2210, 5650], [1750, 5360], [2260, 6660], [1900, 6040]],
  "balloon/balloon-shine/instruction": [[3180], [3060], [3120], [3410], [3090], [2850], [3290], [3700], [3150]],
  "apple/apple-shine/instruction": [[3070], [3060], [3180], [3680], [3430], [2760], [3030], [3670], [2990]],
  "dog/dog-right-paw/instruction": [[1650], [1570], [1640], [1660], [1560], [1530], [2250], [1710], [1490]],
  "turtle/turtle-upper-right/instruction": [[2810], [2800], [2900], [2980], [2840], [2660], [3700], [3400], [3130]],
  "turtle/turtle-ground/instruction": [[4180], [4140], [4210], [4140], [3820], [3390], [3710], [4110], [3400]],
  "house/house-walls/instruction": [[2560], [2410], [2540], [3100], [2750], [1990], [2550], [2740], [2330]],
  "house/house-right-window-bar/instruction": [[2980], [2910], [3050], [3230], [3090], [2730], [3030], [3510], [2540]],
  "house/house-lower-petal/instruction": [[2660], [2730], [2800], [3340], [3050], [2460], [2600], [3180], [2840]],
  "train/train-base/instruction": [[2500], [2300], [2520], [2700], [2580], [2320], [2590], [2630], [2390]],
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

function render(part, target) {
  const { start, end, src } = part;
  const out = (end - start - 8) / 1000;
  execFileSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y", "-i", "public" + src,
    "-af", `atrim=start=${start/1000}:end=${end/1000},asetpts=PTS-STARTPTS,` +
      `afade=t=in:d=0.005,afade=t=out:st=${out}:d=0.008`,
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
  for (const [cue, pair] of Object.entries(recipes)) {
    assert.equal(pair.length, 2, `Only one continuous take and one separate hint: ${cue}`);
    let [primary, hintId] = pair;
    // The Spanish wobble hint explicitly mentions a curve.
    if (locale.startsWith("es-") && ["triangle", "point", "smallV"].includes(cue)) {
      hintId = "rainbow/outer-arch/hint";
    }
    // In the French source a wavy line specifically represents tree bark.
    if (locale === "fr-FR" && cue === "wavyLine") {
      primary = "lighthouse/near-wave/hint";
      hintId = "rainbow/second-arch/hint";
    }
    if (locale === "fr-FR" && cue === "texture") hintId = "lighthouse/near-wave/hint";
    // The German smile recording refers to the sun.
    if (locale === "de-DE" && cue === "smile") {
      primary = "turtle/turtle-mouth/hint";
      hintId = "rainbow/sixth-arch/hint";
    }
    if (locale === "de-DE" && ["smileSoft", "face"].includes(cue)) hintId = "turtle/turtle-mouth/hint";
    // In these recordings the original robot buttons are switches.
    if (cue === "buttons" && ["nl-NL", "it-IT"].includes(locale)) primary = "balloon/middle-dot/hint";
    assert(!hintId.includes("#"), "Help must be a complete original take");
    const hint = excerpt(clips, hintId, voiceId, locale);
    hints[hintId] = { src: hint.src, text: hint.text, durationMs: hint.end };
    const part = excerpt(clips, primary, voiceId, locale);
    const { text } = part;
    const durationMs = part.end - part.start;
    let src = part.src;
    if (primary.includes("#")) {
      edits++;
      const revision = checksum(JSON.stringify([part])).slice(0, 12);
      src = `/christmas/voices/${locale}/${cue}-${revision}.mp3`;
      const target = "public" + src;
      if (mode === "--write") {
        mkdirSync(`public/christmas/voices/${locale}`, { recursive: true });
        render(part, target);
      }
      if (mode !== "--check") verifyAudio(target, durationMs);
    }
    assert(text && text !== hint.text, `Missing or repeated prompt for ${cue}`);
    cues[cue] = { src, text, durationMs, hintId };
    if (src.startsWith("/christmas/")) cues[cue].sha256 = checksum(readFileSync("public" + src));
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
