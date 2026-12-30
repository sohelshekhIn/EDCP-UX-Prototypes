// Words that carry business meaning, or that appear on more than one screen.
// Change a label here and it changes in the mockup, the playground and the exports.
// Headings and labels used once stay in the screen that shows them.
// Email wording is in email/emailContent.ts.

import type { Lead, MilestoneKey, MinuteStatus, ReviewStatus, Stream } from "./types";

export const REVIEW_STATUS: Record<ReviewStatus, { label: string; icon: string; sortOrder: number }> = {
  notStarted: { label: "Not started", icon: "radio_button_unchecked", sortOrder: 1 },
  onHold: { label: "On Hold", icon: "pause_circle", sortOrder: 2 },
  inProgress: { label: "In progress", icon: "pending", sortOrder: 3 },
  complete: { label: "Complete", icon: "check_circle", sortOrder: 4 },
  approved: { label: "TB/MBC approved", icon: "gavel", sortOrder: 5 },
};

/** `style` is the colour class in styles/mandate-review.css. */
export const MINUTE_STATUS: Record<MinuteStatus, { style: string; icon: string }> = {
  Draft: { style: "st-draft", icon: "edit_note" },
  "Ministry response required": { style: "st-awaitingMinistry", icon: "account_balance" },
  "AGU assessment required": { style: "st-awaitingAgu", icon: "inbox" },
  "Insufficient Update": { style: "st-awaitingMinistry", icon: "undo" },
  "Minute In Progress": { style: "st-open", icon: "event_repeat" },
  Addressed: { style: "st-complete", icon: "check_circle" },
};

export const MILESTONES: { key: MilestoneKey; shortLabel: string; optional: boolean }[] = [
  { key: "kickoff", shortLabel: "Kick-off", optional: false },
  { key: "reportFeedback", shortLabel: "Report feedback", optional: true },
  { key: "finalReport", shortLabel: "Final report", optional: true },
  { key: "tbMbcApproval", shortLabel: "TB/MBC approval", optional: false },
];

export const LEAD_LABELS: Record<Lead, string> = {
  agu: "AGU led",
  ministry: "Ministry led",
  consultant: "Consultant led / other",
};

export const STREAMS: Record<Stream, { label: string; hint: string }> = {
  standard: { label: "Standard", hint: "No questionnaire." },
  enhanced: { label: "Enhanced", hint: "Adds the questionnaire status and a link to Comprehensive Review." },
  spending: { label: "Spending", hint: "Adds the questionnaire status and a link to Comprehensive Review." },
  other: { label: "Other", hint: "Same as a standard review, with an explanation." },
};

export const NEXT_ACTION = {
  onHold: "AGB has put this review on hold.",
  answerKickoff: "Record whether a kick-off meeting is needed",
  recordApproval: "Record the TB/MBC approval date",
  reviewIsWithAgu: "Nothing to do yet. Review is with AGU",
  aguIsPreparingMinutes: "Nothing to do yet. AGU is preparing the minutes",
  addMinutes: "Add the TB/MBC minutes",
  allAddressed: "No action. All minutes addressed",
};

export const HOLD = {
  unavailable: "Cannot put on hold: TB/MBC approved reviews are excluded.",
  withMinutes: "Cannot put on hold: this review contains minutes.",
  available:
    "On Hold pauses the review. Dates and notes cannot be changed until it is taken off hold. Put on hold happens now. Save changes does not apply it.",
  active:
    "Dates and notes stay as they are until this review is taken off hold. Take off hold happens now. Save changes does not apply it.",
  put: "Put on hold",
  takeOff: "Take off hold",
};

export const DATE_HINT = {
  needsKickoffAnswer: "Answer whether a kick-off meeting is required first.",
  reportFeedback: "Optional. Day AGU sent feedback on the draft report.",
  finalReport: "Optional. Day AGU received the final report.",
  tbMbcApproval: "Day TB or MBC approved the report. The kick-off answer is enough to record it.",
};

export const DATE_ORDER = {
  feedbackBeforeKickoff: "Report feedback cannot be before the kick-off meeting",
  finalBeforeKickoff: "The final report cannot be before the kick-off meeting",
  finalBeforeFeedback: "The final report cannot be before the report feedback",
  approvalBeforeFinal: "TB/MBC approval cannot be before the final report",
  approvalBeforeFeedback: "TB/MBC approval cannot be before the report feedback",
  approvalBeforeKickoff: "TB/MBC approval cannot be before the kick-off meeting",
};

export const DUE_DATE_MISSING = "Due date missing";
