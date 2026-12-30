// Small labels used in tables, headers and the side panel.

import { Fragment } from "react";
import { MINISTRIES } from "../data/referenceLists";
import { daysUntil, describeDueDate, formatDate, plural } from "../rules/dates";
import { isOverdue, themeOf } from "../rules/minutes";
import type { NextAction } from "../rules/nextAction";
import { findAgency } from "../rules/reviews";
import type { Minute, MinuteProgress, ReviewStatus, Stream } from "../types";
import { DUE_DATE_MISSING, MINUTE_STATUS, REVIEW_STATUS, STREAMS } from "../wording";
import { Icon } from "./Icon";

export function StatusChip({ status }: { status: ReviewStatus }) {
  const { label, icon } = REVIEW_STATUS[status];
  return <span className={`chip st-${status}`}><Icon name={icon} />{label}</span>;
}

export function MinuteStatusChip({ status }: { status: MinuteProgress["status"] }) {
  const { style, icon } = MINUTE_STATUS[status];
  return <span className={`chip ${style}`}><Icon name={icon} />{status}</span>;
}

/** Shows how late the most overdue minute is. Shows nothing when none are overdue. */
export function OverdueChip({ minutes }: { minutes: MinuteProgress[] }) {
  const daysLate = minutes.filter(isOverdue).map(minute => -daysUntil(minute.dueDate!));
  if (!daysLate.length) return null;
  return <span className="chip st-overdue"><Icon name="schedule" />Overdue by {plural(Math.max(...daysLate), "day")}</span>;
}

export function StreamTag({ stream }: { stream: Stream }) {
  const isHighlighted = stream === "enhanced" || stream === "spending";
  return (
    <span className={isHighlighted ? "tag tag-enh" : "tag"}>
      {isHighlighted && <Icon name="star" />}{STREAMS[stream].label}
    </span>
  );
}

export function OwnerBadge({ owner }: { owner: NextAction["owner"] }) {
  return <span className={`owner owner-${owner}`}>{owner === "None" ? "No action" : owner}</span>;
}

/** Who has to act on a released minute that is not addressed yet. */
export const minuteOwner = (minute: MinuteProgress) =>
  minute.status === "AGB assessment required" ? "AGB" : "Ministry";

export function DueDate({ date }: { date: string | null }) {
  if (!date) return <span className="due-rel">No deadline</span>;
  const { text, isLate } = describeDueDate(date);
  return (
    <>
      <span className="due">{formatDate(date)}</span>
      <span className={isLate ? "due-rel is-late" : "due-rel"}>{text}</span>
    </>
  );
}

export const DueDateMissing = () => <span className="due-rel is-late">{DUE_DATE_MISSING}</span>;

export function AgencyName({ agencyId }: { agencyId: number }) {
  const agency = findAgency(agencyId);
  return <span className="agency">{agency.name}<span className="atype">{agency.type}</span></span>;
}

export function PillarAndTheme({ minute }: { minute: Minute }) {
  return (
    <>
      <span className="mline"><strong>Pillar:</strong> {minute.pillar || "Not set"}</span>{" "}
      <span className="mline"><strong>Theme:</strong> {themeOf(minute) || "Not set"}</span>
    </>
  );
}

export function MinistryOptions() {
  return Object.entries(MINISTRIES).map(([id, name]) => <option key={id} value={id}>{name}</option>);
}

/** The term and description pairs inside a <dl>. Rows with no value to show are left out. */
export function Facts({ rows, className = "facts" }: { rows: [string, React.ReactNode][]; className?: string }) {
  return (
    <dl className={className}>
      {rows.map(([term, description]) => (
        <Fragment key={term}><dt>{term}</dt><dd>{description}</dd></Fragment>
      ))}
    </dl>
  );
}

export function Notice({ kind, icon, title, alert, children }: {
  kind: "info" | "warn" | "error" | "ok";
  icon: string;
  title?: string;
  /** Read out as soon as it appears. */
  alert?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`notice notice-${kind}`} role={alert ? "alert" : undefined}>
      <Icon name={icon} />
      <div>{title && <h3>{title}</h3>}{children}</div>
    </div>
  );
}
