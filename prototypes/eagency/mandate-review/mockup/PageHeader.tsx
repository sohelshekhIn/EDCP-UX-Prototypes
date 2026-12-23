// The eAgency header: home, Switch Account and Email settings.
// Switch Account and Email settings exist only in the mockup.

import { useEffect, useRef, useState } from "react";
import logo from "../shared/assets/logo-ontario.png";
import { Icon } from "../shared/components/Icon";
import { EmailSettingsDialog } from "./EmailSettingsDialog";
import { ACCOUNTS, USER_NAME, useMockup } from "./MockupState";

export function PageHeader() {
  const { account, announce } = useMockup();
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const notActive = () => announce("Not active in the mockup.");
  return (
    <header className="mr-header">
      <div className="mr-topbar">
        <a className="brand" href="#dashboard"><img src={logo} alt="Ontario, eAgency home" /></a>
        <ul className="mr-topnav">
          <li><a href="#dashboard"><Icon name="home" />Home</a></li>
          <li><AccountMenu /></li>
          <li><button type="button" className="header-link" onClick={() => setIsEditingEmail(true)}>Email settings</button></li>
          <li>
            <button type="button" className="btn btn-default mr-welcome" title="My account and sign out (not active in the mockup)" onClick={notActive}>
              <Icon name="person" /><span>Welcome, {USER_NAME}</span><span className="caret" aria-hidden="true" />
            </button>
          </li>
          <li><button type="button" className="header-link" lang="fr" onClick={notActive}>Français</button></li>
        </ul>
      </div>
      <div className="subNav"><p className="subNav__org">{account.label}</p></div>
      {isEditingEmail && <EmailSettingsDialog onClose={() => setIsEditingEmail(false)} />}
    </header>
  );
}

function AccountMenu() {
  const { account, switchAccount } = useMockup();
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    container.current?.querySelector<HTMLElement>("[aria-current]")?.focus();
    const closeOnClickOutside = (event: MouseEvent) => {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("click", closeOnClickOutside);
    return () => document.removeEventListener("click", closeOnClickOutside);
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    button.current?.focus();
  }

  return (
    <div
      className="switch-acct" ref={container}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={event => { if (event.key === "Escape" && isOpen) { event.preventDefault(); close(); } }}
    >
      <button
        type="button" ref={button} aria-expanded={isOpen} aria-controls="account-menu"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
      >
        <Icon name="apartment" />Switch Account<span className="caret" aria-hidden="true" />
      </button>
      <ul id="account-menu" className="switch-menu" hidden={!isOpen}>
        {ACCOUNTS.map(item => (
          <li key={item.label}>
            <button
              type="button" aria-current={item === account || undefined}
              onClick={() => { setIsOpen(false); switchAccount(item); }}
            >
              <span style={{ visibility: item === account ? undefined : "hidden" }}><Icon name="check" /></span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
