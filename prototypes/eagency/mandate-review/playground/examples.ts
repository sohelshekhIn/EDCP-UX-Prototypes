// Ready-made situations for the playground. Each one explains a rule.
// Dates are counted from today, so "overdue" is always overdue no matter when the page is opened.

import { todayIso } from "../shared/rules/dates";
import type { MinuteProgress, ReviewProgress } from "../shared/types";

export interface PlaygroundMinute extends MinuteProgress {
  followUpDate: string | null;
  /** Shown after a move that does not change the status. */
  note: string;
}

export interface PlaygroundReview extends ReviewProgress {
  minutes: PlaygroundMinute[];
}

export interface Example {
  id: string;
  label: string;
  explanation: string;
  review: PlaygroundReview;
}

export function daysFromToday(days: number) {
  const now = new Date();
  return todayIso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days));
}

export const newMinute = (values: Partial<PlaygroundMinute> = {}): PlaygroundMinute => ({
  status: "Draft", reportBackRequired: true, dueDate: null, followUpDate: null, note: "", ...values,
});

export const newReview = (values: Partial<PlaygroundReview> = {}): PlaygroundReview => ({
  kickoff: { required: null, date: "", reason: "" }, reportFeedback: null, finalReport: null, tbMbcApproval: null, onHold: false, minutes: [], ...values,
});

const kickoffHeld = (days: number) => ({ required: true, date: daysFromToday(days), reason: "" });
const KICKOFF_DATE_NOT_SET = { required: true, date: "", reason: "" };
const KICKOFF_NOT_NEEDED = { required: false, date: "", reason: "" };
const ALL_DATES = {
  kickoff: kickoffHeld(-290), reportFeedback: daysFromToday(-240), finalReport: daysFromToday(-200), tbMbcApproval: daysFromToday(-150),
};

export const EXAMPLES: Example[] = [
  {
    id: "kickoff", label: "Kick-off answered",
    explanation: "Kick-off answered Yes. The meeting date is still empty, and the status still moves.",
    review: newReview({ kickoff: KICKOFF_DATE_NOT_SET }),
  },
  {
    id: "feedback", label: "Report feedback in",
    explanation: "Kick-off is answered and the report feedback date is in. The final report is optional, so the next required step is TB/MBC approval.",
    review: newReview({ kickoff: kickoffHeld(-240), reportFeedback: daysFromToday(-180) }),
  },
  {
    id: "final", label: "Final report in",
    explanation: "Kick-off answered No, then report feedback and the final report.",
    review: newReview({ kickoff: KICKOFF_NOT_NEEDED, reportFeedback: daysFromToday(-75), finalReport: daysFromToday(-26) }),
  },
  {
    id: "approved", label: "TB/MBC approved",
    explanation: "Every date is recorded, including TB/MBC approval. No minutes have been added.",
    review: newReview(ALL_DATES),
  },
  {
    id: "drafts", label: "Approved with drafts",
    explanation: "The only minute is still a draft, so the ministry cannot see the review yet.",
    review: newReview({ ...ALL_DATES, minutes: [newMinute({ dueDate: daysFromToday(87) })] }),
  },
  {
    id: "mixed", label: "Mixed minutes",
    explanation: "One minute waits on AGU and two wait on the ministry. AGU's task comes first for AGU. The ministry can see the review because a minute was released.",
    review: newReview({
      ...ALL_DATES,
      minutes: [
        newMinute({ status: "AGU assessment required", dueDate: daysFromToday(28) }),
        newMinute({ status: "Ministry response required", dueDate: daysFromToday(17) }),
        newMinute({ status: "Insufficient Update", dueDate: daysFromToday(12) }),
      ],
    }),
  },
  {
    id: "overdue", label: "Overdue",
    explanation: "The released minute is overdue. The draft is not, even with an earlier date, because it has not been released.",
    review: newReview({
      ...ALL_DATES,
      minutes: [
        newMinute({ status: "Ministry response required", dueDate: daysFromToday(-33) }),
        newMinute({ dueDate: daysFromToday(-63) }),
      ],
    }),
  },
  {
    id: "done", label: "All addressed",
    explanation: "Every minute is Addressed, so the minutes step on the timeline is done too.",
    review: newReview({
      ...ALL_DATES,
      minutes: [
        newMinute({ status: "Addressed", dueDate: daysFromToday(-90) }),
        newMinute({ status: "Addressed", reportBackRequired: false }),
      ],
    }),
  },
  {
    id: "hold-progress", label: "On hold, in progress",
    explanation: "Kick-off is answered. On Hold pauses the dates. Take it off and the status is In progress.",
    review: newReview({ kickoff: kickoffHeld(-240), onHold: true }),
  },
  {
    id: "hold-complete", label: "On hold, complete",
    explanation: "The final report is in. On Hold pauses the dates. Take it off and the status is Complete.",
    review: newReview({ kickoff: KICKOFF_DATE_NOT_SET, reportFeedback: daysFromToday(-180), finalReport: daysFromToday(-120), onHold: true }),
  },
];
