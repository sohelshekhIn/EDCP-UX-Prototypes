import { emailSamples } from "../emails/emailSamples";
import { EXAMPLES } from "../playground/examples";
import { expect, open, test } from "./helpers";

test("the playground shows the result of each rule", async ({ page }) => {
  await open(page, "playground");
  const results = page.getByRole("region", { name: "What the system shows" });
  await expect(results).toContainText("Record whether a kick-off meeting is needed");
  for (const { label, explanation } of EXAMPLES) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.getByText(explanation)).toBeVisible();
  }

  // The rule the old playground had wrong: a blank optional date is not the next step.
  await page.getByRole("button", { name: "Kick-off answered" }).click();
  await expect(results).toContainText("Record the TB/MBC approval date");
  await expect(results.locator("[aria-current=step]")).toContainText("TB/MBC approval");

  await page.getByRole("button", { name: "TB/MBC approved" }).click();
  await page.getByRole("button", { name: "Add a minute" }).click();
  const minute = page.getByRole("group", { name: "Minute 1" });
  for (const move of ["Release", "Submit response", "Assess: Insufficient Update", "Submit response", "Assess: Minute addressed"]) {
    await minute.getByRole("button", { name: move }).click();
  }
  await expect(results).toContainText("No action. All minutes addressed");
});

test("the gallery shows every email in both languages", async ({ page }) => {
  await open(page, "emails");
  const preview = page.frameLocator("iframe");
  for (const index of emailSamples().keys()) {
    await page.getByLabel("Email", { exact: true }).selectOption(String(index));
    const title = (await page.getByLabel("Email", { exact: true }).locator("option:checked").textContent())!.replace(/ \(.*\)$/, "");
    await expect(preview.getByRole("heading").first()).toHaveText(title);
    await expect(preview.getByText("Bonjour Jamie,")).toBeVisible();
    await expect(preview.getByRole("img", { name: "Ontario" }).first()).toHaveJSProperty("complete", true);
  }
});

test("bilingual email content fits a phone-width preview without images", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await open(page, "emails");
  const preview = page.frameLocator("iframe");
  for (const index of emailSamples().keys()) {
    if (index > 0) {
      await Promise.all([
        page.waitForEvent("framenavigated", frame => frame.url() === "about:srcdoc"),
        page.getByLabel("Email", { exact: true }).selectOption(String(index)),
      ]);
    }
    const body = preview.locator("body");
    await body.evaluate(element => {
      for (const image of element.querySelectorAll("img")) image.src = "data:,";
    });
    const logos = preview.getByRole("img", { name: "Ontario" });
    await expect(logos).toHaveCount(2);
    await expect(logos.first()).toHaveJSProperty("naturalWidth", 0);
    const overflow = await body.evaluate(element => element.scrollWidth - element.clientWidth);
    expect(overflow, `Email sample ${index}`).toBeLessThanOrEqual(0);
    await expect(preview.locator('[lang="en"]').getByRole("link", { name: /open .*eAgency Portal/i })).toBeVisible();
    await expect(preview.locator('[lang="fr"]').getByRole("link", { name: /Portail de collecte/ })).toBeVisible();
  }
});
