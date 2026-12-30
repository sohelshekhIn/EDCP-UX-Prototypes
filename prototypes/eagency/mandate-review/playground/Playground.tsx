// A page for trying the status, next action and minute rules without going through the mockup.
// It calls the same rules as the mockup, so the two cannot disagree.

import { useEffect, useRef, useState } from "react";
import { useAnnouncer } from "../shared/components/Announcer";
import { ConfirmDialog, type Confirmation } from "../shared/components/ConfirmDialog";
import { DateField, RadioGroup, toYesNo, YES_NO } from "../shared/components/FormFields";
import { Icon } from "../shared/components/Icon";
import { DueDate, MinuteStatusChip, OverdueChip, OwnerBadge, StatusChip } from "../shared/components/Labels";
import { ReviewTimeline } from "../shared/components/ReviewTimeline";
import { canMove, isReleased, statusAfter, type MinuteMove } from "../shared/rules/minutes";
import { nextAction } from "../shared/rules/nextAction";
import { canGoOnHold, reviewStatus, statusFromDates, timelineSteps } from "../shared/rules/reviewStatus";
import { canAddMinutes } from "../shared/rules/validation";
import { DATE_HINT, HOLD, REVIEW_STATUS } from "../shared/wording";
import { DiagramFigure } from "./DiagramFigure";
import { DIAGRAMS } from "./diagrams";
import { EXAMPLES, newMinute, newReview, type PlaygroundMinute, type PlaygroundReview } from "./examples";
import { addMinutesReason, deadlineCheck, nextActionReason, overdueReason, STATUS_REASON, turnReason } from "./explanations";

export function Playground() {
  const [review, setReview] = useState(newReview);
  const [exampleId, setExampleId] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const { announce, announcer } = useAnnouncer();
  const example = EXAMPLES.find(item => item.id === exampleId);

  const result = `${REVIEW_STATUS[reviewStatus(review)].label}. ${nextAction(review, "agu").text}`;
  useEffect(() => announce(result), [result, announce]);

  function change(changes: Partial<PlaygroundReview>) {
    setReview(last => ({ ...last, ...changes }));
    setExampleId("");
  }

  function load(id: string) {
    setReview(EXAMPLES.find(item => item.id === id)?.review ?? newReview());
    setExampleId(id);
  }

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <main id="main" className="playground" tabIndex={-1}>
        <h1>Status and timeline playground</h1>
        <p className="lede">
          Load an example, or fill in a brand new Mandate Review. The right side shows what the system would show.
          Notes with a dotted underline explain a rule. They are not on the real screens.
        </p>
        <div className="split">
          <div>
            <section className="examples" aria-labelledby="examples-heading">
              <h2 id="examples-heading">Examples</h2>
              <p className="hint">Load a sample. It fills the review below, and you can change any of it.</p>
              <div className="presets">
                {EXAMPLES.map(({ id, label }) => (
                  <button key={id} type="button" className="btn btn-default btn-sm" aria-pressed={id === exampleId} onClick={() => load(id)}>{label}</button>
                ))}
              </div>
              <p className="hint">{example?.explanation ?? "No example loaded."}</p>
            </section>
            <section className="panel-mr" aria-labelledby="review-heading">
              <div className="review-head">
                <h2 id="review-heading">{example?.label ?? "Your review"}</h2>
                <button type="button" className="btn btn-default btn-sm" onClick={() => load("")}>Start again</button>
              </div>
              <DateFields review={review} change={change} askToConfirm={setConfirmation} />
              <MinuteList review={review} change={change} />
            </section>
          </div>
          <Results review={review} />
        </div>
        <section aria-labelledby="diagrams-heading">
          <h2 id="diagrams-heading">How it connects</h2>
          {DIAGRAMS.map(diagram => <DiagramFigure key={diagram.id} diagram={diagram} />)}
        </section>
      </main>
      <footer><p className="credits">Sohel Shekh</p></footer>
      {announcer}
      <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
    </>
  );
}

function DateFields({ review, change, askToConfirm }: {
  review: PlaygroundReview;
  change: (changes: Partial<PlaygroundReview>) => void;
  askToConfirm: (confirmation: Confirmation) => void;
}) {
  const { kickoff } = review;
  const isOnHold = reviewStatus(review) === "onHold";
  const areDatesLocked = isOnHold || kickoff.required === null;
  const hint = (text: string) => (kickoff.required === null ? DATE_HINT.needsKickoffAnswer : text);

  function askToChangeHold() {
    const dateStatus = REVIEW_STATUS[statusFromDates(review)].label;
    askToConfirm({
      title: "Change the review status?",
      body: <p>This moves the review from {isOnHold ? `On Hold to ${dateStatus}` : `${dateStatus} to On Hold`}.</p>,
      confirmLabel: isOnHold ? HOLD.takeOff : HOLD.put,
      onConfirm: () => change({ onHold: !isOnHold }),
    });
  }

  return (
    <fieldset className="group">
      <legend>Milestone dates</legend>
      <RadioGroup
        id="kickoff-required" label="Kick-off meeting required?" inline choices={YES_NO} disabled={isOnHold}
        value={toYesNo(kickoff.required)} onChange={answer => change({ kickoff: { required: answer === "yes", date: "", reason: "" } })}
      />
      <p className="hint explains">Answering Yes or No moves the status. Leaving it unanswered does not.</p>
      <div className="fields">
        {kickoff.required && (
          <DateField
            id="kickoff-date" label="Kick-off meeting date" hint="Shown on the timeline only. It does not move the status." disabled={isOnHold}
            value={kickoff.date} onChange={date => change({ kickoff: { ...kickoff, date: date ?? "" } })}
          />
        )}
        <DateField
          id="report-feedback" label="Report feedback date" hint={hint(DATE_HINT.reportFeedback)} disabled={areDatesLocked}
          value={review.reportFeedback} onChange={reportFeedback => change({ reportFeedback })}
        />
        <DateField
          id="final-report" label="Final report received" hint={hint(DATE_HINT.finalReport)} disabled={areDatesLocked}
          value={review.finalReport} onChange={finalReport => change({ finalReport })}
        />
        <DateField
          id="tb-mbc-approval" label="TB/MBC approval date" hint={hint(DATE_HINT.tbMbcApproval)} disabled={areDatesLocked}
          value={review.tbMbcApproval} onChange={tbMbcApproval => change({ tbMbcApproval })}
        />
      </div>
      <button type="button" className="btn btn-default btn-sm" disabled={isOnHold} onClick={() => change(newReview({ minutes: review.minutes }))}>
        <Icon name="undo" />Reset dates
      </button>
      <div className="review-head hold">
        <p className="hint">
          {isOnHold
            ? HOLD.active
            : review.minutes.length
              ? HOLD.withMinutes
              : canGoOnHold(review)
                ? HOLD.available
                : HOLD.unavailable}
        </p>
        {(isOnHold || canGoOnHold(review)) && (
          <button type="button" className={`btn btn-sm ${isOnHold ? "btn-primary" : "btn-default"}`} onClick={askToChangeHold}>
            {isOnHold ? HOLD.takeOff : HOLD.put}
          </button>
        )}
      </div>
    </fieldset>
  );
}

function MinuteList({ review, change }: { review: PlaygroundReview; change: (changes: Partial<PlaygroundReview>) => void }) {
  const addButton = useRef<HTMLButtonElement>(null);
  const { minutes } = review;
  return (
    <fieldset className="group">
      <legend>Minutes</legend>
      <p className="hint explains">Every minute starts as Draft. Use the buttons to move it along.</p>
      {!minutes.length && <p className="hint">No minutes yet.</p>}
      {minutes.map((minute, index) => (
        <MinuteCard
          key={index} minute={minute} number={index + 1}
          onChange={changes => change({ minutes: minutes.with(index, { ...minute, note: "", ...changes }) })}
          onRemove={() => {
            change({ minutes: minutes.toSpliced(index, 1) });
            addButton.current?.focus();
          }}
        />
      ))}
      {/* aria-disabled instead of disabled, so focus is not lost when the last minute is removed. */}
      <button
        type="button" ref={addButton} className="btn btn-primary btn-sm" aria-disabled={!canAddMinutes(review)}
        onClick={() => { if (canAddMinutes(review)) change({ minutes: [...minutes, newMinute()] }); }}
      >
        <Icon name="add" />Add a minute
      </button>
      <p className="hint">{addMinutesReason(review)}</p>
    </fieldset>
  );
}

const MOVE_LABELS: Record<MinuteMove, string> = {
  release: "Release",
  submitResponse: "Submit response",
  assessAddressed: "Assess: Minute addressed",
  assessInProgress: "Assess: Minute In Progress",
  assessInsufficient: "Assess: Insufficient Update",
};

function MinuteCard({ minute, number, onChange, onRemove }: {
  minute: PlaygroundMinute;
  number: number;
  onChange: (changes: Partial<PlaygroundMinute>) => void;
  onRemove: () => void;
}) {
  const status = useRef<HTMLDivElement>(null);

  function move(name: MinuteMove) {
    const newDueDate = name === "assessInProgress" && minute.followUpDate ? { dueDate: minute.followUpDate } : {};
    onChange({ status: statusAfter(minute, name), ...newDueDate });
    status.current?.focus();
  }

  return (
    <div className="minute" role="group" aria-label={`Minute ${number}`}>
      <h3>Minute {number}</h3>
      <div className="chips" ref={status} tabIndex={-1}><MinuteStatusChip status={minute.status} /></div>
      <div className="fields">
        <RadioGroup
          id={`report-back-${number}`} label="Report back required?" inline choices={YES_NO} value={toYesNo(minute.reportBackRequired)}
          onChange={answer => onChange(answer === "yes" ? { reportBackRequired: true } : { reportBackRequired: false, dueDate: null })}
        />
        {minute.reportBackRequired && (
          <DateField
            id={`due-date-${number}`} label="Report-back deadline" hint="Cannot be earlier than the TB/MBC date."
            value={minute.dueDate} onChange={dueDate => onChange({ dueDate })}
          />
        )}
        {minute.status === "AGU assessment required" && (
          <DateField
            id={`follow-up-${number}`} label="Follow-up date" hint="Optional. Minute In Progress uses it as the new deadline."
            value={minute.followUpDate} onChange={followUpDate => onChange({ followUpDate })}
          />
        )}
      </div>
      <div className="moves">
        {(Object.keys(MOVE_LABELS) as MinuteMove[]).filter(name => canMove(minute, name)).map(name => (
          <button key={name} type="button" className="btn btn-default btn-sm" onClick={() => move(name)}>{MOVE_LABELS[name]}</button>
        ))}
        {minute.status === "Insufficient Update" && (
          <button
            type="button" className="btn btn-default btn-sm"
            onClick={() => onChange({ note: "Answer posted. The status stays Insufficient Update until the ministry submits the response." })}
          >Answer the TBS Feedback</button>
        )}
        <button type="button" className="btn btn-default btn-sm" onClick={onRemove}>Remove minute {number}</button>
      </div>
      {minute.status === "Addressed" && <p className="hint">Addressed is the end of a minute.</p>}
      <p className="hint" role="status">{minute.note}</p>
    </div>
  );
}

function Results({ review }: { review: PlaygroundReview }) {
  const status = reviewStatus(review);
  const forAgu = nextAction(review, "agu");
  const forMinistry = nextAction(review, "ministry");
  const canMinistrySee = review.minutes.some(isReleased);
  return (
    <section className="panel-mr results-col" tabIndex={0} aria-labelledby="results-heading">
      <h2 id="results-heading">What the system shows</h2>
      <div className="result">
        <h3>Review status</h3>
        <div className="chips"><StatusChip status={status} /><OverdueChip minutes={review.minutes} /></div>
        <p className="explains"><strong>Why.</strong> {STATUS_REASON[status]}</p>
      </div>
      <div className="result">
        <h3>Timeline</h3>
        <ReviewTimeline steps={timelineSteps(review)} />
      </div>
      <div className="result">
        <h3>Next action</h3>
        <p><strong>AGU sees:</strong> <OwnerBadge owner={forAgu.owner} />{forAgu.text}</p>
        {forAgu.dueDate && <p><DueDate date={forAgu.dueDate} /></p>}
        <p><strong>Ministry sees:</strong> <OwnerBadge owner={forMinistry.owner} />{forMinistry.text}</p>
        <p className="explains"><strong>Why.</strong> {nextActionReason(review)}</p>
      </div>
      <div className="result">
        <h3>Ministry can see this review</h3>
        <p className="explains">
          <strong>{canMinistrySee ? "Yes." : "No."}</strong>{" "}
          {canMinistrySee ? "A minute has been released." : "No minute has been released yet. Drafts stay with AGU."}{" "}
          A ministry only ever sees reviews of its own agencies.
        </p>
      </div>
      <div className="result">
        <h3>What is allowed</h3>
        <p className="gate"><Icon name={canAddMinutes(review) ? "check_circle" : "lock"} /><span>{addMinutesReason(review)}</span></p>
        {review.minutes.map((minute, index) => {
          const check = deadlineCheck(minute, review.tbMbcApproval);
          return check && <p key={index} className="gate"><Icon name={check.icon} /><span>Minute {index + 1}: {check.text}</span></p>;
        })}
      </div>
      <div className="result">
        <h3>Each minute</h3>
        {!review.minutes.length && <p className="hint">No minutes yet.</p>}
        <ul className="trace">
          {review.minutes.map((minute, index) => (
            <li key={index}>
              <strong>Minute {index + 1}</strong> <MinuteStatusChip status={minute.status} />
              <p className="explains"><strong>Whose turn.</strong> {turnReason(minute)}. {overdueReason(minute)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
