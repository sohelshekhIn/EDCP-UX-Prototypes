import { todayIso } from "../shared/rules/dates";

type Cell = string | number | null;

/** Downloads rows as a CSV file, which Excel opens. The date is added to the file name and the first row. */
export function exportSpreadsheet(name: string, cycleLabel: string, headings: string[], rows: Cell[][]) {
  const allRows: Cell[][] = [["Generated", todayIso()], ["Cycle", cycleLabel], [], headings, ...rows];
  const csv = allRows.map(row => row.map(toCsvCell).join(",")).join("\r\n");
  const link = document.createElement("a");
  // Excel needs the first character (a byte order mark) to read accents and dashes correctly.
  link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  link.download = `${name}-${todayIso()}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

/** Puts quotes around each value. A leading apostrophe stops Excel from running typed text as a formula. */
function toCsvCell(value: Cell) {
  const text = String(value ?? "");
  const safeText = typeof value === "string" && /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replaceAll('"', '""')}"`;
}
