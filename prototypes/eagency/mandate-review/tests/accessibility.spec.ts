// Automated accessibility checks on every screen, plus narrow-screen checks.
// Passing does not mean a screen is accessible. docs/accessibility.md lists what a person still has to check.

import { AFA, expect, expectAccessible, goToScreen, open, switchTo, test } from "./helpers";

const AGU_SCREENS = [
  "dashboard", "summary", "create", "create/from/MR-2026-02",
  "record/MR-2026-01", "record/MR-2026-02", "record/MR-2026-03", "record/MR-2026-07",
  "edit/MR-2026-08", "dates/MR-2026-01", "dates/MR-2026-05", "dates/MR-2026-03",
  "minute/MR-2026-02/N2", "minute/MR-2026-04/N2", "minute/MR-2026-06/N1", "minute-new/MR-2026-04", "minute-edit/MR-2026-04/N2",
];
const MINISTRY_SCREENS = ["dashboard", "record/MR-2026-02", "minute/MR-2026-02/N1", "minute/MR-2026-02/N3", "minute/MR-2026-05/N2"];

for (const screen of AGU_SCREENS) {
  test(`AGU: ${screen}`, async ({ page }) => {
    await open(page, "mockup", screen);
    await expect(page.locator("#main")).not.toBeEmpty();
    await expectAccessible(page);
  });
}

for (const screen of MINISTRY_SCREENS) {
  test(`Ministry: ${screen}`, async ({ page }) => {
    await open(page, "mockup");
    await switchTo(page, AFA);
    await goToScreen(page, screen);
    await expect(page.locator("#main")).not.toBeEmpty();
    await expectAccessible(page);
  });
}

test("forms with errors, dialogs and the account menu", async ({ page }) => {
  await open(page, "mockup", "create");
  await page.getByRole("radio", { name: /Joint/ }).check();
  await page.getByRole("button", { name: "Save review" }).click();
  await expectAccessible(page);

  await page.getByRole("button", { name: "Switch Account" }).click();
  await expectAccessible(page);
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Email settings" }).click();
  await expectAccessible(page);
  await page.keyboard.press("Escape");

  await goToScreen(page, "dates/MR-2026-09");
  await page.getByRole("button", { name: "Put on hold" }).click();
  await expectAccessible(page);
});

test("the playground and the email gallery", async ({ page }) => {
  await open(page, "playground");
  await page.getByRole("button", { name: "Mixed minutes" }).click();
  await expect(page.locator(".diagram svg")).toHaveCount(3);
  await expectAccessible(page);
  await open(page, "emails");
  await expectAccessible(page);
});

// These viewport widths model reflow at 200% and 400% from a 1280-pixel window.
for (const width of [640, 320]) {
  test(`pages reflow at ${width}px with WCAG text spacing`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    const spacing = "* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important } p { margin-bottom: 2em !important }";
    for (const name of ["mockup", "playground", "emails"] as const) {
      await open(page, name);
      await page.addStyleTag({ content: spacing });
      for (const screen of name === "mockup" ? AGU_SCREENS : [""]) {
        if (screen) await goToScreen(page, screen);
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(extra, `${name} ${screen}`).toBeLessThanOrEqual(0);
      }
      if (name !== "mockup") continue;
      await switchTo(page, AFA);
      for (const screen of MINISTRY_SCREENS) {
        await goToScreen(page, screen);
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(extra, `ministry ${screen}`).toBeLessThanOrEqual(0);
      }
    }
  });
}

test("keyboard focus and selection are visible in forced colours", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await open(page, "mockup", "create");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(page.locator("main")).toHaveCSS("outline-style", "solid");

  const menu = page.getByRole("button", { name: "Switch Account" });
  await menu.press("Enter");
  for (let account = 0; account < 4; account++) await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Email settings" })).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");

  await page.getByRole("button", { name: "Save review" }).press("Enter");
  const errors = page.getByRole("alert");
  await expect(errors).toBeFocused();
  await expect(errors).toHaveCSS("outline-style", "solid");

  await goToScreen(page, "dates/MR-2026-05");
  const heading = page.getByRole("heading", { name: "Milestone dates", exact: true });
  await expect(heading).toBeFocused();
  await expect(heading).toHaveCSS("outline-style", "solid");

  await goToScreen(page, "dashboard");
  await expect(page.getByRole("heading", { name: "Mandate Review", exact: true })).toBeFocused();
  await expect(page.locator(".pills input:checked + span")).toHaveCSS("text-decoration-line", "underline");
  await expect(page.locator(".pills input:not(:checked) + span").first()).toHaveCSS("text-decoration-line", "none");
});
