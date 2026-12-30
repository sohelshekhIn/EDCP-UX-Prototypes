// The shape of a review and its minutes. Dates are "YYYY-MM-DD" text, or null when not recorded.

export type MinistryId = "AFA" | "TRN" | "SA" | "AG" | "NR" | "CM" | "EDJ";
export type CycleId = "2021-2026" | "2027-2032";

/** The two sides of the workflow. "agb" is the account shown as AGB in the header. */
export type Role = "agb" | "ministry";

export interface Agency {
  id: number;
  name: string;
  ministryId: MinistryId;
  type: "Board Governed" | "Non-Board Governed" | "Advisory";
}

export interface Contact {
  name: string;
  /** Empty for AGB contacts. */
  ministryIds: MinistryId[];
}

export type ReviewType = "Individual" | "Joint" | "Other";
export type Stream = "standard" | "enhanced" | "spending" | "other";
export type Lead = "agb" | "ministry" | "consultant";
export type Approach = "Omnibus" | "Standalone";
export type ReviewStatus = "notStarted" | "onHold" | "inProgress" | "complete" | "approved";
export type MilestoneKey = "kickoff" | "reportFeedback" | "finalReport" | "tbMbcApproval";

export interface Kickoff {
  /** null means the question has not been answered. Answering either way moves the review to In progress. */
  required: boolean | null;
  date: string;
  /** Why no meeting is needed. Only used when required is false. */
  reason: string;
}

/** The dates and the hold flag. This is all the status rules need, so the playground uses it too. */
export interface ReviewProgress {
  kickoff: Kickoff;
  reportFeedback: string | null;
  finalReport: string | null;
  tbMbcApproval: string | null;
  onHold: boolean;
  minutes: MinuteProgress[];
}

export interface Review extends ReviewProgress {
  id: string;
  /** The first agency is the main one. A joint review lists the others after it. */
  agencyIds: number[];
  type: ReviewType | "";
  otherTypeExplanation: string;
  jointName: string;
  jointPurpose: string;
  stream: Stream;
  streamExplanation: string;
  questionnaire: { status: string; completedOn: string | null; refreshedAt: string | null } | null;
  cycle: CycleId;
  year: number | null;
  /** Needed when the agency already has a review in the same cycle. */
  approvedDirection: string;
  ledBy: Lead | null;
  consultant: { name: string; contact: string };
  agbContactIds: string[];
  ministryContactIds: string[];
  submissionApproach: Approach | null;
  scheduleNotes: string;
  reviewNotes: string;
  comprehensiveReviewHistory: HistoryEntry[];
  createdOn: string | null;
  minutes: Minute[];
}

export type MinuteStatus =
  | "Draft"
  | "Ministry response required"
  | "AGB assessment required"
  | "Insufficient Update"
  | "Minute In Progress"
  | "Addressed";

/** The part of a minute that decides whose turn it is and whether it is late. */
export interface MinuteProgress {
  status: MinuteStatus;
  reportBackRequired: boolean | null;
  dueDate: string | null;
}

export interface Minute extends MinuteProgress {
  id: string;
  pillar: string;
  theme: string;
  otherTheme: string;
  wording: string;
  approach: Approach | null;
  createdOn: string;
  releasedOn: string | null;
  followUpDate: string | null;
  onTrackId: string;
  responses: MinistryResponse[];
  tbsFeedback: TbsFeedback[];
  history: HistoryEntry[];
  draftResponse: ResponseDraft | null;
}

export interface HistoryEntry {
  date: string;
  text: string;
}

export interface TbsFeedback {
  question: string;
  askedBy: string;
  askedOn: string;
  answer: string;
  answeredBy: string;
  answeredOn: string;
}

export interface Assessment {
  outcome: string;
  assessedBy: string;
  assessedOn: string;
  note: string;
}

export interface MinistryResponse {
  type: "updates" | "none";
  actions?: string;
  outcome?: string;
  nextSteps?: string;
  /** Used instead of the three fields above when there are no new updates. */
  explanation?: string;
  submittedBy: string;
  submittedOn: string;
  assessment?: Assessment;
}

export interface ResponseDraft {
  type: "updates" | "none" | "";
  actions: string;
  outcome: string;
  nextSteps: string;
  explanation: string;
}

/** A problem with a form. `field` is the id (or radio group name) of the control to fix. */
export interface FieldError {
  field: string;
  message: string;
}
