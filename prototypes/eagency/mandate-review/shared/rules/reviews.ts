// Small look-ups about a review that several screens need.

import { AGENCIES, AGU_CONTACT_IDS, CONTACTS, CYCLES, MINISTRIES } from "../data/referenceLists";
import type { CycleId, MinistryId, Review, Role } from "../types";
import { isOverdue, isReleased } from "./minutes";

export const findAgency = (id: number) => AGENCIES.find(agency => agency.id === id)!;
export const reviewName = (review: Review) =>
  review.type === "Joint" ? review.jointName : findAgency(review.agencyIds[0]).name;
export const ministriesOf = (agencyIds: number[]) => [...new Set(agencyIds.map(id => findAgency(id).ministryId))];
export const ministryNames = (review: Review) => ministriesOf(review.agencyIds).map(id => MINISTRIES[id]).join("; ");
export const calendarYear = (cycle: CycleId, year: number | null) => CYCLES[cycle].startYear + (year ?? 1) - 1;
export const contactNames = (ids: string[]) => ids.map(id => CONTACTS[id].name).join(", ");
export const hasQuestionnaire = (review: Review) => review.stream === "enhanced" || review.stream === "spending";
export const overdueMinutes = (review: Review) => review.minutes.filter(isOverdue);

/** A ministry sees a review only for its own agencies, and only after a minute is released. */
export function visibleReviews(reviews: Review[], role: Role, ministryId: MinistryId) {
  if (role === "agu") return reviews;
  return reviews.filter(
    review => ministriesOf(review.agencyIds).includes(ministryId) && review.minutes.some(isReleased),
  );
}

/** Other reviews of the same agencies in the same cycle. A second one needs an approved business direction. */
export function duplicateReviews(reviews: Review[], candidate: Review) {
  return reviews.filter(
    review =>
      review.id !== candidate.id &&
      review.cycle === candidate.cycle &&
      review.agencyIds.some(id => candidate.agencyIds.includes(id)),
  );
}

export interface ContactOption {
  id: string;
  name: string;
  hint?: string;
}

/** Automation, system and read-only accounts are never offered as contacts. */
const isPerson = (contact: ContactOption) => !/automation|system|readonly/i.test(contact.name.replaceAll(" ", ""));

export const aguContactOptions = (): ContactOption[] =>
  AGU_CONTACT_IDS.map(id => ({ id, name: CONTACTS[id].name })).filter(isPerson);

export function ministryContactOptions(agencyIds: number[]): ContactOption[] {
  const ministryIds = ministriesOf(agencyIds);
  return Object.entries(CONTACTS)
    .filter(([, contact]) => contact.ministryIds.some(id => ministryIds.includes(id)))
    .map(([id, contact]) => ({
      id,
      name: contact.name,
      hint: contact.ministryIds.filter(ministry => ministryIds.includes(ministry)).map(ministry => MINISTRIES[ministry]).join(" · "),
    }))
    .filter(isPerson);
}
