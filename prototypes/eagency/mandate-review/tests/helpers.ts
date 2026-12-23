// Shared set-up for the screen tests.

import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";

type EmailServer = {
  /** Every email the page tried to send. None of them leave this computer. */
  sent: { to_email: string; subject: string; body_html: string }[];
  /** What the pretend email service does next. */
  respondWith: "success" | "error" | "offline";
};

/**
 * Every test gets a page that:
 *  - thinks today is November 3, 2026
 *  - cannot reach the internet. Emails go to a pretend service, and any other request fails the test
 *  - fails the test if the browser reports an error
 */
export const test = base.extend<{ emailServer: EmailServer }>({
  emailServer: [async ({ page }, use) => {
    const emailServer: EmailServer = { sent: [], respondWith: "success" };
    const problems: string[] = [];
    page.on("pageerror", error => problems.push(String(error)));
    page.on("request", request => {
      const url = request.url();
      if (/^https?:/.test(url) && !url.startsWith("https://api.emailjs.com/")) problems.push(`Went to the internet: ${url}`);
    });
    await page.route(/^https?:/, async route => {
      if (!route.request().url().startsWith("https://api.emailjs.com/") || emailServer.respondWith === "offline") return route.abort();
      emailServer.sent.push(route.request().postDataJSON().template_params);
      const isError = emailServer.respondWith === "error";
      return route.fulfill({ status: isError ? 400 : 200, body: isError ? "The public key is invalid" : "OK" });
    });
    await page.clock.setFixedTime(new Date("2026-11-03T10:00:00-05:00"));
    await use(emailServer);
    expect(problems).toEqual([]);
  }, { auto: true }],
});

export { expect };

type ExportedPage = "mockup" | "playground" | "emails";

/** Opens an exported file, optionally at a screen such as "record/MR-2026-02". */
export async function open(page: Page, name: ExportedPage, screen = "") {
  const file = pathToFileURL(resolve("exports", `mandate-review-${name}.html`)).href;
  await page.goto(screen ? `${file}#${screen}` : file);
}

export async function goToScreen(page: Page, screen: string) {
  await page.evaluate(hash => { window.location.hash = hash; }, screen);
}

export async function switchTo(page: Page, account: string) {
  await page.getByRole("button", { name: "Switch Account" }).click();
  await page.getByRole("button", { name: account, exact: true }).click();
}

export const AFA = "Ministry of Agriculture, Food and Agribusiness";

/** Automated WCAG 2.2 A and AA checks. They find some problems, not all. See docs/accessibility.md. */
export async function expectAccessible(page: Page) {
  const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations.map(({ id, help, nodes }) => ({ id, help, where: nodes.map(node => node.target.join(" ")) }))).toEqual([]);
}
