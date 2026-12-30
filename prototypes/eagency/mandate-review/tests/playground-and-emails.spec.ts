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

test("review transition labels preserve meaning and do not overlap", async ({ page }) => {
  await open(page, "playground");
  const reviewDiagram = page.locator(".diagram").filter({ hasText: "How a review moves" });
  const image = reviewDiagram.locator(".diagram-image-scrollable");
  await expect(image.locator("svg")).toBeVisible();
  await expect(image).toHaveRole("region");
  await expect(image).toHaveAttribute("tabindex", "0");
  await expect(image).toHaveAccessibleName("Diagram: How a review moves. At narrow widths, scroll horizontally to view it.");

  let labelText: string[] = [];
  for (const viewportWidth of [1280, 320]) {
    await page.setViewportSize({ width: viewportWidth, height: 900 });
    const { labels, clientWidth, scrollWidth } = await image.evaluate(element => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      labels: [...element.querySelectorAll("svg g.edgeLabel > g.label")].map(label => {
        const bounds = label.getBoundingClientRect();
        return {
          text: label.textContent?.trim() ?? "",
          left: bounds.left,
          right: bounds.right,
          top: bounds.top,
          bottom: bounds.bottom,
          width: bounds.width,
        };
      }),
    }));
    labelText = labels.map(label => label.text);
    const overlaps = labels.flatMap((label, index) => labels.slice(index + 1)
      .filter(other =>
        label.left < other.right &&
        label.right > other.left &&
        label.top < other.bottom &&
        label.bottom > other.top,
      )
      .map(other => `${label.text} / ${other.text}`));
    expect(overlaps, `Label overlap at ${viewportWidth}px`).toEqual([]);
    expect(labels.find(label => label.text === "Put on hold (no minutes)")?.width).toBeGreaterThan(130);
    if (viewportWidth === 320) {
      expect(scrollWidth).toBeGreaterThan(clientWidth);
      await image.focus();
      const before = await image.evaluate(element => element.scrollLeft);
      await image.press("ArrowRight");
      expect(await image.evaluate(element => element.scrollLeft)).toBeGreaterThan(before);
    }
  }

  expect(labelText.filter(text => text === "Put on hold (no minutes)")).toHaveLength(3);
  expect(labelText).toContain("Back to Not started");
  expect(labelText).toContain("Back to In progress");
  expect(labelText).toContain("Back to Complete");
});

test("minutes prevent a new hold in all eligible date statuses", async ({ page }) => {
  await open(page, "playground");
  await page.getByRole("button", { name: "TB/MBC approved" }).click();
  await expect(page.getByRole("button", { name: "Put on hold" })).toHaveCount(0);
  await expect(page.getByText("Cannot put on hold: TB/MBC approved reviews are excluded.", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Add a minute" }).click();
  await page.getByRole("button", { name: "Reset dates" }).click();

  const holdButton = page.getByRole("button", { name: "Put on hold" });
  const minuteMessage = page.getByText("Cannot put on hold: this review contains minutes.", { exact: true });
  await expect(holdButton).toHaveCount(0);
  await expect(minuteMessage).toBeVisible();

  await page.getByRole("group", { name: "Milestone dates" }).getByRole("radio", { name: "Yes", exact: true }).check();
  await expect(holdButton).toHaveCount(0);
  await expect(minuteMessage).toBeVisible();

  await page.getByLabel("Final report received").fill("2026-10-01");
  await expect(holdButton).toHaveCount(0);
  await expect(minuteMessage).toBeVisible();

  await page.getByRole("button", { name: "On hold, in progress" }).click();
  await expect(page.getByRole("button", { name: "Take off hold" })).toBeVisible();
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
