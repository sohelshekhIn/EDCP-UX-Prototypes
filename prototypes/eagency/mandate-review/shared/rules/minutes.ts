// How a TB/MBC minute moves, whose turn it is, and when it is late.

import type { Minute, MinuteProgress, MinuteStatus } from "../types";
import { daysUntil } from "./dates";

/** Statuses where the ministry has to do something. */
export const MINISTRY_TURN: MinuteStatus[] = ["Ministry response required", "Insufficient Update", "Minute In Progress"];

export type MinuteMove = "release" | "submitResponse" | "assessAddressed" | "assessInProgress" | "assessInsufficient";

const MOVES: Record<MinuteMove, { from: MinuteStatus[]; to: MinuteStatus }> = {
  release: { from: ["Draft"], to: "Ministry response required" },
  submitResponse: { from: MINISTRY_TURN, to: "AGB assessment required" },
  assessAddressed: { from: ["AGB assessment required"], to: "Addressed" },
  assessInProgress: { from: ["AGB assessment required"], to: "Minute In Progress" },
  assessInsufficient: { from: ["AGB assessment required"], to: "Insufficient Update" },
};

export function canMove(minute: MinuteProgress, move: MinuteMove) {
  return MOVES[move].from.includes(minute.status);
}

/** The status after a move. The minute stays where it is if the move is not allowed. */
export function statusAfter(minute: MinuteProgress, move: MinuteMove): MinuteStatus {
  return canMove(minute, move) ? MOVES[move].to : minute.status;
}

export const isReleased = (minute: MinuteProgress) => minute.status !== "Draft";
export const isMinistryTurn = (minute: MinuteProgress) => MINISTRY_TURN.includes(minute.status);

/** Only a released minute that is not addressed can be overdue. A draft never is. */
export function isOverdue(minute: MinuteProgress) {
  return isReleased(minute) && minute.status !== "Addressed" && Boolean(minute.dueDate) && daysUntil(minute.dueDate!) < 0;
}

export const themeOf = (minute: Minute) => (minute.theme === "Other" ? minute.otherTheme : minute.theme);
export const minuteLabel = (minute: Minute) => `${minute.pillar || "No pillar"} – ${themeOf(minute) || "no theme"}`;
export const isUnanswered = (feedback: { answer: string }) => !feedback.answer;
