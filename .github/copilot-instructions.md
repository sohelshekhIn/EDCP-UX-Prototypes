# Instructions for Copilot

This repo holds interactive mockups for eAgency's Mandate Review module. They are for showing and testing ideas with the business. They are not the product. The person you are helping may be new to React and Vite, so explain in plain words.

## Read first

| Before you | Read |
|---|---|
| Change a rule, status, field or email | `docs/business-workflow.md` and `docs/decisions.md` |
| Change a screen | `docs/design-system.md` |
| Change any code | `docs/working-with-the-mockups.md` |
| Talk about accessibility | `docs/accessibility.md` |
| Talk about the live eAgency code | `docs/eagency-research.md` |

If two sources disagree: the newest decision wins, then the mockup, then the PBIs. If a decision and the mockup disagree, ask.

## Rules

- **Do not invent business rules.** If a rule is missing or unclear, ask one short question. If the user wants to go on without an answer, mark it as an assumption in `docs/decisions.md`.
- **Do not bring back** anything under "Replaced decisions" in `docs/decisions.md`.
- **Keep the eAgency look.** Restyle only when asked.
- Only Mandate Review is in scope. Outstanding Items is not.
- Use made-up names and data in the mockup, playground, emails and tests. Never add real records, passwords or private keys anywhere.
- In `docs/`, name the person who said or decided something, with the meeting and time. Never guess a name. Leave out contact details.
- Do not send a real email while testing. Use the email gallery or the checks.
- Do not commit, push or install a package unless the user asks.

## Code

- React, TypeScript and Vite. Source is in `prototypes/eagency/mandate-review/`.
- Business rules go in `shared/rules/`, not in a screen. The mockup and the playground both use them.
- Reuse `shared/components/` and the classes in `mandate-review.css` before you write new ones. Use the fields in `FormFields.tsx`, not a bare `<input>`.
- Use clear, full names. Write a comment only for a reason the code cannot show.
- Make the smallest change that does the job. No new library when the browser or React can do it.
- Do not edit `exports/`. It is generated.
- Do not create extra documents or scripts unless asked.

## Before you say it is done

1. Run `npm run check:types` and `npm run check:rules`. For a change to a screen, run `npm run check`.
2. If a rule changed, update its test, `docs/business-workflow.md`, `docs/decisions.md` and the playground's explanations.
3. Say what changed, what you checked, and what a person still needs to check. Never say that something is accessible or passed if you did not run the check.

## Skills

Skills are in `.github/skills/`. Use one when it fits the task, not every time. `docs/` wins over any skill.

| Task | Skill |
|---|---|
| Think through a problem or a user's path | `intent`, then the one it suggests |
| Improve wording | `articulate` |
| Find usability problems | `evaluate` |
| Improve an existing screen | `impeccable` |
| Design a new screen | `wireframe`, then `frontend-design` |
| Check one change for accessibility | `accessibility-lead` |
| Full accessibility audit | `web-accessibility-wizard` |

## Impeccable

The full skill is in `.github/skills/impeccable/`, including the launcher. On Windows, run `.github/skills/impeccable/scripts/impeccable.cmd`. The first run downloads a checksum-verified engine into the user cache. If that download fails, say so and continue from the guidance and the docs.

Keep the eAgency look unless the user asks for a redesign. Do not run `impeccable init` or `impeccable document` unless asked. Do not edit `exports/`. Live mode writes source, so only the Prototype Developer should accept a live change.
