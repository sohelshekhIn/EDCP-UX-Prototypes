// Add or edit a draft TB/MBC minute.

import { useState, type FormEvent } from "react";
import {
  DateField, ErrorSummary, errorFor, RadioGroup, SelectField, TextAreaField, TextField, toYesNo, YES_NO,
} from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { Facts, PillarAndTheme } from "../../shared/components/Labels";
import { PILLARS } from "../../shared/data/referenceLists";
import { formatDate, timestamp, todayIso } from "../../shared/rules/dates";
import { contactNames, ministryNames, reviewName } from "../../shared/rules/reviews";
import { validateMinute } from "../../shared/rules/validation";
import type { FieldError, Minute, Review } from "../../shared/types";
import { MessageArea, USER_NAME, useMockup } from "../MockupState";
import { BackToRecord } from "./BackToRecord";

const blankMinute = (review: Review): Minute => ({
  id: `N${review.minutes.length + 1}`,
  pillar: "", theme: "", otherTheme: "", wording: "",
  reportBackRequired: null, dueDate: null, approach: review.submissionApproach,
  status: "Draft", createdOn: timestamp(), releasedOn: null, followUpDate: null, onTrackId: "",
  responses: [], tbsFeedback: [], history: [], draftResponse: null,
});

export function MinuteForm({ review, minute }: { review: Review; minute?: Minute }) {
  const { saveMinute, showMessage } = useMockup();
  const [draft, setDraft] = useState<Minute>(() => minute ?? blankMinute(review));
  const [errors, setErrors] = useState<FieldError[]>([]);
  const change = (changes: Partial<Minute>) => setDraft(last => ({ ...last, ...changes }));
  const error = (field: string) => errorFor(errors, field);

  function save(event: FormEvent) {
    event.preventDefault();
    const found = validateMinute(draft, review.tbMbcApproval);
    setErrors(found);
    if (found.length) return;
    saveMinute(review.id, {
      ...draft,
      wording: draft.wording.trim(),
      dueDate: draft.reportBackRequired ? draft.dueDate : null,
      approach: draft.reportBackRequired ? draft.approach : null,
      history: [...draft.history, { date: todayIso(), text: `${minute ? "Updated" : "Drafted"} by ${USER_NAME}` }],
    });
    showMessage(
      minute ? "Minute saved." : "Draft minute added. Release it from the minutes table when ready.",
      `record/${review.id}`,
    );
  }

  return (
    <>
      <BackToRecord review={review} />
      <div className="view-head">
        <h2 className="view-title" tabIndex={-1}>{minute ? "Edit minute" : "Add minute"}</h2>
        <p>{reviewName(review)} · TB/MBC approval {formatDate(review.tbMbcApproval)}</p>
      </div>
      <MessageArea />
      <div className="rec-layout">
        <form className="rec-main" noValidate onSubmit={save}>
          <ErrorSummary errors={errors} />
          <fieldset className="group">
            <legend>Minute</legend>
            <div className="fgrid">
              <SelectField
                id="minute-pillar" label="Pillar" required hint="The area of the review this minute addresses." error={error("minute-pillar")}
                value={draft.pillar} onChange={pillar => change({ pillar, theme: "" })}
              >
                <option value="">Choose a pillar</option>
                {Object.keys(PILLARS).map(pillar => <option key={pillar}>{pillar}</option>)}
              </SelectField>
              <SelectField
                id="minute-theme" label="Theme" required hint="Themes depend on the pillar." error={error("minute-theme")}
                disabled={!draft.pillar} value={draft.theme} onChange={theme => change({ theme })}
              >
                <option value="">{draft.pillar ? "Choose a theme" : "Choose a pillar first"}</option>
                {(PILLARS[draft.pillar] ?? []).map(theme => <option key={theme}>{theme}</option>)}
                {draft.pillar && <option value="Other">Other (specify)</option>}
              </SelectField>
            </div>
            {draft.theme === "Other" && (
              <div className="reveal">
                <TextField
                  id="minute-other-theme" label="Describe the theme" required maxLength={200} error={error("minute-other-theme")}
                  value={draft.otherTheme} onChange={otherTheme => change({ otherTheme })}
                />
              </div>
            )}
            <TextAreaField
              id="minute-wording" label="TB/MBC minute wording" required maxLength={3000} rows={6} error={error("minute-wording")}
              value={draft.wording} onChange={wording => change({ wording })}
            />
          </fieldset>
          <fieldset className="group">
            <legend>Report back</legend>
            <RadioGroup
              id="report-back-required" label="Is a report back required?" required inline choices={YES_NO} error={error("report-back-required")}
              value={toYesNo(draft.reportBackRequired)} onChange={answer => change({ reportBackRequired: answer === "yes" })}
            />
            {draft.reportBackRequired && (
              <div className="reveal">
                <DateField
                  id="minute-due-date" label="Report-back deadline" error={error("minute-due-date")}
                  hint={`Optional. Leave it blank if the date is not set yet. If you enter one, it cannot be before the TB/MBC approval date, ${formatDate(review.tbMbcApproval)}.`}
                  value={draft.dueDate} onChange={dueDate => change({ dueDate })}
                />
                <RadioGroup
                  id="report-back-approach" label="Report-back approach" required error={error("report-back-approach")}
                  value={draft.approach} onChange={approach => change({ approach })}
                  choices={[
                    { value: "Omnibus", label: "Omnibus through AGU" },
                    { value: "Standalone", label: "Standalone through the ministry" },
                  ]}
                />
              </div>
            )}
          </fieldset>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary"><Icon name="save" />Save draft</button>
            <a className="btn btn-default" href={`#record/${review.id}`}>Cancel</a>
          </div>
        </form>
        <AboutThisReview review={review} otherMinutes={review.minutes.filter(item => item.id !== minute?.id)} />
      </div>
    </>
  );
}

function AboutThisReview({ review, otherMinutes }: { review: Review; otherMinutes: Minute[] }) {
  return (
    <aside className="rec-rail" aria-labelledby="about-heading">
      <h2 id="about-heading" className="sr-only">About this review</h2>
      <section className="rail-block" aria-labelledby="decision-heading">
        <h3 id="decision-heading">TB/MBC decision</h3>
        <Facts className="rail-dl" rows={[
          ["Approved", formatDate(review.tbMbcApproval) || "Not recorded"],
          ["Approach", review.submissionApproach ?? "Not recorded"],
          ["Ministry", ministryNames(review)],
        ]} />
      </section>
      <section className="rail-block" aria-labelledby="other-minutes-heading">
        <h3 id="other-minutes-heading">Minutes on this review ({otherMinutes.length})</h3>
        {otherMinutes.length ? (
          <ul className="rail-minutes">
            {otherMinutes.map(item => <li key={item.id}><PillarAndTheme minute={item} /><span className="hint">{item.status}</span></li>)}
          </ul>
        ) : <p className="hint">None yet. This is the first minute.</p>}
      </section>
      <section className="rail-block" aria-labelledby="after-save-heading">
        <h3 id="after-save-heading">After you save</h3>
        <p>
          The minute is saved as a draft. The ministry sees it only after it is released from the agency record,
          and {contactNames(review.ministryContactIds) || "the ministry contacts"} are emailed then.
        </p>
      </section>
    </aside>
  );
}
