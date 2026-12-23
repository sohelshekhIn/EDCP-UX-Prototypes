// Builds the finished email: English, then French, in one message.
// The gallery previews and the mockup both call this, so a preview always matches what is sent.
// The layout uses tables and inline styles because Outlook ignores most other CSS.

import { formatDate, formatDateFrench } from "../rules/dates";
import { themeOf } from "../rules/minutes";
import { reviewName } from "../rules/reviews";
import type { Minute, Review } from "../types";
import { EMAIL_CONTENT, type EmailKind, type EmailText, type EmailValues } from "./emailContent";

const PORTAL_URL = "https://stage.eagency.tbs.gov.on.ca/";
const SUPPORT_EMAIL = "eAgency@ontario.ca";

export interface EmailData {
  review: Review;
  minutes: Minute[];
  submittedBy?: string;
  followUpDate?: string;
  tbsFeedback?: string;
}

export interface EmailOptions {
  /** The test inbox. The greeting uses the first part of the address. */
  recipient: string;
  logoUrl: string;
  /** The page that holds the mockup. Links in the email open the review or minute there. */
  mockupUrl: string;
}

export const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);

const FONT = "font-family:Arial,Helvetica,sans-serif;";
const BODY_TEXT = `${FONT}font-size:16px;line-height:1.5;color:#1a1a1a;`;
const paragraph = (html: string, spaceBelow = 16) => `<p style="margin:0 0 ${spaceBelow}px;${BODY_TEXT}">${html}</p>`;
const link = (url: string, text: string) => `<a href="${escapeHtml(url)}" style="color:#006060;">${text}</a>`;

/** The parts of the email that are the same every time. */
const SHARED_TEXT = {
  en: {
    greeting: (name: string) => `Hello ${name},`,
    open: "Open this update in the eAgency Portal.",
    support: `Supporting materials, including frequently asked questions and user guides, are available in the portal’s ${link(PORTAL_URL, "Resource Library")}. If you run into any technical difficulties please email us at ${link(`mailto:${SUPPORT_EMAIL}`, SUPPORT_EMAIL)}.`,
    thanks: "Thank you,<br>eAgency Team",
    signIn: "Sign in",
    signInWith: (email: string) => `Sign in with ${email}`,
    noticeTitle: "IMPORTANT NOTICE:",
    notice:
      "This message is intended only for the use of the individual or entity to which it is addressed. The message may contain information that is privileged, confidential and exempt from disclosure under applicable law. If the reader of this message is not the intended recipient or the employee or agent responsible for delivering the message to the intended recipient, you are notified that any dissemination, distribution or copying of this communication is strictly prohibited. If you have received this communication in error, please notify the sender immediately by email.",
  },
  fr: {
    greeting: (name: string) => `Bonjour ${name},`,
    open: "Ouvrir cette mise à jour dans le Portail de collecte des données pour les organismes.",
    support: `Des documents d’appui, notamment des vidéos de formation, des FAQ et des guides de l’utilisateur, sont accessibles dans la ${link(PORTAL_URL, "bibliothèque de ressources")} du Portail. Si vous rencontrez des difficultés techniques, veuillez nous envoyer un courriel à ${link(`mailto:${SUPPORT_EMAIL}`, SUPPORT_EMAIL)}.`,
    thanks: "Merci,<br>L’équipe du eAgency",
    signIn: "Ouvrir une session",
    signInWith: (email: string) => `Ouvrir une session avec ${email}`,
    noticeTitle: "AVIS IMPORTANT :",
    notice:
      "Ce message est destiné uniquement à l’usage de la personne ou de l’entité à laquelle il est adressé. Le message peut contenir des informations privilégiées, confidentielles et exemptes de divulgation en vertu de la loi applicable. Si le lecteur de ce message n’est pas le destinataire prévu ou l’employé ou l’agent chargé de remettre le message au destinataire prévu, vous êtes informé que toute diffusion, distribution ou copie de cette communication est strictement interdite. Si vous avez reçu cette communication par erreur, veuillez en informer immédiatement l’expéditeur par courriel.",
  },
};

export function renderEmail(kind: EmailKind, data: EmailData, options: EmailOptions) {
  const content = EMAIL_CONTENT[kind];
  const values = emailValues(data);
  const html = `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f6;">
  <tr><td align="center" style="padding:24px 12px;">
    <!--[if mso]><table role="presentation" width="600" align="center"><tr><td><![endif]-->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #cccccc;overflow-wrap:anywhere;">
      <tr><td lang="en" style="padding:28px 32px 12px;">${languageBlock("en", content.en(values), data, options)}</td></tr>
      <tr><td style="padding:8px 32px;"><hr style="border:0;border-top:1px solid #cccccc;margin:0;"></td></tr>
      <tr><td lang="fr" style="padding:12px 32px 32px;">${languageBlock("fr", content.fr(values), data, options)}</td></tr>
    </table>
    <!--[if mso]></td></tr></table><![endif]-->
  </td></tr>
</table>`.trim();
  return { subject: content.subject, html };
}

/** Prepares every value once, escaped, so emailContent.ts only has to place it in a sentence. */
function emailValues({ review, minutes, submittedBy = "", followUpDate, tbsFeedback = "" }: EmailData): EmailValues {
  const minuteLine = (minute: Minute) =>
    `<strong>${escapeHtml(minute.pillar || "Not set")} – ${escapeHtml(themeOf(minute) || "Not set")}</strong>`;
  const withDueDate = (sentence: (minute: Minute) => string) =>
    minutes.map(minute => minuteLine(minute) + (minute.reportBackRequired && minute.dueDate ? `<br>${sentence(minute)}` : ""));
  const inBothLanguages = (date?: string | null) => ({ en: formatDate(date), fr: formatDateFrench(date) });
  return {
    reviewName: escapeHtml(reviewName(review)),
    submittedBy: escapeHtml(submittedBy),
    tbsFeedback: escapeHtml(tbsFeedback),
    hasResponse: Boolean(minutes[0]?.responses.length),
    dueDate: inBothLanguages(minutes[0]?.dueDate),
    followUpDate: inBothLanguages(followUpDate),
    minuteLines: minutes.map(minuteLine),
    minuteLinesWithDueDate: {
      en: withDueDate(minute => `Report back is due ${formatDate(minute.dueDate)}.`),
      fr: withDueDate(minute => `Le rapport doit être présenté d’ici le ${formatDateFrench(minute.dueDate)}.`),
    },
  };
}

function languageBlock(language: "en" | "fr", { title, paragraphs }: EmailText, data: EmailData, options: EmailOptions) {
  const shared = SHARED_TEXT[language];
  const { review, minutes } = data;
  const page = minutes.length === 1 ? `minute/${review.id}/${minutes[0].id}` : `record/${review.id}`;
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  <tr><td style="padding:8px 0 16px;"><img src="${escapeHtml(options.logoUrl)}" alt="Ontario" width="180" height="46" style="display:block;border:0;"></td></tr>
  <tr><td>
    <h1 style="margin:0 0 16px;${FONT}font-size:20px;line-height:1.3;font-weight:bold;color:#1a1a1a;">${title}</h1>
    ${paragraph(shared.greeting(escapeHtml(firstName(options.recipient))))}
    ${paragraphs.map(text => paragraph(text)).join("\n    ")}
    ${paragraph(link(`${options.mockupUrl}#${page}`, shared.open))}
    ${paragraph(shared.support)}
    ${paragraph(shared.thanks, 20)}
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;"><tr>
      <td bgcolor="#006060" style="border-radius:4px;"><a href="${PORTAL_URL}" style="display:inline-block;padding:10px 22px;${FONT}font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">${shared.signIn}</a></td>
    </tr></table>
    ${paragraph(shared.signInWith(escapeHtml(options.recipient)), 24)}
    <p style="margin:0 0 8px;${FONT}font-size:12px;line-height:1.4;font-weight:bold;color:#1a1a1a;">${shared.noticeTitle}</p>
    <p style="margin:0;${FONT}font-size:12px;line-height:1.45;color:#3e4848;">${shared.notice}</p>
  </td></tr>
</table>`;
}

/** "jamie.carter@ontario.ca" becomes "Jamie". */
function firstName(email: string) {
  const name = email.split("@")[0].split(/[._]/)[0];
  return name ? name[0].toUpperCase() + name.slice(1).toLowerCase() : "there";
}
