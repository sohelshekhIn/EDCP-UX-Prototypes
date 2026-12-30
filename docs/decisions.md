# Decisions

What was decided for Mandate Review, why, and what is still open. Written December 23, 2026 from the project's decision log, work items, PBIs, the "Updated requirements from the action items" document and the mockup.

**When two sources disagree:** the newest decision wins, then the mockup, then the PBIs. If a decision and the mockup disagree, stop and ask.

"Default" in the last column means Sohel Shekh's AI assistant chose it and nobody has objected. Treat those as easier to change.

## Current decisions

### Status and dates

| Decision | Why | Date and source |
|---|---|---|
| <a id="status-from-dates"></a>**Status comes from the milestone dates.** No one picks it and there is no "Completed" button | Workshop 1 set the triggers as answering the kick-off question or entering a date. An extra button adds a click | Nov 6. Sohel Shekh, from Workshop 1: Jasmit Jadoria (0:31:00, corrected at 0:39:37, 0:40:38 and 0:40:50), and Nabeel Hasan (1:21:16), confirmed by Thelesa Riley (1:22:03) |
| Minutes do not change the review status | The workshop separated scheduling from minutes | Nov 6. Workshop 1, Jasmit Jadoria (0:33:15) |
| Report feedback and the final report are optional. TB/MBC approval needs only the kick-off answer | The business does not always have those dates | Nov 13. Action items A-2, A-3, A-8 |
| Dates that are entered must be in order | Catches typing mistakes | Nov 13 |
| A blank optional date is never the current step, but stays on the timeline | It can be filled in later, even after the minutes are done | Nov 14. Sohel Shekh |
| Saving dates that change the status asks first | The change affects the dashboard and other people | Nov 13. Action item A-3 |
| On Hold is a fifth status. A Not started, In progress or Complete review can be put on hold only when it contains no minute. Taking it off hold restores the status from the dates. A TB/MBC approved review remains excluded. Any minute state counts, and existing held-with-minutes records remain eligible for Take off hold | A pause is approved before a review starts and during an active stage, but a review that already has minutes must remain with the minute workflow. A Not started review must resume as Not started | 2026-12-30. User request; person not supplied |
| The On Hold button is at the end of Milestone dates and applies right away | It belongs with what sets the status. Beside the status label it was easy to miss | Dec 16. Sohel Shekh |
| Unsaved changes are lost when a review is put on hold, and the confirmation says so | Holding a review does not save the form | Dec 16. Sohel Shekh |
| A TB/MBC date needs Omnibus or Standalone, with no default, and each is explained | People were guessing | Nov 13. Action item A-8 |

### Dashboard and navigation

| Decision | Why | Date and source |
|---|---|---|
| Three tabs: Dashboard, Create a review, Summary | A side menu took space and showed a dead link | Nov 3. Default, after feedback from Sohel Shekh |
| The dashboard has the cycle, filters, status cards and queue only. Deadlines and counts are on Summary | The page scrolled too far | Nov 3. Default, after feedback from Sohel Shekh |
| Scheduling table mockup change: leave Agency, Ministry, Review type, Stream, Status and Open. Remove the overdue label under Status, plus Next action and Due date. A future separate minutes workflow is expected to show overdue report-backs, next action and due date. This change does not build that workflow and creates no Minutes tab, list or screen. Send due reminders stays unchanged | The scheduling table should show only its scheduling fields; the future minutes workflow needs the overdue and next-action fields separately | Dec 30, 2026. User request; name not supplied |
| The first card counts reviews and reads "Total Reviews" | A joint review of two agencies is one review | Nov 13. Action item A-4 |
| Ministry View does not display or expose On Hold as a status or option. AGB retains the On Hold status and existing behavior; other Ministry status cards remain unchanged | On Hold is an AGB workflow status, and is not a status the Ministry should see in its view | Dec 30, 2026. User request; name not supplied |
| Filters include agency type and who leads | Asked for by the business | Nov 13. Action item A-1 |
| Changing the cycle clears the year | Year 6 is 2026 in one cycle and 2032 in the next | Nov 12. Sohel Shekh |
| The header reads AGB | Matches the other EDCP applications | Nov 3. Sohel Shekh |
| The governance side is called AGB in current Mandate Review terminology. AGU and AGPU are historical source names, not separate names for the current side | AGB is the name the mockup and header use for the governance side | 2026-12-30. User request; person not supplied |
| A number in the Summary table opens the list of minutes behind it | Asked for by the business | Nov 13. Action item MR-3 |

### Setup and contacts

| Decision | Why | Date and source |
|---|---|---|
| Agency types are Board Governed, Non-Board Governed and Advisory, shown under the agency name | Requested by the business analyst | Nov 6. Change 6. Jasmit Jadoria said the same in Workshop 1 (1:14:50), and Christopher Brzuchalski confirmed the types (1:15:51) |
| Other is both a review type and a review stream | They answer different questions: how the review is organized, and what kind it is | Nov 13. Action items A-1, A-5, A-6 |
| Who leads the review is separate from the contacts | The lead is information only. Contacts get the emails | Nov 6. Default |
| A second review in one cycle needs an approved business direction | Keeps a record of the approval | Nov 3. Default |
| "Copy agencies to a new review" is with the other actions on the right | It is an action, not a fact about the review | Nov 13. Action item A-7, placement is a default |
| Contacts are chosen by typing a name or browsing. Chosen people stay visible | People usually know the name. A wall of checkboxes was hard to use | Nov 18. Contact picker brief, confirmed by Sohel Shekh |
| Automation, system and read-only accounts are hidden. "eAgency Portal" stays | They are not people | Nov 18. Contact picker brief, confirmed by Sohel Shekh |
| Contacts show the name only | The list already says the role. An email address does not help anyone choose | Nov 12. Sohel Shekh |
| Schedule notes and review notes are two fields, seen by AGB only | Each is about something different and sits beside it | Nov 6. Default. In Workshop 1, Jasmit Jadoria said AGU wants to keep both (1:27:08) |

### Minutes and responses

| Decision | Why | Date and source |
|---|---|---|
| A ministry sees a review of its own agencies only after a minute is released. Contacts do not decide who can see it | There is no separate "send" step. Access is by ministry | Nov 12. Sohel Shekh |
| The ministry does not see milestone dates or notes | Scheduling is private to AGB | Nov 13. Action item A-2 |
| Release and Submit stay clickable and list what is missing | A disabled button cannot explain itself, and keyboard users can miss it | Nov 3. Default, WCAG 3.3.1 and 3.3.3 |
| The report-back deadline is optional and reads "Due date missing" when blank | The date is not always known | Nov 13. Action item A-4 |
| A follow-up date is optional | Same reason | Nov 13. Action item MR-3 |
| Questions are called "TBS Feedback" | Requested by the business | Nov 13. Action item SR-1 |
| Assessment choices, in order: Minute In Progress, Insufficient Update, Minute addressed | Requested by the business | Nov 13. Action item SR-4 |
| Every response and assessment stays visible | The latest response alone lost the exchange | Nov 6. Default |
| The response has no "rationale" field | Actions, outcome and next steps are enough | Nov 17. Default |
| Reminders: 14 days with no response, and 30 days before a deadline | Requested by the business | Nov 13. Action items SR-2, SR-3 |

### Design

| Decision | Why | Date and source |
|---|---|---|
| The mockup is the source for the screens. PBI wording is not | Keeps one answer | Nov 17. Sohel Shekh |
| Same fonts as the live app, with no web font | The Ontario web font drew letters differently from the live app | Nov 3. Sohel Shekh |
| No database changes for now | Not approved. See [eagency-research.md](eagency-research.md) | Nov 17. Sohel Shekh |

## Replaced decisions

Older documents may still say these. Do not bring them back.

| Old | Replaced by |
|---|---|
| Six review statuses, including Awaiting ministry and Awaiting AGU (Nov 3) | Status from the dates (Nov 6), then On Hold (Dec 16) |
| On Hold is available only from In progress or Complete | On Hold is available from Not started, In progress or Complete. Taking it off hold restores Not started when the dates say Not started (2026-12-23) |
| On Hold allowed a review with any minutes | Minute-containing reviews cannot be newly put on hold. Existing held-with-minutes records can still be taken off hold (2026-12-30) |
| Mockup change for the scheduling table only: retain Agency, Ministry, Review type, Stream, Status and Open; remove the overdue label under Status, Next action and Due date. Do not add columns or change other screens (Dec 30, 2026) | Scheduling table mockup change, with a future separate minutes workflow and no new Minutes tab, list or screen (Dec 30, 2026) |
| "Completed" buttons under each date (Nov 6, first version) | Removed later the same day |
| Each date waits for the one before it (Nov 12) | Optional dates (Nov 13) |
| "Total Agencies" card (Nov 6) | "Total Reviews" (Nov 13) |
| One internal notes field (Nov 3) | Two fields (Nov 6) |
| More than one lead with checkboxes (Nov 3) | One lead |
| Commission Public Body as an agency type (Nov 4) | Removed (Nov 6) |
| Minute statuses Awaiting ministry, Awaiting AGU, Returned, Open – update sufficient (Nov 3) | The names in [business-workflow.md](business-workflow.md) (Nov 13) |
| Showing only the latest response (Nov 3) | Every response stays (Nov 6) |

## Where the sources still disagree

The mockup's version is used until someone decides.

| Topic | Mockup | Other source |
|---|---|---|
| Name of the status after a ministry submits | AGB assessment required | Action item A-3, the PBIs and the work items say **AGPU** assessment required |
| Purpose of a joint review | Required | The PBI says optional. Work item RS-06 says required |
| Who opens Summary | AGB only | One PBI says a ministry can see its own counts |
| Theme list | Depends on the pillar | The app lists every theme, because the database has no link between them |
| Reminder times | 14 and 30 days | An older note says they are not decided |
| What contacts get | The setup screen says contacts "get the emails and access" | The November 12 decision says access is by ministry, and contacts only get the emails. The mockup's behaviour follows the decision. Its wording does not |
| A second review of an agency in one cycle | Needs an approved business direction | In Workshop 1, Jasmit Jadoria said to allow it and add no other rules (1:09:42). The October requirements draft proposed the direction and asked AGU to confirm it. No confirmation was found |
| Who gets the closed and deadline emails | Ministry contacts only | The October requirements draft says ministry **and** AGU contacts |

## Business comments not in the mockup yet

AGB's comments on the mockup, dated November 27, 2026. Jasmit Jadoria wrote the document. It does not say who at AGB made each comment. They are requests. Nobody has recorded a decision on them, so ask before you build one. Several would replace a current decision.

| Request | What the mockup does now |
|---|---|
| Use AGB throughout the mockup | Uses AGB in the interface, shared wording, emails and playground |
| Separate scheduling from minutes. Jasmit Jadoria asked for the same in Workshop 1 (0:15:30 and 0:33:15) | One dashboard covers both |
| Take the overdue label, **Next action**, **Due date** and **Send due reminders** off the scheduling side, and put them with the minutes | The approved mockup-only change removes the overdue label, **Next action** and **Due date** from the scheduling table. **Send due reminders** stays unchanged. A future separate minutes workflow is expected to show these fields; no Minutes tab, list or screen is built now |
| Add review year, agency type, led by, current status and TB/MBC approval date to the scheduling list | None of these is a column. Year, agency type and lead are filters |
| Add a current status text box that AGB can update, with a log of earlier entries | Not there |
| Make the minute column wider | Minutes can be long and are hard to read |
| Remove the next follow-up date from Minute In Progress | Optional |
| Rename **Summary** to **Minutes**, and list every minute there in a layout like the dashboard | Summary shows counts, and a number opens its list |
| Link the agency name instead of the pillar and theme | The pillar and theme counts are links |

They also asked "Where do I enter the minute?" about the playground. The playground only explains rules, so they may have expected the mockup.

The comments point to a Word document about the minutes workflow, shared by Thelesa Riley on November 12. **It has not been found.** Get it before you plan the minutes changes.

## Open questions

1. Who decides that a review goes on hold, and should the ministry be told?
2. What should AGB write in the current status text box, and can a ministry see it? Jasmit Jadoria in Workshop 1 (0:55:06) and the November 27 comments say it is free text that AGB fills in.
3. Where does Enhanced and Spending information come from, so nobody enters it twice? The action items mention AMOR.
4. After answering TBS Feedback, what should a ministry choose under "What are you reporting?"
5. Should AGB be able to send every in-progress minute back at once, up to four times a year?
6. What exactly counts as an approved business direction for a second review?
7. Should Comprehensive Review open inside this module or separately?
8. Can one review have more than one stream, or is that always two reviews? Jasmit Jadoria asked in Workshop 1 (1:11:53). It was not answered.
9. Should a review be flagged when the report feedback date passes with nothing received? Thelesa Riley raised it in Workshop 1 (0:25:16). What sets it off was not agreed.

## What changed when the mockup moved to React

The React version was compared with the old single-file mockup on 59 screens at two widths, on December 23, 2026. These differences are intended:

- Sample AGB staff have made-up names. The old file had some real-looking ones.
- French emails show French dates.
- Messages no longer say people "were emailed" before that is known. They say whether the email was sent.
- **Email settings** has a **Use the project settings** button.
- **Reset** on the filters keeps the keyboard focus where it was.
- A ministry can no longer read the name of a hidden review in the browser tab.
- The TBS Feedback answer box shows its character limit.
- A new review gets the highest number plus one.
- Reviews with no due date always sort last.
- Text typed into a form cannot run as a formula in an exported spreadsheet.
- The playground uses the mockup's own rules, so the two cannot disagree. Its example dates move with today's date.

## Sources

The originals stay outside this repo because they include contact details, internal discussion and other modules. Ask Sohel Shekh for them.

| Source | Used for |
|---|---|
| Decision log, Nov 3 to Dec 16, 2026, kept by Sohel Shekh | This page |
| Workshop 1, Nov 4, 2026: [transcript](transcripts/2026-11-04-workshop-1.md), [minutes](transcripts/2026-11-04-workshop-1-minutes.md) and [discussion notes](transcripts/2026-11-04-workshop-1-discussion-notes.md) | Status rules. The times quoted on this page were checked against the transcript on December 24, 2026 |
| Updated requirements, IT draft v3, Oct 5, 2026. File created by Thelesa Riley | Earlier requirements, field by field. The decisions above replace parts of it |
| [Mockup comments from AGB, Nov 27, 2026](transcripts/2026-11-27-agb-mockup-comments.md), written up by Jasmit Jadoria | [Business comments not in the mockup yet](#business-comments-not-in-the-mockup-yet) |
| [Updated requirements from the action items, Nov 13, 2026](transcripts/2026-11-13-updated-requirements-from-action-items.md), prepared by Sohel Shekh. It does not name who asked for each item | Codes such as A-2 and SR-1 |
| [Requirements and design meeting, Dec 3, 2026](transcripts/2026-12-03-requirements-and-design.md) | Later discussion of status, scheduling and minutes. The captions are automatic. Decisions from this meeting are not yet written onto this page |
| Mandate Review work items | Codes such as RS-05. See [requirements.md](requirements.md) |
| 50 Mandate Review PBIs | [requirements.md](requirements.md) |
| Contact picker brief, Nov 18, 2026 | Contact decisions |
| Database gap list | [eagency-research.md](eagency-research.md) |
| [Historical load template](historical-load-template.xlsx), December 8, 2026 | The columns and checks for loading past reviews and minutes. There is no import screen in the mockup |
| Two accessibility reports, Nov 10, 2026 | [accessibility.md](accessibility.md) |

The Phase 2 scoping transcript was left out. It is about Outstanding Items, not Mandate Review.

To add another transcript, follow [transcripts/README.md](transcripts/README.md).

## Add a decision

Add a row to the right table with the reason, the date and who decided. Move the old one to **Replaced decisions**. Name the person, and give the meeting and time if there is one. If you do not know who decided, say so.
