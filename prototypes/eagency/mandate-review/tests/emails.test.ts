// Checks the wording and safety of every email. Nothing is sent.

import { describe, expect, test } from "vitest";
import { emailSamples } from "../emails/emailSamples";
import { EMAIL_CONTENT } from "../shared/email/emailContent";
import { canSendEmail, DEFAULT_EMAIL_SETTINGS } from "../shared/email/emailSettings";
import { renderEmail } from "../shared/email/renderEmail";

const options = { recipient: "jamie.carter@ontario.ca", logoUrl: "https://example.ca/logo.png", mockupUrl: "file:///mockup.html" };
const samples = emailSamples();
const find = (kind: string, variant?: string) => samples.find(sample => sample.kind === kind && sample.variant === variant)!;
const htmlOf = (kind: string, variant?: string) => {
  const sample = find(kind, variant);
  return renderEmail(sample.kind, sample.data, options).html;
};

test("the gallery shows all nine emails", () => {
  expect(new Set(samples.map(sample => sample.kind))).toEqual(new Set(Object.keys(EMAIL_CONTENT)));
  expect(Object.keys(EMAIL_CONTENT)).toHaveLength(9);
});

describe.each(samples)("$kind $variant", ({ kind, data }) => {
  const { subject, html } = renderEmail(kind, data, options);
  test("has English, French and both legal notices", () => {
    expect(subject).toMatch(/^eAgency Mandate Review – /);
    for (const text of ['lang="en"', 'lang="fr"', "Hello Jamie,", "Bonjour Jamie,", "IMPORTANT NOTICE:", "AVIS IMPORTANT :"]) {
      expect(html).toContain(text);
    }
  });
  test("has no blanks left unfilled and fits the EmailJS size limit of 50 KB", () => {
    expect(html).not.toMatch(/undefined|null|NaN|\{\{|(is due|by|le) \./);
    expect(new TextEncoder().encode(html).length).toBeLessThan(50_000);
  });
});

test("dates are written in each language", () => {
  const html = htmlOf("deadline-overdue");
  expect(html).toContain("Oct 20, 2026");
  expect(html).toContain("20 octobre 2026");
});

test("a report-back sentence appears only for a minute with a deadline", () => {
  const html = htmlOf("minute-released", "several minutes");
  expect(html.match(/Report back is due/g)).toHaveLength(1);
  expect(html).toContain("#record/MR-2026-02");
  expect(htmlOf("minute-released")).toContain("#minute/MR-2026-02/N1");
});

test("deadline emails change once the ministry has responded", () => {
  expect(htmlOf("deadline-approaching")).toContain("not yet submitted");
  expect(htmlOf("deadline-approaching", "already responded once")).toContain("next update");
});

test("text that people type cannot add HTML to an email", () => {
  const { kind, data } = find("minute-returned");
  const { html } = renderEmail(kind, { ...data, tbsFeedback: `<img src=x onerror="alert(1)">` }, options);
  expect(html).not.toContain("<img src=x");
});

test("the project settings are complete and hold only the five public values", () => {
  expect(canSendEmail(DEFAULT_EMAIL_SETTINGS)).toBe(true);
  expect(Object.keys(DEFAULT_EMAIL_SETTINGS)).toEqual(["publicKey", "serviceId", "templateId", "testInbox", "logoUrl"]);
});
