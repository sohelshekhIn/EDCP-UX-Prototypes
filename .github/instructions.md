# Prototype workspace conventions
- Build client-review prototypes, not production applications.
- Use a single self-contained `index.html` with embedded CSS and vanilla JavaScript. No CDNs, frameworks, external fonts, build tools, or network requests.
- Treat the existing client-accepted interactive HTML prototype as the primary design and behavior baseline. Preserve accepted flows and visual patterns unless explicitly changed.
- Use existing application screenshots for contextual consistency, and Ontario Design System principles as flexible guidance, not an override of accepted design.
- Do not invent business rules, permission models, validation requirements, or workflow states. Flag material ambiguity and ask before implementing the affected behavior.
- Target WCAG 2.2 AA: semantic controls, labels, keyboard operation, visible focus, logical focus management, error identification, contrast, and responsive reflow. Do not claim certification from code review alone.
- Use fictional sample data; never embed real credentials, personal information, or confidential content.
- Keep a short `DECISIONS.md` beside each prototype noting confirmed rules, assumptions, deviations, and unverified interactions.
