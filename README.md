# EDCP UX prototypes

Interactive mockups for eAgency's **Mandate Review** module, with the business rules and decisions behind them. Use this repo to try new ideas and show them to the business. It is not the product, and it uses made-up data.

## Start here (Windows)

You need [VS Code](https://code.visualstudio.com/), [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) 22.12 or newer. If you cannot install them yourself, ask IT.

1. Clone this repo to a folder outside OneDrive, such as `C:\dev`. Setup adds thousands of small files, and OneDrive would try to sync them.
2. In VS Code, choose **File > Open Folder** and pick the `EDCP-UX-Prototypes` folder. Accept the suggested extensions.
3. Choose **Terminal > Run Task > First-time setup**. You do this once, and again after you clone the repo or `package-lock.json` changes. Until this finishes, VS Code shows red errors such as "Cannot find module 'react/jsx-runtime'". Those are missing packages, not mistakes in the files.
4. Choose **Terminal > Run Task > Start preview**. Your browser opens a page with links to the mockups.

| Task | What it does |
|---|---|
| First-time setup | Installs what the project needs |
| Start preview | Opens the mockups. They update when you save a file |
| Run checks | Tests the rules, screens and accessibility. Sends no email |
| Export HTML | Makes three files in `exports/` that open with a double-click |

If something fails, see [If something goes wrong](docs/working-with-the-mockups.md#if-something-goes-wrong).

> **Emails are real.** Releasing a minute in the mockup sends an email to the project's test inbox. To use your own, see [email-setup.md](docs/email-setup.md).

## Make your first change

1. Start the preview and open **Mockup**.
2. In VS Code, press **Ctrl+Shift+F** and search for `The app sends these automatically.`
3. Open the result, `Dashboard.tsx`. Change it to `In eAgency, these are sent automatically.` and save.
4. Look at the dashboard, beside **Send due reminders**. The new words are there.
5. Run **Run checks**.
6. Run **Export HTML**, then double-click `exports/mandate-review-mockup.html`.

To undo it, right-click the file in the Source Control view and choose **Discard Changes**.

## Use Copilot

Open Copilot Chat and pick an agent from the list at the bottom of the chat box. If you do not see them, run **Chat: Open Customizations** from the Command Palette (Ctrl+Shift+P) and look under Agents. If the chat box has a choice of harness, select **Copilot**.

| Agent | Ask it |
|---|---|
| **Idea Planner** (unclear idea) | "The business may want ministries to ask for more time on a minute. We don't know how it should work yet." |
| **Change Coordinator** (clear change) | "Let AGB add an optional File number when setting up a review, and show it on the record." |
| Business Analyst | "Has anything been decided about who can put a review on hold?" |
| UX Designer | "Review the Milestone dates screen for someone using it for the first time." |
| Prototype Developer | "Change the Send due reminders button to say Send reminders now." |
| Accessibility Auditor | "Check the response form." |
| QA and Regression Tester | "Run the checks and explain anything that fails." |
| Documentation and Requirements Specialist | "Record this decision: the ministry is told when a review goes on hold. The business owner decided it today." |
| eAgency Codebase Researcher | "How does eAgency decide that a minute is overdue?" Needs the eAgency repo open too |

**Not sure how it should work yet?** Start with **Idea Planner**. It compares options with you and writes a plan. When you approve the plan, switch to **Change Coordinator** in the same chat and say "Build this plan". **Clear on what you want?** Start with **Change Coordinator**.

**Change Coordinator** calls the others for you, in order, and only the ones the change needs. It asks you when a business rule is unclear, sends problems back to be fixed, and ends with a report of what was checked. Calling several agents uses more of your Copilot allowance than using one, so for a quick fix or a single review, pick that agent yourself.

Copilot also has 49 skills it can use, including Intent, Impeccable, Frontend Design and accessibility. [NOTICE.md](.github/skills/NOTICE.md) says where they come from and what was left out.

## Use Impeccable

The full Impeccable skill is in this repo: the guidance, the launcher, live mode and the design hook. In Copilot Chat, ask for a design review, or say `/impeccable critique` and name the screen.

The first time it runs, the launcher downloads a checksum-verified program into `%USERPROFILE%\.impeccable`. The network has to allow that download. A scan of the running preview also needs a browser it can start. **First-time setup** installs one. Do not also install the Impeccable extension from the VS Code Marketplace in this folder. Copilot would then see two skills with the same name.

Keep the eAgency look unless you ask for a redesign. Project decisions in `docs/` win over the skill. Do not ask it to write `PRODUCT.md` or `DESIGN.md` unless you want those files. This repo already keeps that context in `docs/`.

The design hook is `.github/hooks/impeccable.json`. Copilot's notes say the command-line agent loads that file after it is committed to the default branch. Until then, ask Copilot to run the check. The hook runs the downloaded program with the same access as the agent. It is not sandboxed.

Copilot makes mistakes. Read its changes, look at the screen, and check business rules with the business.

## Documents

| Read | To find out |
|---|---|
| [business-workflow.md](docs/business-workflow.md) | How a mandate review works, who does what, and the rules |
| [decisions.md](docs/decisions.md) | What was decided and why, and what is still open |
| [requirements.md](docs/requirements.md) | What each part must do, and where it is |
| [working-with-the-mockups.md](docs/working-with-the-mockups.md) | Where to change things, and how to test and share |
| [design-system.md](docs/design-system.md) | Colours, components and how screens behave |
| [accessibility.md](docs/accessibility.md) | What we must meet, and what a person still has to check |
| [email-setup.md](docs/email-setup.md) | How the emails work, and using your own account |
| [eagency-research.md](docs/eagency-research.md) | How to look things up in the live eAgency code |
| [transcripts](docs/transcripts/README.md) | Cleaned meeting transcripts, minutes and written follow-ups, and how to add another safely |
| [historical-load-template.xlsx](docs/historical-load-template.xlsx) | The historical load workbook, for reference. The mockup has no import screen |

New here? Read the first two, then click through the mockup as AGB and as a ministry.

## Do not add

Real people in the mockup or its sample data, real agency records, original transcripts, passwords or private keys. Git keeps everything, even after you delete it.

Staff names are fine in `docs/`, to show who said or decided something. Leave out their contact details, and do not share `docs/` outside the project team.

Questions: Sohel Shekh.
