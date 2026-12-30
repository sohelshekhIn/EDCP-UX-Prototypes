// AGB's decision on a submitted response.

import { useState, type FormEvent } from "react";
import { DateField, ErrorSummary, errorFor, RadioGroup, TextAreaField } from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import type { EmailKind } from "../../shared/email/emailContent";
import { formatDate, todayIso } from "../../shared/rules/dates";
import { statusAfter } from "../../shared/rules/minutes";
import { contactNames } from "../../shared/rules/reviews";
import { validateAssessment, type AssessmentChoice } from "../../shared/rules/validation";
import type { FieldError, Minute, Review } from "../../shared/types";
import { USER_NAME, useMockup } from "../MockupState";

const OUTCOMES: Record<Exclude<AssessmentChoice, "">, { label: string; hint: string; email: EmailKind }> = {
  assessInProgress: {
    label: "Minute In Progress", hint: "The minute stays open. A follow-up date is optional.", email: "minute-update-sufficient",
  },
  assessInsufficient: {
    label: "Insufficient Update", hint: "Send update back to ministry for further detail.", email: "minute-returned",
  },
  assessAddressed: { label: "Minute addressed", hint: "Closes the minute.", email: "minute-closed" },
};

export function AssessmentForm({ review, minute }: { review: Review; minute: Minute }) {
  const { saveMinute, showMessageAndEmail, confirm } = useMockup();
  const [choice, setChoice] = useState<AssessmentChoice>("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const recipients = contactNames(review.ministryContactIds);

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateAssessment(choice, followUpDate, feedback);
    setErrors(found);
    if (found.length || !choice) return;
    const { label, email } = OUTCOMES[choice];
    confirm({
      title: `${label}?`,
      body: <p>{recipients} will be emailed the result.</p>,
      confirmLabel: "Submit assessment",
      onConfirm: () => {
        const assessed = applyAssessment(minute, choice, followUpDate, feedback.trim());
        saveMinute(review.id, assessed);
        showMessageAndEmail(`Assessment saved: ${label.toLowerCase()}.`, email, {
          review,
          minutes: [assessed],
          followUpDate: choice === "assessInProgress" ? followUpDate : "",
          tbsFeedback: choice === "assessInsufficient" ? feedback.trim() : "",
        });
      },
    });
  }

  return (
    <section className="panel-mr" aria-labelledby="assess-heading">
      <h2 id="assess-heading">Assess this response</h2>
      <form noValidate onSubmit={submit}>
        <ErrorSummary errors={errors} />
        <RadioGroup
          id="assessment" label="Assessment" required error={errorFor(errors, "assessment")} value={choice || null} onChange={setChoice}
          choices={[
            {
              value: "assessInProgress",
              ...OUTCOMES.assessInProgress,
              reveal: (
                <DateField
                  id="follow-up-date" label="Next follow-up date" error={errorFor(errors, "follow-up-date")}
                  hint="Optional. If you enter one, it becomes the report-back due date."
                  value={followUpDate} onChange={date => setFollowUpDate(date ?? "")}
                />
              ),
            },
            {
              value: "assessInsufficient",
              ...OUTCOMES.assessInsufficient,
              reveal: (
                <TextAreaField
                  id="tbs-feedback" label="TBS Feedback for the ministry" required maxLength={500} rows={3}
                  error={errorFor(errors, "tbs-feedback")} value={feedback} onChange={setFeedback}
                />
              ),
            },
            { value: "assessAddressed", ...OUTCOMES.assessAddressed },
          ]}
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary"><Icon name="fact_check" />Submit assessment</button>
        </div>
        <p className="hint">{recipients} will be emailed the result.</p>
      </form>
    </section>
  );
}

/** Returns the minute as it looks after the assessment. */
function applyAssessment(minute: Minute, choice: Exclude<AssessmentChoice, "">, followUpDate: string, feedback: string): Minute {
  const today = todayIso();
  const assessed: Minute = { ...minute, status: statusAfter(minute, choice) };
  let note = "";
  let history = `Assessed by ${USER_NAME}: minute addressed`;

  if (choice === "assessInProgress") {
    history = `Assessed by ${USER_NAME}: Minute In Progress`;
    if (followUpDate) {
      note = `Follow up by ${formatDate(followUpDate)}`;
      history += `, follow up by ${formatDate(followUpDate)}`;
      assessed.followUpDate = followUpDate;
      assessed.dueDate = followUpDate;
    }
  }
  if (choice === "assessInsufficient") {
    note = feedback;
    history = `Insufficient update sent to the ministry by ${USER_NAME} with TBS Feedback`;
    assessed.tbsFeedback = [
      ...minute.tbsFeedback,
      { question: feedback, askedBy: USER_NAME, askedOn: today, answer: "", answeredBy: "", answeredOn: "" },
    ];
  }

  const assessment = { outcome: OUTCOMES[choice].label, assessedBy: USER_NAME, assessedOn: today, note };
  assessed.responses = minute.responses.map((response, index, all) => (index === all.length - 1 ? { ...response, assessment } : response));
  assessed.history = [...minute.history, { date: today, text: history }];
  return assessed;
}
