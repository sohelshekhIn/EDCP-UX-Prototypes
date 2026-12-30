# Workshop 1 minutes, November 4, 2026

Cleaned copy of the meeting minutes. The original stays outside this repo.

- **Meeting:** November 4, 2026, 2:30 pm to 4:30 pm. Walkthrough of the Mandate Review screens.
- **Named in the minutes:** Nabeel Hasan, Jim Hsu, Charmaine Lam, Christopher Brzuchalski, Stephanie Costantino, Thelesa Riley, Jasmit Jadoria, Sohel, Matthew and Bradley.
- **What was changed:** the discussion was kept. The tables were turned into markdown. Contact details were not in the source text.
- **Use with care:** these minutes summarise the meeting. The transcript is the fuller record. Where they differ, check [the transcript](2026-11-04-workshop-1.md). Decisions are in [../decisions.md](../decisions.md).

Mandate Review Workshop 1. Minutes of the meeting. 4 November 2026, 2:30 pm to 4:30 pm.

Walkthrough of the Mandate Review screens on the stage environment, and what should change in the UI and the flow.

Attendees: Nabeel Hasan, Jim Y.C. Hsu, Charmaine Lam, Christopher Brzuchalski, Stephanie Costantino, Thelesa Riley, Jasmit Jadoria, Sohel, Matthew, Bradley.

## Discussion summary

### Workflow and dependencies

- Report TB/MBC Approval is a mandatory step in the process.
- Kickoff Meeting is optional and should not be treated as a dependency.
- The solution should avoid unnecessary dependencies and remain flexible for future review types.

### Status lifecycle

- When an agency review is created, the review status starts as Not Started.
- Once work begins on the review, the status moves to In Progress.
- Final Report Received (Question 3) moves the review from In Progress to Complete.
- Report TB/MBC Approval (Question 4) moves the review from Complete to TB/MBC Approved.
- Additional statuses such as Awaiting Ministry and Awaiting AGU will be refined by the business team.

### Minutes process

- Minutes functionality will be separate from Update Mandate Review functionality.
- The process will be treated as two phases: Scheduling and Minutes.
- Minutes cannot be started until the TB/MBC Approval portion of the review process has been reached.

### Scheduling and dashboard metrics

- Separate scheduler filters are required.
- Total Scheduled is based on reviews created through the review setup process (plus button).
- Dashboard metrics and counts require additional review in future workshops.

### Review work queue

- A Review Work Queue will be required.
- Business identified fields such as Agency Name, Ministry Name, Review Stream, Review Type, Review Status, Review Year, Review Method, and Agency Type.

### Review setup process

- Work Stream selection should be added during review creation.
- Proposed setup flow: Agency, Review Year, Work Stream, Review Type.

### Business configuration

- Most configurable values will be provided by the business team through dropdown lists.
- Agency search behaviour should align with existing compliance functionality.

### Additional requirements

- Approach of Submission values discussed include Omnibus and Standalone.
- Agency types discussed include Board-Governed, Non-Board-Governed, and Advisory agencies.

## Workshop decisions

- Report TB/MBC Approval remains mandatory.
- Kickoff Meeting will be optional.
- Minutes will be managed separately from the scheduling workflow.
- Review Work Queue functionality is required.
- Work Stream selection will be added as part of review setup.
- The application should remain flexible and future-proof with minimal hard dependencies.

## Open items and follow-up

- Business team to provide final dropdown values and configuration lists.
- Business team to finalize additional review statuses.
- Dashboard layouts and reporting metrics to be reviewed in future workshops.
- Review Work Queue columns to be finalized.

## Minutes

| # | Topic | Discussion | Decisions |
|---|---|---|---|
| 1 | Build list | Jim asked to split the sheet, about 88 items, into must-have and should-have before building. His example was about 40 first. The rest would wait, not be cancelled. He had read the spreadsheet and had not watched Aliona's session. Stephanie and Jasmit said that would not shorten the list. For well over 100 agencies, filters and at-a-glance counts are what make it usable. They asked to lock each section, then size the effort, then drop scope if the timeline cannot hold it. Thelesa said Aliona's team had already said what they need, on the prototype-walkthrough recording. | Do not cut the list in this workshop. Walk the requirements in agenda order. Cut scope later, from effort against the timeline. Jim will watch the recording. What must-have means was not defined. |
| 2 | Scheduling and report-back | The stage landing mixes both. The filters on that page (New, Sent back, Pending, Not addressed) belong to report-back. Jasmit said the scheduler needs its own filters and statuses. The date screen is AGU's record. Ministry users do not see it, and should not. | Two phases. Separate screens, filters, and statuses. Ministry users do not see the scheduler. |
| 3 | Date questions and status | Stage chains four dates: kickoff, report feedback, final report received, and report to TB/MBC. A minute cannot be added until every date is yes. Jasmit first said only question 4 is required before minutes, and that question 4 moves the review to Complete. She then corrected that on the screen. Question 3, final report received, moves the review to Complete. Question 4 moves Complete to TB/MBC approved. A review can sit Complete for a long time. Minutes can be years later, so they are not in the early chain. They still cannot start until question 4 has a date. Thelesa said kickoff has no dependency, and the report feedback date should flag overdue if it passes with nothing back. That flag is not on stage. Nabeel later said a date on question 1, 2, or 3 would move Not started to In progress. Thelesa agreed. That does not match Jasmit's rule that the kickoff answer does that move. It was not reconciled. Nabeel will write the rules in the spreadsheet for Jasmit to check. | Stop the chain. Do not require every date before a minute. Not started: the review is added. In progress: kickoff is answered yes or no. Complete: a date on question 3. TB/MBC approved: a date on question 4. Minutes wait on question 4 only. Questions 2 and 3 are not gates. Kickoff is optional. Yes shows the date. No stores no date. The yes or no still shows. Not settled: whether a date on question 2 or 3, with kickoff still blank, also moves the review to In progress. The overdue trigger was not set. A button versus the screen moving on to minutes was not chosen. |
| 4 | At a glance | The cards on Nabeel's mock-up are not on stage. He said that picture is internal and is not the screen people will be given. He asked if Total scheduled means every review that is In progress. Jasmit said no. AGU was confused by that label. The number is how many reviews were added with the plus button, as one count, not a fraction of all agencies. Her note says Total agencies. She will email the wording, with awaiting ministry, awaiting AGU, and at least one more status. Nabeel left two spreadsheet rows yellow and skipped them. | The number is a count of reviews added from plus. One number, not a fraction. The label, and the two yellow rows, were not settled. |
| 5 | Type, search, and sort | Plus today asks for the agency, the year, and individual or joint. Other is not a working choice. Agency name is already type-ahead. Ministry is a dropdown. Jasmit said most other filters will be dropdowns and TBS will send the values. She does not want new rows dropped at the bottom. She thinks the compliance list is alphabetical and said to follow it. She was not certain it is alphabetical. Stephanie said alphabetical is fine. | Individual, joint, and other stay. Other opens a text box. Agency search stays type-ahead. Do not sort by the date the row was added. Follow the compliance list. Not settled: the dropdown values, what the user types for Other, and whether compliance is actually alphabetical. |
| 6 | Review stream | Intake gains a step after agency and year: mandate review, enhanced review, and possibly spending review or other. Today's type step becomes step 4. The tag is the stream name, not yes or no. Nabeel first treated enhanced review and comprehensive review as the same thing, and the tag as yes or no. Stephanie corrected that. A normal mandate review does not answer the comprehensive-review questions. An enhanced review, or another deeper stream, does. Those questions already exist as their own area in eAgency. Thelesa asked whether the stream list needs its own Other. That was not decided. Which of the 11 comprehensive fields show on the queue is not known. The enhanced record has not been designed. | Add review stream as step 3. Type becomes step 4. The tag on the record is the stream name. A standard mandate review does not answer the comprehensive-review questions. An enhanced review does. Not settled: a second Other on the stream list, more than one stream on one record, and which comprehensive fields appear on the queue. |
| 7 | More than one review | Nabeel asked about two reviews for one agency in the six-year cycle, including the same year. Example used: a mandate review in January, then an enhanced or spending review later that year. Stephanie and Jasmit said each review keeps its own kickoff, report, board date, and minutes. The agency must still appear on plus after it is picked once. Same year will be rare. Do not block it. Jasmit then asked whether one record can hold more than one stream. That was not answered. | More than one review is allowed, including two in the same year. Do not hide the agency. Each review keeps its own dates and minutes. No other special rules. One record with more than one stream was not decided. |
| 8 | Agency type and led by | The sheet showed commission public body. Christopher said the agency already stores board, non-board, or advisory. Led by already has consultant-led and a text box for the consulting firm. A new control was discussed, then dropped. | Agency type is board-governed, non-board-governed, or advisory. Remove commission public body. Led by is a label change only: Consultant led / other, and Consulting firm / other. No new build. |
| 9 | Approach of submission | Nabeel had row 25 on the minute. Jasmit said that row is not the minutes question. When the question 4 date is entered, ask approach of submission, Omnibus or Standalone, as a dropdown. The minutes screen asks something similar. The two are not linked. She accepted the words for now. TBS may still send tighter wording. | Ask it on question 4, when the date is entered. Omnibus or Standalone. Not linked to the minutes question. The exact wording can still change. |
| 10 | Notes on the record | The sheet asked to merge tracker notes and review notes, because people could not tell them apart. Jasmit checked with AGU. They want both. Where the boxes sit can move once there is a mock-up. | Keep both boxes. Do not merge them. Placement is open until a mock-up. |
| 11 | Minutes flow | Minutes already exist as a later step: release to the ministry, ministry review, then back and forth. From AGU there are three paths: addressed, not addressed, or insufficient with follow-up. Not addressed takes several clicks. Nabeel finds that clumsy. His reading of the minute labels was an internal note, not a confirmed rule. Jasmit said not to change the flow until AGU's wording is in, and asked for the picture. What an email should say when a minute changes status was left for Workshop 3. The minutes work queue has not been sent. | Do not redesign the minutes flow in this meeting. Nabeel will send a PDF. The three paths, their wording, the minutes queue, and the email text were not settled. |
| 12 | Next sessions | 5 November moves to Friday 7 November. Enhanced review will not be ready Friday and goes to the last workshop. The other Workshop 2 items can stay. Thelesa said Friday's table is about 30 minutes, and Friday will show if another meeting is needed. Charmaine said that if Friday would end early, later topics should be pulled forward so 18 November still gets covered, and to tell Nabeel if you cannot attend or will not have an answer. Jasmit asked to be told what moved, in time to prepare. Nabeel had not shown dashboards. Some are still to be built. He will put them at the front on Friday. The five sessions can slip past 18 November so Aliona can comment on the design. | Next session is Friday 7 November 2026. Enhanced review moves to the last workshop. Dashboards go first on Friday. Nabeel tells TBS if he pulls other topics forward. Whether Friday is enough was not decided. 18 November can slip for Aliona's design feedback. |

## Action items

| # | Description | Owner | Priority | Due date | Status |
|---|---|---|---|---|---|
| 1 | Send AGU's status and filter wording, the at-a-glance name, the scheduler work-queue fields and definitions, the filter dropdown values, and a sketch of intake with the stream step. | Jasmit Jadoria | High | Before 7 November 2026, where she can | Open |
| 2 | Send the minutes work queue, and AGU's view of the three minutes paths, after the PDF arrives. | Jasmit Jadoria | Med | After the minutes PDF | Open |
| 3 | Write the date-status rules into the spreadsheet and send them for a check. | Nabeel Hasan | High | Not set | Open |
| 4 | Send a PDF of the minutes flow. Not everyone has the design tool. | Nabeel Hasan | Med | Not set | Open |
| 5 | Move the 5 November session to Friday 7 November 2026, and send the agenda in time for TBS to prepare. | Nabeel Hasan | High | Before 7 November 2026 | Open |
| 6 | Send the minutes out with that reminder. | Nabeel Hasan, with the students | High | With the reminder | Open |
| 7 | Watch the recording of the prototype walkthrough with Aliona's team. | Jim Y.C. Hsu | Med | Not set | Open |
| 8 | Send any wording change that is already written. | TBS | Med | Before 7 November 2026 | Open |
| 9 | Confirm whether one record can hold more than one stream, and whether the stream list needs Other. | TBS | Low | Not set | Open |

Priority was not set in the meeting. High is used only where Friday 7 November depends on it. A due date is filled in only where one was named.

## Comparison of existing and finalized

Left is what Nabeel showed on the stage environment. Right is the decision at the end of the meeting. Open points are in the [discussion notes](2026-11-04-workshop-1-discussion-notes.md).

| Point | Existing design | Finalized |
|---|---|---|
| Landing page | Scheduling and report-back are on one page. Filters include New, Sent back, Pending, and Not addressed. | Two phases. Separate screens, filters, and statuses. Those four filters belong to report-back. The scheduler gets its own. |
| Who sees the scheduler | Ministry users do not see the date screen. | No change. Ministry users do not see the scheduler. |
| Adding a review | Plus asks for the agency, the review year, and individual or joint. Other is not a working choice. The user then finds the agency in the list. | Agency, year, and individual / joint / other stay. Other opens a text box. The agency stays on plus after it is picked. |
| Intake order | Agency, year, then type. | Agency, year, review stream, then type. The tag is the stream name, not yes or no. |
| Date questions | Four dates, chained: kickoff, report feedback, final report received, report to TB/MBC. Each one is a date picker or a yes. | The chain stops. Questions 2 and 3 are not gates. Kickoff is yes or no first. Yes shows the date. No stores no date. The answer still shows. |
| When a minute can start | Only after every date is yes. | Only after question 4, Report to TB/MBC, has a date. |
| Review status | No status rule was confirmed on this screen. | Not started: the review is added. In progress: kickoff is answered yes or no. Complete: a date on question 3, final report received. TB/MBC approved: a date on question 4. |
| Overdue | No flag on the report feedback date. | No decision. |
| At a glance | Not on stage. The card mock-up is internal and is not the screen people will be given. | One count of reviews added from plus. Not a fraction of all agencies. |
| Search and sort | Agency name is type-ahead. Ministry is a dropdown. The list is hard to scan. | Type-ahead stays. Ministry stays a dropdown. Do not sort by the date the row was added. Follow the compliance list. |
| Review stream | No stream step. Comprehensive review is its own area in eAgency. A normal mandate review does not send the user there. | Stream is the new step 3. A standard mandate review does not answer the comprehensive-review questions. An enhanced review does. |
| More than one review | Not shown as a rule on the screen. | Allowed in a six-year cycle, including two in the same year. Each review keeps its own dates and minutes. Do not hide the agency. No other special rules. |
| Agency type | Stored as board, non-board, or advisory. The sheet also showed commission public body, which is not a real type. | Board-governed, non-board-governed, or advisory. Commission public body comes off. |
| Led by | Consultant-led, with a text box for the consulting firm. | Labels only. Consultant led / other, and Consulting firm / other. No new control. |
| Approach of submission | Not asked on the date screen. The row was sitting on the minute. | When the question 4 date is entered, ask approach of submission: Omnibus or Standalone. Separate from the similar question on the minutes screen. |
| Notes | Two boxes: tracker notes and review notes. | Keep both. Do not merge them. |
| Minutes flow | Release to the ministry, ministry review, then back and forth. Three AGU paths: addressed, not addressed (several clicks), or insufficient with follow-up. | No change in this meeting. |
| Next session | Not a screen. A session was set for 5 November. 18 November was the planning date they named. | Friday 7 November 2026. Enhanced review moves to the last workshop. Dashboards go first. 18 November can slip so Aliona can comment on the design. |

One status trigger was left open, so it is not in the table. It is whether a date on question 2 or 3, with kickoff still blank, also moves the review to In progress. Jasmit's rule is the kickoff answer. Thelesa agreed with Nabeel that a later date does the same. Both were said.
