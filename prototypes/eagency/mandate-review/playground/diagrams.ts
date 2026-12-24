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
      "On Hold is available when the dates say Not started, In progress or Complete. Kick-off Yes and kick-off not needed both make the status In progress. A final report date makes it Complete. A TB/MBC date makes it TB/MBC approved, with or without the optional dates.",
    source: `
flowchart TD
  HOLD{"On Hold, and the dates say Not started, In progress or Complete?"} -->|Yes| OH["On Hold"]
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
      "Not started, In progress and Complete can be put on hold. TB/MBC approved has no path to On Hold. Taking a review off hold returns it to the status the dates still give.",
    source: `
stateDiagram-v2
  [*] --> NotStarted: Created
  NotStarted --> InProgress: Kick-off or feedback
  InProgress --> Complete: Final report
  InProgress --> Approved: TB/MBC date
  Complete --> Approved: TB/MBC date
  NotStarted --> OnHold: Put on hold
  InProgress --> OnHold: Put on hold
  Complete --> OnHold: Put on hold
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
