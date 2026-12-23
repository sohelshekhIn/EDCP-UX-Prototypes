# Where these skills come from

The skills in this folder were written by other people and copied here so Copilot can use them without a download. Licenses were checked on December 23, 2026.

| Skills | Source | License | Changed here |
|---|---|---|---|
| `articulate`, `blueprint`, `evaluate`, `fortify`, `include`, `intent`, `investigate`, `journey`, `localize`, `measure`, `organize`, `philosopher`, `present`, `specify`, `storytelling`, `strategize`, `transpose`, `wireframe` | [ghaida/intent](https://github.com/ghaida/intent) | CC0 1.0 (public domain) | No |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 4.13.20, tag `skill-v4.13.20`, copyright 2025 Paul Bakaus | Apache 2.0, in `impeccable/LICENSE` | Yes. A project note was added at the top of `SKILL.md` |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) | Apache 2.0, in `frontend-design/LICENSE.txt` | Yes. One note added at the top |
| `web-accessibility-wizard`, `accessibility-lead`, `a11y-core`, the accessibility specialists and the `kb-` reference skills | [Community-Access/accessibility-agents](https://github.com/Community-Access/accessibility-agents), copyright 2026 Taylor Arndt | MIT, in `a11y-core/LICENSE` | Yes. A note was added to the wizard and the lead, their lists name only the skills that are here, and two maintenance scripts and the `agents` settings were removed |

The Impeccable phone pages `reference/ios.md` and `reference/android.md` are distilled from ehmo's [platform-design-skills](https://github.com/ehmo/platform-design-skills) (Apple Human Interface Guidelines and Material Design 3 rules), rewritten in Impeccable's voice. That original work is MIT.

## What was left out, and why

- **Accessibility skills for phones, documents, video, WCAG AAA and GitHub scanning.** Nothing in these mockups needs them.
- **The accessibility toolkit's Playwright helpers.** They need a separate server. `npm run check:screens` does this work here.
- **PowerPoint export in `present`.** The script is here, but it needs Python and `python-pptx`, which the setup task does not install.
- **The Impeccable VS Code extension and browser extension.** The skill in this folder is the Copilot copy. Installing the Marketplace extension as well would give Copilot two skills named impeccable.

## Which advice wins

`docs/decisions.md` and `docs/design-system.md` win over any skill in this folder.
