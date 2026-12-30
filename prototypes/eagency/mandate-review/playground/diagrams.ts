// Diagrams at the bottom of the playground, written in Mermaid: https://mermaid.js.org
// They are drawn by hand from the rules. If a rule in shared/rules changes, change the diagram too.

export interface Diagram {
  id: string;
  title: string;
  description: string;
  source: string;
}

export const DIAGRAMS: Diagram[] = [
  {
    id: "status",
    title: "How the status is calculated",
    description:
      "Putting on hold is available only when the dates say Not started, In progress or Complete and the review contains no minute. Any minute state blocks the action. Kick-off Yes and kick-off not needed both make the status In progress. A final report date makes it Complete. A TB/MBC date makes it TB/MBC approved.",
    source: `
flowchart TD
  HOLD{"Eligible: No minutes and Not started, In progress or Complete?"} -->|Yes| OH["Put on hold"]
  HOLD -->|No| KO{"Kick-off meeting required?"}
  KO -->|Not answered yet| NS["Not started"]
  KO -->|Yes| IP["In progress"]
  KO -->|No, not needed| IP
  IP -->|Final report date, optional| COMP["Complete"]
  IP -->|TB/MBC date| AP["TB/MBC approved. Minutes can be added"]
  COMP -->|TB/MBC date| AP`,
  },
  {
    id: "review",
    title: "How a review moves",
    description:
      "A Not started, In progress or Complete review can be put on hold only if it has no minutes. A TB/MBC approved review cannot. Existing held-with-minutes records can still be taken off hold, which restores the date status.",
    source: `
stateDiagram-v2
  direction LR
  [*] --> NotStarted: Created
  NotStarted --> InProgress: Kick-off or feedback
  InProgress --> Complete: Final report
  InProgress --> Approved: TB/MBC date
  Complete --> Approved: TB/MBC date
  NotStarted --> OnHold: Put on hold (no minutes)
  InProgress --> OnHold: Put on hold (no minutes)
  Complete --> OnHold: Put on hold (no minutes)
  OnHold --> NotStarted: Back to Not started
  OnHold --> InProgress: Back to In progress
  OnHold --> Complete: Back to Complete
  state "Not started" as NotStarted
  state "In progress" as InProgress
  state "Complete" as Complete
  state "TB/MBC approved" as Approved
  state "On Hold" as OnHold`,
  },
  {
    id: "minute",
    title: "How a minute moves",
    description:
      "A released minute goes back and forth between the ministry and AGU until AGU assesses it as addressed. Answering TBS Feedback does not move the minute; submitting the response does. On Hold does not change a minute.",
    source: `
flowchart TD
  Draft -->|Release| Resp["Ministry response required"]
  Resp -->|Submit response| Agu["AGU assessment required"]
  Insuf["Insufficient Update"] -->|Submit response| Agu
  Prog["Minute In Progress"] -->|Submit response| Agu
  Agu -->|Assess: Minute addressed| Addr["Addressed"]
  Agu -->|Assess: Minute In Progress| Prog
  Agu -->|Assess: Insufficient Update| Insuf
  Insuf -->|Answer the TBS Feedback| Insuf`,
  },
];
