import type { ReactNode } from "react";

/**
 * A table that scrolls sideways on a narrow screen instead of stretching the page.
 * tabIndex lets keyboard users reach it and scroll with the arrow keys (WCAG 2.1.1).
 */
export function ScrollableTable({ label, caption, isPlain, describedBy, className = "", children }: {
  /** Names the scrolling area for screen readers. */
  label: string;
  caption: string;
  /** No border, for a table that already sits inside a bordered panel. */
  isPlain?: boolean;
  describedBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={isPlain ? "table-wrap table-wrap--plain" : "table-wrap"} tabIndex={0} role="region" aria-label={label}>
      <table className={`mr ${className}`} aria-describedby={describedBy}>
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}
