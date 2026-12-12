import { test as base, expect, audioSilent } from "./fixtures.js";
import { translate } from "../../src/ui-translations.js";

// CI collects the original and Christmas journeys under the same browser name.
// On a release, christmasURL is the deployment whose revision was verified.
export const site = { baseURL: async ({}, use, info) => use(info.config.metadata.christmasURL) };
export const test = base.extend(site);

const cards = page => page.locator("button.drawing-card");
const caption = page => page.locator(".step-caption");
const board = page => page.locator(".christmas-board");
const strokes = page => board(page).locator("[data-shape-type='lesson-mark'] path[pathLength]");
const next = page => page.locator(".next-step");
const button = (page, name) => page.getByRole("button", { name, exact: true });
const setup = page => page.getByRole("dialog");
const consent = (page, locale) => setup(page).getByRole("checkbox", {
  name: translate(locale, "I’m the supervising adult. I’ll stay with my child throughout."),
});
const begin = (page, locale) => button(setup(page), translate(locale, "Let’s begin"));

async function playing(page, src) {
  return page.locator("audio").evaluateAll((nodes, url) => nodes.some(audio =>
    audio.currentSrc && new URL(audio.currentSrc).pathname === url &&
    !audio.paused && !audio.muted && audio.currentTime > 0 && audio.duration > 0), src);
}

async function start(page, locale = "en-GB", manual = false) {
  await expect(setup(page)).toBeVisible();
  await expect(begin(page, locale)).toBeDisabled();
  await expect.poll(() => audioSilent(page)).toBe(true);
  const pace = setup(page).getByRole("checkbox", { name: translate(locale, "At our pace") });
  await expect(pace).not.toBeChecked();
  if (manual) await pace.check();
  await consent(page, locale).check();
  await begin(page, locale).click();
  await expect(page.locator(".winter-player")).toBeVisible();
  await expect(board(page)).toBeVisible();
  await expect(strokes(page).first()).toBeVisible();
}

export { expect, audioSilent, cards, caption, board, strokes, next, button, setup, consent, begin, playing, start };
