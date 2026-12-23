// Sends a real email through EmailJS to the test inbox.
// Tests must block api.emailjs.com before they trigger a send. See tests/helpers.ts.

import { send } from "@emailjs/browser";
import type { EmailKind } from "./emailContent";
import { canSendEmail, loadEmailSettings } from "./emailSettings";
import { renderEmail, type EmailData } from "./renderEmail";

export interface EmailResult {
  sent: boolean;
  /** Plain words for the person using the mockup. */
  message: string;
}

/** Never throws. A failed email is reported, and the action that triggered it still counts. */
export async function sendEmail(kind: EmailKind, data: EmailData): Promise<EmailResult> {
  const settings = loadEmailSettings();
  if (!canSendEmail(settings)) return { sent: false, message: "Email not sent. Email settings are not set up." };
  if (!navigator.onLine) return { sent: false, message: "Email not sent. This computer is offline." };

  const { subject, html } = renderEmail(kind, data, {
    recipient: settings.testInbox,
    logoUrl: settings.logoUrl,
    mockupUrl: window.location.href.split("#")[0],
  });
  try {
    // These three names must match the variables in the EmailJS template.
    const variables = { to_email: settings.testInbox, subject, body_html: html };
    await send(settings.serviceId, settings.templateId, variables, { publicKey: settings.publicKey });
    return { sent: true, message: "Email sent to the test inbox." };
  } catch (error) {
    const { text, message } = (error ?? {}) as { text?: string; message?: string };
    return { sent: false, message: `Email not sent. ${text || message || "The email service did not say why."}` };
  }
}
