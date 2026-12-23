import { useEffect, useRef, type ReactNode } from "react";

export interface Confirmation {
  title: string;
  body: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
}

/**
 * Asks before something that cannot be undone. The browser's own <dialog> keeps focus inside,
 * closes on Escape and puts focus back on the button that opened it.
 */
export function ConfirmDialog({ confirmation, onClose }: { confirmation: Confirmation | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (confirmation) dialog.current?.showModal();
  }, [confirmation]);

  function confirm() {
    dialog.current?.close(); // Close first, so focus is back on the page before the page changes.
    confirmation?.onConfirm();
  }

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="confirm-title" aria-describedby="confirm-body">
      <h2 id="confirm-title">{confirmation?.title}</h2>
      <div id="confirm-body">{confirmation?.body}</div>
      <div className="dlg-actions">
        {/* Cancel is first, so it gets focus. Pressing Enter by accident changes nothing. */}
        <button type="button" className="btn btn-default" onClick={() => dialog.current?.close()}>Cancel</button>
        <button type="button" className="btn btn-primary" onClick={confirm}>{confirmation?.confirmLabel}</button>
      </div>
    </dialog>
  );
}
