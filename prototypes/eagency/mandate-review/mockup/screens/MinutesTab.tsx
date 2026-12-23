// The minutes table on the agency record, and releasing drafts to the ministry.

import { useEffect, useRef, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { DueDate, DueDateMissing, MinuteStatusChip, Notice, OverdueChip, PillarAndTheme } from "../../shared/components/Labels";
import { ScrollableTable } from "../../shared/components/ScrollableTable";
import { formatDate } from "../../shared/rules/dates";
import { isMinistryTurn, minuteLabel } from "../../shared/rules/minutes";
import { isMilestoneRecorded } from "../../shared/rules/reviewStatus";
import { hasQuestionnaire, reviewName } from "../../shared/rules/reviews";
import type { Minute, Review } from "../../shared/types";
import { MILESTONES } from "../../shared/wording";
import { useMockup } from "../MockupState";
import { useReleaseMinutes } from "./useReleaseMinutes";

export function MinutesTab({ review, minutes }: { review: Review; minutes: Minute[] }) {
  const { account } = useMockup();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const { release, problem } = useReleaseMinutes(review);

  const isAgu = account.role === "agu";
  const drafts = review.minutes.filter(minute => minute.status === "Draft");
  const selectedDrafts = drafts.filter(minute => selectedIds.includes(minute.id));
  const canSelect = isAgu && drafts.length > 0;
  const isWaitingForAssessment = review.minutes.some(minute => minute.status === "AGU assessment required");
  const areAllDatesRecorded = MILESTONES.every(({ key }) => isMilestoneRecorded(review, key));
  const isReleaseNext = areAllDatesRecorded && drafts.length > 0 && !isWaitingForAssessment;

  function toggle(id: string) {
    setSelectedIds(ids => (ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]));
  }

  return (
    <section aria-labelledby="minutes-heading">
      <h2 id="minutes-heading" className="sr-only">Minutes, newest first</h2>
      {problem}
      {minutes.length ? (
        <ScrollableTable label="Minutes table" caption={`Minutes for ${reviewName(review)}, newest first`}>
          <thead>
            <tr>
              {canSelect && (
                <th scope="col">
                  <SelectAll
                    count={selectedDrafts.length} total={drafts.length}
                    onChange={isChecked => setSelectedIds(isChecked ? drafts.map(minute => minute.id) : [])}
                  />
                </th>
              )}
              <th scope="col">Minute</th>
              <th scope="col">Report back</th>
              <th scope="col">Report-back due</th>
              <th scope="col">Approach</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {minutes.map(minute => (
              <tr key={minute.id}>
                {canSelect && (
                  <td>
                    {minute.status === "Draft" && (
                      <input
                        type="checkbox" className="select-minute" aria-label={`Select ${minuteLabel(minute)} for release`}
                        checked={selectedIds.includes(minute.id)} onChange={() => toggle(minute.id)}
                      />
                    )}
                  </td>
                )}
                <MinuteCells review={review} minute={minute} isAgu={isAgu} />
              </tr>
            ))}
          </tbody>
        </ScrollableTable>
      ) : (
        <p className="empty">
          {review.tbMbcApproval
            ? "No minutes yet. Add the minutes from the TB/MBC direction."
            : "Minutes can be added once the TB/MBC approval date is recorded."}
        </p>
      )}

      {isAgu && (
        <div className="below-table">
          {review.tbMbcApproval ? (
            <a className={`btn ${isWaitingForAssessment || isReleaseNext ? "btn-default" : "btn-primary"}`} href={`#minute-new/${review.id}`}>
              <Icon name="add" />Add minute
            </a>
          ) : (
            <a className="btn btn-default" href={`#dates/${review.id}`}><Icon name="gavel" />Record TB/MBC approval to add minutes</a>
          )}
          {drafts.length > 0 && (
            <button type="button" className={`btn ${isReleaseNext ? "btn-primary" : "btn-default"}`} onClick={() => release(selectedDrafts)}>
              <Icon name="outgoing_mail" />Release selected drafts
            </button>
          )}
          {hasQuestionnaire(review) && (
            <button
              type="button" className="btn btn-default" aria-expanded={showHistory} aria-controls="comprehensive-history"
              onClick={() => setShowHistory(!showHistory)}
            >
              <Icon name="travel_explore" />Comprehensive review history
            </button>
          )}
        </div>
      )}
      <div id="comprehensive-history" className="space-above" hidden={!showHistory}>
        <Notice kind="info" icon="travel_explore" title="Comprehensive review history">
          <ul>
            {review.comprehensiveReviewHistory.map(entry => <li key={entry.date + entry.text}>{formatDate(entry.date)}: {entry.text}</li>)}
            {!review.comprehensiveReviewHistory.length && <li>No activity yet.</li>}
          </ul>
        </Notice>
      </div>
      {isAgu && minutes.length > 0 && <ActionLegend />}
    </section>
  );
}

function SelectAll({ count, total, onChange }: { count: number; total: number; onChange: (isChecked: boolean) => void }) {
  const checkbox = useRef<HTMLInputElement>(null);
  useEffect(() => {
    checkbox.current!.indeterminate = count > 0 && count < total;
  }, [count, total]);
  return (
    <input
      ref={checkbox} type="checkbox" className="select-minute" aria-label="Select all drafts"
      checked={count === total} onChange={event => onChange(event.target.checked)}
    />
  );
}

const LONGEST_PREVIEW = 110;

function MinuteCells({ review, minute, isAgu }: { review: Review; minute: Minute; isAgu: boolean }) {
  const wording = minute.wording.length > LONGEST_PREVIEW ? `${minute.wording.slice(0, LONGEST_PREVIEW - 3).trim()}…` : minute.wording;
  const label = minuteLabel(minute);
  const page = `#minute/${review.id}/${minute.id}`;
  return (
    <>
      <th scope="row">
        <span className="mlines"><PillarAndTheme minute={minute} /></span>
        <span className="sub"><strong>Minute note:</strong> {wording}</span>
      </th>
      <td>{minute.reportBackRequired === null ? "Not set" : minute.reportBackRequired ? "Required" : "Not required"}</td>
      <td>{!minute.reportBackRequired ? "Not applicable" : minute.dueDate ? <DueDate date={minute.dueDate} /> : <DueDateMissing />}</td>
      <td>{minute.reportBackRequired ? minute.approach ?? "Not set" : "Not applicable"}</td>
      <td><div className="chips"><MinuteStatusChip status={minute.status} /><OverdueChip minutes={[minute]} /></div></td>
      <td>
        <div className="chips">
          {isAgu && minute.status === "AGU assessment required"
            ? <a className="btn btn-primary btn-sm" href={page}>Assess<span className="sr-only"> {label}</span></a>
            : !isAgu && isMinistryTurn(minute)
              ? <a className="btn btn-primary btn-sm" href={page}>Respond<span className="sr-only"> to {label}</span></a>
              : <a className="btn btn-default btn-sm" href={page}>View<span className="sr-only"> {label}</span></a>}
          {isAgu && minute.status === "Draft" && (
            <a className="btn btn-default btn-sm" href={`#minute-edit/${review.id}/${minute.id}`}>Edit<span className="sr-only"> {label}</span></a>
          )}
        </div>
      </td>
    </>
  );
}

function ActionLegend() {
  return (
    <>
      <h3 className="space-above">What the actions do</h3>
      <dl className="legend-list">
        <dt>View</dt><dd>Read the minute, responses, questions and history. Assess replaces it when a response is waiting.</dd>
        <dt>Edit</dt><dd>Change a draft before it is released</dd>
        <dt>Assess</dt><dd>Decide on a submitted ministry response</dd>
        <dt>Release</dt><dd>Send selected drafts to the ministry; ministry contacts are emailed</dd>
      </dl>
    </>
  );
}
