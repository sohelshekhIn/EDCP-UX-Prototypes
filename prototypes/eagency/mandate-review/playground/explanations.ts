// Plain-language reasons for what the rules in shared/rules decided.
// These only describe the result. If a rule changes, update the matching sentence here.

import { daysUntil, describeDueDate, formatDate, plural } from "../shared/rules/dates";
import { isMinistryTurn, isOverdue } from "../shared/rules/minutes";
import { reviewStatus } from "../shared/rules/reviewStatus";
import { canAddMinutes, dateOrderErrors, deadlineError } from "../shared/rules/validation";
import type { MinuteProgress, ReviewProgress, ReviewStatus } from "../shared/types";
import { DUE_DATE_MISSING } from "../shared/wording";

export const STATUS_REASON: Record<ReviewStatus, string> = {
  onHold: "On Hold covers Not started, In progress or Complete. AGU sees it as the review status; Ministry View does not show On Hold as a status. Take it off to go back to the status the dates give.",
  approved: "A TB/MBC date is recorded. This is checked first, so it wins over every other date.",
  complete: "A final report date is recorded.",
  inProgress: "Kick-off is answered, or a report feedback date is in. Yes and No both move the review on.",
  notStarted: "Nothing is recorded yet.",
};

export function nextActionReason(review: ReviewProgress) {
  const status = reviewStatus(review);
  if (status === "onHold") return "The review is On Hold, so AGU has no next action.";
  if (status !== "approved") {
    return "The review is not TB/MBC approved yet. Only the kick-off answer and the TB/MBC date are required, so blank feedback and final report dates are skipped.";
  }
  const withAgu = review.minutes.filter(minute => minute.status === "AGU assessment required").length;
  if (withAgu) return `A response is waiting for AGU (${withAgu}). Assessing it comes before the ministry's work.`;
  const withMinistry = review.minutes.filter(isMinistryTurn).length;
  if (withMinistry) return `Minutes are with the ministry (${withMinistry}).`;
  if (review.minutes.length && review.minutes.every(minute => minute.status === "Addressed")) return "Every minute is Addressed.";
  const drafts = review.minutes.filter(minute => minute.status === "Draft").length;
  return drafts ? `Draft minutes are still to be released (${drafts}).` : "Nothing is waiting, so AGU adds the minutes.";
}

export function addMinutesReason(review: ReviewProgress) {
  if (canAddMinutes(review)) return "Minutes can be added. The kick-off answer and the TB/MBC date are recorded.";
  const [orderError] = dateOrderErrors(review);
  if (orderError) return `${orderError.message}.`;
  return review.kickoff.required === null
    ? "Minutes cannot be added yet. Answer whether a kick-off meeting is needed first."
    : "Minutes cannot be added yet. Record the TB/MBC approval date. Report feedback and the final report are optional.";
}

/** Checks the report-back deadline of one minute. Null when no report back is needed. */
export function deadlineCheck(minute: MinuteProgress, tbMbcApproval: string | null) {
  if (!minute.reportBackRequired) return null;
  if (!minute.dueDate) return { icon: "info", text: `${DUE_DATE_MISSING}.` };
  if (!tbMbcApproval) return { icon: "info", text: "There is no TB/MBC date to compare the deadline with yet." };
  const problem = deadlineError(minute.dueDate, tbMbcApproval);
  return problem
    ? { icon: "error", text: `${problem}.` }
    : { icon: "check_circle", text: `The deadline, ${formatDate(minute.dueDate)}, is on or after the TB/MBC date.` };
}

export function turnReason(minute: MinuteProgress) {
  if (minute.status === "Draft") return "AGU, not released yet";
  if (minute.status === "AGU assessment required") return "AGU";
  return isMinistryTurn(minute) ? "Ministry" : "No one";
}

export function overdueReason(minute: MinuteProgress) {
  if (minute.status === "Draft") return "A draft is never overdue. Only a released minute counts.";
  if (minute.status === "Addressed") return "Addressed minutes are never overdue.";
  if (!minute.reportBackRequired || !minute.dueDate) return "There is no report-back deadline to be late for.";
  return isOverdue(minute) ? `Overdue by ${plural(-daysUntil(minute.dueDate), "day")}.` : `${describeDueDate(minute.dueDate).text}.`;
}
