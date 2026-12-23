import { useCallback, useState } from "react";

/** Reads a short message aloud to screen reader users without moving focus. */
export function useAnnouncer() {
  const [spoken, setSpoken] = useState({ text: "", count: 0 });
  const announce = useCallback((text: string) => setSpoken(last => ({ text, count: last.count + 1 })), []);
  // The key replaces the text node, so the same message twice in a row is still read twice.
  const announcer = (
    <div className="sr-only" role="status" aria-live="polite"><span key={spoken.count}>{spoken.text}</span></div>
  );
  return { announce, announcer };
}
