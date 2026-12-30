// Dashboard for AGU, and "My reviews" for a ministry: filters, status cards and the work queue.

import { useState, type ReactNode } from "react";
import { AGENCIES, CYCLES } from "../../shared/data/referenceLists";
import { Icon } from "../../shared/components/Icon";
import {
  AgencyName, MinistryOptions, StatusChip, StreamTag,
} from "../../shared/components/Labels";
import { ScrollableTable } from "../../shared/components/ScrollableTable";
import { canSendEmail, loadEmailSettings } from "../../shared/email/emailSettings";
import { sendEmail } from "../../shared/email/sendEmail";
import { plural } from "../../shared/rules/dates";
import { remindersDue } from "../../shared/rules/reminders";
import { reviewStatus } from "../../shared/rules/reviewStatus";
import { calendarYear, findAgency, ministriesOf, ministryNames, reviewName, visibleReviews } from "../../shared/rules/reviews";
import type { Review, ReviewStatus } from "../../shared/types";
import { LEAD_LABELS, REVIEW_STATUS, STREAMS } from "../../shared/wording";
import { CyclePicker } from "../CyclePicker";
import { exportSpreadsheet } from "../exportSpreadsheet";
import { MessageArea, NO_FILTERS, useMockup, type Filters } from "../MockupState";

const STATUSES = Object.keys(REVIEW_STATUS) as ReviewStatus[];
const AGENCY_TYPES = [...new Set(AGENCIES.map(agency => agency.type))];

/** Every filter except status, because the status cards count what is left after the others. */
function matchesFilters(review: Review, filters: Filters) {
  const { search, ministryId, year, type, agencyType, ledBy, stream } = filters;
  const agencies = review.agencyIds.map(findAgency);
  const searchable = [reviewName(review), ...agencies.map(agency => agency.name), ministryNames(review), review.id].join(" ");
  return (
    (!year || String(review.year) === year) &&
    (!ministryId || ministriesOf(review.agencyIds).some(id => id === ministryId)) &&
    (!type || review.type === type) &&
    (!agencyType || agencies.some(agency => agency.type === agencyType)) &&
    (!ledBy || review.ledBy === ledBy) &&
    (!stream || review.stream === stream) &&
    searchable.toLowerCase().includes(search.toLowerCase())
  );
}

interface QueueRow {
  review: Review;
  status: ReviewStatus;
}

const COLUMNS: { key: string; label: string; sortValue?: (row: QueueRow) => string | number }[] = [
  { key: "agency", label: "Agency", sortValue: row => reviewName(row.review).toLowerCase() },
  { key: "ministry", label: "Ministry" },
  { key: "type", label: "Review type", sortValue: row => row.review.type },
  { key: "stream", label: "Stream", sortValue: row => STREAMS[row.review.stream].label },
  { key: "status", label: "Status", sortValue: row => REVIEW_STATUS[row.status].sortOrder },
];

function sortRows(rows: QueueRow[], column: string, ascending: boolean) {
  const sortValue = COLUMNS.find(item => item.key === column)!.sortValue!;
  return rows.toSorted((a, b) => {
    const [first, second] = [sortValue(a), sortValue(b)];
    if (first === second) return reviewName(a.review).localeCompare(reviewName(b.review));
    return (first < second ? -1 : 1) * (ascending ? 1 : -1);
  });
}

export function Dashboard() {
  const { reviews, account, memory, remember, announce } = useMockup();
  const { cycle, filters, sort } = memory;
  const isAgu = account.role === "agu";
  const statuses = isAgu ? STATUSES : STATUSES.filter(status => status !== "onHold");
  const cycleLabel = CYCLES[cycle].label;

  const inCycle = visibleReviews(reviews, account.role, account.ministryId).filter(review => review.cycle === cycle);
  const rows = inCycle
    .filter(review => matchesFilters(review, filters))
    .map(review => ({ review, status: reviewStatus(review) }));
  const shown = sortRows(rows.filter(row => !filters.status || row.status === filters.status), sort.column, sort.ascending);
  const visibleColumns = COLUMNS.filter(column => isAgu || column.key !== "ministry");

  const setFilter = (name: keyof Filters, value: string) => remember({ filters: { ...filters, [name]: value } });
  function resetFilters() {
    remember({ filters: NO_FILTERS });
    announce("Filters reset.");
  }

  function exportQueue() {
    const headings = ["Review ID", "Agency / review", "Ministry", "Review type", "Stream", "Status"];
    exportSpreadsheet("mandate-review-queue", cycleLabel, headings, shown.map(({ review, status }) => [
      review.id, reviewName(review), ministryNames(review), review.type, STREAMS[review.stream].label,
      !isAgu && status === "onHold" ? "" : REVIEW_STATUS[status].label,
    ]));
    announce(`Exported ${plural(shown.length, "review")} to a spreadsheet file.`);
  }

  return (
    <>
      <CyclePicker />
      <MessageArea />
      <FilterBar filters={filters} setFilter={setFilter} onReset={resetFilters} />

      <section aria-labelledby="status-heading">
        <h2 id="status-heading" className="sr-only">Reviews by status</h2>
        <ul className={isAgu ? "strip" : "strip strip--ministry"}>
          <StatusCard
            label="Total Reviews" icon="event_note" color="all" count={rows.length}
            isPressed={!filters.status} onPress={() => setFilter("status", "")}
          />
          {statuses.map(status => (
            <StatusCard
              key={status} label={REVIEW_STATUS[status].label} icon={REVIEW_STATUS[status].icon} color={status}
              count={rows.filter(row => row.status === status).length} isPressed={filters.status === status}
              onPress={() => setFilter("status", filters.status === status ? "" : status)}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="queue-heading">
        <h2 id="queue-heading" className="sr-only">Review work queue</h2>
        <div className="results">
          <p aria-live="polite">
            {plural(shown.length, "review")}{shown.length !== rows.length && ` of ${rows.length}`} in the {cycleLabel} cycle
          </p>
          <div className="push">
            {isAgu && <SendRemindersButton />}
            <button type="button" className="btn btn-default btn-sm" onClick={exportQueue}><Icon name="download" />Export to Excel</button>
          </div>
        </div>
        <ScrollableTable
          className="queue" label="Review work queue table"
          caption="Scheduled mandate reviews with their status. Column headers with buttons sort the table."
        >
          <thead>
            <tr>
              {visibleColumns.map(column => (
                column.sortValue && (isAgu || column.key !== "status")
                  ? <SortableHeading key={column.key} column={column.key} label={column.label} currentSort={sort} />
                  : <th key={column.key} scope="col">{column.label}</th>
              ))}
              <th scope="col"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.map(row => <QueueTableRow key={row.review.id} row={row} isAgu={isAgu} />)}
            {!shown.length && (
              <tr>
                <td colSpan={visibleColumns.length + 1} className="empty">
                  {inCycle.length
                    ? <>No reviews match these filters. <button type="button" className="btn-link-plain" onClick={resetFilters}>Reset filters</button></>
                    : <>No reviews are scheduled in the {cycleLabel} cycle yet.{isAgu && <> <a href="#create">Create a review</a></>}</>}
                </td>
              </tr>
            )}
          </tbody>
        </ScrollableTable>
      </section>
    </>
  );
}

function FilterBar({ filters, setFilter, onReset }: {
  filters: Filters;
  setFilter: (name: keyof Filters, value: string) => void;
  onReset: () => void;
}) {
  const { account, memory } = useMockup();
  const dropdown = (name: keyof Filters, label: string, allLabel: string, options: ReactNode) => (
    <div className="form-group">
      <label htmlFor={`filter-${name}`}>{label}</label>
      <select id={`filter-${name}`} className="form-control" value={filters[name]} onChange={event => setFilter(name, event.target.value)}>
        <option value="">{allLabel}</option>
        {options}
      </select>
    </div>
  );
  return (
    <form className="filterbar" role="search" aria-label="Filter reviews" onSubmit={event => event.preventDefault()}>
      <div className="form-group">
        <label htmlFor="filter-search">Agency, ministry or review ID</label>
        <input
          id="filter-search" className="form-control" type="search" autoComplete="off"
          value={filters.search} onChange={event => setFilter("search", event.target.value)}
        />
      </div>
      {account.role === "agu" && dropdown("ministryId", "Ministry", "All ministries", <MinistryOptions />)}
      {dropdown("year", "Review year", "All years", [1, 2, 3, 4, 5, 6].map(year => (
        <option key={year} value={year}>Year {year} ({calendarYear(memory.cycle, year)})</option>
      )))}
      {dropdown("type", "Review type", "All types", ["Individual", "Joint", "Other"].map(type => <option key={type}>{type}</option>))}
      {dropdown("agencyType", "Agency type", "All agency types", AGENCY_TYPES.map(type => <option key={type}>{type}</option>))}
      {dropdown("ledBy", "Led by", "All", Object.entries(LEAD_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>))}
      {dropdown("stream", "Review stream", "All streams", Object.entries(STREAMS).map(([id, { label }]) => <option key={id} value={id}>{label}</option>))}
      <div className="form-group">
        <button type="button" className="btn btn-reset" onClick={onReset}><Icon name="filter_alt_off" />Reset</button>
      </div>
    </form>
  );
}

function StatusCard({ label, icon, color, count, isPressed, onPress }: {
  label: string;
  icon: string;
  /** Matches an .ic- class in the CSS. */
  color: string;
  count: number;
  isPressed: boolean;
  onPress: () => void;
}) {
  return (
    <li>
      <button type="button" className="card-btn" aria-pressed={isPressed} onClick={onPress}>
        <span className="lbl"><span className={`ic-${color}`}><Icon name={icon} /></span>{label}</span>
        <span className="val">{count}<span className="sr-only"> {count === 1 ? "review" : "reviews"}</span></span>
      </button>
    </li>
  );
}

function SortableHeading({ column, label, currentSort }: {
  column: string;
  label: string;
  currentSort: { column: string; ascending: boolean };
}) {
  const { remember, announce } = useMockup();
  const isSorted = currentSort.column === column;
  const { ascending } = currentSort;

  function sort() {
    const next = isSorted ? !ascending : true;
    remember({ sort: { column, ascending: next } });
    announce(`Sorted by ${label}, ${next ? "ascending" : "descending"}.`);
  }

  return (
    <th scope="col" aria-sort={isSorted ? (ascending ? "ascending" : "descending") : undefined}>
      <button type="button" className="sort-btn" onClick={sort}>
        {label}<Icon name={!isSorted ? "unfold_more" : ascending ? "arrow_upward" : "arrow_downward"} />
      </button>
    </th>
  );
}

function QueueTableRow({ row: { review, status }, isAgu }: { row: QueueRow; isAgu: boolean }) {
  const name = reviewName(review);
  return (
    <tr>
      <th scope="row">
        <a href={`#record/${review.id}`}>{name}</a>
        {review.type === "Joint"
          ? <span className="sub">{review.agencyIds.map(id => <AgencyName key={id} agencyId={id} />)}</span>
          : <span className="atype">{findAgency(review.agencyIds[0]).type}</span>}
      </th>
      {isAgu && <td>{ministryNames(review)}</td>}
      <td>{review.type}{review.type === "Other" && <span className="sub">{review.otherTypeExplanation}</span>}</td>
      <td><StreamTag stream={review.stream} /></td>
      <td><div className="chips">
        {!isAgu && status === "onHold" ? null : <StatusChip status={status} />}
      </div></td>
      <td><a className="btn btn-default btn-sm" href={`#record/${review.id}`}>Open<span className="sr-only"> {name}</span></a></td>
    </tr>
  );
}

/** Lets a demo send the reminders that the real app would send on a schedule. */
function SendRemindersButton() {
  const { reviews, announce, showMessage } = useMockup();
  const [isSending, setIsSending] = useState(false);

  async function send() {
    const reminders = remindersDue(reviews);
    if (!reminders.length) return showMessage("No reminders are due.");
    if (!canSendEmail(loadEmailSettings())) return showMessage("Reminders not sent. Email settings are not set up.");

    setIsSending(true);
    announce(`Sending ${plural(reminders.length, "reminder")}.`);
    let sentCount = 0;
    let problem = "";
    for (const { kind, review, minute, tbsFeedback } of reminders) {
      const result = await sendEmail(kind, { review, minutes: [minute], tbsFeedback });
      if (result.sent) sentCount += 1;
      else problem = result.message;
    }
    setIsSending(false);
    showMessage(problem
      ? `Sent ${sentCount} of ${plural(reminders.length, "reminder")}. ${problem}`
      : `${plural(sentCount, "reminder")} sent to the test inbox.`);
  }

  return (
    <span className="reminder-send">
      <button type="button" className="btn btn-default btn-sm" disabled={isSending} onClick={send}>
        <Icon name="outgoing_mail" />Send due reminders
      </button>
      <span className="hint">The app sends these automatically.</span>
    </span>
  );
}
