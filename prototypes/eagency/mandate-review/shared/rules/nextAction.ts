// The "Next action" shown on the dashboard, the agency record and the playground.

import type { MinuteProgress, ReviewProgress, Role } from "../types";
import { NEXT_ACTION } from "../wording";
import { plural } from "./dates";
import { isMinistryTurn } from "./minutes";
import { isMilestoneRecorded, reviewStatus } from "./reviewStatus";

export interface NextAction {
  owner: "AGU" | "Ministry" | "None";
  text: string;
  dueDate: string | null;
}

const noAction = (text: string): NextAction => ({ owner: "None", text, dueDate: null });
const earliestDueDate = (minutes: MinuteProgress[]) =>
  minutes.flatMap(minute => minute.dueDate ?? []).sort()[0] ?? null;

/** Checked from top to bottom. The first rule that fits is the answer. */
export function nextAction(review: ReviewProgress, role: Role): NextAction {
  const isAgu = role === "agu";
  const status = reviewStatus(review);

  // 1. On hold: AGU has nothing to do. The ministry message does not mention the hold.
  if (status === "onHold" && isAgu) return noAction(NEXT_ACTION.onHold);

  // 2. Not approved yet: only the kick-off answer and the TB/MBC date are required.
  //    Blank feedback and final report dates are optional and are never the next action.
  if (status !== "approved") {
    if (!isAgu) return noAction(NEXT_ACTION.reviewIsWithAgu);
    const text = isMilestoneRecorded(review, "kickoff") ? NEXT_ACTION.recordApproval : NEXT_ACTION.answerKickoff;
    return { owner: "AGU", text, dueDate: null };
  }

  const withAgu = review.minutes.filter(minute => minute.status === "AGU assessment required");
  const withMinistry = review.minutes.filter(isMinistryTurn);

  // 3. A response is waiting: AGU's assessment comes before the ministry's work.
  if (withAgu.length && isAgu) {
    const alsoWithMinistry = withMinistry.length
      ? `; ${plural(withMinistry.length, "minute")} also with the ministry`
      : "";
    return {
      owner: "AGU",
      text: `Assess ${plural(withAgu.length, "submitted response")}${alsoWithMinistry}`,
      dueDate: earliestDueDate(withAgu),
    };
  }

  // 4. The ministry has minutes to answer.
  if (withMinistry.length) {
    const sentBack = withMinistry.filter(minute => minute.status === "Insufficient Update").length;
    const feedbackNote = sentBack && !withAgu.length ? ` (${sentBack} with TBS Feedback)` : "";
    return {
      owner: "Ministry",
      text: `${isAgu ? "Ministry to respond" : "Respond"} to ${plural(withMinistry.length, "minute")}${feedbackNote}`,
      dueDate: earliestDueDate(withMinistry),
    };
  }
  if (withAgu.length) return noAction(`AGU is assessing ${plural(withAgu.length, "response")}`);

  // 5. Everything is addressed, or AGU still has minutes to add or release.
  if (review.minutes.length && review.minutes.every(minute => minute.status === "Addressed")) {
    return noAction(NEXT_ACTION.allAddressed);
  }
  if (!isAgu) return noAction(NEXT_ACTION.aguIsPreparingMinutes);
  const drafts = review.minutes.filter(minute => minute.status === "Draft").length;
  return { owner: "AGU", text: drafts ? `Release ${plural(drafts, "draft minute")}` : NEXT_ACTION.addMinutes, dueDate: null };
}
