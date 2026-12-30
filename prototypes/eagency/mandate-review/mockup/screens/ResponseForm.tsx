// The ministry's response to a minute.

import { useState, type FormEvent } from "react";
import { ErrorSummary, errorFor, RadioGroup, TextAreaField, TextField } from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { Notice } from "../../shared/components/Labels";
import { todayIso } from "../../shared/rules/dates";
import { isUnanswered, statusAfter } from "../../shared/rules/minutes";
import { contactNames } from "../../shared/rules/reviews";
import { validateResponse } from "../../shared/rules/validation";
import type { FieldError, MinistryResponse, Minute, ResponseDraft, Review } from "../../shared/types";
import { USER_NAME, useMockup } from "../MockupState";

const BLANK_RESPONSE: ResponseDraft = { type: "", actions: "", outcome: "", nextSteps: "", explanation: "" };

const HEADINGS: Partial<Record<Minute["status"], string>> = {
  "Insufficient Update": "Update your response",
  "Minute In Progress": "Follow-up update",
};

export function ResponseForm({ review, minute }: { review: Review; minute: Minute }) {
  const { saveMinute, showMessageAndEmail, announce, confirm } = useMockup();
  const [draft, setDraft] = useState<ResponseDraft>(minute.draftResponse ?? BLANK_RESPONSE);
  const [onTrackId, setOnTrackId] = useState(minute.onTrackId);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const change = (changes: Partial<ResponseDraft>) => setDraft(last => ({ ...last, ...changes }));
  const openFeedback = minute.tbsFeedback.filter(isUnanswered).length;
  const recipients = contactNames(review.agbContactIds);

  function saveDraft() {
    saveMinute(review.id, { ...minute, draftResponse: draft, onTrackId: onTrackId.trim() });
    announce("Draft saved. It has not been sent to AGB.");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateResponse(draft, minute);
    setErrors(found);
    if (found.length) return;
    confirm({
      title: "Submit your response to AGB?",
      body: <p>{recipients} will be emailed. You cannot change the response after it is submitted.</p>,
      confirmLabel: "Submit to AGB",
      onConfirm: () => {
        const today = todayIso();
        const response: MinistryResponse = {
          submittedBy: USER_NAME,
          submittedOn: today,
          ...(draft.type === "updates"
            ? { type: "updates", actions: draft.actions.trim(), outcome: draft.outcome.trim(), nextSteps: draft.nextSteps.trim() }
            : { type: "none", explanation: draft.explanation.trim() }),
        };
        const submitted: Minute = {
          ...minute,
          status: statusAfter(minute, "submitResponse"),
          onTrackId: onTrackId.trim(),
          draftResponse: null,
          responses: [...minute.responses, response],
          history: [...minute.history, { date: today, text: `Response submitted by ${USER_NAME}` }],
        };
        saveMinute(review.id, submitted);
        showMessageAndEmail("Response submitted to AGB.", "response-submitted", { review, minutes: [submitted], submittedBy: USER_NAME });
      },
    });
  }

  const textArea = (field: "actions" | "outcome" | "nextSteps" | "explanation", id: string, label: string, maxLength = 1000) => (
    <TextAreaField
      id={id} label={label} required maxLength={maxLength} rows={3}
      value={draft[field]} onChange={value => change({ [field]: value })} error={errorFor(errors, id)}
    />
  );

  return (
    <section className="panel-mr" aria-labelledby="respond-heading">
      <h2 id="respond-heading">{HEADINGS[minute.status] ?? "Your response"}</h2>
      {minute.status === "Insufficient Update" && openFeedback > 0 && (
        <Notice kind="warn" icon="help" title="AGB sent this minute back with TBS Feedback">
          <p>Answer {openFeedback === 1 ? "it" : "them"} under TBS Feedback before you submit.</p>
        </Notice>
      )}
      <form noValidate onSubmit={submit}>
        <ErrorSummary errors={errors} />
        <RadioGroup
          id="response-type" label="What are you reporting?" required error={errorFor(errors, "response-type")}
          value={draft.type || null} onChange={type => change({ type })}
          choices={[
            { value: "updates", label: "I have updates to report" },
            { value: "none", label: "I have no new updates" },
          ]}
        />
        {draft.type === "updates" && (
          <>
            {textArea("actions", "response-actions", "Actions taken to address the TB/MBC minute")}
            {textArea("outcome", "response-outcome", "Outcome of actions")}
            {textArea("nextSteps", "response-next-steps", "Next steps")}
          </>
        )}
        {draft.type === "none" && textArea("explanation", "response-explanation", "Why there are no new updates", 500)}
        {minute.approach === "Standalone" && (
          <TextField
            id="ontrack-id" label="OnTrack ID" hint="For standalone submissions to TB/MBC." maxLength={50} width="14rem"
            value={onTrackId} onChange={setOnTrackId}
          />
        )}
        <div className="form-actions">
          <button type="button" className="btn btn-default" onClick={saveDraft}><Icon name="save" />Save draft</button>
          <button type="submit" className="btn btn-primary"><Icon name="send" />Submit to AGB</button>
        </div>
        <p className="hint">Submitting emails {recipients}.</p>
      </form>
    </section>
  );
}
