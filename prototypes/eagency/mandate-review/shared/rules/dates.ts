// Dates are "YYYY-MM-DD" text. In that form, comparing the text also compares the dates.

const DAY_IN_MS = 86_400_000;
const twoDigits = (value: number) => String(value).padStart(2, "0");

export function todayIso(now = new Date()) {
  return `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
}

/** Date and time, so two minutes added on the same day keep their order. */
export function timestamp(now = new Date()) {
  return `${todayIso(now)}T${twoDigits(now.getHours())}:${twoDigits(now.getMinutes())}:${twoDigits(now.getSeconds())}`;
}

/** Reads the date in local time. new Date("2026-11-03") would read it as UTC and show November 2 in Ontario. */
function toDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(iso: string | null | undefined) {
  return iso ? toDate(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
}

export function formatDateFrench(iso: string | null | undefined) {
  return iso ? toDate(iso).toLocaleDateString("fr-CA", { month: "long", day: "numeric", year: "numeric" }) : "";
}

/** Whole days from today. Negative when the date has passed. */
export function daysUntil(iso: string) {
  return Math.round((toDate(iso).getTime() - toDate(todayIso()).getTime()) / DAY_IN_MS);
}

export function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export function describeDueDate(iso: string) {
  const days = daysUntil(iso);
  if (days < 0) return { text: `${plural(-days, "day")} overdue`, isLate: true };
  if (days === 0) return { text: "Due today", isLate: true };
  return { text: `In ${plural(days, "day")}`, isLate: false };
}
