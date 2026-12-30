// Picks the screen for the current address, and moves focus to its heading.

import { useEffect, useRef, type ReactNode } from "react";
import { reviewStatus } from "../shared/rules/reviewStatus";
import { minuteLabel } from "../shared/rules/minutes";
import { reviewName, visibleReviews } from "../shared/rules/reviews";
import { useMockup } from "./MockupState";
import { PageHeader } from "./PageHeader";
import { AgencyRecord } from "./screens/AgencyRecord";
import { Dashboard } from "./screens/Dashboard";
import { MilestoneDates } from "./screens/MilestoneDates";
import { MinuteForm } from "./screens/MinuteForm";
import { MinutePage } from "./screens/MinutePage";
import { ReviewSetup } from "./screens/ReviewSetup";
import { Summary } from "./screens/Summary";

const AGB_ONLY_SCREENS = ["create", "edit", "dates", "summary", "minute-new", "minute-edit"];

/**
 * Addresses:
 *   #dashboard   #create   #create/from/REVIEW   #summary
 *   #record/REVIEW   #edit/REVIEW   #dates/REVIEW
 *   #minute/REVIEW/MINUTE   #minute-new/REVIEW   #minute-edit/REVIEW/MINUTE
 */
function useScreen(): { screen: string; title: string; content: ReactNode; redirectTo?: string } {
  const { page, account, reviews } = useMockup();
  const [screen, ...ids] = page.split("/");
  const isAgb = account.role === "agb";
  const dashboard = { screen: "dashboard", title: isAgb ? "Dashboard" : "My reviews", content: <Dashboard /> };

  if (!isAgb && AGB_ONLY_SCREENS.includes(screen)) return { ...dashboard, redirectTo: "dashboard" };
  if (screen === "summary") return { screen, title: "Summary", content: <Summary /> };
  if (screen === "create") {
    const copyFrom = ids[0] === "from" ? reviews.find(review => review.id === ids[1]) : undefined;
    return { screen, title: "Create a review", content: <ReviewSetup key={page} copyAgenciesFrom={copyFrom} /> };
  }
  if (!["record", "edit", "dates", "minute", "minute-new", "minute-edit"].includes(screen)) return dashboard;

  const [reviewId, minuteId] = ids;
  const review = visibleReviews(reviews, account.role, account.ministryId).find(item => item.id === reviewId);
  if (!review) return { screen, title: "Review not found", content: <NotFound what="Review" /> };
  const name = reviewName(review);

  switch (screen) {
    case "record":
      return { screen, title: name, content: <AgencyRecord key={page} review={review} /> };
    case "dates":
      return { screen, title: "Milestone dates", content: <MilestoneDates key={page} review={review} /> };
    case "edit":
      if (reviewStatus(review) === "onHold") return { ...dashboard, redirectTo: `record/${review.id}` };
      return { screen, title: "Edit review setup", content: <ReviewSetup key={page} review={review} /> };
    case "minute-new":
      return { screen, title: "Add minute", content: <MinuteForm key={page} review={review} /> };
  }

  const minute = review.minutes.find(item => item.id === minuteId);
  if (!minute || (!isAgb && minute.status === "Draft")) {
    return { screen, title: "Minute not found", content: <NotFound what="Minute" /> };
  }
  if (screen === "minute-edit") {
    return { screen, title: "Edit minute", content: <MinuteForm key={page} review={review} minute={minute} /> };
  }
  return {
    screen,
    title: `Minute ${minute.id.slice(1)}: ${minuteLabel(minute)}, ${name}`,
    content: <MinutePage key={page} review={review} minute={minute} />,
  };
}

export function App() {
  const { page, account, goTo, messageCount } = useMockup();
  const { screen, title, content, redirectTo } = useScreen();
  const visit = `${page} ${account.label} ${messageCount}`;
  const lastVisit = useRef(visit);

  useEffect(() => { if (redirectTo) goTo(redirectTo); }, [redirectTo, goTo]);
  useEffect(() => { document.title = `${title} – Mandate Review – eAgency`; }, [title]);

  // After moving to a page, or after an action, a screen reader starts again from the heading.
  useEffect(() => {
    if (lastVisit.current === visit) return; // Leaves focus alone when the mockup first opens.
    lastVisit.current = visit;
    const heading = document.querySelector<HTMLElement>("#main .view-title") ?? document.getElementById("module-title");
    heading?.focus();
  }, [visit]);

  const section = screen === "create" || screen === "summary" ? screen : "dashboard";
  const tabs = account.role === "agb"
    ? [["dashboard", "Dashboard"], ["create", "Create a review"], ["summary", "Summary"]]
    : [["dashboard", "My reviews"]];

  return (
    <>
      <a className="skip" href="#main" onClick={event => { event.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to main content
      </a>
      <PageHeader />
      <div className="mr-page">
        <section className="mr-module" aria-labelledby="module-title">
          <h1 className="mr-module__title" id="module-title" tabIndex={-1}>Mandate Review</h1>
          <nav aria-label="Mandate Review">
            <div className="mr-tabs">
              <ul>
                {tabs.map(([key, label]) => (
                  <li key={key}>
                    <a
                      href={`#${key}`} className={key === section ? "is-on" : undefined}
                      aria-current={key !== section ? undefined : key === screen ? "page" : "true"}
                    >{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </section>
        <main id="main" tabIndex={-1}>{content}</main>
      </div>
      <footer className="mr-footer">
        <p>eAgency</p>
        <p>{account.label}</p>
        <p className="credits">Sohel Shekh</p>
      </footer>
    </>
  );
}

function NotFound({ what }: { what: string }) {
  return (
    <>
      <h2 className="view-title" tabIndex={-1}>{what} not found</h2>
      <p><a href="#dashboard">Back to the dashboard</a></p>
    </>
  );
}
