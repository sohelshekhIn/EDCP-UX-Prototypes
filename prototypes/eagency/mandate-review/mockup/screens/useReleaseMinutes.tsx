import { useEffect, useRef, useState, type ReactNode } from "react";
import { Notice } from "../../shared/components/Labels";
import { plural, todayIso } from "../../shared/rules/dates";
import { minuteLabel, statusAfter } from "../../shared/rules/minutes";
import { contactNames } from "../../shared/rules/reviews";
import { releaseBlockers } from "../../shared/rules/validation";
import type { Minute, Review } from "../../shared/types";
import { USER_NAME, useMockup } from "../MockupState";

/**
 * Releases draft minutes to the ministry: checks nothing is missing, asks to confirm, then sends one email.
 * Show `problem` near the button. It explains why a release did not go ahead, and takes focus.
 */
export function useReleaseMinutes(review: Review) {
  const { confirm, saveMinute, showMessageAndEmail } = useMockup();
  const [problemText, setProblemText] = useState<ReactNode>(null);
  const problemBox = useRef<HTMLDivElement>(null);
  useEffect(() => problemBox.current?.focus(), [problemText]);

  function release(minutes: Minute[]) {
    if (!minutes.length) {
      setProblemText(
        <Notice kind="warn" icon="info" title="No drafts selected" alert>
          <p>Tick the draft minutes to release, then choose Release selected drafts.</p>
        </Notice>,
      );
      return;
    }
    const blockers = releaseBlockers(review, minutes);
    if (blockers.length) {
      setProblemText(
        <Notice kind="error" icon="error" title={`${minutes.length === 1 ? "This minute" : "These minutes"} cannot be released yet`} alert>
          <ul>{blockers.map(({ text, link, linkText }) => <li key={text}>{text}. <a href={link}>{linkText}</a></li>)}</ul>
        </Notice>,
      );
      return;
    }
    setProblemText(null);

    const count = plural(minutes.length, "minute");
    confirm({
      title: `Release ${count} to the ministry?`,
      body: (
        <>
          <p>{contactNames(review.ministryContactIds)} will be emailed a link to {minutes.length === 1 ? "the minute" : "each minute"}.</p>
          <ul>{minutes.map(minute => <li key={minute.id}>{minuteLabel(minute)}</li>)}</ul>
        </>
      ),
      confirmLabel: `Release ${count}`,
      onConfirm: () => {
        const today = todayIso();
        const released = minutes.map(minute => ({
          ...minute,
          status: statusAfter(minute, "release"),
          releasedOn: today,
          history: [...minute.history, { date: today, text: `Released to ministry by ${USER_NAME}` }],
        }));
        released.forEach(minute => saveMinute(review.id, minute));
        showMessageAndEmail(`${count} released to the ministry.`, "minute-released", { review, minutes: released }, `record/${review.id}`);
      },
    });
  }

  const problem = problemText && <div ref={problemBox} tabIndex={-1}>{problemText}</div>;
  return { release, problem };
}
