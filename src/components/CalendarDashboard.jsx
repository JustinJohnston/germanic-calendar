import { useState } from "react";
import GermanicDateCard from "./GermanicDateCard";
import MoonCard from "./MoonCard";
import MonthCard from "./MonthCardWithNavigation";
//import MonthCard from "./MonthCard";

export default function CalendarDashboard({ display }) {

  const [activeView, setActiveView] = useState("today");

  return (
    <div className="container py-2 mt-1">

      <div
        className="calendar-view-nav d-flex gap-1 justify-content-center justify-content-md-start mb-4"
        role="group"
        aria-label="Calendar view"
      >
        <button
          type="button"
          className="calendar-view-button"
          aria-pressed={activeView === "today"}
          onClick={() => setActiveView("today")}
        >
          Today
        </button>

        <button
          type="button"
          className="calendar-view-button"
          aria-pressed={activeView === "month"}
          onClick={() => setActiveView("month")}
        >
          Month
        </button>
      </div>

      <div className="row g-3">

        {activeView === "today" && (
          <>
            <div className="col-12 col-lg-6">
              <GermanicDateCard display={display} />
            </div>

            <div className="col-12 col-lg-6">
              <MoonCard display={display} />
            </div>
          </>
        )}

        {activeView === "month" && (
          <div className="col-12">
            <MonthCard display={display} />
          </div>
        )}

      </div>
    </div>
  );
}