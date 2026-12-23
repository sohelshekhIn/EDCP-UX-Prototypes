// AGU's TBS Feedback and the ministry's answers.

import { useState, type FormEvent } from "react";
import { ErrorSummary, errorFor, TextAreaField } from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { formatDate, todayIso } from "../../shared/rules/dates";
import { feedbackAnswerId } from "../../shared/rules/validation";
import type { FieldError, Minute, Review } from "../../shared/types";
import { USER_NAME, useMockup } from "../MockupState";

export function TbsFeedbackThread({ review, minute }: { review: Review; minute: Minute }) {
  const { account } = useMockup();
  const canAnswer = account.role === "ministry" && minute.status === "Insufficient Update";
  if (!minute.tbsFeedback.length) return <p className="empty">No TBS Feedback on this minute.</p>;
  return (
    <ol className="thread">
      {minute.tbsFeedback.map((feedback, index) => (
        <li key={index}>
          <p className="who"><strong>AGU</strong> · {feedback.askedBy}, {formatDate(feedback.askedOn)}</p>
          <p>{feedback.question}</p>
          {feedback.answer ? (
            <div className="answer">
              <p className="who"><strong>Ministry</strong> · {feedback.answeredBy}, {formatDate(feedback.answeredOn)}</p>
              <p>{feedback.answer}</p>
            </div>
          ) : canAnswer
            ? <AnswerForm review={review} minute={minute} index={index} />
            : <p className="answer hint">Waiting for the ministry's answer.</p>}
        </li>
      ))}
    </ol>
  );
}

/** Posting an answer does not change the status and does not send an email. Submitting the response does. */
function AnswerForm({ review, minute, index }: { review: Review; minute: Minute; index: number }) {
  const { saveMinute, showMessage } = useMockup();
  const [answer, setAnswer] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const id = feedbackAnswerId(index);

  function post(event: FormEvent) {
    event.preventDefault();
    const text = answer.trim();
    setErrors(text ? [] : [{ field: id, message: "Enter your answer" }]);
    if (!text) return;
    const today = todayIso();
    saveMinute(review.id, {
      ...minute,
      tbsFeedback: minute.tbsFeedback.with(index, { ...minute.tbsFeedback[index], answer: text, answeredBy: USER_NAME, answeredOn: today }),
      history: [...minute.history, { date: today, text: `Question answered by ${USER_NAME}` }],
    });
    showMessage("Answer posted.");
  }

  return (
    <form className="answer" noValidate onSubmit={post}>
      <ErrorSummary errors={errors} title="Your answer is empty" />
      <TextAreaField id={id} label="Your answer" required maxLength={1000} rows={3} value={answer} onChange={setAnswer} error={errorFor(errors, id)} />
      <button type="submit" className="btn btn-default btn-sm"><Icon name="reply" />Post answer</button>
    </form>
  );
}
