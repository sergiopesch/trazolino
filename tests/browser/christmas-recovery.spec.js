import { test as base } from "@playwright/test";
import { site, expect, audioSilent, board, strokes, cards, setup, consent, begin, button } from "./christmas-fixtures.js";

// These two failures deliberately cause a network error in the console.
const test = base.extend(site);
const sessionModule = /\/(?:src\/christmas\/Session\.jsx|assets\/Session-[^/]+\.js)(?:\?.*)?$/;
const boardModule = /\/(?:src\/christmas\/Board\.jsx|assets\/Board-[^/]+\.js)(?:\?.*)?$/;

test.describe("Christmas edition", () => {
  test("a session download failure can retry without skipping supervision", async ({ page }) => {
    let blocked = 0;
    await page.route(sessionModule, route => { blocked++; return route.abort("failed"); });
    await page.goto("/");
    await cards(page).first().click();
    await expect(button(setup(page), "Try again")).toBeVisible();
    expect(blocked).toBeGreaterThan(0);
    await expect.poll(() => audioSilent(page)).toBe(true);
    await page.unroute(sessionModule);
    await button(setup(page), "Try again").click();
    await expect(begin(page, "en-GB")).toBeDisabled();
    await expect(consent(page, "en-GB")).not.toBeChecked();
    await expect.poll(() => audioSilent(page)).toBe(true);
  });

  test("a failed board retains the written step and silence until a successful retry", async ({ page }) => {
    let blocked = 0;
    await page.route(boardModule, route => { blocked++; return route.abort("failed"); });
    await page.goto("/");
    await cards(page).first().click();
    await consent(page, "en-GB").check();
    await begin(page, "en-GB").click();
    await expect(page.locator(".demonstration-unavailable")).toContainText("The drawing demonstration is unavailable.");
    expect(blocked).toBeGreaterThan(0);
    await expect(page.locator(".step-caption")).toBeVisible();
    await expect.poll(() => audioSilent(page)).toBe(true);
    const caption = await page.locator(".step-caption").textContent();
    await page.unroute(boardModule);
    await button(page, "Try loading the demonstration again").click();
    await expect(board(page)).toBeVisible();
    await expect(strokes(page).first()).toBeVisible();
    await expect(page.locator(".step-caption")).toHaveText(caption);
    await expect(page.locator(".demonstration-unavailable")).toHaveCount(0);
  });
});
