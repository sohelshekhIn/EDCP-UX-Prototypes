import { useEffect, useRef, useState, type FormEvent } from "react";
import { TextField } from "../shared/components/FormFields";
import { DEFAULT_EMAIL_SETTINGS, loadEmailSettings, saveEmailSettings, type EmailSettings } from "../shared/email/emailSettings";
import { useMockup } from "./MockupState";

/** Lets someone use their own EmailJS account in this browser. Set-up steps: docs/email-setup.md. */
export function EmailSettingsDialog({ onClose }: { onClose: () => void }) {
  const { announce } = useMockup();
  const dialog = useRef<HTMLDialogElement>(null);
  const [settings, setSettings] = useState(loadEmailSettings);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  const field = (id: string, label: string, key: keyof EmailSettings, type?: "email" | "url") => (
    <TextField id={id} label={label} type={type} value={settings[key]} onChange={value => setSettings({ ...settings, [key]: value })} />
  );

  function save(event: FormEvent) {
    event.preventDefault();
    const trimmed = Object.fromEntries(Object.entries(settings).map(([key, value]) => [key, value.trim()]));
    if (!saveEmailSettings(trimmed as unknown as EmailSettings)) {
      setSaveFailed(true);
      return;
    }
    announce("Email settings saved.");
    dialog.current?.close();
  }

  return (
    <dialog ref={dialog} className="email-dialog" aria-labelledby="email-settings-title" onClose={onClose}>
      <h2 id="email-settings-title">Email settings</h2>
      <p className="hint">Saved in this browser. Every mockup email goes to the test inbox.</p>
      <form onSubmit={save}>
        {field("email-public-key", "Public key", "publicKey")}
        {field("email-service", "Service ID", "serviceId")}
        {field("email-template", "Template ID", "templateId")}
        {field("email-inbox", "Test inbox", "testInbox", "email")}
        {field("email-logo", "Logo URL", "logoUrl", "url")}
        {saveFailed && <p className="field-error" role="alert">This browser does not allow the page to save settings.</p>}
        <div className="dlg-actions">
          <button type="button" className="btn btn-default" onClick={() => setSettings(DEFAULT_EMAIL_SETTINGS)}>Use the project settings</button>
          <button type="button" className="btn btn-default" onClick={() => dialog.current?.close()}>Cancel</button>
          <button type="submit" className="btn btn-primary">Save</button>
        </div>
      </form>
    </dialog>
  );
}
