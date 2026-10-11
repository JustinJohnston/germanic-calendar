import { useEffect, useState } from "react";
import GermanicCalendarUI from "./ui/GermanicCalendarUI.js";
import "./App.css";

// Use the project's established location for this first display.
const LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

function getCurrentDisplay() {
    try {
        return { display: GermanicCalendarUI.getDisplay(new Date(), LOCATION) };
    } catch (error) {
        return { error: error.message };
    }
}

function App() {
    const [current, setCurrent] = useState(getCurrentDisplay);

    useEffect(() => {
        const timer = setInterval(() => setCurrent(getCurrentDisplay()), 60_000);
        return () => clearInterval(timer);
    }, []);

    const { display, error } = current;

    return (
        <main className="calendar">
            <header>
                <p className="eyebrow">Night-first reckoning</p>
                <h1>Germanic Calendar</h1>
                <p className="location">34.2257° N, 117.1890° W · {LOCATION.timeZone}</p>
            </header>
            {error ? <p role="alert">Unable to reckon the current date: {error}</p> : (
                <>
                    <section className="today" aria-label="Current Germanic date">
                        <p className="eyebrow">{display.year}</p>
                        <h2>{display.weekday}</h2>
                        <p className="night">{display.night}</p>
                        <p>{display.week}</p>
                        <p className="muted">{display.yearType}</p>
                    </section>
                    <dl className="details">
                        <div><dt>Moon</dt><dd>{display.moon}<small>{display.illumination}</small></dd></div>
                        <div><dt>This night began</dt><dd>{display.nightStart}</dd></div>
                        <div><dt>Sunrise</dt><dd>{display.sunrise}</dd></div>
                        <div><dt>Sunset</dt><dd>{display.sunset}</dd></div>
                    </dl>
                    <footer>Local time: {display.date} · Updates every minute</footer>
                </>
            )}
        </main>
    );
}

export default App;

