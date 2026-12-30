# Workshop 1 discussion notes, November 4, 2026

Cleaned copy of the discussion notes. The original stays outside this repo.

- **Meeting:** November 4, 2026, 2:30 pm to 4:30 pm.
- **What these notes do:** each point has what the screen showed, what was said, what was settled, and what was not settled.
- **What was changed:** names already in the notes were kept. No contact details were in the source text.
- See also [the minutes](2026-11-04-workshop-1-minutes.md) and [the transcript](2026-11-04-workshop-1.md).

Mandate Review Workshop 1
Discussion notes
4 November 2026, 2:30 pm to 4:30 pm.
Each point below is grouped so it can be read on its own. Existing is the stage screen. Discussion is everything said about that point, including versions that were later changed. Finalized is only the position at the end of the meeting.
The minutes file still has the decisions table, the action items, and the short stage-to-final comparison.
Yellow marks the places Nabeel spoke to the students.
Sohel and two others are the students on his team. The other two were not named.
Jasmit said "Sohel" once, at about 44 minutes, then continued with Nabeel. She did not give Sohel a task.
## 1. Whether to cut the list
Existing
The sheet in front of the group was about 88 items. They had already walked it with Aliona's team. This workshop's agenda was to keep going through the Mandate Review screens.
Discussion
Jim asked to split must-have from should-have before building. Example he used: maybe 40 get built first. Should-haves and nice-to-haves would wait, not be cancelled. He had read the spreadsheet. He had not watched the last session with Aliona's team.
Stephanie and Jasmit said that would not shorten anything. For well over 100 agencies, filters and at-a-glance counts are what make the system usable. Without them, AGU would not use it. They asked to lock each section of requirements, then see the effort, then drop scope if the timeline cannot hold it.
Thelesa said Aliona's team had already said what they need, on the recording of the prototype walkthrough. Jim agreed to follow the agenda already set, and to watch that recording.
Finalized
Do not cut the list in this workshop. Walk the requirements in agenda order. Cut scope later, from effort against the timeline.
Not settled
What "must-have" means. The list was not cut. Jim still thinks almost every row is a must-have. Aliona's team has not given a rule. He has not watched the recording yet.
## 2. Scheduling and report-back
Existing
The stage landing holds scheduling and report-back on one page. Filters on that page include New, Sent back, Pending, and Not addressed.
After plus, you find the agency in the list and open it. Update Mandate Review is the date screen. Ministry users do not see that screen.
Discussion
Jasmit: scheduling and report-back are two steps. New, sent back, pending, and not addressed belong to report-back. The scheduler needs its own filters and its own statuses. One combined page is too much.
The date screen is AGU's own record. The ministry does not act on it and should not see it.
Nabeel walked the plus-button flow and said the minimum fields (agency, year, individual / joint / other) were not changing in function. The look of the page still will.
Finalized
Two phases. Separate screens, separate filters, separate statuses. Ministry users do not see the scheduler.
## 3. Adding a review
Existing
Plus asks for the agency, the review year, and the type: individual or joint. Other is not a working third choice.
Agency name can already be typed to search. Ministry is a dropdown. Nabeel said the list is easy to get lost in.
Discussion
Individual, joint, and other stay. Nobody knows what other will be. It is there so a new type does not need a code change. Choosing other has to open a text box. A button that does nothing is not enough.
Agency name stays type-ahead. Ministry stays a dropdown. Most other filters will be dropdowns. TBS will send the values.
Do not drop new rows at the bottom. Jasmit thinks the compliance list is alphabetical and said to follow that. Stephanie agreed alphabetical is fine. Jasmit was not certain that compliance is alphabetical.
Finalized
Individual, joint, and other stay. Other opens a text box. Agency search stays type-ahead. Ministry stays a dropdown. Do not sort the list by the date the row was added. Follow the compliance list.
Not settled
What the user types when they pick Other. The box was agreed. The values were not.
Dropdown values for the filters. TBS will send them. They were not listed.
Whether compliance is actually alphabetical. The decision is to follow compliance, and not to sort by date added. The alphabetical part was Jasmit's recollection.
## 4. Date questions and status
Existing
Update Mandate Review has four date questions, in order: kickoff, report feedback date, final report received, report to TB/MBC. They are chained. 2 waits on 1, 3 waits on 2, 4 waits on 3. Each one is a date picker or a yes that the date was completed.
A minute cannot be added until every date is in the yes state. There is no overdue flag on the report feedback date.
Discussion
Nabeel asked if every date really has to be completed before a minute. He called the chain forced.
First answer, from Jasmit: only question 4 has to be done before minutes. Questions 1 to 3 should not be a chain. Kickoff becomes yes or no. Answering it, yes or no, moves the review from Not started to In progress. She first said entering question 4 moves the review to Complete, and that a button or an automatic next screen could open the minutes.
Nabeel asked the students to record question 4 as mandatory, before any minutes go out. The status name attached to question 4 was corrected later in the same conversation.
Thelesa: kickoff is the one date with no dependency. Ministries do not have to report a kickoff. The report feedback date should flag in progress or overdue if the date passes with nothing back. She asked whether that rule exists today. It does not.
Jasmit, still in the first version: once the review is added it is Not started. Answering kickoff moves it to In progress. Question 4 moves it to Complete. Report feedback and final report are optional. She also said they should not build a long chain, because enhanced reviews and other review types are coming.
She then corrected herself on the screen. Question 3, final report received, is what moves In progress to Complete. Question 4 moves Complete to TB/MBC approved. A report can sit Complete for a long time before it reaches TB/MBC. Minutes can be years later, so they cannot sit in the same status chain as the early dates. Minutes still cannot start until question 4 is entered.
Nabeel later said that entering a date on question 1, 2, or 3 would move Not started to In progress. Thelesa said that was right. That does not match Jasmit's line that only the kickoff answer does that move. It was not reconciled.
Nabeel will write the status rules into the spreadsheet and send them to Jasmit to check.
Finalized
Stop chaining the four dates. Stop requiring every date before a minute.
Not started: the review has been added. In progress: the kickoff question has been answered, yes or no. Complete: a date has been entered on question 3, final report received. TB/MBC approved: a date has been entered on question 4.
Minutes cannot start until question 4 has a date. Questions 2 and 3 are not gates for the later questions.
Kickoff is optional. Ask yes or no before the date picker. Yes shows the date. No stores no date. The yes or no still shows on the record. Not every agency has a kickoff.
Not settled
Whether entering a date on question 2 or 3, without answering kickoff, also moves the review to In progress. Jasmit's rule is the kickoff answer. Thelesa agreed with Nabeel that a later date does the same move. Both were said. They were not lined up.
The overdue flag on the report feedback date. Agreed that there should be one. Not agreed what the trigger is, or what the screen shows.
After question 4, a button to open minutes, or the screen moving on by itself. Jasmit mentioned both. Neither was chosen.
## 5. At a glance
Existing
The at-a-glance cards are not on stage. Nabeel said the picture he had up is internal work and is not the screen people will be given.
Discussion
Nabeel asked if Total scheduled means every review that is In progress. Jasmit said no. AGU was confused by that label too. The number is how many reviews have been added with the plus button, as one count, not "147 of 200".
Her working name, from her notes, is Total agencies. She will confirm the wording by email, with the awaiting-ministry and awaiting-AGU wording, and at least one more status. Nabeel left those two spreadsheet rows yellow, TBD, and skipped them.
Finalized
The number is a count of reviews added from the plus button. One number. Not a fraction of all agencies.
Not settled
The label. Total agencies is Jasmit's note. AGU's wording comes by email. The two yellow rows (awaiting ministry, awaiting AGU, and any extra status) are still TBD.
## 6. Review stream
Existing
Intake has no stream step. The order on plus is agency, year, then type.
Comprehensive review is already its own area in eAgency. A normal mandate review does not send the user there.
There are two work queues. AGU has described the scheduler queue. They have not sent the minutes queue.
Discussion
Intake gains a step. After agency and year, ask the stream: mandate review, enhanced review, and possibly spending review or other. Today's type step becomes step 4. The answer writes the tag. The tag is the name of the stream, not yes or no.
Nabeel first treated enhanced review and comprehensive review as the same thing, and the tag as yes or no. Stephanie corrected that. A normal mandate review does not answer the comprehensive-review questions. An enhanced review, or another deeper stream, does. They are different reviews. Outside eAgency the processes differ. Inside eAgency the deeper stream is the one that hits those questions.
Thelesa asked TBS to think about a second Other, on the stream list, so a future stream does not need a rebuild. They have not decided. Nabeel will wait for Jasmit's sketch.
Scheduler fields she named: agency, ministry, review stream, review type, review status (which card), a free-text current status, review year, review method (TBS-led, ministry-led, consultant-led), agency type (board-governed, non-board-governed, advisory). She will email the list, definitions, and a sketch of the steps.
Nabeel told the students to record that action.
Which of the 11 comprehensive fields show on the queue is not known. Nothing has been designed for the enhanced record yet.
Finalized
New step 3 on intake is the review stream. Today's type step becomes step 4. The stream answer is the tag on the record, as words (mandate review, enhanced review), not yes or no.
A standard mandate review does not answer the comprehensive-review questions. An enhanced review does.
Not settled
A second Other on the stream list. Thelesa raised it. TBS has not decided.
Which comprehensive-review fields appear on the queue, and what an enhanced record contains. Not designed.
The minutes work queue. AGU has not sent it. Jasmit will take that back once Nabeel sends the PDF of the minutes flow.
## 7. More than one review
Existing
The screen he showed has no rule for a second review of the same agency. Once an agency is picked, nothing on stage says whether it stays on the plus list.
Discussion
Nabeel asked what happens if one agency is reviewed twice in the six-year cycle, including twice in the same year. Example used: a mandate review in January, then an enhanced or spending review later that year.
Stephanie and Jasmit: no extra do-and-don't rules. Each review keeps its own kickoff, report, board date, and minutes. The only rule they want built is that the agency still appears on the plus button after it has been picked once.
Same calendar year will be rare. Stephanie said do not block it. She does not know if it will really happen.
Jasmit then asked a different question that was not answered: on one record, can the user pick more than one stream (mandate and spending), or are those always two records?
Finalized
One agency can have more than one review in a six-year cycle, including two in the same year. Do not hide the agency after it is selected. Each review keeps its own dates and its own minutes. No other special rules.
Not settled
One record with more than one stream, or two records. Two reviews for one agency was agreed. Multi-select on a single record was only asked.
## 8. Agency type and led by
Existing
Agency type is already stored as board, non-board, or advisory. Christopher confirmed that. The sheet Nabeel had up also showed commission public body, which is not a real type.
Led by already has consultant-led, with a text box for the consulting firm.
Discussion
Board-governed and non-board-governed stay. Commission public body comes off. Replace it with advisory. Christopher said those three values are already on the agency. Nabeel will take the list from the system.
Led by was discussed as a possible new control, then dropped. Stephanie and Jasmit: change the labels only. Consultant led / other, and the text field Consulting firm / other. Type the firm name. No new build.
Finalized
Agency type is board-governed, non-board-governed, or advisory. Remove commission public body.
Led by is a label change only: Consultant led / other, and Consulting firm / other. No new control.
## 9. Approach of submission
Existing
The date screen does not ask how the report went to TB/MBC. Nabeel had this row sitting on the minute.
Discussion
Row 25 is not the minutes question. Jasmit moved it. When the question 4 date is entered, ask the approach of submission: Omnibus or Standalone, as a dropdown. She accepted the words "approach of submission". The minutes screen asks something similar. The two questions are not linked. TBS may still send tighter wording.
Finalized
On question 4, when the date is entered, also ask approach of submission: Omnibus or Standalone. That question is not the one on the minutes screen, and the two are not linked.
Not settled
Exact words. "Approach of submission", Omnibus, and Standalone were accepted for now. TBS may still send different wording.
## 10. Notes on the record
Existing
Two note boxes are already on the record: tracker notes and review notes.
Discussion
The sheet asked to merge the two boxes, because people could not tell them apart. Jasmit checked with AGU. Keep both. Where they sit can move once there is a mock-up.
Finalized
Keep both note boxes. Do not merge them.
Not settled
Where the two boxes sit. Place is open until a mock-up.
## 11. Minutes flow
Existing
Minutes already exist as a later step: release to the ministry, ministry review, then back and forth (new ministry action, TBS review, completed). From AGU there are three paths: addressed, not addressed, or insufficient with follow-up. Not addressed takes several clicks: write the question, save it, send it back. If a ministry question is open, the screen can show one question pending.
Nabeel's reading of the current minute labels, from an internal note, not confirmed as the live rule: sent back means sent back to AGU; pending means AGU is looking at it; not addressed means the ministry has not dealt with it; addressed means it was dealt with and can be completed. Thelesa said these sound like labels, not rules, until each one has a trigger.
Discussion
Nabeel showed the minutes ping-pong and asked if three AGU paths are enough. He finds not-addressed clumsy. Jasmit said do not change it until AGU's wording is in. She asked for the picture. Nabeel will send a PDF, because not everyone has the design tool.
What an email should say when a minute changes status was left for Workshop 3. No detail was agreed.
Finalized
Do not redesign the minutes flow in this meeting.
Not settled
Whether the three minutes paths stay, and the wording of those steps. Waiting on AGU. Nabeel's objection to the not-addressed clicks is not a decision.
Email text when a minute changes status. Left for Workshop 3.
## 12. Next sessions
Existing
A working session was set for 5 November. 18 November was the planning date they named. Nabeel had not shown dashboards. Some dashboard items are still to be built.
Discussion
5 November moves to Friday 7 November. Both sides have homework. Enhanced review will not be ready Friday. It goes to the last workshop. The other Workshop 2 items can stay.
Thelesa: Friday's table alone is about 30 minutes. Keep walking screen by screen. Friday will show if another meeting is needed. Charmaine: if Friday would end early, pull topics forward from later sessions so 18 November still gets covered. Jasmit: say what moved in time for TBS to prepare.
Nabeel had not shown dashboards. He will put that content at the front on Friday. The five sessions can slip past 18 November so Aliona can comment on the design.
Charmaine: read the requirement plan he already sent. If you cannot attend, or will not have an answer, tell him and he will move the session.
At the close, Nabeel said he will work with the co-op students on the minutes. He has his own notes as well. Minutes go out with the reminder that the 5 November session moves to Friday.
Finalized
Next working session is Friday 7 November 2026. Enhanced review moves to the last workshop. Dashboards go at the front of Friday. Nabeel tells TBS if he pulls other topics forward. The five sessions can slip past 18 November for Aliona's design feedback.
Not settled
Whether Friday is enough, and whether another meeting is needed after it. Open until they see how far Friday gets.
Still to send
Jasmit: AGU's status and filter wording, the at-a-glance name, the scheduler work-queue fields and definitions, the filter dropdown values, and a sketch of intake with the stream step. Before Friday where she can.
Jasmit: minutes work queue, and AGU's view of the three minutes paths, once Nabeel sends the PDF.
Nabeel: the date-status rules in the spreadsheet, for Jasmit to confirm. The minutes PDF. Move Thursday's session to Friday 7 November and say what the agenda is, in time for TBS to prepare. Minutes out with that reminder, with the students.
Jim: watch the recording of the last walkthrough with Aliona's team.
TBS: if a wording change is already written, send it before Friday. Confirm later whether one record can hold more than one stream, and whether the stream list needs Other.
