// AGU's summary of minutes across the cycle: status counts, pillars and themes, deadlines and overdue minutes.

import { useEffect, useRef } from "react";
import { Icon } from "../../shared/components/Icon";
import { minuteOwner, MinuteStatusChip, OwnerBadge } from "../../shared/components/Labels";
import { ScrollableTable } from "../../shared/components/ScrollableTable";
import { CYCLES, PILLARS } from "../../shared/data/referenceLists";
import { daysUntil, describeDueDate, formatDate, plural } from "../../shared/rules/dates";
import { isOverdue, isReleased, minuteLabel, themeOf } from "../../shared/rules/minutes";
import { ministryNames, reviewName } from "../../shared/rules/reviews";
import type { Minute, MinuteStatus, Review } from "../../shared/types";
import { DUE_DATE_MISSING } from "../../shared/wording";
import { CyclePicker } from "../CyclePicker";
import { exportSpreadsheet } from "../exportSpreadsheet";
import { MessageArea, useMockup, type SummaryCount } from "../MockupState";

interface ReviewMinute {
  review: Review;
  minute: Minute;
}

const COUNTS: Record<SummaryCount, { heading: string; spoken: string; includes: (item: ReviewMinute) => boolean }> = {
  total: { heading: "Minutes", spoken: "minutes", includes: () => true },
  addressed: { heading: "Addressed", spoken: "addressed", includes: ({ minute }) => minute.status === "Addressed" },
  open: { heading: "Still open", spoken: "still open", includes: ({ minute }) => minute.status !== "Addressed" },
  overdue: { heading: "Overdue", spoken: "overdue", includes: ({ minute }) => isOverdue(minute) },
};
const COUNT_KEYS = Object.keys(COUNTS) as SummaryCount[];

const RELEASED_STATUSES: MinuteStatus[] = [
  "Ministry response required", "AGU assessment required", "Insufficient Update", "Minute In Progress", "Addressed",
];

interface PillarRow {
  pillar: string;
  theme: string;
  items: ReviewMinute[];
}

/** One row for each pillar and theme that has a released minute, in the order of the pillar list. */
function pillarRows(released: ReviewMinute[]): PillarRow[] {
  return Object.entries(PILLARS).flatMap(([pillar, listedThemes]) => {
    const inPillar = released.filter(({ minute }) => minute.pillar === pillar);
    const themes = [...new Set([...listedThemes, ...inPillar.map(({ minute }) => themeOf(minute))])];
    return themes
      .map(theme => ({ pillar, theme, items: inPillar.filter(({ minute }) => themeOf(minute) === theme) }))
      .filter(row => row.items.length);
  });
}

const byDueDate = (a: ReviewMinute, b: ReviewMinute) => a.minute.dueDate!.localeCompare(b.minute.dueDate!);

export function Summary() {
  const { reviews, memory, remember, announce } = useMockup();
  const released = reviews
    .filter(review => review.cycle === memory.cycle)
    .flatMap(review => review.minutes.filter(isReleased).map(minute => ({ review, minute })));
  const overdue = released.filter(COUNTS.overdue.includes).toSorted(byDueDate);
  const rows = pillarRows(released);
  const cycleLabel = CYCLES[memory.cycle].label;

  const pick = memory.summaryPick;
  const pickedRow = pick && rows.find(row => row.pillar === pick.pillar && row.theme === pick.theme);

  function exportSummary() {
    exportSpreadsheet(
      "mandate-review-pillars-themes", cycleLabel, ["Pillar", "Theme", ...COUNT_KEYS.map(key => COUNTS[key].heading)],
      rows.map(({ pillar, theme, items }) => [pillar, theme, ...COUNT_KEYS.map(key => items.filter(COUNTS[key].includes).length)]),
    );
    announce("Pillar and theme summary exported.");
  }

  return (
    <>
      <h2 className="view-title sr-only" tabIndex={-1}>Mandate Review summary</h2>
      <CyclePicker />
      <MessageArea />
      <section className="panel-bar" aria-labelledby="workload-heading">
        <h2 id="workload-heading">Minutes by status</h2>
        <div className="body">
          <ul className="workload">
            {RELEASED_STATUSES.map(status => (
              <li key={status}>
                <MinuteStatusChip status={status} />
                <MinuteCount count={released.filter(({ minute }) => minute.status === status).length} />
              </li>
            ))}
            <li><span className="chip st-overdue"><Icon name="schedule" />Overdue</span><MinuteCount count={overdue.length} /></li>
          </ul>
        </div>
      </section>
      <div className="sum-grid">
        <div>
          <section className="panel-bar" aria-labelledby="pillars-heading">
            <div className="bar">
              <h2 id="pillars-heading">Released minutes by pillar and theme</h2>
              <button type="button" className="btn btn-default btn-sm push" onClick={exportSummary}><Icon name="download" />Export to Excel</button>
              {rows.length > 0 && (
                <p className="hint" id="pillars-hint">
                  Select a number to list the minutes for that pillar, theme, and status. A zero is not a link.
                </p>
              )}
            </div>
            {rows.length ? <PillarTable rows={rows} cycleLabel={cycleLabel} /> : <p className="empty">No released minutes in this cycle.</p>}
          </section>
          {pick && pickedRow && <PickedMinutes row={pickedRow} count={pick.count} />}
        </div>
        <div>
          <UpcomingDeadlines minutes={released} days={memory.deadlineDays} onChangeDays={deadlineDays => remember({ deadlineDays })} />
          <section className="panel-bar" aria-labelledby="overdue-heading">
            <h2 id="overdue-heading">Overdue minutes</h2>
            <div className="overdue-minutes">
              {overdue.length
                ? <MinuteTable label="Overdue minutes table" caption="Minutes past their report-back due date" items={overdue} showDaysOverdue />
                : <p className="empty">Nothing is overdue in this cycle.</p>}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

const MinuteCount = ({ count }: { count: number }) => <span><strong>{count}</strong> {count === 1 ? "minute" : "minutes"}</span>;

function PillarTable({ rows, cycleLabel }: { rows: PillarRow[]; cycleLabel: string }) {
  const { remember, announce } = useMockup();
  return (
    <ScrollableTable
      label="Released minutes by pillar table" isPlain describedBy="pillars-hint"
      caption={`Released minutes in the ${cycleLabel} cycle by pillar and theme`}
    >
      <thead>
        <tr>
          <th scope="col">Pillar</th><th scope="col">Theme</th>
          {COUNT_KEYS.map(key => <th key={key} scope="col">{COUNTS[key].heading}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ pillar, theme, items }) => (
          <tr key={pillar + theme}>
            <td>{pillar}</td>
            <th scope="row">{theme}</th>
            {COUNT_KEYS.map(key => {
              const count = items.filter(COUNTS[key].includes).length;
              if (!count) return <td key={key}>{key === "overdue" ? "None" : 0}</td>;
              const spoken = key === "total" && count === 1 ? "minute" : COUNTS[key].spoken;
              return (
                <td key={key}>
                  <button
                    type="button" className="btn-link-plain"
                    onClick={() => {
                      remember({ summaryPick: { pillar, theme, count: key } });
                      announce(`${COUNTS[key].heading} for ${pillar}, ${theme}.`);
                    }}
                  >
                    {key === "overdue" ? plural(count, "minute") : count}
                    <span className="sr-only"> {spoken}, {pillar}, {theme}</span>
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </ScrollableTable>
  );
}

/** The minutes behind the number that was chosen in the pillar table. */
function PickedMinutes({ row, count }: { row: PillarRow; count: SummaryCount }) {
  const { remember, announce } = useMockup();
  const section = useRef<HTMLElement>(null);
  const title = `${COUNTS[count].heading} · ${row.pillar} · ${row.theme}`;
  useEffect(() => section.current?.focus(), [title]);

  function close() {
    document.querySelector<HTMLElement>("#main .view-title")?.focus();
    remember({ summaryPick: null });
    announce("Minute list closed.");
  }

  return (
    <section className="panel-bar" ref={section} tabIndex={-1} aria-labelledby="picked-heading">
      <div className="bar">
        <h2 id="picked-heading">{title}</h2>
        <button type="button" className="btn btn-default btn-sm push" onClick={close}>Close</button>
      </div>
      <MinuteTable label={title} caption={title} items={row.items.filter(COUNTS[count].includes)} showDaysOverdue={count === "overdue"} isPlain />
    </section>
  );
}

function MinuteTable({ label, caption, items, showDaysOverdue, isPlain }: {
  label: string;
  caption: string;
  items: ReviewMinute[];
  /** Shows how many days late each minute is, instead of its status. */
  showDaysOverdue?: boolean;
  isPlain?: boolean;
}) {
  return (
    <ScrollableTable label={label} caption={caption} isPlain={isPlain}>
      <thead>
        <tr>
          <th scope="col">Minute</th><th scope="col">Due date</th>
          <th scope="col">{showDaysOverdue ? "Days overdue" : "Status"}</th><th scope="col">Action owner</th>
        </tr>
      </thead>
      <tbody>
        {items.map(({ review, minute }) => (
          <tr key={review.id + minute.id}>
            <th scope="row">
              <a href={`#minute/${review.id}/${minute.id}`}>{minuteLabel(minute)}</a>
              <span className="sub">{reviewName(review)}<br />{ministryNames(review)}</span>
            </th>
            <td>{!minute.reportBackRequired ? "Not applicable" : formatDate(minute.dueDate) || DUE_DATE_MISSING}</td>
            <td>{showDaysOverdue ? plural(-daysUntil(minute.dueDate!), "day") : <MinuteStatusChip status={minute.status} />}</td>
            <td>{minute.status === "Addressed" ? "None" : <OwnerBadge owner={minuteOwner(minute)} />}</td>
          </tr>
        ))}
      </tbody>
    </ScrollableTable>
  );
}

function UpcomingDeadlines({ minutes, days, onChangeDays }: {
  minutes: ReviewMinute[];
  days: number;
  onChangeDays: (days: number) => void;
}) {
  const upcoming = minutes
    .filter(({ minute }) => minute.status !== "Addressed" && minute.dueDate && daysUntil(minute.dueDate) >= 0 && daysUntil(minute.dueDate) <= days)
    .toSorted(byDueDate);
  return (
    <section className="panel-bar" aria-labelledby="deadlines-heading">
      <div className="bar">
        <h2 id="deadlines-heading">Upcoming deadlines</h2>
        <fieldset className="seg push">
          <legend>Show deadlines in the next</legend>
          {[30, 60, 90].map(option => (
            <label key={option}>
              <input type="radio" name="deadline-days" checked={days === option} onChange={() => onChangeDays(option)} />
              <span>{option} days</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="body">
        {upcoming.length ? (
          <ul className="plain deadlines">
            {upcoming.map(({ review, minute }) => (
              <li key={review.id + minute.id}>
                <span className="when">{formatDate(minute.dueDate)}<small>{describeDueDate(minute.dueDate!).text}</small></span>
                <span>
                  <a href={`#minute/${review.id}/${minute.id}`}>{minuteLabel(minute)}</a>
                  <span className="sub">{reviewName(review)} · <OwnerBadge owner={minuteOwner(minute)} />{minute.status}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : <p className="empty">No minutes are due in the next {days} days.</p>}
      </div>
    </section>
  );
}
