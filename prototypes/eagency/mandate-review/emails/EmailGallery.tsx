// Shows every email, in English and French, with sample data. This page never sends anything.

import { useState } from "react";
import logo from "../shared/assets/logo-ontario.png";
import { Facts } from "../shared/components/Labels";
import { SelectField } from "../shared/components/FormFields";
import { EMAIL_CONTENT, type EmailKind } from "../shared/email/emailContent";
import { renderEmail } from "../shared/email/renderEmail";
import { emailSamples } from "./emailSamples";

export function EmailGallery() {
  const samples = emailSamples();
  const [index, setIndex] = useState(0);
  const { kind, variant, data } = samples[index];
  const content = EMAIL_CONTENT[kind];
  const { subject, html } = renderEmail(kind, data, {
    recipient: "jamie.carter@ontario.ca",
    // The built-in logo shows offline. A real email uses the web address in emailSettings.ts.
    logoUrl: logo,
    mockupUrl: "https://example.ca/mockup.html",
  });

  return (
    <main className="mr-page">
      <h1>Mandate Review emails</h1>
      <p>Each message is English, then French. Links do not work in this preview, and nothing is sent.</p>
      <div className="form-narrow">
        <SelectField id="email" label="Email" value={String(index)} onChange={value => setIndex(Number(value))}>
          {samples.map((sample, position) => (
            <option key={position} value={position}>{optionLabel(sample.kind, sample.variant)}</option>
          ))}
        </SelectField>
      </div>
      <section className="panel-mr" aria-labelledby="email-heading">
        <h2 id="email-heading">{optionLabel(kind, variant)}</h2>
        <Facts rows={[["Subject", subject], ["Sent when", content.sentWhen], ["Sent to", content.sentTo]]} />
      </section>
      <iframe
        className="email-preview" title={`Preview: ${optionLabel(kind, variant)}`} sandbox="allow-same-origin"
        srcDoc={`<!doctype html><html lang="en"><title>${subject}</title><body style="margin:0">${html}</body></html>`}
        onLoad={event => { event.currentTarget.style.height = `${event.currentTarget.contentDocument!.body.scrollHeight + 20}px`; }}
      />
    </main>
  );
}

function optionLabel(kind: EmailKind, variant?: string) {
  const title = EMAIL_CONTENT[kind].subject.replace("eAgency Mandate Review – ", "");
  return variant ? `${title} (${variant})` : title;
}
