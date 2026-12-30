# Working with the mockups

For setup, start with the [README](../README.md).

## The three pages

| Page | Use it to |
|---|---|
| Mockup | Click through the whole module as AGB or a ministry |
| Playground | Change dates and minutes, and see which status and next action the rules give |
| Email gallery | Read all nine emails in English and French, without sending any |

**Switch Account** in the mockup changes who you are: AGB, or one of three ministries.

Everything is sample data in memory. **Reloading the page undoes every change.** Only the email settings are remembered.

## How the tools fit together

- **React** builds the screens from small reusable pieces called components. A `.tsx` file is a component: HTML-like code with TypeScript around it.
- **Vite** runs the preview and makes the export. You do not write any Vite code.
- **TypeScript** points out mistakes, such as a misspelled field, before you run anything.

## Folders

Everything is in `prototypes/eagency/mandate-review/`.

| Folder | What is there |
|---|---|
| `mockup/` | The mockup. One file for each screen in `screens/` |
| `playground/`, `emails/` | The other two pages |
| `shared/rules/` | Business rules. No screen code |
| `shared/wording.ts` | Status names and wording used in more than one place |
| `shared/data/` | Sample reviews, agencies, contacts, pillars and themes |
| `shared/components/` | Form fields, labels, dialogs, tables |
| `shared/email/` | Email wording, layout and sending |
| `shared/styles/` | The styles |
| `tests/` | The checks |

All three pages use `shared/`, so one change updates all of them.

## I want to change...

| Change | Where |
|---|---|
| A status name | `shared/wording.ts`. For a minute status, see below |
| A heading, label or hint on one screen | That screen in `mockup/screens/`. Search for the words |
| When a status changes | `shared/rules/reviewStatus.ts` or `minutes.ts` |
| The next action | `shared/rules/nextAction.ts` |
| Whether a field is required | `shared/rules/validation.ts`, and `required` on the field in the screen |
| An email | `shared/email/emailContent.ts` |
| A sample review | `shared/data/sampleReviews.ts` |
| Colours or spacing | `shared/styles/mandate-review.css`. See [design-system.md](design-system.md) |

**Renaming a minute status:** the name itself is used in the code. Change it in `shared/types.ts`, and **Run checks** then lists the other places. Also search the docs and tests for the old name.

**If you change a business rule,** also update its test, [business-workflow.md](business-workflow.md) and [decisions.md](decisions.md). The playground's written explanations and diagrams are in `playground/explanations.ts` and `diagrams.ts`, and they do not update on their own.

## Add a field

Example: a "File number" on the setup screen.

1. Add `fileNumber: string` to `Review` in `shared/types.ts`.
2. **Run checks** now points to every place that builds a review. Add a value there: `blankReview` in `ReviewSetup.tsx`, and the sample reviews.
3. Add a `TextField` in `ReviewSetup.tsx`. Copy one that is already there.
4. If it is required, add a line to `validateSetup` in `validation.ts`. Use the same `id` as the field, so the error can move focus to it.
5. Show it in `SetupTab` in `AgencyRecord.tsx`.

## Add a screen

1. Create a file in `mockup/screens/`. Copy a small one such as `MinuteForm.tsx`.
2. Add its address in `mockup/App.tsx`. If only AGB may open it, add it to `AGB_ONLY_SCREENS`.
3. Give it one `<h2 className="view-title" tabIndex={-1}>`. Focus moves there when the screen opens.
4. Add its address to `tests/accessibility.spec.ts`.

## Links to a screen

Add one of these to the end of the address. Useful in an email or a meeting.

| Address | Screen |
|---|---|
| `#dashboard` | Dashboard |
| `#create` | Create a review |
| `#summary` | Summary |
| `#record/MR-2026-02` | A review |
| `#dates/MR-2026-02` | Its milestone dates |
| `#edit/MR-2026-02` | Its setup |
| `#minute/MR-2026-02/N1` | A minute |

A link always opens as AGB.

## Checks

**Run checks** does all of this, in order, and stops at the first problem:

1. Types and code rules
2. Business rules and emails
3. Export
4. The exported pages in a browser: the main tasks, accessibility, and narrow screens

For one part only, use the terminal: `npm run check:rules` is the fastest. `npm run check:screens` tests the exported files, so run `npm run export` before it.

The checks set the date to November 3, 2026, block the internet, and never send an email.

If a check fails, read the first error. Decide whether the code or the check is wrong. Do not change a check only to make it pass.

## Share the mockup

Run **Export HTML**. Three files appear in `exports/`. Each one works alone with a double-click and needs no installation.

- Do not edit them. The next export replaces them.
- They contain the email settings. Read [email-setup.md](email-setup.md#what-is-public-and-what-must-never-be-added) before you share them.

## Good to know about dates

The sample reviews are set around November 3, 2026, but the mockup uses today's date. As time passes, more items show as overdue. To refresh them for a demo, change the dates in `sampleReviews.ts`. Some tests use those dates, so run the checks after.

From January 1, 2027, the cycle label "Current" moves to 2027–2032. All the samples are in 2021–2026, and the mockup still opens there. New reviews get numbers that start with `MR-2027-`.

## If something goes wrong

| Problem | Try |
|---|---|
| Red underlines: "Cannot find module 'react/jsx-runtime'" | Run **First-time setup**, then **Developer: Reload Window**. Open the `EDCP-UX-Prototypes` folder itself, not the folder above it |
| "npm is not recognized" | Install Node.js 22.12 or newer, then restart VS Code |
| "running scripts is disabled on this system" | Use the VS Code tasks. In a terminal, type `npm.cmd` instead of `npm` |
| Setup is slow, or files are locked | Move the folder out of OneDrive, for example to `C:\dev` |
| Setup cannot download the test browser | The network may block it. The preview and the export still work. **Run checks** stops at the last part |
| Impeccable cannot start | The first run downloads a program into `%USERPROFILE%\.impeccable`. If the network blocks that, Copilot can still use the written guidance. Do not install the Marketplace extension beside this repo skill |
| Impeccable cannot scan the preview | It looks for Google Chrome first. If that browser does not start, set `IMPECCABLE_BROWSER` to the Chromium that **First-time setup** installed, under `%LOCALAPPDATA%\ms-playwright\` |
| The preview shows an error | It names the file and line. Fix it and save |
| Checks cannot find an exported file | Run **Export HTML** first |

The checks use their own browser because government policy blocks tests from controlling Edge. Look at the mockup in Edge yourself before a demo.
