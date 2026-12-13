import { stagesFor } from "../../src/christmas/stages.js";
import { SPEECH_RATE } from "../../src/christmas/playback.js";
import beginner from "../../src/christmas/beginner.js";
import { test, expect, board, cards, caption, next, start, audioSilent } from "./christmas-fixtures.js";

// A path count cannot catch an empty white sheet. Inspect the rendered pixels
// near the middle of the sheet, excluding edges, shadows and SDK controls.
async function visibleInk(page) {
  const png = await board(page).screenshot();
  return page.evaluate(async encoded => {
    const image = new Image();
    image.src = "data:image/png;base64," + encoded;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0, 128, 128);
    const pixels = ctx.getImageData(16, 16, 96, 96).data;
    let ink = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if ((pixels[i] < 125 || (pixels[i] < 205 && pixels[i + 1] < 65)) && pixels[i + 1] < 125 && pixels[i + 2] < 125 && pixels[i + 3] > 200) ink++;
    }
    return ink;
  }, png.toString("base64"));
}

test.describe("Christmas teaching board", () => {
  test("es-419 deep link keeps the board, regional audio and transcript together after validation", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/?lang=es-419");
    await cards(page).first().click();
    await start(page, "es-419", true);
    const sequence = stagesFor(beginner[0], 0, "es-419");
    // Play the whole recording. An initial editor mount and a successful
    // MP3 request alone missed an empty board on a hosted preview.
    for (const [i, stage] of sequence.slice(0, 2).entries()) {
      if (i) await next(page).click();
      await expect(caption(page)).toHaveText(stage.caption);
      await expect(caption(page)).toHaveText(stage.take.text);
      await expect(page.locator(".voice-caption")).toHaveCount(0);
      const voice = page.locator("audio").first();
      await expect(voice).toHaveAttribute("src", stage.take.src);
      await expect(voice).toHaveJSProperty("playbackRate", SPEECH_RATE);
      await expect(voice).toHaveJSProperty("ended", true, { timeout: 20000 });
      await expect.poll(() => visibleInk(page)).toBeGreaterThan(i ? 12 : 65);
      await expect(page.locator(".paper-offer")).toHaveCount(0);
      if (i === 1) {
        await expect(board(page).locator("[data-lesson-start]")).toHaveCount(1);
        await expect(board(page).locator("[data-lesson-ink]")).toHaveAttribute("stroke", "#b51938");
      }
    }
  });

  test("ink remains on the paper after a resize and as the first stroke appears", async ({ page }) => {
    await page.goto("/");
    await cards(page).first().click();
    await start(page, "en-GB", true);
    await expect.poll(() => visibleInk(page)).toBeGreaterThan(65);
    const narrow = page.viewportSize().width < 600;
    await page.setViewportSize(narrow ? { width: 915, height: 465 } : { width: 320, height: 630 });
    await expect.poll(() => visibleInk(page)).toBeGreaterThan(65);
    await next(page).click();
    await expect(board(page).locator("[data-lesson-ink]")).toHaveCount(1);
    await expect.poll(() => visibleInk(page)).toBeGreaterThan(12);
  });

  test("sustained loss of authored ink stops playback and offers the same step", async ({ page }) => {
    await page.goto("/");
    await cards(page).first().click();
    await start(page, "en-GB", true);
    await next(page).click();
    await expect(board(page).locator("[data-lesson-ink]")).toHaveCount(1);
    const instruction = await caption(page).textContent();
    // Simulate a style regression only in this application's own SVG marks.
    await page.addStyleTag({ content: `
      .christmas-board [data-lesson-ink], .christmas-board [data-lesson-pencil] { visibility: hidden; }
    ` });
    await expect(page.locator(".paper-guide")).toBeVisible();
    await expect(page.locator(".guide-continue")).toBeVisible();
    // A full-sheet error overlay can leave the picture present but obscured.
    const picture = await page.locator(".paper-guide").boundingBox();
    const notice = await page.locator(".paper-offer").boundingBox();
    expect(picture.y + picture.height).toBeLessThanOrEqual(notice.y + 1);
    await expect.poll(() => audioSilent(page)).toBe(true);
    await expect(caption(page)).toHaveText(instruction);
    await expect(board(page)).toHaveCount(0);
    await page.locator(".guide-continue").click();
    await expect.poll(() => audioSilent(page)).toBe(false);
    await expect(caption(page)).toHaveText(instruction);
    await expect(page.locator(".paper-guide > path")).toHaveCount(1);
    await next(page).click();
    await expect(caption(page)).not.toHaveText(instruction);
    await expect(page.locator(".paper-guide > path")).toHaveCount(2);
    await expect(board(page)).toHaveCount(0);
  });
});
