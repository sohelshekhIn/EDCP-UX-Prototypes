// Lists the screens choose from: ministries, agencies, contacts, themes and cycles.
import type { Agency, Contact, CycleId, MinistryId } from "../types";
export const MINISTRIES: Record<MinistryId, string> = {
  AFA: "Agriculture, Food and Agribusiness",
  TRN: "Transportation",
  SA: "Seniors and Accessibility",
  AG: "Attorney General",
  NR: "Natural Resources",
  CM: "Citizenship and Multiculturalism",
  EDJ: "Economic Development, Job Creation and Trade",
};
export const AGENCIES: Agency[] = [
  { id: 1, name: "Metrolinx", ministryId: "TRN", type: "Board Governed" },
  { id: 2, name: "Agricultural Research and Innovation Ontario", ministryId: "AFA", type: "Board Governed" },
  { id: 3, name: "Agricorp", ministryId: "AFA", type: "Board Governed" },
  { id: 4, name: "Accessibility Standards Advisory Council", ministryId: "SA", type: "Advisory" },
  { id: 5, name: "Advisory Council to the Order of Ontario", ministryId: "CM", type: "Advisory" },
  {
    id: 6,
    name: "Agriculture, Food and Rural Affairs Appeal Tribunal",
    ministryId: "AFA",
    type: "Non-Board Governed",
  },
  { id: 7, name: "Alcohol and Gaming Commission of Ontario", ministryId: "AG", type: "Board Governed" },
  { id: 8, name: "Algonquin Forestry Authority", ministryId: "NR", type: "Board Governed" },
  { id: 9, name: "Animal Care Review Board", ministryId: "AG", type: "Non-Board Governed" },
  { id: 10, name: "Invest Ontario", ministryId: "EDJ", type: "Board Governed" },
  { id: 11, name: "Ontario Northland Transportation Commission", ministryId: "TRN", type: "Board Governed" },
  { id: 12, name: "Ontario Food Terminal Board", ministryId: "AFA", type: "Board Governed" },
  { id: 13, name: "Legal Aid Ontario", ministryId: "AG", type: "Board Governed" },
  { id: 14, name: "Conservation Review Board", ministryId: "NR", type: "Non-Board Governed" },
];
/** Fictional people. Mockup emails never go to them; they go to the test inbox. */
export const CONTACTS: Record<string, Contact> = {
  a0: { name: "Jamie Carter", ministryIds: [] },
  a1: { name: "Avery Stone", ministryIds: [] },
  a2: { name: "Morgan Ellis", ministryIds: [] },
  a3: { name: "Daniel Ortega Ruiz", ministryIds: [] },
  a4: { name: "Priya Raman", ministryIds: [] },
  ax: { name: "eAgencyAGU Automation", ministryIds: [] },
  sy: { name: "SYSTEM SYSTEM", ministryIds: [] },
  ro: { name: "TBS ReadOnly", ministryIds: [] },
  ep: { name: "eAgency Portal", ministryIds: [] },
  nh: { name: "Jamie Carter", ministryIds: ["AFA", "TRN", "CM"] },
  m1: { name: "Lisa Roy", ministryIds: ["AFA"] },
  m2: { name: "Marc Tremblay", ministryIds: ["AFA"] },
  m3: { name: "Kevin Osei", ministryIds: ["TRN"] },
  m4: { name: "Hannah Li", ministryIds: ["SA"] },
  m5: { name: "Rachel Kim", ministryIds: ["AG"] },
  m6: { name: "Omar Haddad", ministryIds: ["AG"] },
  m7: { name: "Sean Murphy", ministryIds: ["NR"] },
  m8: { name: "Fatima Noor", ministryIds: ["CM"] },
  m9: { name: "Jordan Blake", ministryIds: ["EDJ"] },
};
export const AGU_CONTACT_IDS = ["a0", "a1", "a2", "a3", "a4", "ax", "sy", "ro", "ep"];
export const PILLARS: Record<string, string[]> = {
  Governance: ["Board composition", "Accountability framework", "Risk management"],
  Effectiveness: ["Performance measures", "Service delivery"],
  Efficiency: ["Cost recovery", "Shared services"],
  Sustainability: ["Financial sustainability", "Workforce planning"],
  Relevance: ["Mandate alignment", "Legislative framework"],
};
export const CYCLES: Record<CycleId, { label: string; startYear: number }> = {
  "2021-2026": { label: "2021–2026", startYear: 2021 },
  "2027-2032": { label: "2027–2032", startYear: 2027 },
};
