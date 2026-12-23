# Design system

The mockup looks like eAgency on purpose. It uses Bootstrap 3.3.7, as eAgency does, with its own styles on top in `shared/styles/mandate-review.css`.

**When advice conflicts, follow this order:**

1. Accessibility requirements
2. [decisions.md](decisions.md)
3. This page, and the patterns already in the mockup
4. The Ontario Design System
5. Advice from a Copilot skill

A skill may suggest a bolder look, a new font or more white space. This is a work tool that people already know, so keep the current look unless the business asks for a change.

## Colours

Use the names, not the codes, so a change reaches every page.

| Name | Colour | Used for |
|---|---|---|
| `--teal-700` | `#006060` | Main buttons, links, the selected tab |
| `--teal-900`, `--teal-950` | `#004d40`, `#00332e` | Hover and pressed |
| `--teal-500` | `#317773` | Account menu text |
| `--teal-50` | `#e6f2f1` | Light highlight |
| `--ink` | `#1a1a1a` | Text |
| `--ink-2`, `--ink-3` | `#3e4848`, `#535959` | Hints and secondary text |
| `--line`, `--line-2` | `#cccccc`, `#e6e6e6` | Borders |
| `--panel`, `--alt` | `#e6e6e6`, `#f2f2f2` | Panel headers, soft backgrounds |
| `--error`, `--error-bg` | `#b3120c`, `#fdecea` | Errors and overdue |

Never use colour alone. Every status has an icon and words.

## Text

- Fonts: Raleway, then Open Sans, Helvetica. Nothing is downloaded, so a computer without Raleway shows the next one. This matches the live app.
- Sizes: page title 2rem, section 1.375rem, small heading 1.125rem, body 1rem. Use `rem`, so text grows with the browser setting.

## Pieces to reuse

Look here before you build something new. They are in `shared/components/`.

| Need | Use |
|---|---|
| Any form field | `TextField`, `TextAreaField`, `SelectField`, `DateField`, `RadioGroup` in `FormFields.tsx` |
| Fields that belong to one question | `FieldGroup` |
| Errors at the top of a form | `ErrorSummary` |
| Choosing people | `ContactPicker` |
| Review or minute status | `StatusChip`, `MinuteStatusChip`, `OverdueChip` in `Labels.tsx` |
| Who acts next | `OwnerBadge` |
| Dates | `DueDate`, `DueDateMissing` |
| Label and value pairs | `Facts` |
| A message in a box | `Notice` |
| A table | `ScrollableTable` |
| The five steps | `ReviewTimeline` |
| An icon | `<Icon name="save" />` |

From `useMockup()`:

| Need | Use |
|---|---|
| Ask before an action | `confirm({ title, body, confirmLabel, onConfirm })` |
| A green message after an action | `showMessage(text)`, or `showMessageAndEmail(...)` |
| Tell a screen reader about a small change | `announce(text)` |

**A new icon:** save the SVG from [Google Material Symbols](https://fonts.google.com/icons) in `shared/icons/`, and use the file name.

## Layout classes

| Class | What it is |
|---|---|
| `panel-bar` | Section with a grey header |
| `panel-mr` | Section with a border |
| `fgrid` | Form columns that stack on a narrow screen |
| `rec-layout`, `rec-main`, `rec-rail` | Main column with a side column |
| `form-actions` | Row of buttons |
| `hint`, `sr-only` | Quiet text, and text for screen readers only |

## How screens behave

- **One main button.** The filled button is the next step. Others are outlined.
- **Say what will happen.** Before an email is sent, name who gets it. After an action, say what happened.
- **Do not disable a button without a reason.** Let people select it, then list what is missing with links.
- **Pages, not pop-ups.** A dialog is only for a short question.
- **Errors** say how to fix the problem, and stay beside the field.
- **Empty lists** say why they are empty, and what to do.
- **Hide what a role cannot use.** Do not show it greyed out.

## Words

Write short, plain sentences. Start a button with a verb: "Release to the ministry", not "Submit".

Use the same word everywhere: *minute*, *report back*, *TBS Feedback*, *milestone dates*. Status names come from `shared/wording.ts`.

Dates look like "Nov 3, 2026".

## Narrow screens

The layout changes at 75, 62, 60, 40 and 30 rem. Tables scroll sideways inside their own box. The page itself never does, down to 320 pixels.
