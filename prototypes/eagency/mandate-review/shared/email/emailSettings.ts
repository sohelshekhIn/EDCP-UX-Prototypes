// Where mockup emails go. Set-up steps are in docs/email-setup.md.
//
// These values are public by design: EmailJS expects them in the browser. They are also inside every
// exported HTML file, so anyone who has the file can send through this account and use up its quota.
// NEVER add an EmailJS private key, a password or any other secret here.

export interface EmailSettings {
  publicKey: string;
  serviceId: string;
  templateId: string;
  /** The test inbox. Every mockup email goes here, never to the contacts named on a review. */
  testInbox: string;
  /** Has to be a web address: email programs do not show embedded images. */
  logoUrl: string;
}

export const DEFAULT_EMAIL_SETTINGS: EmailSettings = {
  publicKey: "7HWaxim8-WDWS8zMO",
  serviceId: "service_e6t1mzg",
  templateId: "template_e5sxz97",
  testInbox: "sohel.shekh@ontario.ca",
  logoUrl: "https://stage.eagency.tbs.gov.on.ca/images/logo-ontario@2x.png",
};

const STORAGE_KEY = "mandate-review-email-settings";

/** Settings saved in this browser win over the defaults above. */
export function loadEmailSettings(): EmailSettings {
  try {
    return { ...DEFAULT_EMAIL_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return DEFAULT_EMAIL_SETTINGS; // Storage is blocked or the saved text is damaged.
  }
}

/** Returns false when the browser does not allow saving, so the screen can say so. */
export function saveEmailSettings(settings: EmailSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export const canSendEmail = (settings: EmailSettings) =>
  Boolean(settings.publicKey && settings.serviceId && settings.templateId && settings.testInbox);
