// Which reminder emails are due today. Reminders only go to the ministry.

import type { EmailKind } from "../email/emailContent";
import type { Minute, Review } from "../types";
import { daysUntil } from "./dates";
import { isMinistryTurn, isUnanswered } from "./minutes";

/** Send a reminder when a released minute has had no response for this many days. */
export const NO_RESPONSE_DAYS = 14;
/** Send a reminder when the report-back date is this many days away or closer. */
export const DUE_SOON_DAYS = 30;

export interface Reminder {
  kind: EmailKind;
  review: Review;
  minute: Minute;
  tbsFeedback?: string;
}

/** One minute can have more than one reminder due, for example overdue and unanswered TBS Feedback. */
export function remindersDue(reviews: Review[]): Reminder[] {
  const reminders: Reminder[] = [];
  for (const review of reviews) {
    // Drafts, addressed minutes and minutes waiting on AGU never get a reminder.
    for (const minute of review.minutes.filter(isMinistryTurn)) {
      const waitingDays = minute.releasedOn ? -daysUntil(minute.releasedOn) : 0;
      if (minute.status === "Ministry response required" && waitingDays >= NO_RESPONSE_DAYS && !minute.responses.length) {
        reminders.push({ kind: "response-reminder", review, minute });
      }
      if (minute.dueDate) {
        const days = daysUntil(minute.dueDate);
        if (days < 0) reminders.push({ kind: "deadline-overdue", review, minute });
        else if (days <= DUE_SOON_DAYS) reminders.push({ kind: "deadline-approaching", review, minute });
      }
      const open = minute.tbsFeedback.find(isUnanswered);
      if (open) reminders.push({ kind: "feedback-reminder", review, minute, tbsFeedback: open.question });
    }
  }
  return reminders;
}
