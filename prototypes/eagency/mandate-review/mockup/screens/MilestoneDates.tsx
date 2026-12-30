// Milestone dates, review notes and On Hold.
// The dates decide the status, so saving asks for confirmation when the status would change.

import { useState, type FormEvent, type ReactNode } from "react";
import { DateInput, ErrorSummary, errorFor, FieldErrorText, RadioGroup, TextAreaField, TextField, toYesNo, YES_NO } from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { Notice, StatusChip } from "../../shared/components/Labels";
import { canGoOnHold, isMilestoneRecorded, reviewStatus, statusFromDates } from "../../shared/rules/reviewStatus";
import { reviewName } from "../../shared/rules/reviews";
import { tidyKickoff, validateMilestoneDates } from "../../shared/rules/validation";
import type { FieldError, Kickoff, MilestoneKey, Review } from "../../shared/types";
import { DATE_HINT, HOLD, REVIEW_STATUS } from "../../shared/wording";
import { MessageArea, useMockup } from "../MockupState";
import { BackToRecord } from "./BackToRecord";

export function MilestoneDates({ review }: { review: Review }) {
  const { saveReview, showMessage, confirm } = useMockup();
  const [draft, setDraft] = useState(review);
  const [errors, setErrors] = useState<FieldError[]>([]);

  const change = (changes: Partial<Review>) => setDraft(last => ({ ...last, ...changes }));
  const changeKickoff = (changes: Partial<Kickoff>) => change({ kickoff: { ...draft.kickoff, ...changes } });
  const error = (field: string) => errorFor(errors, field);

  const isOnHold = reviewStatus(review) === "onHold";
  const { kickoff } = draft;
  const areDatesLocked = isOnHold || kickoff.required === null;
  const tidyDraft = { ...draft, kickoff: tidyKickoff(kickoff), reviewNotes: draft.reviewNotes.trim() };

  function save(event: FormEvent) {
    event.preventDefault();
    const found = validateMilestoneDates(tidyDraft);
    setErrors(found);
    if (found.length) return;

    const saveNow = () => {
      saveReview(tidyDraft);
      showMessage("Milestone dates saved.", `record/${review.id}`);
    };
    const before = reviewStatus(review);
    const after = reviewStatus(tidyDraft);
    if (before === after) return saveNow();
    confirm({
      title: "Change the review status?",
      body: <p>Saving these dates moves the review from {REVIEW_STATUS[before].label} to {REVIEW_STATUS[after].label}.</p>,
      confirmLabel: "Save dates",
      onConfirm: saveNow,
    });
  }

  function askToChangeHold() {
    const dateStatus = REVIEW_STATUS[statusFromDates(review)].label;
    const action = isOnHold ? HOLD.takeOff : HOLD.put;
    const hasUnsavedChanges = !isOnHold && JSON.stringify(tidyDraft) !== JSON.stringify(review);
    confirm({
      title: "Change the review status?",
      confirmLabel: action,
      body: (
        <>
          <p>This moves the review from {isOnHold ? `On Hold to ${dateStatus}` : `${dateStatus} to On Hold`}.</p>
          <Notice kind="warn" icon="info">
            <p>
              {action} happens now. It does not wait for Save changes.
              {hasUnsavedChanges && " Unsaved changes to the milestone dates or review notes will be lost."}
            </p>
          </Notice>
        </>
      ),
      onConfirm: () => {
        saveReview({ ...review, onHold: !isOnHold });
        showMessage(isOnHold ? `Review taken off hold. Status is ${dateStatus}.` : "Review put on hold.", `record/${review.id}`);
      },
    });
  }

  const optionalDate = (key: "reportFeedback" | "finalReport", id: string, number: number, label: string) => {
    const hint = kickoff.required === null ? DATE_HINT.needsKickoffAnswer : DATE_HINT[key];
    return (
      <Step
        milestone={key} number={number} draft={draft} label={<label className="tl-name" htmlFor={id}>{label}</label>}
        before={<p className="hint" id={`${id}-hint`}>{hint}</p>}
        date={(
          <>
            <FieldErrorText id={id} error={error(id)} />
            <DateInput id={id} hint={hint} error={error(id)} disabled={areDatesLocked} value={draft[key]} onChange={date => change({ [key]: date })} />
          </>
        )}
      />
    );
  };

  return (
    <>
      <BackToRecord review={review} />
      <div className="view-head">
        <h2 className="view-title" tabIndex={-1}>Milestone dates</h2>
        <p>{reviewName(review)} · {review.id}</p>
      </div>
      <MessageArea />
      <form noValidate onSubmit={save}>
        <ErrorSummary errors={errors} />

        <section className="panel-bar" aria-labelledby="dates-heading">
          <h2 id="dates-heading">Review milestone actuals</h2>
          <div className="body">
            <ol className="tl">
              <Step
                milestone="kickoff" number={1} draft={draft} label={<span className="tl-name">Kick-off meeting</span>}
                before={(
                  <RadioGroup
                    id="kickoff-required" label="Required?" required className="tl-q" inline choices={YES_NO}
                    value={toYesNo(kickoff.required)} onChange={answer => changeKickoff({ required: answer === "yes" })}
                    disabled={isOnHold} error={error("kickoff-required")}
                  />
                )}
                date={(
                  <>
                    {kickoff.required === true && (
                      <>
                        <label className="sr-only" htmlFor="kickoff-date">Kick-off meeting date</label>
                        <DateInput id="kickoff-date" hint disabled={isOnHold} value={kickoff.date} onChange={date => changeKickoff({ date: date ?? "" })} />
                      </>
                    )}
                    {kickoff.required === false && <p className="tl-na">Not needed</p>}
                  </>
                )}
                after={(
                  <>
                    {kickoff.required === true && <p className="hint" id="kickoff-date-hint">Leave blank until the meeting is held.</p>}
                    {kickoff.required === false && (
                      <TextField
                        id="kickoff-reason" label="Why not needed" required maxLength={300} disabled={isOnHold}
                        value={kickoff.reason} onChange={reason => changeKickoff({ reason })} error={error("kickoff-reason")}
                      />
                    )}
                  </>
                )}
              />
              {optionalDate("reportFeedback", "report-feedback", 2, "Report feedback")}
              {optionalDate("finalReport", "final-report", 3, "Final report received")}
              <Step
                milestone="tbMbcApproval" number={4} draft={draft} label={<label className="tl-name" htmlFor="tb-mbc-approval">TB/MBC approval</label>}
                before={(
                  <>
                    <RadioGroup
                      id="submission-approach" label="Approach for submission" required="required when a date is entered" className="tl-q" inline
                      value={draft.submissionApproach} onChange={submissionApproach => change({ submissionApproach })}
                      disabled={areDatesLocked} error={error("submission-approach")}
                      choices={[
                        { value: "Omnibus", label: "Omnibus", hint: "One submission that covers more than one agency." },
                        { value: "Standalone", label: "Standalone", hint: "A submission for this agency on its own." },
                      ]}
                    />
                    <p className="hint" id="tb-mbc-approval-hint">
                      {kickoff.required === null ? DATE_HINT.needsKickoffAnswer : DATE_HINT.tbMbcApproval}
                    </p>
                  </>
                )}
                date={(
                  <>
                    <FieldErrorText id="tb-mbc-approval" error={error("tb-mbc-approval")} />
                    <DateInput
                      id="tb-mbc-approval" hint disabled={areDatesLocked} error={error("tb-mbc-approval")}
                      value={draft.tbMbcApproval} onChange={tbMbcApproval => change({ tbMbcApproval })}
                    />
                  </>
                )}
              />
            </ol>
          </div>
        </section>

        <section className="panel-bar" aria-labelledby="notes-heading">
          <h2 id="notes-heading">Review notes</h2>
          <div className="body">
            <TextAreaField
              id="review-notes" label="Review notes" maxLength={1000} rows={3} disabled={isOnHold}
              hint="Findings, risks and context for the review itself. Visible to AGU only."
              value={draft.reviewNotes} onChange={reviewNotes => change({ reviewNotes })}
            />
          </div>
        </section>

        <section className="panel-bar" aria-labelledby="hold-heading">
          <h2 id="hold-heading">Review status</h2>
          <div className="body">
            <div className="chips"><StatusChip status={reviewStatus(review)} /></div>
            <p>
              {isOnHold
                ? HOLD.active
                : review.minutes.length
                  ? HOLD.withMinutes
                  : canGoOnHold(review)
                    ? HOLD.available
                    : HOLD.unavailable}
            </p>
            {(isOnHold || canGoOnHold(review)) && (
              <div className="form-actions">
                <button type="button" className={`btn ${isOnHold ? "btn-primary" : "btn-default"}`} onClick={askToChangeHold}>
                  <Icon name={isOnHold ? "play_circle" : "pause_circle"} />{isOnHold ? HOLD.takeOff : HOLD.put}
                </button>
              </div>
            )}
          </div>
        </section>

        <div className="form-actions form-actions--end">
          <a className="btn btn-default" href={`#record/${review.id}`}>Cancel</a>
          <button type="submit" className="btn btn-primary" disabled={isOnHold}><Icon name="save" />Save changes</button>
        </div>
      </form>
    </>
  );
}

/** One column on the timeline. The number is filled in once the milestone is recorded. */
function Step({ milestone, number, draft, label, before, date, after }: {
  milestone: MilestoneKey;
  number: number;
  draft: Review;
  label: ReactNode;
  before: ReactNode;
  date: ReactNode;
  after?: ReactNode;
}) {
  return (
    <li className={isMilestoneRecorded(draft, milestone) ? "tl-step is-set" : "tl-step"}>
      <span className="tl-dot" aria-hidden="true">{number}</span>
      {label}
      <div className="tl-pre">{before}</div>
      <div className="tl-date">{date}</div>
      <div className="tl-post">{after}</div>
    </li>
  );
}
