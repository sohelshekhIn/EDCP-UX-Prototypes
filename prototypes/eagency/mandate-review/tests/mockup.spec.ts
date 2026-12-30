// Follows a review through the exported mockup, as AGB and as a ministry.

import { readFile } from "node:fs/promises";
import { AFA, expect, goToScreen, open, switchTo, test } from "./helpers";

test("AGB creates a review, records dates, and adds and releases a minute", async ({ page, emailServer }) => {
  await open(page, "mockup", "create");
  await page.getByRole("button", { name: "Save review" }).click();
  await expect(page.getByRole("alert")).toContainText("There are 5 problems to fix");
  await expect(page.getByRole("alert")).toBeFocused();
  await page.getByRole("link", { name: "Choose the agency" }).click();
  await expect(page.getByLabel("Agency (required)")).toBeFocused();

  await page.getByLabel("Agency (required)").selectOption("Conservation Review Board");
  await page.getByRole("radio", { name: "Individual" }).check();
  await page.getByRole("radio", { name: /Year 6/ }).check();
  await page.getByRole("radio", { name: "AGB led" }).check();
  const agbContacts = page.getByRole("group", { name: /AGB contacts/ });
  await agbContacts.getByLabel("Find a contact").fill("avery");
  await agbContacts.getByLabel("Find a contact").press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(agbContacts.getByRole("button", { name: "Remove Avery Stone" })).toBeVisible();
  await page.getByRole("group", { name: /Ministry contacts/ }).getByText("Browse all contacts").click();
  await page.getByRole("button", { name: "Add Sean Murphy" }).click();
  await page.getByRole("button", { name: "Save review" }).click();

  await expect(page.getByRole("heading", { name: "Conservation Review Board" })).toBeFocused();
  await expect(page.getByText("Review MR-2026-12 saved.").first()).toBeVisible();

  await page.getByRole("link", { name: "Record milestone dates" }).click();
  await expect(page.getByLabel("TB/MBC approval", { exact: true })).toBeDisabled();
  await page.getByRole("radio", { name: "No", exact: true }).check();
  await page.getByLabel(/Why not needed/).fill("Scope was agreed in the mandate letter.");
  await page.getByLabel("TB/MBC approval", { exact: true }).fill("2026-10-15");
  await page.getByRole("radio", { name: /Standalone/ }).check();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("dialog")).toContainText("from Not started to TB/MBC approved");
  await page.getByRole("button", { name: "Save dates" }).click();

  await page.getByRole("link", { name: "Add minute" }).click();
  await page.getByLabel(/^Pillar/).selectOption("Governance");
  await page.getByLabel(/^Theme/).selectOption("Risk management");
  await page.getByLabel(/TB\/MBC minute wording/).fill("The board will adopt a risk framework.");
  await page.getByRole("radio", { name: "Yes" }).check();
  await page.getByLabel("Report-back deadline").fill("2026-12-15");
  await page.getByRole("button", { name: "Save draft" }).click();

  await page.getByRole("button", { name: "Release selected drafts" }).click();
  await expect(page.getByRole("alert")).toContainText("No drafts selected");
  await page.getByRole("checkbox", { name: "Select all drafts" }).check();
  await page.getByRole("button", { name: "Release selected drafts" }).click();
  await page.getByRole("button", { name: "Release 1 minute" }).click();

  await expect(page.locator(".notice-ok")).toHaveText("1 minute released to the ministry. Email sent to the test inbox.");
  await expect(page.getByRole("cell", { name: "Ministry response required" })).toBeVisible();
  expect(emailServer.sent).toHaveLength(1);
  expect(emailServer.sent[0].subject).toContain("A TB/MBC minute has been released");
  expect(emailServer.sent[0].body_html).toContain("Governance – Risk management");
});

test("a minute goes back and forth until AGB closes it", async ({ page, emailServer }) => {
  await open(page, "mockup");
  await switchTo(page, AFA);
  await goToScreen(page, "minute/MR-2026-05/N2");

  // The ministry must answer the TBS Feedback before it can submit.
  await page.getByRole("radio", { name: "I have no new updates" }).check();
  await page.getByLabel(/Why there are no new updates/).fill("Waiting for the chair.");
  await page.getByRole("button", { name: "Submit to AGB" }).click();
  await page.getByRole("link", { name: "Answer the TBS Feedback before you submit" }).click();
  await expect(page.getByLabel(/Your answer/)).toBeFocused();
  await page.getByLabel(/Your answer/).fill("Signing is planned for January.");
  await page.getByRole("button", { name: "Post answer" }).click();
  await expect(page.getByText("Answer posted.").first()).toBeVisible();
  expect(emailServer.sent).toHaveLength(0);
  await page.getByRole("button", { name: "Submit to AGB" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Submit to AGB" }).click();
  await expect(page.locator(".notice-ok")).toHaveText("Response submitted to AGB. Email sent to the test inbox.");

  await switchTo(page, "AGB");
  await goToScreen(page, "minute/MR-2026-05/N2");
  await expect(page.getByText("Signing is planned for January.")).toBeVisible();
  const assess = async (outcome: RegExp) => {
    await page.getByRole("radio", { name: outcome }).check();
    if (String(outcome).includes("Insufficient")) await page.getByLabel(/TBS Feedback for the ministry/).fill("Please add the date.");
    await page.getByRole("button", { name: "Submit assessment" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Submit assessment" }).click();
  };
  await assess(/Insufficient Update/);
  await expect(page.locator(".notice-ok")).toContainText("Assessment saved: insufficient update. Email sent");
  await expect(page.getByText("Please add the date.", { exact: true })).toBeVisible();

  await goToScreen(page, "minute/MR-2026-05/N1");
  await assess(/Minute In Progress/);
  await expect(page.locator(".notice-ok")).toContainText("Assessment saved: minute in progress. Email sent");
  await goToScreen(page, "minute/MR-2026-02/N2");
  await assess(/Minute addressed/);
  await expect(page.locator(".notice-ok")).toContainText("Assessment saved: minute addressed. Email sent");
  expect(emailServer.sent.map(email => email.subject.split(" – ")[1])).toEqual([
    "A ministry response is ready to assess", "A minute has been returned with TBS Feedback",
    "Update accepted, a further report is due", "A minute has been closed",
  ]);
});

for (const [respondWith, reason] of [["error", "The public key is invalid"], ["offline", ""]] as const) {
  test(`when the email fails (${respondWith}), the action is kept and success is not claimed`, async ({ page, emailServer }) => {
    emailServer.respondWith = respondWith;
    await open(page, "mockup", "minute/MR-2026-04/N2");
    await page.getByRole("button", { name: "Release to the ministry" }).click();
    await page.getByRole("button", { name: "Release 1 minute" }).click();
    await expect(page.locator(".notice-ok")).toContainText(`1 minute released to the ministry. Email not sent. ${reason}`);
    await expect(page.locator(".notice-ok")).not.toContainText("Email sent");
    await expect(page.getByRole("cell", { name: "Draft" })).toHaveCount(0);
  });
}

test("reminders go to the test inbox", async ({ page, emailServer }) => {
  await open(page, "mockup");
  await page.getByRole("button", { name: "Send due reminders" }).click();
  await expect(page.locator(".notice-ok")).toContainText("reminders sent to the test inbox.");
  expect(emailServer.sent.length).toBeGreaterThan(5);
  expect(new Set(emailServer.sent.map(email => email.to_email)).size).toBe(1);
});

test("someone can use their own email settings, and go back to the project's", async ({ page, emailServer }) => {
  await open(page, "mockup", "minute/MR-2026-04/N2");
  await page.getByRole("button", { name: "Email settings" }).click();
  await page.getByLabel("Test inbox").fill("someone.else@ontario.ca");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.reload();
  await page.getByRole("button", { name: "Release to the ministry" }).click();
  await page.getByRole("button", { name: "Release 1 minute" }).click();
  await expect(page.locator(".notice-ok")).toContainText("Email sent");
  expect(emailServer.sent[0].to_email).toBe("someone.else@ontario.ca");

  await page.getByRole("button", { name: "Email settings" }).click();
  await page.getByRole("button", { name: "Use the project settings" }).click();
  await expect(page.getByLabel("Test inbox")).not.toHaveValue("someone.else@ontario.ca");
});

test("On Hold locks the dates until it is taken off", async ({ page }) => {
  await open(page, "mockup", "edit/MR-2026-01");
  await expect(page).toHaveURL(/#record\/MR-2026-01$/); // Setup cannot be edited while on hold.
  await page.getByRole("link", { name: "Milestone dates" }).click();
  await expect(page.getByLabel("Report feedback", { exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeDisabled();
  await page.getByRole("button", { name: "Take off hold" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Take off hold" }).click();
  await expect(page.locator(".notice-ok")).toHaveText("Review taken off hold. Status is In progress.");

  await page.getByRole("link", { name: "Record milestone dates" }).click();
  await page.getByRole("textbox", { name: "Review notes" }).fill("Not saved yet");
  await page.getByRole("button", { name: "Put on hold" }).click();
  await expect(page.getByRole("dialog")).toContainText("Unsaved changes to the milestone dates or review notes will be lost.");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Put on hold" })).toBeFocused();
});

test("taking a Not started review off hold restores Not started", async ({ page, emailServer }) => {
  await open(page, "mockup", "dates/MR-2026-03");
  await expect(page.getByRole("button", { name: "Put on hold" })).toBeVisible();
  await expect(page.getByText("Not started", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Put on hold" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Put on hold" }).click();
  await expect(page.locator(".notice-ok")).toHaveText("Review put on hold.");
  await expect(page.getByText("On Hold", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Milestone dates", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Yes", exact: true })).toBeDisabled();
  await expect(page.getByRole("radio", { name: "No", exact: true })).toBeDisabled();
  await expect(page.getByLabel("Report feedback", { exact: true })).toBeDisabled();
  await expect(page.getByLabel("Final report received", { exact: true })).toBeDisabled();
  await expect(page.getByLabel("TB/MBC approval", { exact: true })).toBeDisabled();
  await expect(page.getByRole("radio", { name: /Omnibus/ })).toBeDisabled();
  await expect(page.getByRole("radio", { name: /Standalone/ })).toBeDisabled();

  await page.getByRole("button", { name: "Take off hold" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Take off hold" }).click();
  await expect(page.locator(".notice-ok")).toHaveText("Review taken off hold. Status is Not started.");
  expect(emailServer.sent).toHaveLength(0);
});

test("minute-containing and TB/MBC approved reviews cannot be put on hold", async ({ page }) => {
  await open(page, "mockup", "dates/MR-2026-02");
  await expect(page.getByRole("button", { name: "Put on hold" })).toHaveCount(0);
  await expect(page.getByText("Cannot put on hold: this review contains minutes.", { exact: true })).toBeVisible();
});

test("a joint review can be copied, and a second review in a cycle needs a direction", async ({ page }) => {
  await open(page, "mockup", "create/from/MR-2026-02");
  await expect(page.getByText("1 selected")).toBeVisible();
  await expect(page.getByText("This agency already has a review in the 2021–2026 cycle")).toBeVisible();
  await page.getByRole("button", { name: "Remove Agricorp" }).click();
  await expect(page.getByLabel("Search agencies")).toBeFocused();
  await page.getByLabel(/Mandate review cycle/).selectOption("2027–2032");
  await expect(page.getByLabel(/Approved business direction/)).toHaveCount(0);
});

test("the dashboard filters, sorts, exports and remembers its filters", async ({ page }) => {
  await open(page, "mockup");
  const queue = page.getByRole("region", { name: "Review work queue table" });
  await expect(queue.getByRole("columnheader")).toHaveCount(6);
  for (const label of ["Agency", "Ministry", "Review type", "Stream", "Status", "Open"]) {
    await expect(queue.getByRole("columnheader", { name: label })).toBeVisible();
  }
  for (const label of ["Overdue", "Next action", "Due date"]) {
    await expect(queue.getByRole("columnheader", { name: label })).toHaveCount(0);
  }
  await expect(queue.locator(".st-overdue")).toHaveCount(0);
  await expect(queue.locator("caption")).toHaveText("Scheduled mandate reviews with their status. Column headers with buttons sort the table.");

  await page.getByRole("button", { name: /On Hold/ }).click();
  await expect(page.getByText("1 review of 11 in the 2021–2026 cycle")).toBeVisible();
  await expect(page.getByRole("row").getByText("On Hold", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Metrolinx", exact: true }).click();
  await page.getByRole("link", { name: "Back to dashboard" }).click();
  await expect(page.getByRole("button", { name: /On Hold/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Reset" }).click();

  await expect(page.getByRole("columnheader", { name: "Agency" })).toHaveAttribute("aria-sort", "ascending");
  await expect(page.getByRole("rowheader").first()).toContainText("Accessibility Standards Advisory Council");
  await page.getByRole("button", { name: "Agency", exact: true }).click();
  await expect(page.getByRole("columnheader", { name: "Agency" })).toHaveAttribute("aria-sort", "descending");

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export to Excel" }).click();
  const downloaded = await download;
  expect(downloaded.suggestedFilename()).toBe("mandate-review-queue-2026-11-03.csv");
  const exportPath = await downloaded.path();
  expect(exportPath).not.toBeNull();
  const exportedCsv = (await readFile(exportPath!, "utf8")).replace(/^\uFEFF/, "");
  expect(exportedCsv).toContain('"Review ID","Agency / review","Ministry","Review type","Stream","Status"');
  for (const removedHeading of ['"Overdue"', '"Action owner"', '"Next action"', '"Due date"']) {
    expect(exportedCsv).not.toContain(removedHeading);
  }
});

test("Ministry View does not show On Hold", async ({ page }) => {
  await open(page, "mockup");
  await switchTo(page, AFA);

  const queue = page.getByRole("region", { name: "Review work queue table" });
  await expect(queue.getByRole("columnheader")).toHaveCount(5);
  for (const label of ["Agency", "Review type", "Stream", "Status", "Open"]) {
    await expect(queue.getByRole("columnheader", { name: label })).toBeVisible();
  }
  await expect(queue.getByRole("columnheader", { name: "Ministry" })).toHaveCount(0);
  for (const label of ["Overdue", "Next action", "Due date"]) {
    await expect(queue.getByRole("columnheader", { name: label })).toHaveCount(0);
  }
  await expect(queue.locator(".st-overdue")).toHaveCount(0);

  await expect(page.getByRole("button", { name: /On Hold/ })).toHaveCount(0);
  await expect(page.getByText("On Hold", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /TB\/MBC approved/ })).toBeVisible();

  const downloadReady = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export to Excel" }).click();
  const download = await downloadReady;
  const exportPath = await download.path();
  expect(exportPath).not.toBeNull();
  expect(await readFile(exportPath!, "utf8")).not.toContain("On Hold");

  await goToScreen(page, "record/MR-2026-01");
  await expect(page.getByRole("heading", { name: "Review not found" })).toBeVisible();

  await goToScreen(page, "record/MR-2026-02");
  await expect(page.getByRole("heading", { name: "Agri-food research and insurance agencies" })).toBeVisible();
  await expect(page.getByText("On Hold", { exact: true })).toHaveCount(0);
});

test("joint and draft reviews stay in the schedule without minute deadlines", async ({ page }) => {
  await open(page, "mockup");
  const queue = page.getByRole("region", { name: "Review work queue table" });

  const jointReview = queue.getByRole("row", { name: /Agri-food research and insurance agencies/ });
  await expect(jointReview.getByRole("rowheader")).toBeVisible();
  await expect(jointReview.getByRole("cell", { name: "Joint" })).toBeVisible();

  const draftReview = queue.getByRole("row", { name: /Algonquin Forestry Authority/ });
  await expect(draftReview.getByRole("rowheader")).toBeVisible();
  await expect(draftReview.getByRole("cell", { name: "Due date missing" })).toHaveCount(0);
});

test("an empty schedule keeps its message and columns", async ({ page }) => {
  await open(page, "mockup");
  await page.getByRole("radio", { name: "2027–2032" }).check();

  const queue = page.getByRole("region", { name: "Review work queue table" });
  await expect(queue.getByRole("columnheader")).toHaveCount(6);
  await expect(queue.getByRole("cell")).toHaveAttribute("colspan", "6");
  await expect(queue.getByRole("cell", { name: /No reviews are scheduled in the 2027–2032 cycle yet/ })).toBeVisible();
  await expect(queue.getByRole("link", { name: "Create a review" })).toBeVisible();
});

test("the summary lists the minutes behind a number", async ({ page }) => {
  await open(page, "mockup", "summary");
  await page.getByRole("button", { name: /overdue, Governance, Board composition/ }).click();
  const list = page.getByRole("region", { name: "Overdue · Governance · Board composition" }).first();
  await expect(list).toBeFocused();
  await expect(list).toContainText("Agri-food research and insurance agencies");
  await page.getByRole("button", { name: "Close" }).click();
  await expect(list).toHaveCount(0);
});

test("a ministry cannot open AGB screens or see drafts", async ({ page }) => {
  await open(page, "mockup");
  await switchTo(page, AFA);
  for (const screen of ["create", "summary", "edit/MR-2026-02", "dates/MR-2026-02", "minute-new/MR-2026-02"]) {
    await goToScreen(page, screen);
    await expect(page).toHaveURL(/#dashboard$/);
  }
  await expect(page.getByRole("rowheader")).toHaveCount(2);
  await goToScreen(page, "record/MR-2026-07");
  await expect(page.getByRole("heading", { name: "Review not found" })).toBeVisible();
  await goToScreen(page, "record/MR-2026-02");
  await expect(page.getByText("Schedule notes")).toHaveCount(0);
  await expect(page.getByText("Feb 10, 2026")).toHaveCount(0); // AGB's milestone dates.
});

test("the record tabs and the account menu work with the keyboard", async ({ page }) => {
  await open(page, "mockup", "record/MR-2026-02");
  await page.getByRole("tab", { name: /Minutes/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Setup and team" })).toBeFocused();
  await expect(page.getByRole("tabpanel", { name: "Setup and team" })).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Enhanced review" })).toHaveAttribute("aria-selected", "true");

  const menu = page.getByRole("button", { name: "Switch Account" });
  await menu.press("Enter");
  await expect(page.getByRole("button", { name: "AGB", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
});
