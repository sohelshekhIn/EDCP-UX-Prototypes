---
name: html-prototyping
description: create, modify, and review self-contained interactive html single-page prototypes for stakeholder demos from user stories, screenshots, existing client-accepted html prototypes, and written interface descriptions. use for offline vanilla javascript prototypes with accessibility and ux checks.
---
# HTML prototyping workflow
## Input precedence
1. Explicit new user instructions and confirmed requirements.
2. Existing mostly client-accepted interactive HTML SPA for established patterns and behaviors.
3. Existing application screenshots for recognizable context.
4. Ontario Design System best practices as nonbinding guidance where compatible.
Do not silently resolve conflicts among confirmed requirements. Ask for clarification.
## Analysis
- Extract screens, user tasks, navigation, states, validation, data dependencies, and permissions.
- Classify each as confirmed, inferred, or unknown.
- Stop for material ambiguity; otherwise document a reversible assumption.
## Implementation
- Produce one `index.html` with embedded CSS and vanilla JavaScript, runnable by opening locally in a browser.
- Use semantic HTML, CSS custom properties, event listeners, and state-driven updates.
- Preserve accepted functionality and markup where possible. Avoid unnecessary visual redesign.
- Provide realistic fake data and functional controls; avoid dead buttons.
- No external scripts, styles, images, fonts, API calls, or build steps.
- Support 320px layouts and desktop; avoid horizontal scrolling.
## Accessibility and QA
- Review keyboard-only navigation, visible focus, labels, instructions, heading order, landmarks, error messages, announcements, focus after navigation/dialog actions, and contrast.
- Target WCAG 2.2 AA; flag checks requiring human or assistive-technology validation.
- Check every visible control, navigation route, validation path, and empty/error state.
- Report tested versus untested behavior accurately.
## Deliverables
- `prototypes/<project>/index.html`
- `prototypes/<project>/DECISIONS.md` with confirmed requirements, assumptions, open questions, and testing notes.
