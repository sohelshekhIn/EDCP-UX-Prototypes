# Accessibility

## What we have to meet

| Level | Why |
|---|---|
| WCAG 2.0 AA | The law: AODA, [Ontario Regulation 191/11](https://www.ontario.ca/laws/regulation/110191), section 14 |
| **WCAG 2.1 AA** | This project's requirement |
| WCAG 2.2 AA | What the automated checks use. It covers the other two |

## What the checks do

**Run checks** opens the exported pages and tests them with axe:

- 17 AGB screens and 5 ministry screens
- A form with errors, the dialogs and the account menu
- The playground and the email gallery
- Reflow at 640 and 320 CSS pixels (equivalent widths for 200% and 400% zoom in a 1280-pixel window), with WCAG text spacing applied. This checks for page-wide horizontal scrolling on the tested AGB and ministry screens, playground and gallery
- Moving through the record tabs and the account menu with the keyboard
- Keyboard focus, account-menu dismissal and selected-cycle styling in Chromium's forced-colours mode
- All 13 email samples at phone width in Chromium, with the logo images unavailable

**Passing does not prove that a screen is accessible.** Automated tools find only some problems. They cannot tell if the reading order makes sense or if an error message helps.

## What a person has to check

Do this for each screen you changed, and for the whole mockup before a formal sign-off.

| Check | How | It passes when |
|---|---|---|
| Keyboard | Put the mouse away. Use Tab, Shift+Tab, Enter, Space, arrows and Esc | You can reach and use everything, always see where you are, and never get stuck |
| Focus | Open a screen, save a form with errors, close a dialog | Focus goes to the heading, the error list, and the button you came from |
| Screen reader | [NVDA](https://www.nvaccess.org/) with Edge or Chrome | It reads names, statuses, errors and messages, and the order makes sense |
| Zoom | Browser at 200%, then 400% | Nothing is cut off or overlaps |
| Text spacing | A text spacing bookmarklet, WCAG 1.4.12 | Nothing is cut off |
| High contrast | Windows contrast themes | Text, borders, icons and focus are still visible |
| Emails | Outlook, with images off, and a phone | It reads well, and the links make sense |

For a full screen reader pass, do these three tasks:

Open the exported mockup with the browser offline to run these workflows without sending real email. The actions still save in the prototype for that session; expect a notice that the email wasn't sent.

1. As AGB, create a review, record the dates, add a minute and release it.
2. As a ministry, find the minute and submit a response. Leave a field empty first.
3. As AGB, send it back with TBS Feedback.

## What has been checked so far

| When | What | Result |
|---|---|---|
| Nov 10, 2026 | The **old** single-file mockup: axe on 154 screen states, and checks by hand. Two reports | No open failures. The totals in one report do not match each other |
| Dec 23, 2026 | This React version: the automated checks above | Pass |
| Dec 23, 2026 | React version: Chromium reflow with text spacing, targeted forced-colours keyboard checks, and phone-width bilingual email previews with missing images | Pass after fixes to focus visibility, account-menu dismissal and email layout |
| Not done | NVDA listening pass, a visual pass at real browser zoom and with text spacing, Windows contrast themes, and Outlook/mobile email clients | Browser checks do not replace these |
| Not done | Testing by people who use assistive technology | |

The November reports do not cover this version. Do not use them as proof for it.

When you finish a manual check, add a row with the date, the screens, the tools and what you found.

## Rules for new work

- Use the fields in `FormFields.tsx`. They already connect the label, hint and error.
- Use a real `<button>` for actions and `<a>` for links.
- Buttons are at least 44 pixels high.
- Text needs a contrast of 4.5 to 1. Borders of fields and icons need 3 to 1.
- Give repeated buttons a full name: `Open<span className="sr-only"> {name}</span>`.
- After something changes without a new page, call `announce()`.
- Mark French text with `lang="fr"`.
- Add new screens to `tests/accessibility.spec.ts`.

## Help from Copilot

- **Accessibility Auditor** agent: reviews one screen or change.
- `web-accessibility-wizard` skill: a longer, guided audit.

Copilot can miss problems and report ones that are not real. Check each finding on the screen. Neither one replaces a person with a keyboard and a screen reader.
