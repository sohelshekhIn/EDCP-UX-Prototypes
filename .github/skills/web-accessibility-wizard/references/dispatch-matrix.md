# Dispatch matrix: web-accessibility-wizard

> Changed for this repository: only the skills in `.github/skills` are listed.

Generated from skill frontmatter by `scripts/build-dispatch-matrices.mjs`.
Do not edit by hand; change a skill's `metadata.domain` instead.

Every skill this router can dispatch. They are invisible to the model by
design, so this file is the only place they are named. Dispatch by the
prompt shape in SKILL.md, never by pasting a body.

## Specialists

The reviewing skills in these domains, with the task each one answers.
A skill whose output is findings returns findings JSON and edits nothing; one whose output is artifact writes the files it describes.

| Skill | Use it for |
|---|---|
| `alt-text-headings` | Alt text, SVGs, figures, charts, heading order, page titles and landmarks. |
| `aria-specialist` | ARIA roles, states and properties for custom widgets and dynamic content. |
| `cognitive-accessibility` | Plain language, WCAG 2.2 cognitive criteria, COGA guidance and auth UX. |
| `compliance-mapping` | Map findings to Section 508, EN 301 549, EAA, ADA, AODA; build a VPAT. |
| `contrast-master` | Color contrast, themes, dark mode, non-text contrast and color-only meaning. |
| `design-system-auditor` | Check color, focus ring, spacing and motion tokens before they reach UI. |
| `email-accessibility` | HTML email accessibility under email client rendering constraints. |
| `forms-specialist` | Labels, validation, error handling, multi-step wizards and autocomplete. |
| `i18n-accessibility` | Right-to-left and language: dir, lang tags, bidi text, icon mirroring. |
| `keyboard-navigator` | Tab order, focus management, shortcuts, skip links and focus visibility. |
| `link-checker` | Find vague link text such as click here, read more or a bare URL. |
| `live-region-controller` | Announce dynamic updates: live regions, toasts, loading states and results. |
| `modal-specialist` | Dialogs, drawers, popovers and overlays: focus trap, return and dismissal. |
| `screen-reader-lab` | Simulate screen reader narration of HTML or JSX, step by step. |
| `tables-data-specialist` | Data tables and grids: headers, scope, captions, sorting and complex tables. |
| `testing-coach` | How to test: screen readers, keyboard passes, automated checks and CI. |
| `text-quality-reviewer` | Catch weak alt text, aria-labels and button names, and template leftovers. |
| `wcag-guide` | Explain WCAG 2.2 criteria, conformance levels and what changed. |

## Helpers

The mechanical skills in these domains: discovery, scanning, export and
configuration. Dispatch these without asking the user first.

| Skill | Use it for |
|---|---|
| `cross-page-analyzer` | cross-page patterns, severity scoring, scorecards. |
| `web-csv-reporter` | export web findings to CSV with Deque University links. |
| `web-issue-fixer` | apply approved web accessibility fixes to source. |

## Outside this router

Hand off rather than improvise when the task leaves these domains:

- `accessibility-lead` - web, cross-cutting
