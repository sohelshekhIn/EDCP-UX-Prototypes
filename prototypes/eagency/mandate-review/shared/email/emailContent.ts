// The words in each email, English and French side by side.
// renderEmail.ts adds the layout, the sign-in button and the legal notice.
//
// These strings are HTML. Anything a person typed must go through escapeHtml first;
// renderEmail.ts has already done that for every value in EmailValues.

export type EmailKind =
  | "minute-released"
  | "response-submitted"
  | "minute-returned"
  | "minute-update-sufficient"
  | "minute-closed"
  | "deadline-approaching"
  | "deadline-overdue"
  | "response-reminder"
  | "feedback-reminder";

export interface EmailValues {
  reviewName: string;
  submittedBy: string;
  tbsFeedback: string;
  /** True when the ministry has already sent at least one response on the minute. */
  hasResponse: boolean;
  /** The report-back date, already written in each language. */
  dueDate: { en: string; fr: string };
  followUpDate: { en: string; fr: string };
  /** "Pillar – Theme" for each minute in the email. */
  minuteLines: string[];
  /** The same lines, each with its report-back date when there is one. */
  minuteLinesWithDueDate: { en: string[]; fr: string[] };
}

export interface EmailText {
  title: string;
  paragraphs: string[];
}

export interface EmailContent {
  /** Shown in the email gallery and in docs, not in the email. */
  sentWhen: string;
  sentTo: "Ministry contacts" | "AGU contacts";
  subject: string;
  en: (values: EmailValues) => EmailText;
  fr: (values: EmailValues) => EmailText;
}

const SUBJECT = "eAgency Mandate Review – ";

export const EMAIL_CONTENT: Record<EmailKind, EmailContent> = {
  "minute-released": {
    sentWhen: "AGU releases one or more draft minutes. One email lists every minute released together.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}A TB/MBC minute has been released`,
    en: v => ({
      title: "A TB/MBC minute has been released",
      paragraphs: [
        `AGU has released a TB/MBC minute to you on the mandate review for ${v.reviewName}.`,
        ...v.minuteLinesWithDueDate.en,
        "Please open the minute and submit the report back by the due date.",
      ],
    }),
    fr: v => ({
      title: "Une minute du TB/MBC vous a été transmise",
      paragraphs: [
        `L’équipe de l’AGU vous a transmis une minute du TB/MBC dans le cadre de l’examen du mandat de ${v.reviewName}.`,
        ...v.minuteLinesWithDueDate.fr,
        "Veuillez ouvrir la minute et présenter le rapport d’ici la date limite.",
      ],
    }),
  },

  "response-submitted": {
    sentWhen: "The ministry submits a response on a minute.",
    sentTo: "AGU contacts",
    subject: `${SUBJECT}A ministry response is ready to assess`,
    en: v => ({
      title: "A ministry response is ready to assess",
      paragraphs: [
        `${v.submittedBy} has submitted a response on a TB/MBC minute for ${v.reviewName}.`,
        ...v.minuteLines,
        "The response is waiting for AGU to assess it.",
      ],
    }),
    fr: v => ({
      title: "Une réponse du ministère est prête à être évaluée",
      paragraphs: [
        `${v.submittedBy} a présenté une réponse à une minute du TB/MBC pour ${v.reviewName}.`,
        ...v.minuteLines,
        "La réponse attend l’évaluation de l’AGU.",
      ],
    }),
  },

  "minute-returned": {
    sentWhen: "AGU assesses a response as Insufficient Update and sends TBS Feedback.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}A minute has been returned with TBS Feedback`,
    en: v => ({
      title: "A minute has been returned with TBS Feedback",
      paragraphs: [
        `AGU has returned a TB/MBC minute on the mandate review for ${v.reviewName}. Please answer the TBS Feedback and submit the response again.`,
        ...v.minuteLines,
        `TBS Feedback: ${v.tbsFeedback}`,
      ],
    }),
    fr: v => ({
      title: "Une minute vous a été retournée avec une rétroaction du SCT",
      paragraphs: [
        `L’AGU a retourné une minute du TB/MBC dans le cadre de l’examen du mandat de ${v.reviewName}. Veuillez répondre à la rétroaction du SCT et présenter de nouveau la réponse.`,
        ...v.minuteLines,
        `Rétroaction du SCT : ${v.tbsFeedback}`,
      ],
    }),
  },

  "minute-update-sufficient": {
    sentWhen: "AGU assesses a response as Minute In Progress. A follow-up date, if entered, becomes the new due date.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}Update accepted, a further report is due`,
    en: v => ({
      title: "Update accepted, a further report is due",
      paragraphs: [
        `AGU has assessed the response on a TB/MBC minute for ${v.reviewName}. The update is sufficient and the minute is in progress.`,
        ...v.minuteLines,
        v.followUpDate.en ? `Please submit the next report back by ${v.followUpDate.en}.` : "No new follow-up date was set.",
      ],
    }),
    fr: v => ({
      title: "Mise à jour acceptée, un autre rapport est attendu",
      paragraphs: [
        `L’AGU a évalué la réponse à une minute du TB/MBC pour ${v.reviewName}. La mise à jour est suffisante et la minute est en cours.`,
        ...v.minuteLines,
        v.followUpDate.fr
          ? `Veuillez présenter le prochain rapport d’ici le ${v.followUpDate.fr}.`
          : "Aucune nouvelle date de suivi n’a été fixée.",
      ],
    }),
  },

  "minute-closed": {
    sentWhen: "AGU assesses a response as Minute addressed.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}A minute has been closed`,
    en: v => ({
      title: "A minute has been closed",
      paragraphs: [
        `AGU has assessed a TB/MBC minute on the mandate review for ${v.reviewName} as addressed. The minute is closed. No further report back is needed.`,
        ...v.minuteLines,
      ],
    }),
    fr: v => ({
      title: "Une minute a été fermée",
      paragraphs: [
        `L’AGU a évalué une minute du TB/MBC de l’examen du mandat de ${v.reviewName} comme étant traitée. La minute est fermée. Aucun autre rapport n’est demandé.`,
        ...v.minuteLines,
      ],
    }),
  },

  "deadline-approaching": {
    sentWhen: "The report-back date is today or within the next 30 days.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}Report-back deadline`,
    en: v => ({
      title: "Report-back deadline",
      paragraphs: [
        v.hasResponse
          ? `The report back for a TB/MBC minute on the mandate review for ${v.reviewName} is due ${v.dueDate.en}. Please submit the next update by then.`
          : `Our records indicate you have not yet submitted the report back for a TB/MBC minute on the mandate review for ${v.reviewName}. Please submit it by ${v.dueDate.en}.`,
        ...v.minuteLines,
      ],
    }),
    fr: v => ({
      title: "Date limite pour le rapport",
      paragraphs: [
        v.hasResponse
          ? `Le rapport pour une minute du TB/MBC de l’examen du mandat de ${v.reviewName} est attendu d’ici le ${v.dueDate.fr}. Veuillez présenter la prochaine mise à jour d’ici cette date.`
          : `Selon nos dossiers, vous n’avez pas encore présenté le rapport pour une minute du TB/MBC de l’examen du mandat de ${v.reviewName}. Nous vous prions de le présenter d’ici le ${v.dueDate.fr}.`,
        ...v.minuteLines,
      ],
    }),
  },

  "deadline-overdue": {
    sentWhen: "The report-back date has passed and the minute is not addressed.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}Report-back deadline has passed`,
    en: v => ({
      title: "Report-back deadline has passed",
      paragraphs: [
        v.hasResponse
          ? `The report-back deadline of ${v.dueDate.en} has passed for a TB/MBC minute on the mandate review for ${v.reviewName}. Please submit the next update in the portal.`
          : `Our records indicate you have not yet submitted the report back for a TB/MBC minute on the mandate review for ${v.reviewName}. The deadline of ${v.dueDate.en} has passed. Please submit the report back in the portal.`,
        ...v.minuteLines,
      ],
    }),
    fr: v => ({
      title: "La date limite pour le rapport est passée",
      paragraphs: [
        v.hasResponse
          ? `La date limite du ${v.dueDate.fr} pour le rapport d’une minute du TB/MBC de l’examen du mandat de ${v.reviewName} est passée. Veuillez présenter la prochaine mise à jour sur le portail.`
          : `Selon nos dossiers, vous n’avez pas encore présenté le rapport pour une minute du TB/MBC de l’examen du mandat de ${v.reviewName}. La date limite du ${v.dueDate.fr} est passée. Veuillez présenter le rapport sur le portail.`,
        ...v.minuteLines,
      ],
    }),
  },

  "response-reminder": {
    sentWhen: "A minute was released 14 or more days ago and has no ministry response.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}A response is still needed`,
    en: v => ({
      title: "A response is still needed",
      paragraphs: [
        `A TB/MBC minute on the mandate review for ${v.reviewName} was released at least 14 days ago and still has no ministry response. Please open the minute and submit the report back.`,
        ...v.minuteLines,
      ],
    }),
    fr: v => ({
      title: "Une réponse est toujours attendue",
      paragraphs: [
        `Une minute du TB/MBC de l’examen du mandat de ${v.reviewName} a été transmise il y a au moins 14 jours et n’a toujours pas de réponse du ministère. Veuillez ouvrir la minute et présenter le rapport.`,
        ...v.minuteLines,
      ],
    }),
  },

  "feedback-reminder": {
    sentWhen: "TBS Feedback on a minute has not been answered.",
    sentTo: "Ministry contacts",
    subject: `${SUBJECT}TBS Feedback is still unanswered`,
    en: v => ({
      title: "TBS Feedback is still unanswered",
      paragraphs: [
        `TBS Feedback on a TB/MBC minute for ${v.reviewName} still has no answer. Please answer it in the portal.`,
        ...v.minuteLines,
        `TBS Feedback: ${v.tbsFeedback}`,
      ],
    }),
    fr: v => ({
      title: "La rétroaction du SCT est toujours sans réponse",
      paragraphs: [
        `La rétroaction du SCT sur une minute du TB/MBC pour ${v.reviewName} est toujours sans réponse. Veuillez y répondre sur le portail.`,
        ...v.minuteLines,
        `Rétroaction du SCT : ${v.tbsFeedback}`,
      ],
    }),
  },
};
