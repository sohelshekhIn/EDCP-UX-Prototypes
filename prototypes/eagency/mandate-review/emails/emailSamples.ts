// Sample data for the gallery and the email tests: all nine emails, plus the wording that changes with the data.

import { SAMPLE_REVIEWS } from "../shared/data/sampleReviews";
import type { EmailKind } from "../shared/email/emailContent";
import type { EmailData } from "../shared/email/renderEmail";

export interface EmailSample {
  kind: EmailKind;
  variant?: string;
  data: EmailData;
}

export function emailSamples(): EmailSample[] {
  const review = SAMPLE_REVIEWS.find(item => item.id === "MR-2026-02")!;
  const [unanswered, answered, inProgress, noReportBack] = review.minutes;
  const tbsFeedback = "Please confirm the planned signing date and who has reviewed the draft.";
  return [
    { kind: "minute-released", data: { review, minutes: [unanswered] } },
    { kind: "minute-released", variant: "several minutes", data: { review, minutes: [unanswered, noReportBack] } },
    { kind: "response-submitted", data: { review, minutes: [answered], submittedBy: "Lisa Roy" } },
    { kind: "minute-returned", data: { review, minutes: [answered], tbsFeedback } },
    { kind: "minute-update-sufficient", data: { review, minutes: [inProgress], followUpDate: "2026-12-15" } },
    { kind: "minute-update-sufficient", variant: "no follow-up date", data: { review, minutes: [inProgress] } },
    { kind: "minute-closed", data: { review, minutes: [answered] } },
    { kind: "deadline-approaching", data: { review, minutes: [unanswered] } },
    { kind: "deadline-approaching", variant: "already responded once", data: { review, minutes: [inProgress] } },
    { kind: "deadline-overdue", data: { review, minutes: [unanswered] } },
    { kind: "deadline-overdue", variant: "already responded once", data: { review, minutes: [inProgress] } },
    { kind: "response-reminder", data: { review, minutes: [unanswered] } },
    { kind: "feedback-reminder", data: { review, minutes: [answered], tbsFeedback } },
  ];
}
