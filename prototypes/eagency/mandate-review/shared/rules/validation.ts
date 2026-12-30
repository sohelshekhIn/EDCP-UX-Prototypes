// What each form checks before it saves. Every function returns a list of problems; an empty list means it can save.

import type { FieldError, Kickoff, Minute, ResponseDraft, Review, ReviewProgress } from "../types";
import { DATE_HINT, DATE_ORDER } from "../wording";
import { formatDate, todayIso } from "./dates";
import { isUnanswered, minuteLabel } from "./minutes";
import { duplicateReviews } from "./reviews";

type Dates = Omit<ReviewProgress, "minutes" | "onHold">;

export function validateSetup(draft: Review, allReviews: Review[]): FieldError[] {
  const errors: FieldError[] = [];
  const require = (isFilled: unknown, field: string, message: string) => {
    if (!isFilled) errors.push({ field, message });
  };
  require(draft.agencyIds.length, "agency", "Choose the agency");
  require(draft.type, "review-type", "Choose the type of review");
  if (draft.type === "Joint") {
    require(draft.agencyIds.length > 1, "joint-search", "Choose at least one other agency for a joint review");
    require(draft.jointName.trim(), "joint-name", "Enter the joint review name");
    require(draft.jointPurpose.trim(), "joint-purpose", "Enter the purpose of the joint review");
  }
  if (draft.type === "Other") {
    require(draft.otherTypeExplanation.trim(), "other-type", "Explain how this review is organized");
  }
  if (draft.stream === "other") require(draft.streamExplanation.trim(), "stream-explanation", "Explain this other stream");
  require(draft.year, "review-year", "Choose the mandate review year");
  if (duplicateReviews(allReviews, draft).length) {
    require(
      draft.approvedDirection.trim(),
      "approved-direction",
      "Enter the approved business direction for a further review in this cycle",
    );
  }
  require(draft.ledBy, "led-by", "Choose who leads the review");
  if (draft.ledBy === "consultant") {
    require(draft.consultant.name.trim(), "consultant-name", "Enter the consulting firm or other lead");
  }
  require(draft.agbContactIds.length, "agb-contact", "Add at least one AGB contact");
  return errors;
}

/** Dates that are entered must stay in order. Blank dates are skipped. */
export function dateOrderErrors(review: Dates): FieldError[] {
  const kickoffDate = review.kickoff.required ? review.kickoff.date : "";
  const { reportFeedback, finalReport, tbMbcApproval } = review;
  const errors: FieldError[] = [];
  const isBefore = (date: string | null, earlier: string | null) => Boolean(date && earlier && date < earlier);

  if (isBefore(reportFeedback, kickoffDate)) errors.push({ field: "report-feedback", message: DATE_ORDER.feedbackBeforeKickoff });
  if (isBefore(finalReport, kickoffDate)) errors.push({ field: "final-report", message: DATE_ORDER.finalBeforeKickoff });
  if (isBefore(finalReport, reportFeedback)) errors.push({ field: "final-report", message: DATE_ORDER.finalBeforeFeedback });
  if (isBefore(tbMbcApproval, finalReport)) errors.push({ field: "tb-mbc-approval", message: DATE_ORDER.approvalBeforeFinal });
  if (!finalReport && isBefore(tbMbcApproval, reportFeedback)) {
    errors.push({ field: "tb-mbc-approval", message: DATE_ORDER.approvalBeforeFeedback });
  }
  if (isBefore(tbMbcApproval, kickoffDate)) errors.push({ field: "tb-mbc-approval", message: DATE_ORDER.approvalBeforeKickoff });
  return errors;
}

export function validateMilestoneDates(draft: Review): FieldError[] {
  const errors: FieldError[] = [];
  const { kickoff } = draft;
  if (kickoff.required === null) {
    errors.push({ field: "kickoff-required", message: "Say whether a kick-off meeting is required" });
    if (draft.reportFeedback || draft.finalReport || draft.tbMbcApproval) {
      errors.push({ field: "report-feedback", message: DATE_HINT.needsKickoffAnswer.replace(/\.$/, "") });
    }
  }
  if (kickoff.required === false && !kickoff.reason.trim()) {
    errors.push({ field: "kickoff-reason", message: "Enter why no kick-off meeting is needed" });
  }
  if (draft.tbMbcApproval && !draft.submissionApproach) {
    errors.push({ field: "submission-approach", message: "Choose the TB/MBC submission approach" });
  }
  return [...errors, ...dateOrderErrors(draft)];
}

/** Drops the date when no meeting is needed, and the reason when one is. */
export const tidyKickoff = ({ required, date, reason }: Kickoff): Kickoff => ({
  required,
  date: required ? date : "",
  reason: required === false ? reason.trim() : "",
});

/** The review-level gate for adding minutes: a kick-off answer, a TB/MBC date, and dates in order. */
export const canAddMinutes = (review: Dates) =>
  review.kickoff.required !== null && Boolean(review.tbMbcApproval) && !dateOrderErrors(review).length;

/** A report-back deadline is optional, but it cannot be before the TB/MBC approval. */
export function deadlineError(dueDate: string | null, tbMbcApproval: string | null) {
  return dueDate && tbMbcApproval && dueDate < tbMbcApproval
    ? `Report-back deadline cannot be before ${formatDate(tbMbcApproval)}`
    : "";
}

export function validateMinute(minute: Minute, tbMbcApproval: string | null): FieldError[] {
  const errors: FieldError[] = [];
  if (!minute.pillar) errors.push({ field: "minute-pillar", message: "Choose a pillar" });
  if (!minute.theme) errors.push({ field: "minute-theme", message: "Choose a theme" });
  if (minute.theme === "Other" && !minute.otherTheme.trim()) errors.push({ field: "minute-other-theme", message: "Describe the theme" });
  if (!minute.wording.trim()) errors.push({ field: "minute-wording", message: "Enter the minute wording" });
  if (minute.reportBackRequired === null) {
    errors.push({ field: "report-back-required", message: "Say whether a report back is required" });
  }
  if (minute.reportBackRequired) {
    const problem = deadlineError(minute.dueDate, tbMbcApproval);
    if (problem) errors.push({ field: "minute-due-date", message: problem });
    if (!minute.approach) errors.push({ field: "report-back-approach", message: "Choose the report-back approach" });
  }
  return errors;
}

export interface ReleaseBlocker {
  text: string;
  link: string;
  linkText: string;
}

/** Everything that stops these drafts from going to the ministry, with a link to fix each one. */
export function releaseBlockers(review: Review, minutes: Minute[]): ReleaseBlocker[] {
  const blockers: ReleaseBlocker[] = [];
  const setup = { link: `#edit/${review.id}`, linkText: "Edit setup" };
  if (!review.tbMbcApproval) {
    blockers.push({ text: "Record the TB/MBC approval date", link: `#dates/${review.id}`, linkText: "Milestone dates" });
  }
  if (!review.agbContactIds.length) blockers.push({ text: "Assign at least one AGB contact", ...setup });
  if (!review.ministryContactIds.length) blockers.push({ text: "Assign at least one ministry contact", ...setup });

  for (const minute of minutes) {
    const missing = [
      !minute.pillar && "pillar",
      (!minute.theme || (minute.theme === "Other" && !minute.otherTheme)) && "theme",
      !minute.wording && "minute wording",
      minute.reportBackRequired === null && "whether a report back is required",
      minute.reportBackRequired && !minute.approach && "report-back approach",
    ].filter(Boolean);
    if (missing.length) {
      blockers.push({
        text: `${minuteLabel(minute)}: add the ${missing.join(", ")}`,
        link: `#minute-edit/${review.id}/${minute.id}`,
        linkText: "Edit minute",
      });
    }
  }
  return blockers;
}

/** The id of the box where the ministry answers one TBS Feedback item. */
export const feedbackAnswerId = (index: number) => `feedback-answer-${index}`;

export function validateResponse(response: ResponseDraft, minute: Minute): FieldError[] {
  const errors: FieldError[] = [];
  if (!response.type) errors.push({ field: "response-type", message: "Choose whether you have updates to report" });
  if (response.type === "updates") {
    if (!response.actions.trim()) errors.push({ field: "response-actions", message: "Enter the actions taken" });
    if (!response.outcome.trim()) errors.push({ field: "response-outcome", message: "Enter the outcome of actions" });
    if (!response.nextSteps.trim()) errors.push({ field: "response-next-steps", message: "Enter the next steps" });
  }
  if (response.type === "none" && !response.explanation.trim()) {
    errors.push({ field: "response-explanation", message: "Explain why there are no new updates" });
  }
  minute.tbsFeedback.forEach((feedback, index) => {
    if (isUnanswered(feedback)) {
      errors.push({ field: feedbackAnswerId(index), message: "Answer the TBS Feedback before you submit" });
    }
  });
  return errors;
}

export type AssessmentChoice = "" | "assessInProgress" | "assessInsufficient" | "assessAddressed";

export function validateAssessment(choice: AssessmentChoice, followUpDate: string, feedback: string): FieldError[] {
  if (!choice) return [{ field: "assessment", message: "Choose an assessment" }];
  if (choice === "assessInProgress" && followUpDate && followUpDate <= todayIso()) {
    return [{ field: "follow-up-date", message: "The follow-up date must be after today" }];
  }
  if (choice === "assessInsufficient" && !feedback.trim()) {
    return [{ field: "tbs-feedback", message: "Enter the TBS Feedback for the ministry" }];
  }
  return [];
}
