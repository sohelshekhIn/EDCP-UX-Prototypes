// Search, add and remove contacts. Used for AGU contacts and ministry contacts.

import { useRef, useState, type KeyboardEvent } from "react";
import type { ContactOption } from "../rules/reviews";
import { plural } from "../rules/dates";

export function ContactPicker({ inputId, options, selectedIds, onChange, emptyText, announce }: {
  inputId: string;
  options: ContactOption[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  emptyText: string;
  announce: (message: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [isBrowsing, setIsBrowsing] = useState(false);
  const searchBox = useRef<HTMLInputElement>(null);
  const resultList = useRef<HTMLUListElement>(null);

  const query = search.trim().toLowerCase();
  const selected = options.filter(option => selectedIds.includes(option.id));
  const available = options.filter(option => !selectedIds.includes(option.id));
  const matches = available.filter(option => option.name.toLowerCase().includes(query));
  const showResults = (isBrowsing || Boolean(query)) && matches.length > 0;

  function add(option: ContactOption) {
    const ids = [...selectedIds, option.id];
    onChange(ids);
    setSearch("");
    announce(`${option.name} added. ${plural(ids.length, "contact")} chosen.`);
    searchBox.current?.focus();
  }

  function remove(option: ContactOption) {
    onChange(selectedIds.filter(id => id !== option.id));
    announce(`${option.name} removed.`);
    searchBox.current?.focus();
  }

  /** The arrow keys move between the search box and the Add buttons. */
  function moveWithArrows(event: KeyboardEvent) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const buttons = [...(resultList.current?.querySelectorAll("button") ?? [])];
    const position = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const target = event.key === "ArrowDown" ? buttons[position + 1] : (buttons[position - 1] ?? searchBox.current);
    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

  return (
    <div onKeyDown={moveWithArrows}>
      {selected.length ? (
        <ul className="contact-list">
          {selected.map(option => (
            <li key={option.id}>
              <span className="who">{option.name}</span>
              <button type="button" className="btn btn-default btn-sm" onClick={() => remove(option)}>
                Remove<span className="sr-only"> {option.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="hint">{emptyText}</p>}

      {options.length > 0 && (
        <>
          <div className="form-group">
            <label htmlFor={inputId}>Find a contact</label>
            <input
              id={inputId} ref={searchBox} className="form-control" type="text" autoComplete="off"
              value={search} onChange={event => setSearch(event.target.value)}
            />
          </div>
          {showResults && (
            <ul className="contact-list contact-results" ref={resultList}>
              {matches.map(option => (
                <li key={option.id}>
                  <span className="who">{option.name}{option.hint && <span className="sub">{option.hint}</span>}</span>
                  <button type="button" className="btn btn-default btn-sm" onClick={() => add(option)}>
                    Add<span className="sr-only"> {option.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {query && available.length > 0 && !matches.length && <p className="hint">No contact named {search.trim()}.</p>}
          <details open={isBrowsing} onToggle={event => setIsBrowsing(event.currentTarget.open)}>
            <summary>Browse all contacts</summary>
          </details>
        </>
      )}
      {!available.length && <p className="hint">Everyone available is already on the team.</p>}
      <p className="hint">Automation, system, and read-only accounts are not listed.</p>
    </div>
  );
}
