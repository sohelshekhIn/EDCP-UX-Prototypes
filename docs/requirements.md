# Requirements

What each part of Mandate Review must do, and where it is in the mockup. The wording follows the mockup, which is newer than some of the original items. Differences are listed in [decisions.md](decisions.md#where-the-sources-still-disagree).

The current governance-side name is AGB. Historical work items may use AGU or AGPU.

Codes such as RS-01 come from the work items. The number in each heading is the Azure DevOps feature. File names are in `prototypes/eagency/mandate-review/`.

## Review setup and dates (199570)

| Code | It must | Where |
|---|---|---|
| RS-01 | Keep review status and minute status separate | `shared/rules/reviewStatus.ts`, `minutes.ts` |
| RS-02 | Start a new review as Not started, and open its record after saving | `mockup/screens/ReviewSetup.tsx` |
| RS-03 | Ask if a kick-off meeting is required. Yes: the date can wait. No: a reason is needed | `MilestoneDates.tsx` |
| RS-04 | Lock later dates until kick-off is answered. Name the date that is out of order, and save nothing | `MilestoneDates.tsx`, `validation.ts` |
| RS-05 | Work out the status from the dates, and confirm a change of status before saving | `reviewStatus.ts`, `MilestoneDates.tsx` |
| RS-06 | Support Individual, Joint and Other. Joint needs another agency, a name and a purpose. Other needs an explanation | `ReviewSetup.tsx`, `JointAgencyPicker.tsx` |
| RS-07 | Record one lead. Consultant needs a firm name. At least one AGB contact is needed. A ministry contact is needed before release | `ReviewSetup.tsx`, `ContactPicker.tsx` |
| RS-08 | Require an approved business direction for a second review of an agency in one cycle, and show the existing one | `ReviewSetup.tsx`, `reviews.ts` |
| RS-09 | Show the timeline, next action, setup, and a way to copy the agencies of a joint review | `AgencyRecord.tsx` |
| RS-10 | Clear the year when the cycle changes | `ReviewSetup.tsx` |
| RS-11 | Keep schedule notes and review notes apart, for AGB only | `AgencyRecord.tsx` |
| RS-12 | After TB/MBC approval, take the next action from the minutes | `nextAction.ts` |
| On Hold | Pause and resume a Not started, In progress or Complete review from Milestone dates. Taking Not started off hold restores Not started. Reviews with any minute cannot be newly put on hold. Existing held-with-minutes records can still be taken off hold. Lock dates, notes and setup while paused. Approved reviews remain excluded | `MilestoneDates.tsx`, `reviewStatus.ts` |

## Dashboard (199569) and exports (199577)

| Code | It must | Where |
|---|---|---|
| LD-01 | Show one cycle at a time. An empty cycle says so, and offers AGB Create a review | `CyclePicker.tsx`, `Dashboard.tsx` |
| LD-02 | Filter by search, ministry, year, type, agency type, lead and stream. Reset clears all but the cycle. A ministry has no ministry filter | `Dashboard.tsx` |
| LD-03 | AGB needs Total Reviews and a card for every status, including On Hold. Ministry staff need Ministry View to omit On Hold as a status or option; other Ministry status cards stay unchanged. Cards add up to the total and filter the queue. Works when AGB sees the On Hold card, Ministry View has no On Hold card, queue or export status, or held-review status chip, and its other status cards still work as filters | `Dashboard.tsx` |
| LD-04 | Sort the scheduling queue and open a review. Show Agency, Ministry, Review type, Stream, Status and Open. Do not show an overdue label, Next action or Due date | `Dashboard.tsx` |
| EX-01 | Export the rows on screen, in the same order | `exportSpreadsheet.ts` |

## Enhanced and Spending reviews (199572)

| Code | It must | Where |
|---|---|---|
| EN-01 | Offer Standard, Enhanced, Spending and Other. Other needs an explanation | `ReviewSetup.tsx` |
| EN-02 | Add a questionnaire tab for Enhanced and Spending only. It never changes a status | `AgencyRecord.tsx` |
| EN-03 | Link to Comprehensive Review once the questionnaire has started. The mockup only says that it would open | `AgencyRecord.tsx` |

## Minutes (199574)

| Code | It must | Where |
|---|---|---|
| MN-01 | Allow minutes only after TB/MBC approval is recorded | `MinutesTab.tsx` |
| MN-02 | Keep a minute as a draft, hidden from the ministry, until it is released | `MinuteForm.tsx` |
| MN-03 | Ask for pillar, theme, wording and report back. The deadline is optional | `MinuteForm.tsx`, `validation.ts` |
| MN-04 | List minutes newest first, with the actions that fit each status | `MinutesTab.tsx` |
| MN-05 | List every gap before release, each with a link. Name who will be emailed before confirming | `useReleaseMinutes.tsx` |

## Responses and assessment (199575)

| Code | It must | Where |
|---|---|---|
| AS-01 | Let a ministry save a draft, or submit updates or a reason for none. A submitted response cannot be changed | `ResponseForm.tsx` |
| AS-02 | Block submitting until every TBS Feedback question has an answer | `TbsFeedbackThread.tsx` |
| AS-03 | Offer three outcomes. Insufficient Update needs TBS Feedback. A follow-up date must be after today | `AssessmentForm.tsx` |
| AS-04 | Keep earlier responses, feedback and history on the page | `MinutePage.tsx` |
| AS-05 | Accept an optional OnTrack ID for a Standalone minute | `ResponseForm.tsx` |

## Roles (199571)

| Code | It must | Where |
|---|---|---|
| RA-01 | Show a ministry only its own reviews that have a released minute | `reviews.ts` |
| RA-02 | Keep setup, dates, release, assessment and Summary for AGB | `mockup/App.tsx` |
| RA-03 | Email the contacts on the review, whoever leads it | `emailContent.ts` |
| RA-04 | Hide milestone dates and notes from the ministry | `AgencyRecord.tsx` |

The mockup hides these things on screen only. The product must also check the role on the server.

## Emails (199576)

| Code | It must | Where |
|---|---|---|
| NT-01 | Email people when a minute is released, answered, returned, accepted or closed. English first, then French | `shared/email/` |
| NT-02 | Remind the ministry about missing responses, deadlines and unanswered feedback | `reminders.ts` |

## Summary (199616)

| Code | It must | Where |
|---|---|---|
| SM-01 | Count released minutes by status. Leave out drafts | `Summary.tsx` |
| SM-02 | Count minutes by pillar and theme. A zero is not a link | `Summary.tsx` |
| SM-03 | Open the list of minutes behind a number | `Summary.tsx` |
| SM-04 | List deadlines in the next 30, 60 or 90 days, and overdue minutes | `Summary.tsx` |
| SM-05 | Export the pillar and theme table | `exportSpreadsheet.ts` |

## Data load (199578)

Nothing in the mockup. There is no import screen.

The reference workbook is [historical-load-template.xlsx](historical-load-template.xlsx), last saved December 8, 2026. Open it in Excel and allow editing so the checks calculate. The How to use sheet explains the columns. Reviews and Minutes are blank in this copy. Examples shows good rows and blocked rows. The agency list and Already in portal are the mockup sample, not the live portal. Some minute status names in the workbook are the older labels. The mockup and [decisions.md](decisions.md) win if they disagree.

## The PBIs

The 50 PBIs break the items above into single use cases. They are in Azure DevOps under the same features. Their exact labels are often useful, but check them against the mockup first.

| Group | PBIs cover |
|---|---|
| Dashboard | Cycle, filters, status cards, scheduling queue, export |
| Create | Type Other, stream, consultant, second review, joint name, copy agencies, opening the record |
| Record | Header, timeline, actions, setup tab, edit setup, questionnaire tab |
| Dates | Milestone dates, order, confirming a change, status, next step |
| Minutes | Deadline, table, edit, release, ministry access, minute page |
| Response | Submit, answer feedback, sent-back notice, the three outcomes |
| Summary | Counts by status, counts by theme, the list, export |
| Emails | The nine emails, and which reminders are due |

## Not part of the product

These help people use the mockup: **Switch Account**, **Email settings**, **Send due reminders**, and sending through EmailJS. **Welcome** and **Français** are shown but do nothing.
