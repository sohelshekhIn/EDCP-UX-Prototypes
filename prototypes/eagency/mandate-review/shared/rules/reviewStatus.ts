// Status of a review. It is always worked out from the dates; nobody picks it from a list.
// Decision: docs/decisions.md, "Status comes from the milestone dates".

import type { Approach, MilestoneKey, ReviewProgress, ReviewStatus } from "../types";
import { MILESTONES } from "../wording";
import { formatDate } from "./dates";

type Milestones = Omit<ReviewProgress, "minutes" | "onHold">;

/** The kick-off counts once the question is answered, Yes or No. The others count once a date is in. */
export function isMilestoneRecorded(review: Milestones, key: MilestoneKey) {
  return key === "kickoff" ? review.kickoff.required !== null : Boolean(review[key]);
}

/** The status from the dates alone, before On Hold is considered. The latest milestone wins. */
export function statusFromDates(review: Milestones): Exclude<ReviewStatus, "onHold"> {
  if (isMilestoneRecorded(review, "tbMbcApproval")) return "approved";
  if (isMilestoneRecorded(review, "finalReport")) return "complete";
  if (isMilestoneRecorded(review, "kickoff") || isMilestoneRecorded(review, "reportFeedback")) return "inProgress";
  return "notStarted";
}

/** Minutes block a new hold. Existing holds remain eligible for Take off hold. */
export function canGoOnHold(review: ReviewProgress) {
  const status = statusFromDates(review);
  return review.minutes.length === 0 &&
    (status === "notStarted" || status === "inProgress" || status === "complete");
}

export function reviewStatus(review: ReviewProgress): ReviewStatus {
  const dateStatus = statusFromDates(review);
  if (dateStatus === "approved") return "approved";
  if (review.onHold &&
    (dateStatus === "notStarted" || dateStatus === "inProgress" || dateStatus === "complete")) {
    return "onHold";
  }
  return dateStatus;
}

export interface TimelineStep {
  label: string;
  detail: string;
  state: "done" | "current" | "notRecorded" | "notStarted";
}

/**
 * The five steps on the timeline. The current step is the first one still required:
 * a blank report feedback or final report date is optional, so it never becomes the current step.
 */
export function timelineSteps(review: ReviewProgress & { submissionApproach?: Approach | null }): TimelineStep[] {
  const kickoff = review.kickoff;
  const kickoffDetail =
    kickoff.required === false ? "Not required"
    : kickoff.date ? formatDate(kickoff.date)
    : kickoff.required ? "Yes, date to be set"
    : "";
  const addressed = review.minutes.filter(minute => minute.status === "Addressed").length;
  const total = review.minutes.length;

  const steps = MILESTONES.map(({ key, shortLabel, optional }) => {
    const done = isMilestoneRecorded(review, key);
    let detail = key === "kickoff" ? kickoffDetail : formatDate(review[key]);
    if (optional && !done) detail = "Not recorded yet";
    if (key === "tbMbcApproval" && done && review.submissionApproach) detail += ` · ${review.submissionApproach}`;
    return { label: shortLabel, done, optional, detail };
  });
  steps.push({
    label: "Minutes",
    done: total > 0 && addressed === total,
    optional: false,
    detail: total ? `${addressed} of ${total} addressed` : "",
  });

  const current = steps.findIndex(step => !step.done && !step.optional);
  return steps.map(({ label, detail, done, optional }, index) => ({
    label,
    detail,
    state: done ? "done" : index === current ? "current" : optional ? "notRecorded" : "notStarted",
  }));
}
