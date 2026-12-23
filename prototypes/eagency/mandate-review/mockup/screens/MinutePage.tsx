// One minute: its wording, the ministry's responses, TBS Feedback and history.
// What sits in the left column depends on the role and on whose turn it is.

import { Icon } from "../../shared/components/Icon";
import { DueDateMissing, Facts, MinuteStatusChip, OverdueChip, PillarAndTheme } from "../../shared/components/Labels";
import { describeDueDate, formatDate } from "../../shared/rules/dates";
import { isMinistryTurn, minuteLabel } from "../../shared/rules/minutes";
import { ministryNames, reviewName } from "../../shared/rules/reviews";
import type { MinistryResponse, Minute, Review } from "../../shared/types";
import { MessageArea, useMockup } from "../MockupState";
import { AssessmentForm } from "./AssessmentForm";
import { BackToRecord } from "./BackToRecord";
import { ResponseForm } from "./ResponseForm";
import { TbsFeedbackThread } from "./TbsFeedbackThread";
import { useReleaseMinutes } from "./useReleaseMinutes";

export function MinutePage({ review, minute }: { review: Review; minute: Minute }) {
  const facts: [string, React.ReactNode][] = [["Report back", minute.reportBackRequired ? "Required" : "Not required"]];
  if (minute.reportBackRequired) {
    const due = minute.dueDate && (
      <>{formatDate(minute.dueDate)}{minute.status !== "Addressed" && <span className="hint"> ({describeDueDate(minute.dueDate).text})</span>}</>
    );
    facts.push(
      ["Report-back due", due || <DueDateMissing />],
      ["Approach", minute.approach === "Omnibus" ? "Omnibus through AGU" : "Standalone through the ministry"],
    );
  }
  if (minute.releasedOn) facts.push(["Released", formatDate(minute.releasedOn)]);
  if (minute.followUpDate && minute.status === "Minute In Progress") facts.push(["Next follow-up", formatDate(minute.followUpDate)]);
  if (minute.onTrackId) facts.push(["OnTrack ID", minute.onTrackId]);

  return (
    <>
      <BackToRecord review={review} />
      <div className="view-head">
        <h2 className="view-title" tabIndex={-1}>Minute {minute.id.slice(1)}<span className="sr-only">: {minuteLabel(minute)}</span></h2>
        <p>{reviewName(review)} · {ministryNames(review)}</p>
      </div>
      <MessageArea />
      <div className="chips stack-gap"><MinuteStatusChip status={minute.status} /><OverdueChip minutes={[minute]} /></div>
      <section className="panel-mr" aria-labelledby="minute-heading">
        <h2 id="minute-heading">TB/MBC minute</h2>
        <p className="mlines"><PillarAndTheme minute={minute} /></p>
        <p className="minute-text"><strong>Minute note:</strong> {minute.wording}</p>
        <Facts rows={facts} />
      </section>
      <div className="two-col">
        <div>
          <CurrentStep review={review} minute={minute} />
          <EarlierResponses responses={minute.responses.slice(0, -1)} />
        </div>
        <div>
          <section className="panel-mr" aria-labelledby="feedback-heading">
            <h2 id="feedback-heading">TBS Feedback</h2>
            <TbsFeedbackThread review={review} minute={minute} />
          </section>
          <section className="panel-mr" aria-labelledby="history-heading">
            <h2 id="history-heading">History</h2>
            <ol className="timeline">
              {minute.history.toReversed().map((entry, index) => (
                <li key={minute.history.length - index}><time dateTime={entry.date}>{formatDate(entry.date)}</time><span>{entry.text}</span></li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}

function CurrentStep({ review, minute }: { review: Review; minute: Minute }) {
  const { account } = useMockup();
  const isAgu = account.role === "agu";
  const latest = minute.responses.at(-1);

  if (isAgu && minute.status === "Draft") return <DraftPanel review={review} minute={minute} />;
  if (isAgu && minute.status === "AGU assessment required") {
    return <>{latest && <ResponsePanel title="Submitted response" response={latest} />}<AssessmentForm review={review} minute={minute} /></>;
  }
  if (!isAgu && isMinistryTurn(minute)) {
    return <>{latest && <ResponsePanel title="Last response sent" response={latest} />}<ResponseForm review={review} minute={minute} /></>;
  }
  if (latest) return <ResponsePanel title="Latest response" response={latest} />;
  return (
    <section className="panel-mr">
      <h2>Response</h2>
      <p>
        {minute.status === "Addressed" && !minute.reportBackRequired
          ? "No report back was required."
          : "The ministry has not submitted a response yet."}
      </p>
    </section>
  );
}

function DraftPanel({ review, minute }: { review: Review; minute: Minute }) {
  const { release, problem } = useReleaseMinutes(review);
  return (
    <section className="panel-mr" aria-labelledby="draft-heading">
      <h2 id="draft-heading">Draft</h2>
      <p>This minute is not visible to the ministry.</p>
      {problem}
      <div className="form-actions">
        <a className="btn btn-default" href={`#minute-edit/${review.id}/${minute.id}`}><Icon name="edit" />Edit minute</a>
        <button type="button" className="btn btn-primary" onClick={() => release([minute])}><Icon name="outgoing_mail" />Release to the ministry</button>
      </div>
    </section>
  );
}

function ResponsePanel({ title, response }: { title: string; response: MinistryResponse }) {
  return (
    <section className="panel-mr" aria-labelledby="response-heading">
      <h2 id="response-heading">{title}</h2>
      <ResponseDetails response={response} />
    </section>
  );
}

function ResponseDetails({ response }: { response: MinistryResponse }) {
  const { assessment } = response;
  return (
    <>
      <p className="hint"><strong>Ministry</strong> · {response.submittedBy}, {formatDate(response.submittedOn)}</p>
      <Facts className="response-block" rows={response.type === "updates"
        ? [
          ["Actions taken to address the TB/MBC minute", response.actions],
          ["Outcome of actions", response.outcome],
          ["Next steps", response.nextSteps],
        ]
        : [["No new updates", response.explanation]]} />
      {assessment && (
        <div className="assessment">
          <p className="who"><strong>AGU assessment</strong> · {assessment.assessedBy}, {formatDate(assessment.assessedOn)}</p>
          <p><strong>{assessment.outcome}</strong>{assessment.note && `. ${assessment.note}`}</p>
        </div>
      )}
    </>
  );
}

function EarlierResponses({ responses }: { responses: MinistryResponse[] }) {
  if (!responses.length) return null;
  return (
    <section className="panel-mr" aria-labelledby="earlier-heading">
      <h2 id="earlier-heading">Earlier responses ({responses.length})</h2>
      {responses.map((response, index) => (
        <details key={index} className="resp-old">
          <summary>
            Response {index + 1} · {response.submittedBy}, {formatDate(response.submittedOn)}
            {response.assessment && ` · ${response.assessment.outcome}`}
          </summary>
          <ResponseDetails response={response} />
        </details>
      )).toReversed()}
    </section>
  );
}
