# How a mandate review works

This is what the mockup does today. The reasons are in [decisions.md](decisions.md). To try the rules yourself, open the playground.

## Words you will see

| Word | Meaning |
|---|---|
| Mandate review | A check of whether a provincial agency's mandate still fits. Agencies are reviewed in six-year cycles |
| AGU | The Agency Governance Unit at Treasury Board Secretariat. It runs the reviews |
| AGB | The name shown in the header for the same side. Both names appear on purpose |
| Ministry | The ministry that oversees the agency |
| TB/MBC | Treasury Board / Management Board of Cabinet, which approves the report |
| Minute | A direction from TB/MBC that the ministry has to act on |
| Report back | The ministry's answer to a minute |
| TBS Feedback | A question from AGU about a ministry's response |
| Omnibus | The report back goes through AGU, together with others |
| Standalone | The ministry reports back on its own |
| Comprehensive Review | A separate eAgency module that holds the questionnaire for Enhanced and Spending reviews |

## Who uses it

- **AGU analysts** schedule reviews, record dates, write and release minutes, and assess responses. They work across many agencies and need to see what is late.
- **Ministry staff** respond to released minutes. They use the module only now and then, so the screen has to tell them what to do next.
- **Agencies** do not use this module.

## From start to finish

| Step | Who | What happens |
|---|---|---|
| 1. Create a review | AGU | Choose the agency, type, stream, year, lead and contacts |
| 2. Record the milestones | AGU | Kick-off answer, report feedback, final report, TB/MBC approval |
| 3. Add minutes | AGU | Possible once TB/MBC approval is recorded. Each one starts as a draft |
| 4. Release minutes | AGU | The ministry can now see the review and gets an email |
| 5. Respond | Ministry | Report updates, or explain why there are none. AGU gets an email |
| 6. Assess | AGU | Keep it open, send it back, or close it. The ministry gets an email |
| 7. Finish | Both | Steps 5 and 6 repeat until every minute is addressed |

## Review status

Nobody picks the status. It comes from the dates. The first row that fits is the system status. On Hold remains a system status for AGU, but Ministry View does not display or expose it as a status or option.

| Status | When |
|---|---|
| On Hold | AGU put it on hold, and the dates say Not started, In progress or Complete |
| TB/MBC approved | The TB/MBC approval date is recorded |
| Complete | The final report date is recorded |
| In progress | The kick-off question is answered, or the report feedback date is recorded |
| Not started | None of the above |

Details that are easy to miss:

- Answering "No" to the kick-off question also starts the review. It needs a reason.
- "Yes" with no meeting date counts as answered.
- Report feedback and the final report are optional. When blank, they say "Not recorded yet" and are never the current step.
- Dates that are entered must be in order.
- Recording TB/MBC approval also needs a submission approach: Omnibus or Standalone.
- Saving dates that change the status asks for confirmation first.
- Minutes do not change the review status.

### On Hold

- A Not started, In progress or Complete review can be put on hold only if it contains no minute. A TB/MBC approved review cannot.
- Any minute state counts: draft, released/Ministry response required, AGU assessment required, Insufficient Update, Minute In Progress and Addressed.
- Minute-containing Not started, In progress or Complete reviews have no Put on hold action and show "Cannot put on hold: this review contains minutes."
- Existing On Hold-with-minutes records keep Take off hold available. Taking it off restores the status from the dates.
- The button is at the end of **Milestone dates**. It takes effect right away and does not save other changes on the page. The confirmation says so.
- While on hold, dates, notes and setup cannot be changed. AGU's next action is "AGB has put this review on hold."
- The ministry gets no email about a hold, and its next action does not mention it. Ministry View has no On Hold status card, queue or export status, or status chip on a held review. A held review cannot be reached by the ministry under the current access rules: a hold is only possible before TB/MBC approval, and ministry access starts after a minute is released.
- Taking it off hold brings back the status from the dates.

## Minute status

| Status | Who acts next | What moves it on |
|---|---|---|
| Draft | AGU | Release |
| Ministry response required | Ministry | Submit a response |
| AGU assessment required | AGU | One of the three assessments below |
| Minute In Progress | Ministry | Submit the next update. A follow-up date is optional, and becomes the new due date |
| Insufficient Update | Ministry | Answer the TBS Feedback and submit again |
| Addressed | Nobody | Closed |

**Overdue** is a flag, not a status. A minute is overdue when it is released, not addressed, and past its report-back date.

## Rules for minutes

- A minute needs a pillar, a theme, the wording, and whether a report back is required.
- If a report back is required, it also needs an approach. The deadline is optional. A blank one reads "Due date missing".
- A deadline cannot be before the TB/MBC approval date.
- A minute can be released only when the review has the TB/MBC date, an AGU contact and a ministry contact. The screen lists everything that is missing, with links.
- **Edit** is offered for drafts only, not after release.
- Every response and assessment stays on the page after the minute is closed.

## Next action

The review record and playground show the same next action. The first row that fits is used. The scheduling table leaves Agency, Ministry, Review type, Stream, Status and Open. It has no overdue label under Status, Next action or Due date columns. A future separate minutes workflow is expected to show overdue report-backs, next action and due date. This mockup change does not build that workflow or create a Minutes tab, list or screen.

| Situation | AGU sees | Ministry sees |
|---|---|---|
| On hold | AGB has put this review on hold. | Nothing to do yet. Review is with AGU |
| Kick-off not answered | Record whether a kick-off meeting is needed | Nothing to do yet. Review is with AGU |
| No TB/MBC date | Record the TB/MBC approval date | Nothing to do yet. Review is with AGU |
| Responses to assess | Assess 2 submitted responses | Its own minutes to answer, or that AGU is assessing |
| Minutes with the ministry | Ministry to respond to 2 minutes | Respond to 2 minutes |
| Every minute addressed | No action. All minutes addressed | No action. All minutes addressed |
| Drafts not released | Release 2 draft minutes | Nothing to do yet. AGU is preparing the minutes |
| No minutes | Add the TB/MBC minutes | Nothing to do yet. AGU is preparing the minutes |

A ministry sees a review only after a minute is released, so it meets the first three rows only in unusual cases.

## Who sees what

| | AGU | Ministry |
|---|---|---|
| Reviews | All | Its own, once a minute is released |
| Draft minutes | Yes | No |
| Milestone dates, schedule notes, review notes | Yes | No |
| Create a review, Edit review setup, Milestone dates, Summary | Yes | No |
| Respond to a minute | No | Yes |

Access is by ministry. The contacts on a review get the emails. They do not decide who can see it.

## Setup choices

- **Type:** Individual, Joint, or Other. Joint needs another agency, a name and a purpose. Other needs an explanation.
- **Stream:** Standard, Enhanced, Spending, or Other. Enhanced and Spending add a questionnaire tab. Other needs an explanation. The stream never changes the status rules.
- **Lead:** AGU, Ministry, or Consultant led / other. The lead does not get access because of it.
- **A second review in the same cycle** for the same agency needs an approved business direction.

## Emails

| Email | Sent to | When |
|---|---|---|
| Minute released | Ministry contacts | AGU releases a minute |
| Response ready to assess | AGU contacts | A ministry submits |
| Returned with TBS Feedback | Ministry contacts | AGU chooses Insufficient Update |
| Update accepted | Ministry contacts | AGU chooses Minute In Progress |
| Minute closed | Ministry contacts | AGU chooses Minute addressed |
| Response still needed | Ministry contacts | 14 days after release with no response |
| Deadline coming up | Ministry contacts | The due date is today or within 30 days |
| Deadline passed | Ministry contacts | The due date has passed |
| TBS Feedback unanswered | Ministry contacts | A question has no answer |

The last four are reminders. Drafts, addressed minutes and minutes waiting for AGU never get one. In the mockup, all emails go to one test inbox. See [email-setup.md](email-setup.md).

## Where each rule is in the code

All of these are in `prototypes/eagency/mandate-review/shared/`.

| Rule | File |
|---|---|
| Review status, On Hold, timeline | `rules/reviewStatus.ts` |
| Minute steps, overdue | `rules/minutes.ts` |
| Next action | `rules/nextAction.ts` |
| What a form needs before it saves | `rules/validation.ts` |
| Who sees which review, duplicates, contacts | `rules/reviews.ts` |
| Reminders | `rules/reminders.ts` |
| Status names and shared wording | `wording.ts` |

`tests/rules.test.ts` checks these rules.
