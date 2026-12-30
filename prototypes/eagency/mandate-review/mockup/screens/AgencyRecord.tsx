// The record of one review: timeline, tabs for minutes and setup, and the "at a glance" panel.

import { type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "../../shared/components/Icon";
import { AgencyName, Facts, Notice, OverdueChip, OwnerBadge, StatusChip, StreamTag } from "../../shared/components/Labels";
import { ReviewTimeline } from "../../shared/components/ReviewTimeline";
import { CYCLES } from "../../shared/data/referenceLists";
import { formatDate, plural } from "../../shared/rules/dates";
import { isReleased } from "../../shared/rules/minutes";
import { nextAction } from "../../shared/rules/nextAction";
import { isMilestoneRecorded, reviewStatus, timelineSteps } from "../../shared/rules/reviewStatus";
import { calendarYear, contactNames, findAgency, hasQuestionnaire, ministryNames, reviewName } from "../../shared/rules/reviews";
import type { Review } from "../../shared/types";
import { LEAD_LABELS, MILESTONES, NEXT_ACTION, STREAMS } from "../../shared/wording";
import { MessageArea, useMockup } from "../MockupState";
import { MinutesTab } from "./MinutesTab";

export function AgencyRecord({ review }: { review: Review }) {
  const { account } = useMockup();
  const isAgu = account.role === "agu";
  const status = reviewStatus(review);
  const minutes = review.minutes
    .filter(minute => isAgu || isReleased(minute))
    .toSorted((a, b) => b.createdOn.localeCompare(a.createdOn));
  // A ministry sees how the minutes are going, but not AGU's dates.
  const steps = timelineSteps(review).map(step => (isAgu || step.label === "Minutes" ? step : { ...step, detail: "" }));

  const tabs: Tab[] = [
    { id: "minutes", label: `Minutes (${minutes.length})`, content: <MinutesTab review={review} minutes={minutes} /> },
    { id: "setup", label: "Setup and team", content: <SetupTab review={review} /> },
  ];
  if (hasQuestionnaire(review)) {
    tabs.push({
      id: "stream",
      label: review.stream === "spending" ? "Spending review" : "Enhanced review",
      content: <QuestionnaireTab review={review} />,
    });
  }

  return (
    <>
      <a className="back" href="#dashboard"><Icon name="chevron_left" />Back to {isAgu ? "dashboard" : "my reviews"}</a>
      <div className="view-head">
        <h2 className="view-title" tabIndex={-1}>{reviewName(review)}</h2>
        {review.type === "Joint"
          ? <ul className="plain agencies">{review.agencyIds.map(id => <li key={id}><AgencyName agencyId={id} /></li>)}</ul>
          : <span className="atype">{findAgency(review.agencyIds[0]).type}</span>}
        <p>
          {ministryNames(review)} · {review.id} · Year {review.year} ({calendarYear(review.cycle, review.year)}) · {CYCLES[review.cycle].label} cycle
        </p>
      </div>
      <MessageArea />
      <div className="chips">
        {(isAgu || status !== "onHold") && <StatusChip status={status} />}
        <OverdueChip minutes={review.minutes} />
        <span className="tag">{review.type} review</span>
        <StreamTag stream={review.stream} />
      </div>
      {isAgu && status === "onHold" && (
        <div className="space-above">
          <Notice kind="info" icon="pause_circle" title={NEXT_ACTION.onHold}><p>Open Milestone dates to take it off hold.</p></Notice>
        </div>
      )}
      <div className="rec-layout">
        <div className="rec-main">
          <section className="panel-bar" aria-labelledby="timeline-heading">
            <h2 id="timeline-heading">Review timeline</h2>
            <div className="body">
              <ReviewTimeline steps={steps} />
              {isAgu && (
                <div className="note-block">
                  <h3>Review notes</h3>
                  <p>{review.reviewNotes || <span className="hint">None. Add them in Milestone dates.</span>}</p>
                </div>
              )}
            </div>
          </section>
          <RecordTabs reviewId={review.id} tabs={tabs} />
        </div>
        <AtAGlance review={review} />
      </div>
    </>
  );
}

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

function RecordTabs({ reviewId, tabs }: { reviewId: string; tabs: Tab[] }) {
  const { memory, remember } = useMockup();
  const remembered = memory.recordTab.reviewId === reviewId ? memory.recordTab.tab : "minutes";
  const openTab = tabs.find(tab => tab.id === remembered) ?? tabs[0];
  const open = (tab: Tab) => remember({ recordTab: { reviewId, tab: tab.id } });

  function moveWithKeys(event: KeyboardEvent) {
    const position = tabs.indexOf(openTab);
    const target = { ArrowRight: position + 1, ArrowLeft: position - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const tab = tabs[(target + tabs.length) % tabs.length];
    open(tab);
    document.getElementById(`tab-${tab.id}`)?.focus();
  }

  return (
    <>
      <div className="subtabs" role="tablist" aria-label="Review record">
        {tabs.map(tab => (
          <button
            key={tab.id} type="button" role="tab" id={`tab-${tab.id}`} aria-controls={`panel-${tab.id}`}
            aria-selected={tab === openTab} tabIndex={tab === openTab ? 0 : -1} onClick={() => open(tab)} onKeyDown={moveWithKeys}
          >{tab.label}</button>
        ))}
      </div>
      {tabs.map(tab => (
        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} tabIndex={0} hidden={tab !== openTab}>
          {tab.content}
        </div>
      ))}
    </>
  );
}

function SetupTab({ review }: { review: Review }) {
  const { account } = useMockup();
  const { kickoff } = review;
  const setupRows: [string, ReactNode][] = [["Oversight ministry", ministryNames(review)]];
  if (review.type === "Joint") {
    setupRows.push(
      ["Agencies", review.agencyIds.map(id => <AgencyName key={id} agencyId={id} />)],
      ["Purpose", review.jointPurpose],
    );
  }
  if (review.type === "Other") setupRows.push(["How it is organized", review.otherTypeExplanation]);
  setupRows.push(
    ["Review type", review.type],
    ["Review stream", STREAMS[review.stream].label + (review.streamExplanation ? `: ${review.streamExplanation}` : "")],
    ["Cycle and year", `${CYCLES[review.cycle].label}, Year ${review.year} (${calendarYear(review.cycle, review.year)})`],
  );
  if (review.createdOn) setupRows.push(["Created", formatDate(review.createdOn)]);

  const kickoffText =
    kickoff.required === null ? "Not recorded"
    : !kickoff.required ? `Not required: ${kickoff.reason}`
    : formatDate(kickoff.date) || "Yes, date to be set";

  return (
    <div className="fgrid">
      <section className="panel-bar" aria-labelledby="setup-heading">
        <h2 id="setup-heading">Review setup</h2>
        <div className="body"><Facts rows={setupRows} /></div>
      </section>
      {account.role === "agu" && (
        <section className="panel-bar" aria-labelledby="record-dates-heading">
          <h2 id="record-dates-heading">Milestone dates</h2>
          <div className="body">
            <Facts rows={[
              ["Kick-off meeting", kickoffText],
              ["Report feedback", formatDate(review.reportFeedback) || "Not recorded"],
              ["Final report received", formatDate(review.finalReport) || "Not recorded"],
              ["TB/MBC approval", formatDate(review.tbMbcApproval) || "Not recorded"],
              ["Submission approach", review.submissionApproach ?? "Not recorded"],
            ]} />
          </div>
        </section>
      )}
    </div>
  );
}

function QuestionnaireTab({ review }: { review: Review }) {
  const { announce } = useMockup();
  const { status, completedOn, refreshedAt } = review.questionnaire!;
  const rows: [string, ReactNode][] = [["Questionnaire", status]];
  if (status === "Completed") rows.push(["Completed", formatDate(completedOn)]);
  rows.push(["Last refreshed", refreshedAt ? `${formatDate(refreshedAt)} at ${refreshedAt.slice(11)}` : "Not yet loaded"]);
  return (
    <section className="panel-bar" aria-labelledby="questionnaire-heading">
      <h2 id="questionnaire-heading">{review.stream === "spending" ? "Spending review" : "Enhanced mandate review"}</h2>
      <div className="body">
        <Facts rows={rows} />
        {status !== "Not started" && (
          <p className="space-above">
            <button type="button" className="link" onClick={() => announce("The Comprehensive Review module would open here.")}>
              Open questionnaire responses
            </button>{" "}
            <span className="hint">Opens the Comprehensive Review module.</span>
          </p>
        )}
      </div>
    </section>
  );
}

/** The panel on the right: next action, lead, contacts and schedule. */
function AtAGlance({ review }: { review: Review }) {
  const { account } = useMockup();
  const isAgu = account.role === "agu";
  const action = nextAction(review, account.role);
  return (
    <aside className="rec-rail" aria-labelledby="glance-heading">
      <h2 id="glance-heading" className="sr-only">Review at a glance</h2>
      <section className="rail-block" aria-labelledby="next-action-heading">
        <h3 id="next-action-heading">Next action</h3>
        <p className="rail-next">
          <OwnerBadge owner={action.owner} />{action.text}{action.dueDate && `, due ${formatDate(action.dueDate)}`}
        </p>
        {isAgu && <RecordActions review={review} />}
      </section>
      <section className="rail-block" aria-labelledby="lead-heading">
        <h3 id="lead-heading">Who leads the review</h3>
        <p>
          {review.ledBy ? LEAD_LABELS[review.ledBy] : "Not recorded"}
          {review.ledBy === "consultant" && `: ${review.consultant.name}`}
        </p>
        {review.ledBy === "consultant" && review.consultant.contact && <p className="hint">{review.consultant.contact}</p>}
      </section>
      <section className="rail-block" aria-labelledby="contacts-heading">
        <h3 id="contacts-heading">Portal contacts</h3>
        <Facts className="rail-dl" rows={[
          ["AGU", contactNames(review.aguContactIds) || "None assigned"],
          ["Ministry", contactNames(review.ministryContactIds) || <span className="text-error">None assigned</span>],
        ]} />
      </section>
      <section className="rail-block" aria-labelledby="record-schedule-heading">
        <h3 id="record-schedule-heading">Schedule</h3>
        <Facts className="rail-dl" rows={[
          ["Cycle", CYCLES[review.cycle].label],
          ["Review year", `Year ${review.year} (${calendarYear(review.cycle, review.year)})`],
        ]} />
        {isAgu && <><h4>Schedule notes</h4><p>{review.scheduleNotes || <span className="hint">None</span>}</p></>}
      </section>
    </aside>
  );
}

/** AGU's buttons. Only one is highlighted: the one that matches the next action. */
function RecordActions({ review }: { review: Review }) {
  if (reviewStatus(review) === "onHold") {
    return (
      <div className="rail-actions">
        <a className="btn btn-primary" href={`#dates/${review.id}`}><Icon name="event_available" />Milestone dates</a>
      </div>
    );
  }
  const toAssess = review.minutes.filter(minute => minute.status === "AGU assessment required");
  const requiredDatesDone = MILESTONES.every(({ key, optional }) => optional || isMilestoneRecorded(review, key));
  const allDatesDone = MILESTONES.every(({ key }) => isMilestoneRecorded(review, key));
  return (
    <div className="rail-actions">
      {toAssess.length > 0 && (
        <a className="btn btn-primary" href={`#minute/${review.id}/${toAssess[0].id}`}>
          <Icon name="fact_check" />Assess {plural(toAssess.length, "submitted response")}
        </a>
      )}
      {allDatesDone && <p className="done"><Icon name="check_circle" />All milestone dates recorded</p>}
      <a className={`btn ${requiredDatesDone || toAssess.length ? "btn-default" : "btn-primary"}`} href={`#dates/${review.id}`}>
        <Icon name="event_available" />{requiredDatesDone ? "Edit milestone dates" : "Record milestone dates"}
      </a>
      <a className="btn btn-default" href={`#edit/${review.id}`}><Icon name="tune" />Edit review setup</a>
      {review.type === "Joint" && (
        <a className="btn btn-default" href={`#create/from/${review.id}`}><Icon name="content_copy" />Copy agencies to a new review</a>
      )}
    </div>
  );
}
