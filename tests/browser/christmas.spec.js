import { test, expect, audioSilent, cards, caption, board, strokes, next, button, setup, consent, begin, playing, start } from "./christmas-fixtures.js";
import { expectReflow } from "./accessibility-helpers.js";
import { LOCALES } from "../../src/locale-registry.js";
import { messages, textIndex } from "../../src/christmas/copy.js";
import { stagesFor } from "../../src/christmas/stages.js";
import { musicUrl } from "../../src/christmas/music.js";
import beginner from "../../src/christmas/beginner.js";
import intermediate from "../../src/christmas/intermediate.js";
import expert from "../../src/christmas/expert.js";

const lessons = [beginner, intermediate, expert];
const levels = ["beginner", "intermediate", "expert"];
const tree = stagesFor(beginner[0], 0, "en-GB");

test.describe("Christmas edition", () => {
  for (const [index, { id, name, region }] of LOCALES.entries()) {
    test(`${id} shows 30 localised drawings and starts with its own voice`, async ({ page }) => {
      const language = textIndex(id);
      await page.goto("/");
      await expect(page.locator("h1#home-title")).toContainText("Christmas");
      await page.getByRole("button", { name: /Choose your language/ }).click();
      await button(setup(page), `${name} ${region}`).click();
      await expect(page.locator("html")).toHaveAttribute("lang", id);
      await expect(page.locator("h1#home-title")).toContainText(messages.christmas[language]);
      await expect.poll(() => audioSilent(page)).toBe(true);
      for (const [i, level] of levels.entries()) {
        const filter = button(page, messages[level][language]);
        await filter.click();
        await expect(filter).toHaveAttribute("aria-pressed", "true");
        await expect(cards(page)).toHaveCount(10);
        await expect(cards(page)).toContainText(lessons[i].map(lesson => lesson.title[language]));
        await expectReflow(page);
      }
      const level = index % 3;
      const subject = Math.floor(index / 3);
      const track = 10 * level + subject;
      await button(page, messages[levels[level]][language]).click();
      await cards(page).nth(subject).click();
      await start(page, id);
      const first = stagesFor(lessons[level][subject], track, id)[0];
      await expect(caption(page)).toHaveText(first.caption);
      await expect(caption(page)).toHaveText(first.take.text);
      await expect.poll(() => playing(page, first.take.src)).toBe(true);
      await expect.poll(() => playing(page, musicUrl(track))).toBe(true);
      await expectReflow(page);
      await next(page).click();
      const expected = lessons[level][subject].steps.flatMap(step => step.marks.map(mark => mark[0]));
      expect(await page.locator(".lesson-reference > path[fill='none']").evaluateAll(paths =>
        paths.map(path => path.getAttribute("d")))).toEqual(expected);
      const movement = stagesFor(lessons[level][subject], track, id)[1];
      await expect(caption(page)).toHaveText(movement.take.text);
      await expect.poll(() => playing(page, movement.take.src)).toBe(true);
      await expectReflow(page);
    });
  }

  test("slow loading stays silent and a later choice replaces the first", async ({ page }) => {
    const beginnerModule = /\/(?:src\/christmas\/beginner\.js|assets\/beginner-[^/]+\.js)(?:\?.*)?$/;
    let unblock;
    const pending = new Promise(resolve => { unblock = resolve; });
    let waiting = false;
    await page.route(beginnerModule, async route => {
      waiting = true;
      await pending;
      await route.continue();
    });
    try {
      await page.goto("/");
      await expect(cards(page)).toHaveCount(10);
      expect(waiting).toBe(false);
      await cards(page).first().click();
      await expect.poll(() => waiting).toBe(true);
      await expect.poll(() => audioSilent(page)).toBe(true);
      await button(page, "Intermediate").click();
      await cards(page).first().click();
      await expect(setup(page)).toContainText(intermediate[0].title[0]);
      const response = page.waitForResponse(beginnerModule);
      unblock();
      await (await response).finished();
      await expect(setup(page)).toContainText(intermediate[0].title[0]);
      await expect(begin(page, "en-GB")).toBeDisabled();
      await expect.poll(() => audioSilent(page)).toBe(true);
    } finally {
      unblock();
    }
  });

  test("manual pace covers each gesture, colouring, open exploration and a new adult gate", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await cards(page).first().click();
    await start(page, "en-GB", true);
    await expect(caption(page)).toHaveText(tree[0].caption);
    const outlines = beginner[0].steps.flatMap(step => step.marks.map(([d]) => d));
    await expect(strokes(page)).toHaveCount(outlines.length);
    let count = 0;
    for (const stage of tree.slice(1)) {
      await next(page).click();
      await expect(caption(page)).toHaveText(stage.caption);
      count += stage.strokes;
      await expect(strokes(page)).toHaveCount(count);
      expect(await strokes(page).evaluateAll(paths => paths.map(path => path.getAttribute("d"))))
        .toEqual(outlines.slice(0, count));
    }
    await button(page, "Finish drawing").click();
    await expect.poll(() => audioSilent(page)).toBe(true);
    await button(page, "Choose another drawing").click();
    await expect(cards(page)).toHaveCount(10);
    await cards(page).nth(1).click();
    await expect(consent(page, "en-GB")).not.toBeChecked();
    await expect(begin(page, "en-GB")).toBeDisabled();
  });

  test("the teaching board remains read-only beyond the SDK licence check", async ({ page }) => {
    await page.goto("/");
    await cards(page).first().click();
    await start(page);
    await button(page, "Pause").click();
    const outlines = beginner[0].steps.flatMap(step => step.marks.map(([d]) => d));
    const reference = () => strokes(page).evaluateAll(paths => paths.map(p => p.getAttribute("d")));
    await expect.poll(reference).toEqual(outlines);
    const rect = await board(page).boundingBox();
    expect(rect).not.toBeNull();
    await page.mouse.move(rect.x + rect.width * 0.3, rect.y + rect.height * 0.4);
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width * 0.7, rect.y + rect.height * 0.6, { steps: 6 });
    await page.mouse.up();
    await page.keyboard.press("Delete");
    // The SDK can remove a rejected editor five seconds after mounting it.
    await page.waitForTimeout(6500);
    await expect(page.locator("[data-testid='tl-license-expired']")).toHaveCount(0);
    await expect(board(page).locator("[data-shape-type='draw']")).toHaveCount(0);
    await expect.poll(reference).toEqual(outlines);
  });

  test("family controls pause sound, replay a cue and return to the preceding step", async ({ page }) => {
    await page.goto("/");
    await cards(page).first().click();
    await start(page);
    await expect.poll(() => playing(page, tree[0].take.src)).toBe(true);
    await button(page, "Pause").click();
    await expect.poll(() => audioSilent(page)).toBe(true);
    await button(page, "Replay").click();
    await expect.poll(() => playing(page, tree[0].take.src)).toBe(true);
    await next(page).click();
    await expect(caption(page)).toHaveText(tree[1].caption);
    await button(page, "Help").click();
    await expect(setup(page).getByText(tree[1].take.hint.text)).toBeVisible();
    await expect.poll(() => playing(page, tree[1].take.hint.src)).toBe(true);
    await page.keyboard.press("Escape");
    await button(page, "More time").click();
    await expect(button(page, "Continue lesson")).toHaveAttribute("aria-pressed", "true");
    await expect(caption(page)).toHaveText(tree[1].caption);
    await button(page, "Back").click();
    await expect(caption(page)).toHaveText(tree[0].caption);
  });

  test("adult-gated sound previews and an interruption keep the family in control", async ({ page }) => {
    await page.goto("/");
    await cards(page).first().click();
    await setup(page).getByText("Sound options", { exact: true }).click();
    const music = button(setup(page), "Hear the music");
    await expect(music).toBeDisabled();
    await expect(button(setup(page), "Hear a hello")).toBeDisabled();
    await consent(page, "en-GB").check();
    await music.click();
    await expect.poll(() => playing(page, musicUrl(0))).toBe(true);
    await consent(page, "en-GB").uncheck();
    await expect.poll(() => audioSilent(page)).toBe(true);
    await expect(music).toBeDisabled();
    await start(page);
    await expect.poll(() => playing(page, musicUrl(0))).toBe(true);
    await button(page, "Music").click();
    await expect(button(page, "Music")).toHaveAttribute("aria-pressed", "false");
    await expect.poll(() => playing(page, musicUrl(0))).toBe(false);
    await next(page).click();
    await expect.poll(() => playing(page, tree[1].take.src)).toBe(true);
    // Simulate only the browser event. Real device locking is a separate check.
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(setup(page)).toBeVisible();
    await expect.poll(() => audioSilent(page)).toBe(true);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect.poll(() => audioSilent(page)).toBe(true);
    await button(setup(page), "I’m here with my child and ready to continue.").click();
    await expect(caption(page)).toHaveText(tree[1].caption);
    await expect.poll(() => playing(page, tree[1].take.src)).toBe(true);
    await expect(button(page, "Music")).toHaveAttribute("aria-pressed", "false");
  });

  test("music and both English and Latin American Spanish cues support partial playback", async ({ request }) => {
    const spanish = stagesFor(beginner[0], 0, "es-419");
    for (const src of [musicUrl(0), tree[1].take.src, spanish[1].take.src]) {
      const result = await request.get(src, { headers: { Range: "bytes=0-99" } });
      expect(result.status(), src).toBe(206);
      expect(result.headers()["content-type"]).toMatch(/^audio\/mpeg/);
      expect(result.headers()["content-range"]).toMatch(/^bytes 0-99\/[1-9]\d*$/);
      expect(await result.body()).toHaveLength(100);
    }
  });
});
