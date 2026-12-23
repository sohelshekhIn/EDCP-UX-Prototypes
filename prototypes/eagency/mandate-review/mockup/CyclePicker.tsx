import { CYCLES } from "../shared/data/referenceLists";
import type { CycleId } from "../shared/types";
import { useMockup } from "./MockupState";

const YEARS_IN_CYCLE = 6;

/** The cycle buttons above the dashboard and the summary. Both screens show the same cycle. */
export function CyclePicker() {
  const { memory, remember, announce } = useMockup();
  const thisYear = new Date().getFullYear();

  function choose(cycle: CycleId) {
    remember({ cycle, filters: { ...memory.filters, year: "" } });
    announce(`Showing the ${CYCLES[cycle].label} cycle.`);
  }

  return (
    <fieldset className="pills">
      <legend className="sr-only">Mandate review cycle</legend>
      {(Object.keys(CYCLES) as CycleId[]).map(id => {
        const { label, startYear } = CYCLES[id];
        const isCurrent = thisYear >= startYear && thisYear < startYear + YEARS_IN_CYCLE;
        return (
          <label key={id}>
            <input type="radio" name="cycle" checked={memory.cycle === id} onChange={() => choose(id)} />
            <span>{isCurrent && "Current "}{label}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
