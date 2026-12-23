# Researching the eAgency code

The mockup does not need the eAgency code. Look there when you want to know what the live module does today, or whether an idea is hard to build.

Findings below were checked on December 23, 2026, at commit `9a4cd60b5` (December 3, 2026). The code moves, so search by name, not by line number.

## Set up

You need your own access to the eAgency (PSSD BPS Portal) repo.

1. Clone it outside this folder.
2. In VS Code, use **File > Add Folder to Workspace** and pick it.
3. In Copilot Chat, select the **eAgency Codebase Researcher** agent. It can read and search. It has no tools for editing or running commands.

Example question:

> How does eAgency decide a review's status today? Follow it from the screen to the database, and compare it with `shared/rules/reviewStatus.ts`. Give me the file and method for each step.

Do not copy eAgency code, connection strings, real records or security findings into this repo. Write down the file and method names, and what they do.

## Where to look

Paths are from the eAgency repo.

| What | Where |
|---|---|
| Actions for both sides | `PSSD/Controllers/P4BaseController.cs`, search for `MandateReview` |
| Pillar and theme lists, creating reviews | `PSSD/Controllers/P4AGUController.cs` |
| Screens (Razor views) | `PSSD/Views/Shared/ProjectId4/MandateReview/` |
| Rules that match the database to the mockup | `PSSD/Models/ProjectId4/ProjectId4MandateAdapter.cs` |
| Data and stored procedure calls | `ProjectId4MandateFile.cs` and `ProjectId4MandateMinute.cs`, same folder |
| Styles | `PSSD/wwwroot/projectId4.css`, classes that start with `mr-` |

There is no controller only for Mandate Review. Data is saved through stored procedures, and their source is not in that repo.

## Example: follow one rule

The rule: status comes from the milestone dates.

| Step | Where | What it does |
|---|---|---|
| 1. Screen | `_MandateReviewFileForm_Edit_Dates.cshtml` | Checks the dates in the browser. Its `status()` function works out the new status to ask for confirmation |
| 2. Action | `OpenMandateReviewFileEditForm_FileDates_Save` in `P4BaseController` | `MandateRoleDenied(true)` stops anyone who is not AGU |
| 3. Rules | `ValidateDates`, then `StatusIdForDates`, in the adapter | Checks the order again, then picks the status number the database needs |
| 4. Save | `Save_FileDates` in `ProjectId4MandateFile` | Calls the stored procedure |
| 5. Display | `ReviewStatusKey` in the adapter | Works out the label from the dates each time |
| Mockup | `statusFromDates` in `shared/rules/reviewStatus.ts` | The same order: TB/MBC, final report, then kick-off or feedback |

What this shows:

- The order of the rule is the same in both.
- The app has no On Hold.
- In the app, "answered" means a kick-off date is recorded. The mockup also accepts Yes with no date, and No with a reason. The database has no place for those answers yet.
- The rule exists twice in the app, once in the browser and once on the server. A change has to be made in both.

## Matching names

| Mockup | eAgency |
|---|---|
| Release | `MandateReviewMinute_ReleaseToMinistry` |
| Submit a response | `MandateReviewMinute_ActionSend` |
| Minute addressed | `MandateReviewMinute_ActionMinuteAddressed` |
| Minute In Progress | `MandateReviewMinute_ActionMinuteNotAddressed` |
| Insufficient Update | `MandateReviewMinute_ActionSendBack` |
| Answer TBS Feedback | `MandateReviewMinute_AnswerQuestion` |
| `nextAction()` | `NextAction` in the adapter |
| `releaseBlockers()` | `ReleaseBlockers` and `MinuteReleaseMissing` in the adapter |
| `visibleReviews()` | `MinistryCanSee` in the adapter |

| Stored minute status | Label |
|---|---|
| New, not released | Draft |
| New, released | Ministry response required |
| Pending review | AGU assessment required |
| Returned | Insufficient Update |
| Open – update sufficient | Minute In Progress |
| Addressed | Addressed |

## What the database cannot store yet

No database changes are approved. These parts of the mockup need one:

- Kick-off answered Yes or No, and the reason for No
- On Hold
- Review stream, and its explanation
- Review type Other, and its explanation
- Approved business direction for a second review
- Consultant contact information
- One submission approach for the whole review. Today it is on each minute
- Follow-up date when assessing
- The assessment of each earlier response
- Released and created dates for the history
- The link from a theme to its pillar
- A mark for automation and system accounts. Today they are found by name

French text is also still to be moved into the app's resource files.

A gap here is not a reason to change the mockup. It is something to tell the team.

## Write down what you find

Keep these three apart:

1. **What the code does.** Give the file, the method and the commit.
2. **What the mockup does.**
3. **What you suggest.** Say that it is a suggestion.

If they differ and [decisions.md](decisions.md) does not explain why, add it to the open questions there.

The app also has its own list of regression scenarios in a separate workbook. That list tests the live app, not the mockup.
