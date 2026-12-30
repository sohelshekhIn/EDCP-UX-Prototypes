// Everything the screens share: the reviews, who is signed in, the current page and messages.
// It all lives in memory. Reloading the page puts the sample data back.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAnnouncer } from "../shared/components/Announcer";
import { ConfirmDialog, type Confirmation } from "../shared/components/ConfirmDialog";
import { Notice } from "../shared/components/Labels";
import { SAMPLE_REVIEWS } from "../shared/data/sampleReviews";
import type { EmailKind } from "../shared/email/emailContent";
import type { EmailData } from "../shared/email/renderEmail";
import { sendEmail } from "../shared/email/sendEmail";
import type { CycleId, MinistryId, Minute, Review, Role } from "../shared/types";

/** The person using the mockup. Fictional. */
export const USER_NAME = "Jamie Carter";

export interface Account {
  role: Role;
  /** Used only when role is "ministry". */
  ministryId: MinistryId;
  label: string;
}

export const ACCOUNTS: Account[] = [
  { role: "agb", ministryId: "AFA", label: "AGB" },
  { role: "ministry", ministryId: "AFA", label: "Ministry of Agriculture, Food and Agribusiness" },
  { role: "ministry", ministryId: "TRN", label: "Ministry of Transportation" },
  { role: "ministry", ministryId: "CM", label: "Ministry of Citizenship and Multiculturalism" },
];

export const NO_FILTERS = {
  search: "", ministryId: "", year: "", type: "", agencyType: "", ledBy: "", stream: "", status: "",
};
export type Filters = typeof NO_FILTERS;

export type SummaryCount = "total" | "addressed" | "open" | "overdue";

/** Choices that stay as they were when someone leaves a screen and comes back. */
interface ScreenMemory {
  cycle: CycleId;
  filters: Filters;
  sort: { column: string; ascending: boolean };
  recordTab: { reviewId: string; tab: string };
  deadlineDays: number;
  summaryPick: { pillar: string; theme: string; count: SummaryCount } | null;
}

interface MockupState {
  reviews: Review[];
  account: Account;
  switchAccount: (account: Account) => void;
  /** Adds the review, or replaces the one with the same id. */
  saveReview: (review: Review) => void;
  /** Adds the minute, or replaces the one with the same id. */
  saveMinute: (reviewId: string, minute: Minute) => void;
  /** The part of the address after #, for example "record/MR-2026-02". */
  page: string;
  goTo: (page: string) => void;
  memory: ScreenMemory;
  remember: (changes: Partial<ScreenMemory>) => void;
  /** Shows a green message on this page, or on the page named in `onPage` after moving there. */
  showMessage: (text: string, onPage?: string) => void;
  /** Same as showMessage, and adds whether the email was sent once that is known. */
  showMessageAndEmail: (text: string, kind: EmailKind, data: EmailData, onPage?: string) => void;
  message: { text: string; page: string } | null;
  /** Goes up each time a message is shown, so focus can move to the heading again. */
  messageCount: number;
  announce: (text: string) => void;
  confirm: (confirmation: Confirmation) => void;
}

const MockupContext = createContext<MockupState | null>(null);

export function useMockup() {
  const state = useContext(MockupContext);
  if (!state) throw new Error("useMockup only works inside <MockupProvider>.");
  return state;
}

const readPage = () => window.location.hash.slice(1) || "dashboard";

const addOrReplace = <Item extends { id: string }>(items: Item[], item: Item) =>
  items.some(existing => existing.id === item.id)
    ? items.map(existing => (existing.id === item.id ? item : existing))
    : [...items, item];

export function MockupProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const [page, setPage] = useState(readPage);
  const [message, setMessage] = useState<MockupState["message"]>(null);
  const [messageCount, setMessageCount] = useState(0);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [memory, setMemory] = useState<ScreenMemory>({
    cycle: "2021-2026",
    filters: NO_FILTERS,
    sort: { column: "agency", ascending: true },
    recordTab: { reviewId: "", tab: "minutes" },
    deadlineDays: 30,
    summaryPick: null,
  });
  const { announce, announcer } = useAnnouncer();
  const pageRef = useRef(page);

  useEffect(() => {
    function onHashChange() {
      pageRef.current = readPage();
      setPage(pageRef.current);
      setMessage(current => (current?.page === pageRef.current ? current : null));
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const goTo = useCallback((next: string) => { window.location.hash = next; }, []);
  const remember = useCallback((changes: Partial<ScreenMemory>) => setMemory(last => ({ ...last, ...changes })), []);

  const showMessage = useCallback((text: string, onPage = pageRef.current) => {
    setMessage({ text, page: onPage });
    setMessageCount(count => count + 1);
    announce(text);
    goTo(onPage);
  }, [announce, goTo]);

  const showMessageAndEmail = useCallback<MockupState["showMessageAndEmail"]>(async (text, kind, data, onPage) => {
    showMessage(text, onPage);
    const result = await sendEmail(kind, data);
    const fullText = `${text} ${result.message}`;
    setMessage(current => (current?.text === text ? { ...current, text: fullText } : current));
    announce(fullText);
  }, [showMessage, announce]);

  const state = useMemo<MockupState>(() => ({
    reviews, account, page, goTo, memory, remember, message, messageCount, showMessage, showMessageAndEmail, announce,
    saveReview: review => setReviews(all => addOrReplace(all, review)),
    saveMinute: (reviewId, minute) =>
      setReviews(all => all.map(review =>
        review.id === reviewId ? { ...review, minutes: addOrReplace(review.minutes, minute) } : review)),
    switchAccount: next => {
      setAccount(next);
      remember({ filters: NO_FILTERS });
      goTo("dashboard");
      announce(`Switched to ${next.label}.`);
    },
    confirm: setConfirmation,
  }), [reviews, account, page, goTo, memory, remember, message, messageCount, showMessage, showMessageAndEmail, announce]);

  return (
    <MockupContext value={state}>
      {children}
      {announcer}
      <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
    </MockupContext>
  );
}

/** The green message after an action. Each screen places it under its heading. */
export function MessageArea() {
  const { message, page } = useMockup();
  if (message?.page !== page) return null;
  return <Notice kind="ok" icon="check_circle"><p>{message.text}</p></Notice>;
}
