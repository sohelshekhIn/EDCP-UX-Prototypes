// Create a review, and edit the setup of an existing one. Milestone dates have their own screen.

import { useState, type FormEvent } from "react";
import { ContactPicker } from "../../shared/components/ContactPicker";
import {
  ErrorSummary, errorFor, FieldGroup, RadioGroup, RequiredNote, SelectField, TextAreaField, TextField,
} from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { Facts, Notice } from "../../shared/components/Labels";
import { AGENCIES, CYCLES, MINISTRIES } from "../../shared/data/referenceLists";
import { todayIso } from "../../shared/rules/dates";
import { reviewStatus } from "../../shared/rules/reviewStatus";
import {
  aguContactOptions, calendarYear, duplicateReviews, findAgency, hasQuestionnaire, ministryContactOptions, reviewName,
} from "../../shared/rules/reviews";
import { validateSetup } from "../../shared/rules/validation";
import type { CycleId, FieldError, Lead, Review, Stream } from "../../shared/types";
import { LEAD_LABELS, REVIEW_STATUS, STREAMS } from "../../shared/wording";
import { MessageArea, useMockup } from "../MockupState";
import { BackToRecord } from "./BackToRecord";
import { JointAgencyPicker } from "./JointAgencyPicker";

const blankReview = (cycle: CycleId): Review => ({
  id: "", agencyIds: [], type: "", otherTypeExplanation: "", jointName: "", jointPurpose: "",
  stream: "standard", streamExplanation: "", questionnaire: null, cycle, year: null, approvedDirection: "",
  ledBy: null, consultant: { name: "", contact: "" }, aguContactIds: [], ministryContactIds: [],
  kickoff: { required: null, date: "", reason: "" }, reportFeedback: null, finalReport: null, tbMbcApproval: null,
  submissionApproach: null, onHold: false, scheduleNotes: "", reviewNotes: "",
  comprehensiveReviewHistory: [], createdOn: null, minutes: [],
});

/** The next free number for the year, for example MR-2026-12. */
function nextReviewId(reviews: Review[]) {
  const prefix = `MR-${todayIso().slice(0, 4)}-`;
  const numbers = reviews.filter(review => review.id.startsWith(prefix)).map(review => Number(review.id.slice(prefix.length)));
  return prefix + String(Math.max(0, ...numbers) + 1).padStart(2, "0");
}

export function ReviewSetup({ review, copyAgenciesFrom }: { review?: Review; copyAgenciesFrom?: Review }) {
  const { reviews, memory, saveReview, showMessage, announce } = useMockup();
  const isNew = !review;
  const [draft, setDraft] = useState<Review>(() => review ?? {
    ...blankReview(memory.cycle),
    ...(copyAgenciesFrom && { agencyIds: copyAgenciesFrom.agencyIds, type: "Joint" }),
  });
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [wasYearCleared, setWasYearCleared] = useState(false);

  const change = (changes: Partial<Review>) => setDraft(last => ({ ...last, ...changes }));
  const error = (field: string) => errorFor(errors, field);

  const mainAgency = draft.agencyIds.length ? findAgency(draft.agencyIds[0]) : null;
  // Agencies ticked for a joint review stop counting if the type is changed to something else.
  const inReview = { ...draft, agencyIds: draft.type === "Joint" ? draft.agencyIds : draft.agencyIds.slice(0, 1) };
  const duplicates = duplicateReviews(reviews, inReview);

  function changeAgencies(agencyIds: number[]) {
    const options = ministryContactOptions(agencyIds).map(option => option.id);
    change({ agencyIds, ministryContactIds: draft.ministryContactIds.filter(id => options.includes(id)) });
  }

  function changeCycle(cycle: CycleId) {
    if (draft.year) {
      setWasYearCleared(true);
      announce("Mandate review year cleared. Choose the year again for this cycle.");
    }
    change({ cycle, year: null });
  }

  function save(event: FormEvent) {
    event.preventDefault();
    const found = validateSetup(inReview, reviews);
    setErrors(found);
    if (found.length) return;

    const saved: Review = {
      ...inReview,
      id: draft.id || nextReviewId(reviews),
      createdOn: isNew ? todayIso() : draft.createdOn,
      questionnaire: draft.questionnaire
        ?? (hasQuestionnaire(draft) ? { status: "Not started", completedOn: null, refreshedAt: null } : null),
    };
    saveReview(saved);
    showMessage(
      isNew ? `Review ${saved.id} saved. The ministry sees it once a minute is released.` : "Setup saved.",
      `record/${saved.id}`,
    );
  }

  const stepNumber = (step: number) => isNew && (
    <span className="stepnum"><span className="sr-only">Step </span>{step}<span className="sr-only">: </span></span>
  );

  return (
    <>
      {review && <BackToRecord review={review} />}
      <div className="view-head">
        <h2 className="view-title" tabIndex={-1}>{isNew ? "Create a review" : "Edit review setup"}</h2>
        {review && <p>{reviewName(review)} · {review.id}</p>}
      </div>
      <MessageArea />
      <form noValidate onSubmit={save}>
        <ErrorSummary errors={errors} />

        <section className="panel-bar" aria-labelledby="agency-heading">
          <h2 id="agency-heading">{stepNumber(1)}Agency and type of review</h2>
          <div className="body">
            <div className="fgrid">
              <div>
                <SelectField
                  id="agency" label="Agency" required error={error("agency")}
                  value={String(mainAgency?.id ?? "")} onChange={id => changeAgencies(id ? [Number(id)] : [])}
                >
                  <option value="">Choose an agency</option>
                  {Object.entries(MINISTRIES).map(([ministryId, name]) => (
                    <optgroup key={ministryId} label={name}>
                      {AGENCIES.filter(agency => agency.ministryId === ministryId).map(agency => (
                        <option key={agency.id} value={agency.id}>{agency.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </SelectField>
                {mainAgency && (
                  <div className="readonly-facts">
                    <Facts rows={[["Oversight ministry", MINISTRIES[mainAgency.ministryId]], ["Agency type", mainAgency.type]]} />
                    <p className="hint">From the agency profile. Change them there.</p>
                  </div>
                )}
              </div>
              <RadioGroup
                id="review-type" label="Type of review" required error={error("review-type")}
                value={draft.type || null} onChange={type => change({ type })}
                choices={[
                  { value: "Individual", label: "Individual", hint: "One agency reviewed on its own" },
                  { value: "Joint", label: "Joint", hint: "Two or more related agencies in one coordinated review" },
                  { value: "Other", label: "Other", hint: "Explain how this review is organized" },
                ]}
              />
              <div>
                <RadioGroup
                  id="stream" label="Review stream" className="inner stream-choices"
                  value={draft.stream} onChange={stream => change({ stream })}
                  choices={(Object.keys(STREAMS) as Stream[]).map(value => ({ value, ...STREAMS[value] }))}
                />
                {draft.stream === "other" && (
                  <div className="reveal">
                    <TextAreaField
                      id="stream-explanation" label="Explain this other stream" required maxLength={500} rows={3}
                      value={draft.streamExplanation} onChange={streamExplanation => change({ streamExplanation })} error={error("stream-explanation")}
                    />
                  </div>
                )}
              </div>
            </div>
            {draft.type === "Joint" && (
              <div className="reveal">
                <JointAgencyPicker agencyIds={draft.agencyIds} onChange={changeAgencies} error={error("joint-search")} />
                <TextField
                  id="joint-name" label="Joint review name" required maxLength={200}
                  value={draft.jointName} onChange={jointName => change({ jointName })} error={error("joint-name")}
                />
                <TextAreaField
                  id="joint-purpose" label="Purpose of the joint review" required maxLength={500} rows={3}
                  value={draft.jointPurpose} onChange={jointPurpose => change({ jointPurpose })} error={error("joint-purpose")}
                />
              </div>
            )}
            {draft.type === "Other" && (
              <div className="reveal">
                <TextAreaField
                  id="other-type" label="How this review is organized" required maxLength={500} rows={3}
                  value={draft.otherTypeExplanation} onChange={otherTypeExplanation => change({ otherTypeExplanation })} error={error("other-type")}
                />
              </div>
            )}
          </div>
        </section>

        <section className="panel-bar" aria-labelledby="schedule-heading">
          <h2 id="schedule-heading">{stepNumber(2)}Schedule</h2>
          <div className="body fgrid">
            <SelectField id="cycle" label="Mandate review cycle" required value={draft.cycle} onChange={cycle => changeCycle(cycle as CycleId)}>
              {Object.entries(CYCLES).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
            </SelectField>
            <div className="span-2">
              <RadioGroup
                id="review-year" label="Mandate review year" required inline error={error("review-year")}
                hint={wasYearCleared && !draft.year ? "Choose the year again. Changing the cycle cleared the previous year." : undefined}
                value={draft.year ? String(draft.year) : null} onChange={year => change({ year: Number(year) })}
                choices={["1", "2", "3", "4", "5", "6"].map(year => ({
                  value: year, label: `Year ${year}`, hint: String(calendarYear(draft.cycle, Number(year))),
                }))}
              />
            </div>
            {duplicates.length > 0 && (
              <div className="span-all">
                <Notice kind="warn" icon="info" title={`This agency already has a review in the ${CYCLES[draft.cycle].label} cycle`}>
                  <ul>
                    {duplicates.map(other => (
                      <li key={other.id}>
                        {other.id}: {reviewName(other)}, Year {other.year} ({calendarYear(other.cycle, other.year)}), {REVIEW_STATUS[reviewStatus(other)].label}
                      </li>
                    ))}
                  </ul>
                  <p>A further review in the same cycle needs an approved business direction. Each review keeps its own record.</p>
                </Notice>
                <TextField
                  id="approved-direction" label="Approved business direction" required maxLength={300}
                  hint="For example, the TB/MBC decision or deputy approval reference and date."
                  value={draft.approvedDirection} onChange={approvedDirection => change({ approvedDirection })} error={error("approved-direction")}
                />
              </div>
            )}
            <div className="span-all">
              <TextAreaField
                id="schedule-notes" label="Schedule notes" maxLength={1000} rows={2}
                hint="Changes to timing, such as a moved report date. Visible to AGU only."
                value={draft.scheduleNotes} onChange={scheduleNotes => change({ scheduleNotes })}
              />
            </div>
          </div>
        </section>

        <section className="panel-bar" aria-labelledby="team-heading">
          <h2 id="team-heading">{stepNumber(3)}Review team</h2>
          <div className="body team-split">
            <div className="team-part">
              <h3>Who leads the review<RequiredNote required="choose one" /></h3>
              <p className="hint">For reference only. Does not decide who gets access.</p>
              <RadioGroup
                id="led-by" label="Who leads the review" required="choose one" hideLabel error={error("led-by")}
                value={draft.ledBy} onChange={ledBy => change({ ledBy })}
                choices={(Object.keys(LEAD_LABELS) as Lead[]).map(value => ({
                  value,
                  label: LEAD_LABELS[value],
                  reveal: value === "consultant" && (
                    <>
                      <TextField
                        id="consultant-name" label="Consulting firm / other" required maxLength={500} error={error("consultant-name")}
                        value={draft.consultant.name} onChange={name => change({ consultant: { ...draft.consultant, name } })}
                      />
                      <TextField
                        id="consultant-contact" label="Their contact information" maxLength={200}
                        value={draft.consultant.contact} onChange={contact => change({ consultant: { ...draft.consultant, contact } })}
                      />
                    </>
                  ),
                }))}
              />
            </div>
            <div className="team-part">
              <h3>Portal contacts</h3>
              <p className="hint">These people get the emails and access, whoever leads the review.</p>
              <FieldGroup id="agu-contact-group" label="AGU contacts" required="at least one" error={error("agu-contact")}>
                <ContactPicker
                  inputId="agu-contact" options={aguContactOptions()} announce={announce}
                  selectedIds={draft.aguContactIds} onChange={aguContactIds => change({ aguContactIds })}
                  emptyText="No AGU contact yet. At least one is required."
                />
              </FieldGroup>
              <FieldGroup id="ministry-contact-group" label="Ministry contacts" hint="At least one is needed before a minute is released.">
                {mainAgency ? (
                  <ContactPicker
                    inputId="ministry-contact" options={ministryContactOptions(inReview.agencyIds)} announce={announce}
                    selectedIds={draft.ministryContactIds} onChange={ministryContactIds => change({ ministryContactIds })}
                    emptyText="None assigned."
                  />
                ) : <p className="hint">Choose an agency to see its ministry's contacts.</p>}
              </FieldGroup>
            </div>
          </div>
        </section>

        {isNew && (
          <div className="next-steps">
            <h2>After you save</h2>
            <ol>
              <li>The agency record opens. The ministry does not see it yet.</li>
              <li>
                Record the kick-off answer with <strong>Milestone dates</strong>. Report feedback and the final report are optional.
                Any dates you enter must stay in order, then TB/MBC approval.
              </li>
              <li>Minutes can be added once TB/MBC approval is recorded. The ministry sees the review once a minute is released.</li>
            </ol>
          </div>
        )}

        <div className="form-actions form-actions--end">
          <a className="btn btn-default" href={review ? `#record/${review.id}` : "#dashboard"}>Cancel</a>
          <button type="submit" className="btn btn-primary"><Icon name="save" />{isNew ? "Save review" : "Save changes"}</button>
        </div>
      </form>
    </>
  );
}
