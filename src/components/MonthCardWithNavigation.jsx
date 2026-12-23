import { useState } from "react";
import MonthGrid from "./MonthGrid";
import EventList from "./EventList";
import GermanicCalendarUI from "../ui/GermanicCalendarUI.js";
import "../styles/MonthCard.css";
import "../styles/MonthNavigation.css";

export default function MonthCardWithNavigation({ display }) {
    // Changing location resets browsing. A clock update keeps the same key.
    const { latitude, longitude, timeZone } = display.location;
    return (
        <MonthBrowser
            key={JSON.stringify([latitude, longitude, timeZone])}
            display={display}
        />
    );
}

function MonthBrowser({ display }) {
    // null follows the live clock. Otherwise keep the selected month.
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState("");
    const viewed = selected ?? display;
    const month = GermanicCalendarUI.getMonthDisplay(viewed);

    if (!month) {
        return (
            <section className="calendar-card rounded-3">
                <p>Month information unavailable.</p>
            </section>
        );
    }

    const { monthName, startWeekday, startDate, endDate, days, events } = month;
    const liveStart = display.monthStart?.getTime();
    const isCurrentMonth = viewed.monthStart.getTime() === liveStart;

    function moveMonth(direction) {
        const backwards = direction === -1;
        const target = backwards
            ? new Date(viewed.monthStart.getTime() - 1)
            : new Date(viewed.monthEnd.getTime());

        try {
            const next = GermanicCalendarUI.getDisplay(target, display.location);
            if (!next?.monthName || !next.monthNightStarts?.length ||
                !(next.monthStart <= target && target < next.monthEnd) ||
                next.monthStart.getTime() === viewed.monthStart.getTime()) {
                setError("That month is unavailable for this location.");
                return;
            }
            setSelected(next.monthStart.getTime() === liveStart ? null : next);
            setError("");
        } catch (cause) {
            console.error("Month navigation failed", cause);
            setError("Unable to calculate that month. Your view has been kept.");
        }
    }

    function showCurrentMonth() {
        setSelected(null);
        setError("");
    }

    return (
        <section className="calendar-card month-card h-100 rounded-3">
            <nav className="month-navigation" aria-label="Germanic month">
                <button type="button" aria-label="Previous Germanic month"
                    onClick={() => moveMonth(-1)}>
                    <span aria-hidden="true">‹</span>
                </button>
                <div aria-live="polite" aria-atomic="true">
                    <h2 className="month-name">{monthName}</h2>
                    <p className="details">{startDate} – {endDate}</p>
                </div>
                <button type="button" aria-label="Next Germanic month"
                    onClick={() => moveMonth(1)}>
                    <span aria-hidden="true">›</span>
                </button>
                <button type="button" className="month-reset"
                    disabled={!selected || !display.monthName}
                    onClick={showCurrentMonth}>
                    Current Month
                </button>
            </nav>
            {error && <p role="alert" className="text-center mt-2">{error}</p>}
            <hr />
            <div className="row">
                <div className="col-12 col-md-7">
                    <MonthGrid
                        days={days}
                        startWeekday={startWeekday}
                        events={events}
                        currentNight={isCurrentMonth ? display.nightNumber : null}
                        currentGregorianDate={display.gregorianDateKey}
                    />
                </div>
                <div className="col-12 col-md-5 mt-3 mb-3">
                    <EventList events={events} days={days} monthName={monthName} />
                </div>
            </div>
        </section>
    );
}
