import type { TimelineStep } from "../rules/reviewStatus";
import { Icon } from "./Icon";

const SPOKEN_STATE = {
  done: "completed",
  current: "current step",
  notRecorded: "not recorded yet",
  notStarted: "not started",
};

export function ReviewTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="stepper">
      {steps.map(({ label, detail, state }) => (
        <li
          key={label} aria-current={state === "current" ? "step" : undefined}
          className={state === "done" ? "done" : state === "current" ? "now" : undefined}
        >
          <span className="dot" aria-hidden="true">{state === "done" && <Icon name="check" />}</span>
          <span className="nm">{label}<span className="sr-only">, {SPOKEN_STATE[state]}</span></span>
          {detail && <span className="dt" aria-hidden={state === "notRecorded" || undefined}>{detail}</span>}
          {state === "done" && label !== "Minutes" && (
            <span className="chip st-complete chip-sm" aria-hidden="true"><Icon name="check_circle" />Completed</span>
          )}
        </li>
      ))}
    </ol>
  );
}
