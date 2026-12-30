// Checks the business rules in shared/rules. Each test name is a rule from docs/business-workflow.md.
// Today is always November 3, 2026 here, so the results do not change over time.

import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { EXAMPLES, newMinute, newReview, type PlaygroundReview } from "../playground/examples";
import { SAMPLE_REVIEWS } from "../shared/data/sampleReviews";
import { describeDueDate, formatDate, todayIso } from "../shared/rules/dates";
import { isOverdue, statusAfter } from "../shared/rules/minutes";
import { nextAction } from "../shared/rules/nextAction";
import { remindersDue } from "../shared/rules/reminders";
import { canGoOnHold, reviewStatus, timelineSteps } from "../shared/rules/reviewStatus";
import { aguContactOptions, duplicateReviews, ministryContactOptions, visibleReviews } from "../shared/rules/reviews";
import {
  canAddMinutes, releaseBlockers, validateAssessment, validateMilestoneDates, validateMinute, validateResponse, validateSetup,
} from "../shared/rules/validation";
import type { FieldError, Minute, Review } from "../shared/types";
import { NEXT_ACTION } from "../shared/wording";

beforeAll(() => void vi.useFakeTimers({ now: new Date(2026, 10, 3, 10) }));
afterAll(() => void vi.useRealTimers());

const sample = (id: string) => structuredClone(SAMPLE_REVIEWS.find(review => review.id === id)!);
const example = (id: string) => EXAMPLES.find(item => item.id === id)!.review;
const fields = (errors: FieldError[]) => errors.map(error => error.field);
const YES = { required: true, date: "2026-01-01", reason: "" };
const NO = { required: false, date: "", reason: "Not needed" };

describe("dates", () => {
  test("today and formatting use local time", () => {
    expect(todayIso()).toBe("2026-11-03");
    expect(formatDate("2026-11-03")).toBe("Nov 3, 2026");
  });
  test("due dates are described from today", () => {
    expect(describeDueDate("2026-10-01")).toEqual({ text: "33 days overdue", isLate: true });
    expect(describeDueDate("2026-11-03")).toEqual({ text: "Due today", isLate: true });
    expect(describeDueDate("2026-11-04")).toEqual({ text: "In 1 day", isLate: false });
  });
});

describe("review status comes from the milestone dates", () => {
  test.each<[string, Partial<PlaygroundReview>, string]>([
    ["nothing recorded", {}, "notStarted"],
    ["kick-off answered Yes, no date", { kickoff: { ...YES, date: "" } }, "inProgress"],
    ["kick-off answered No", { kickoff: NO }, "inProgress"],
    ["report feedback without a kick-off answer", { reportFeedback: "2026-05-01" }, "inProgress"],
    ["final report", { finalReport: "2026-07-01" }, "complete"],
    ["TB/MBC approval, optional dates blank", { kickoff: YES, tbMbcApproval: "2026-10-01" }, "approved"],
    ["on hold from Not started", { onHold: true }, "onHold"],
    ["on hold from In progress", { kickoff: YES, onHold: true }, "onHold"],
    ["on hold from Complete", { kickoff: YES, finalReport: "2026-07-01", onHold: true }, "onHold"],
    ["TB/MBC approval takes priority over an existing hold", { kickoff: YES, tbMbcApproval: "2026-10-01", onHold: true }, "approved"],
  ])("%s", (_name, values, expected) => {
    expect(reviewStatus(newReview(values))).toBe(expected);
  });

  test("no-minute Not started, In progress and Complete can go on hold; approved cannot", () => {
    expect(["feedback", "final"].map(id => canGoOnHold(example(id)))).toEqual([true, true]);
    expect([newReview(), example("approved")].map(canGoOnHold)).toEqual([true, false]);
  });

  test("every minute state blocks putting each eligible date status on hold", () => {
    const minuteStates = [
      "Draft",
      "Ministry response required",
      "AGU assessment required",
      "Insufficient Update",
      "Minute In Progress",
      "Addressed",
    ] as const;
    const eligibleDates = [
      ["Not started", {}],
      ["In progress", { kickoff: YES }],
      ["Complete", { kickoff: YES, finalReport: "2026-07-01" }],
    ] as const;
    for (const [dateStatus, dates] of eligibleDates) {
      for (const minuteStatus of minuteStates) {
        expect(
          canGoOnHold(newReview({ ...dates, minutes: [newMinute({ status: minuteStatus })] })),
          `${minuteStatus} minute on ${dateStatus}`,
        ).toBe(false);
      }
    }
  });

  test("existing held-with-minutes records can be taken off hold and restore the date status", () => {
    const held = newReview({
      kickoff: YES,
      onHold: true,
      minutes: [newMinute({ status: "Draft" })],
    });
    expect(reviewStatus(held)).toBe("onHold");
    expect(reviewStatus({ ...held, onHold: false })).toBe("inProgress");
  });

  test("taking Not started off hold restores Not started", () => {
    const held = newReview({ onHold: true });
    expect(reviewStatus(held)).toBe("onHold");
    expect(reviewStatus({ ...held, onHold: false })).toBe("notStarted");
  });

  test("a blank optional date is never the current step on the timeline", () => {
    const steps = timelineSteps(example("kickoff"));
    expect(steps.map(step => step.state)).toEqual(["done", "notRecorded", "notRecorded", "current", "notStarted"]);
  });
});

describe("next action", () => {
  test.each([
    ["kickoff", NEXT_ACTION.recordApproval, NEXT_ACTION.reviewIsWithAgu],
    ["feedback", NEXT_ACTION.recordApproval, NEXT_ACTION.reviewIsWithAgu],
    ["final", NEXT_ACTION.recordApproval, NEXT_ACTION.reviewIsWithAgu],
    ["approved", NEXT_ACTION.addMinutes, NEXT_ACTION.aguIsPreparingMinutes],
    ["drafts", "Release 1 draft minute", NEXT_ACTION.aguIsPreparingMinutes],
    ["mixed", "Assess 1 submitted response; 2 minutes also with the ministry", "Respond to 2 minutes"],
    ["overdue", "Ministry to respond to 1 minute", "Respond to 1 minute"],
    ["done", NEXT_ACTION.allAddressed, NEXT_ACTION.allAddressed],
    ["hold-progress", NEXT_ACTION.onHold, NEXT_ACTION.reviewIsWithAgu],
    ["hold-complete", NEXT_ACTION.onHold, NEXT_ACTION.reviewIsWithAgu],
  ])("%s", (id, forAgu, forMinistry) => {
    expect(nextAction(example(id), "agu").text).toBe(forAgu);
    expect(nextAction(example(id), "ministry").text).toBe(forMinistry);
  });

  test("a new review starts with the kick-off answer", () => {
    expect(nextAction(newReview(), "agu")).toEqual({ owner: "AGU", text: NEXT_ACTION.answerKickoff, dueDate: null });
  });
  test("the due date is the earliest one for whoever has to act", () => {
    expect(nextAction(sample("MR-2026-05"), "ministry").dueDate).toBe("2026-11-27");
    expect(nextAction(sample("MR-2026-05"), "agu").dueDate).toBe("2026-11-20");
  });
  test("minutes sent back are counted", () => {
    expect(nextAction(sample("MR-2026-08"), "agu").text).toBe("Ministry to respond to 1 minute (1 with TBS Feedback)");
  });
});

describe("minutes", () => {
  test("a minute goes to the ministry, back to AGU, and closes when addressed", () => {
    const minute = newMinute();
    const moves = [
      ["release", "Ministry response required"], ["submitResponse", "AGU assessment required"],
      ["assessInProgress", "Minute In Progress"], ["submitResponse", "AGU assessment required"],
      ["assessInsufficient", "Insufficient Update"], ["submitResponse", "AGU assessment required"],
      ["assessAddressed", "Addressed"], ["submitResponse", "Addressed"],
    ] as const;
    for (const [move, expected] of moves) {
      minute.status = statusAfter(minute, move);
      expect(minute.status).toBe(expected);
    }
  });
  test("only a released minute that is not addressed can be overdue", () => {
    const dueDate = "2026-10-01";
    expect(isOverdue(newMinute({ status: "Ministry response required", dueDate }))).toBe(true);
    expect(isOverdue(newMinute({ status: "Draft", dueDate }))).toBe(false);
    expect(isOverdue(newMinute({ status: "Addressed", dueDate }))).toBe(false);
    expect(isOverdue(newMinute({ status: "Ministry response required", dueDate: "2026-11-03" }))).toBe(false);
  });
  test("a blank deadline is not overdue", () => {
    expect(isOverdue(newMinute({ status: "Ministry response required", dueDate: null }))).toBe(false);
  });
  test("minutes can be added after the kick-off answer and TB/MBC approval", () => {
    expect(canAddMinutes(newReview({ kickoff: NO, tbMbcApproval: "2026-06-01" }))).toBe(true);
    expect(canAddMinutes(newReview({ kickoff: NO, finalReport: "2026-06-01" }))).toBe(false);
  });
  test("an unfinished draft cannot be released, and each problem links to its fix", () => {
    const review = { ...sample("MR-2026-07"), tbMbcApproval: null };
    const minute: Minute = { ...review.minutes[0], theme: "", approach: null };
    expect(releaseBlockers(review, [minute]).map(blocker => blocker.link)).toEqual([
      "#dates/MR-2026-07", "#edit/MR-2026-07", "#minute-edit/MR-2026-07/N1",
    ]);
    expect(releaseBlockers(sample("MR-2026-04"), [sample("MR-2026-04").minutes[1]])).toEqual([]);
  });
});

describe("who sees what", () => {
  test("a ministry sees its own reviews, once a minute is released", () => {
    expect(visibleReviews(SAMPLE_REVIEWS, "ministry", "NR")).toEqual([]); // Drafts only.
    expect(visibleReviews(SAMPLE_REVIEWS, "ministry", "AFA").map(review => review.id)).toEqual(["MR-2026-02", "MR-2026-05"]);
    expect(visibleReviews(SAMPLE_REVIEWS, "agu", "AFA")).toHaveLength(11);
  });
  test("system accounts are never offered as contacts", () => {
    expect(aguContactOptions().map(contact => contact.id)).toEqual(["a0", "a1", "a2", "a3", "a4", "ep"]);
    expect(ministryContactOptions([1]).map(contact => contact.name)).toEqual(["Jamie Carter", "Kevin Osei"]);
  });
});

describe("form checks", () => {
  const validSetup: Review = { ...sample("MR-2026-03"), id: "", agencyIds: [14], ledBy: "agu", aguContactIds: ["a1"] };

  test("setup lists what is missing", () => {
    expect(validateSetup(validSetup, SAMPLE_REVIEWS)).toEqual([]);
    expect(fields(validateSetup({ ...validSetup, agencyIds: [], type: "", year: null, ledBy: null, aguContactIds: [] }, []))).toEqual([
      "agency", "review-type", "review-year", "led-by", "agu-contact",
    ]);
    expect(fields(validateSetup({ ...validSetup, type: "Joint" }, []))).toEqual(["joint-search", "joint-name", "joint-purpose"]);
    expect(fields(validateSetup({ ...validSetup, type: "Other", stream: "other", ledBy: "consultant" }, []))).toEqual([
      "other-type", "stream-explanation", "consultant-name",
    ]);
  });
  test("a second review in the same cycle needs an approved direction", () => {
    const second = { ...validSetup, agencyIds: [1] };
    expect(duplicateReviews(SAMPLE_REVIEWS, second).map(review => review.id)).toEqual(["MR-2026-01"]);
    expect(fields(validateSetup(second, SAMPLE_REVIEWS))).toEqual(["approved-direction"]);
    expect(duplicateReviews(SAMPLE_REVIEWS, { ...second, cycle: "2027-2032" })).toEqual([]);
  });

  const dates = (values: Partial<Review>) => fields(validateMilestoneDates({ ...sample("MR-2026-03"), kickoff: YES, ...values }));
  test("feedback and the final report are optional", () => {
    expect(dates({ tbMbcApproval: "2026-06-01", submissionApproach: "Omnibus" })).toEqual([]);
  });
  test("dates that are entered must be in order", () => {
    expect(dates({ reportFeedback: "2025-12-31" })).toEqual(["report-feedback"]);
    expect(dates({ reportFeedback: "2026-05-01", finalReport: "2026-04-01" })).toEqual(["final-report"]);
    expect(dates({ reportFeedback: "2026-05-01", tbMbcApproval: "2026-04-01", submissionApproach: "Omnibus" })).toEqual(["tb-mbc-approval"]);
    expect(dates({ reportFeedback: "2026-05-01", finalReport: "2026-05-01" })).toEqual([]);
  });
  test("the kick-off answer, a reason for No, and an approach with TB/MBC are required", () => {
    expect(dates({ kickoff: { required: null, date: "", reason: "" } })).toEqual(["kickoff-required"]);
    expect(dates({ kickoff: { ...NO, reason: " " } })).toEqual(["kickoff-reason"]);
    expect(dates({ tbMbcApproval: "2026-06-01" })).toEqual(["submission-approach"]);
  });

  test("a report-back deadline is optional but cannot be before TB/MBC approval", () => {
    const minute = sample("MR-2026-04").minutes[0];
    expect(validateMinute({ ...minute, dueDate: null }, "2026-06-10")).toEqual([]);
    expect(fields(validateMinute({ ...minute, dueDate: "2026-06-09" }, "2026-06-10"))).toEqual(["minute-due-date"]);
    expect(fields(validateMinute({ ...minute, reportBackRequired: null, wording: "" }, "2026-06-10"))).toEqual(["minute-wording", "report-back-required"]);
  });
  test("a response needs its details and an answer to every TBS Feedback", () => {
    const minute = sample("MR-2026-05").minutes[1];
    const blank = { actions: "", outcome: "", nextSteps: "", explanation: "" };
    expect(fields(validateResponse({ ...blank, type: "updates" }, minute))).toEqual([
      "response-actions", "response-outcome", "response-next-steps", "feedback-answer-0",
    ]);
    expect(fields(validateResponse({ ...blank, type: "none" }, { ...minute, tbsFeedback: [] }))).toEqual(["response-explanation"]);
  });
  test("a follow-up date is optional but must be after today", () => {
    expect(validateAssessment("assessInProgress", "", "")).toEqual([]);
    expect(fields(validateAssessment("assessInProgress", "2026-11-03", ""))).toEqual(["follow-up-date"]);
    expect(fields(validateAssessment("assessInsufficient", "", " "))).toEqual(["tbs-feedback"]);
    expect(fields(validateAssessment("", "", ""))).toEqual(["assessment"]);
  });
});

describe("reminders", () => {
  const remindersFor = (values: Partial<Minute>) => {
    const review = sample("MR-2026-04");
    const minute = { ...review.minutes[0], dueDate: null, ...values };
    return remindersDue([{ ...review, minutes: [minute] }]).map(reminder => reminder.kind);
  };
  test("no response is reminded after 14 days", () => {
    expect(remindersFor({ releasedOn: "2026-10-20" })).toEqual(["response-reminder"]);
    expect(remindersFor({ releasedOn: "2026-10-21" })).toEqual([]);
  });
  test("a deadline is reminded from 30 days before, then as overdue", () => {
    const releasedOn = "2026-11-01";
    expect(remindersFor({ releasedOn, dueDate: "2026-12-04" })).toEqual([]);
    expect(remindersFor({ releasedOn, dueDate: "2026-12-03" })).toEqual(["deadline-approaching"]);
    expect(remindersFor({ releasedOn, dueDate: "2026-11-03" })).toEqual(["deadline-approaching"]);
    expect(remindersFor({ releasedOn, dueDate: "2026-11-02" })).toEqual(["deadline-overdue"]);
  });
  test("drafts, addressed minutes and minutes with AGU are never reminded", () => {
    for (const status of ["Draft", "Addressed", "AGU assessment required"] as const) {
      expect(remindersFor({ status, dueDate: "2026-10-01" })).toEqual([]);
    }
  });
  test("unanswered TBS Feedback is reminded", () => {
    expect(remindersDue([sample("MR-2026-08")]).map(reminder => reminder.kind)).toEqual(["deadline-approaching", "feedback-reminder"]);
  });
});
