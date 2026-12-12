import { test, expect, cards, setup, start } from "./christmas-fixtures.js";
import { auditAccessibility, expectReflow, tabTo } from "./accessibility-helpers.js";

test.describe("Christmas edition", () => {
  test("information and language dialogs remain usable from the keyboard", async ({ page }, info) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    for (const label of ["How it works", "For grown-ups", "Privacy & supervision", /Choose your language/]) {
      const opener = page.getByRole("button", { name: label, exact: true });
      await tabTo(page, opener);
      await page.keyboard.press("Enter");
      await expect(setup(page).getByRole("heading").first()).toBeFocused();
      const name = await setup(page).getByRole("heading").first().textContent();
      await auditAccessibility(page, info, name);
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    await tabTo(page, page.getByRole("link", { name: "About", exact: true }));
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/about\/$/);
    await page.getByRole("link", { name: "Back to drawing" }).click();
    await expect(cards(page)).toHaveCount(10);
  });

  test("keyboard access, setup focus, contrast and narrow-screen reflow", async ({ page }, info) => {
    await page.goto("/");
    await expect(cards(page)).toHaveCount(10);
    await auditAccessibility(page, info, "christmas-home");
    await page.setViewportSize({ width: 320, height: 560 });
    await expectReflow(page);
    await tabTo(page, cards(page).first());
    await page.keyboard.press("Enter");
    await expect(setup(page)).toBeVisible();
    await expectReflow(page);
    await auditAccessibility(page, info, "christmas-setup");
    await page.keyboard.press("Escape");
    await expect(cards(page).first()).toBeFocused();
    await page.keyboard.press("Enter");
    await start(page);
    await expectReflow(page);
    await auditAccessibility(page, info, "christmas-lesson");
  });
});
