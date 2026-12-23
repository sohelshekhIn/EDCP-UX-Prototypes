import { useRef, useState } from "react";
import { FieldGroup } from "../../shared/components/FormFields";
import { Icon } from "../../shared/components/Icon";
import { MinistryOptions } from "../../shared/components/Labels";
import { AGENCIES, MINISTRIES } from "../../shared/data/referenceLists";
import { findAgency } from "../../shared/rules/reviews";
import { useMockup } from "../MockupState";

/** Chooses the other agencies in a joint review. The first id is the main agency, chosen above. */
export function JointAgencyPicker({ agencyIds, onChange, error }: {
  agencyIds: number[];
  onChange: (agencyIds: number[]) => void;
  error?: string;
}) {
  const { announce } = useMockup();
  const [search, setSearch] = useState("");
  const [ministryId, setMinistryId] = useState("");
  const searchBox = useRef<HTMLInputElement>(null);
  const pills = useRef<HTMLUListElement>(null);
  const [mainAgencyId, ...pickedIds] = agencyIds;

  const others = AGENCIES.filter(agency => agency.id !== mainAgencyId).toSorted((a, b) => a.name.localeCompare(b.name));
  const matches = others.filter(agency =>
    agency.name.toLowerCase().includes(search.trim().toLowerCase()) && (!ministryId || agency.ministryId === ministryId));

  function toggle(id: number) {
    onChange(agencyIds.includes(id) ? agencyIds.filter(item => item !== id) : [...agencyIds, id]);
  }

  function removePill(id: number, position: number) {
    // Move focus before the button disappears: to the next pill, the previous one, or the search box.
    const buttons = pills.current?.querySelectorAll("button") ?? [];
    (buttons[position + 1] ?? buttons[position - 1] ?? searchBox.current)?.focus();
    toggle(id);
    announce(`${findAgency(id).name} removed from the joint review.`);
  }

  return (
    <FieldGroup id="joint-agencies" label="Other agencies in this joint review" required="choose at least one" error={error}>
      <div className="picker-tools" role="search" aria-label="Find agencies for the joint review">
        <div className="form-group">
          <label htmlFor="joint-search">Search agencies</label>
          <input
            id="joint-search" ref={searchBox} className="form-control" type="search" autoComplete="off"
            value={search} onChange={event => setSearch(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="joint-ministry">Ministry</label>
          <select id="joint-ministry" className="form-control" value={ministryId} onChange={event => setMinistryId(event.target.value)}>
            <option value="">All ministries</option>
            <MinistryOptions />
          </select>
        </div>
        <p className="picker-count" aria-live="polite">{pickedIds.length} selected</p>
      </div>
      {pickedIds.length > 0 && (
        <ul className="picked" ref={pills} aria-label="Agencies added to this joint review">
          {pickedIds.map((id, position) => (
            <li key={id}>
              <span className="pill">
                {findAgency(id).name}
                <button type="button" aria-label={`Remove ${findAgency(id).name}`} onClick={() => removePill(id, position)}><Icon name="close" /></button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="joint-list">
        {!mainAgencyId && <p className="hint">Choose the main agency first.</p>}
        {mainAgencyId && matches.map(agency => (
          <label key={agency.id} className="choice">
            <input type="checkbox" checked={agencyIds.includes(agency.id)} onChange={() => toggle(agency.id)} />
            <span>{agency.name}<small>{agency.type} · {MINISTRIES[agency.ministryId]}</small></span>
          </label>
        ))}
        {mainAgencyId && !matches.length && <p className="hint">No agencies match. Clear the search or choose All ministries.</p>}
      </div>
    </FieldGroup>
  );
}
