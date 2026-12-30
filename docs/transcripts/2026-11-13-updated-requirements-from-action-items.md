# Updated requirements from the action items, November 13, 2026

Cleaned copy of the follow-up written after the action items. The original stays outside this repo.

- **Date:** November 13, 2026, from the file date. The document itself does not state a meeting date.
- **Prepared by:** Sohel Shekh. The document does not name who asked for each item.
- **What was changed:** the wording was kept. No contact details were in the source.
- **Status:** confirmed updates and open questions are kept separate, as in the original. Decisions are in [../decisions.md](../decisions.md). Codes such as A-2 and SR-1 are used on that page and in [../requirements.md](../requirements.md).

Items which require clarification are not added under the confirmed updates.

## Confirmed updates

### A-1. Spending Review and dashboard filters

- A review stream is Enhanced, Spending, Other, or nothing. Nothing is shown as Standard. Spending is the same kind of tag as Enhanced.
- A Spending review has a tab beside Minutes, named "Spending review", in the same place as the Enhanced review tab.
- That tab shows Questionnaire, Completed, and Last refreshed, and a link to the comprehensive review.
- Add dropdown filters on the Dashboard by Agency Type (Board Governed, Non-Board Governed, and so on) and Led By.

### A-2. What the ministry can see, and optional milestone dates

- Make scheduling of review dates private to the AGBU side only. The ministry cannot see them.
- Make Historical Minutes private to the AGBU side only. The ministry cannot see them.
- Feedback Date and Final Report Date in Review Milestone Dates setup are optional.

### A-3. Confirm the status change, and rename minute statuses

- Before saving dates in Review Milestone Dates setup, show the status change and ask the user to confirm it.

| Current label | Updated label |
|---|---|
| Awaiting Ministry | Ministry response required |
| Awaiting AGU | AGPU assessment required |

### A-4. Dashboard counts and an optional report-back deadline

- Update Total Agencies to Total Reviews for the review filters on the dashboard.
- The due date, called the Report-back deadline while creating a minute, is optional. Show "Due date missing" on the dashboard and on the minute. Also mentioned in MR-3.

### A-5. An Other review stream

- Add a review stream called Other while creating a review, with an explanation box for Other. See A-6.

### A-6. Other does not add a comprehensive survey

- An Other tagged review stream does not require comprehensive survey questions. It is the same as a standard review, with a different tag.

### A-7. Copy an agency setup into a joint review

- Ability to create a review from an existing setup of agencies for joint reviews: a copy agency setup button for joint reviews.

### A-8. Explain Omnibus or Standalone, and require a choice

- Add an explanation to the Omnibus or Standalone selection in TB/MBC date approval. The selection is required, with no default.

### MR-3. Follow-up, Spending Review, and the summary list

- Make the Follow Up date not required for an update sufficient minute status.
- The Spending review stream is the one defined in A-1.
- Add a list of minutes, like the overdue table, in the Summary tab. Open it from the count in the Pillar-Theme Analysis table, as a hyperlink.

### SR-1. Call questions TBS Feedback

- Replace Questions with TBS Feedback on the minute, in the return field, and in the return email. Update the send-back description to match.

### SR-2. Reminders after release and before the report-back date

- Send a reminder two weeks after a minute is released if the ministry has not responded.
- Send a reminder one month before a report-back due date.

### SR-3. Unanswered TBS Feedback, and when a minute is overdue

- Send a reminder when a TBS Feedback question has not been answered.
- Keep overdue tied only to a passed report-back due date.

### SR-4. Minute status labels when AGU assesses a response

- Change "Update sufficient but minute remains open", and the status "Open – update sufficient", to "Minute In Progress". Put this choice first.
- Change "Return to ministry for clarification", and the status "Returned", to "Insufficient Update". Put this choice second. Describe it as "Send update back to ministry for further detail."
- Keep "Minute addressed". Put this choice last.

## Questions and clarification needed

These points come from the action-item response and are still open. They are not part of the confirmed updates above.

### A-1. On Hold, and the current status text box

- The response mentions a new review status, On Hold. This is a new addition beyond the requirements meetings and the existing functionality. Who decides that a mandate review is set to On Hold, when, and how?
- Current Status Text Box for AGB to fill out: what status, why, is it a manual text entry, and where does it appear?

### A-6. AMOR and the enhanced spending review source

- "AMOR owns the source enhanced and spending review information." What does AMOR mean?
- How is an enhanced spending review source, or its data, added to a review?
- "Use the source information so users do not have to enter it twice. Selecting Enhanced must not automatically send a second questionnaire." What does this mean?

### A-12. What the ministry reports after answering a returned question

A minute has been returned, and the ministry answers the question AGBU added before returning it. After answering, what does the ministry select for "What are you reporting"?

- "I have update": the ministry responds with Action, Outcome, and Next steps.
- "I have no new updates".
- It is up to the ministry. They select based on their situation.
- Something else.

### Mass update. Sending in-progress minutes back together

- Let AGU send every in-progress minute back to the ministry for an update in one action, up to four times a year.
