import { useEffect, useRef, useState } from "react";
import GermanicCalendarUI from "./ui/GermanicCalendarUI.js";
import "./App.css";

// Use the project's established location for this first display.
const LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

function getCurrentDisplay(date, location) {
    try {
        return { display: GermanicCalendarUI.getDisplay(date, location) };
    } catch (error) {
        return { error: error.message };
    }
}

async function lookupLocation(endpoint, parameters) {
    const url = new URL(endpoint);
    url.search = new URLSearchParams(parameters);
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error("Location lookup failed");
    return response.json();
}

async function lookupTimeZone(latitude, longitude) {
    const { timezone } = await lookupLocation("https://api.open-meteo.com/v1/forecast", {
        latitude, longitude, timezone: "auto", forecast_days: 1, cell_selection: "nearest",
    });
    return timezone;
}

function App() {
    const [location, setLocation] = useState(LOCATION);
    const [date, setDate] = useState(() => new Date());

    const [places, setPlaces] = useState([]);
    const [pending, setPending] = useState(false);
    const [locationMessage, setLocationMessage] = useState("");
    const placeInput = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 60_000);
        return () => clearInterval(timer);
    }, []);

    function applyLocation(latitude, longitude, timeZone) {
        if (!Number.isFinite(latitude) || Math.abs(latitude) > 90
            || !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
            throw new Error("Invalid coordinates");
        }
        if (!timeZone) throw new Error("Time zone unavailable");
        new Intl.DateTimeFormat("en", { timeZone });

        setLocation({ latitude, longitude, timeZone });
        setDate(new Date());
        setPlaces([]);
        setLocationMessage("Calendar location updated.");
    }

    async function useDeviceLocation() {
        setPending(true);
        setLocationMessage("Requesting your location…");
        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10_000 });
            });
            const { latitude, longitude } = position.coords;
            setLocationMessage("Looking up the time zone…");
            applyLocation(latitude, longitude, await lookupTimeZone(latitude, longitude));
        } catch (error) {
            setLocationMessage(error.code === 1
                ? "Location permission was denied. Search for a place instead."
                : "Could not use your device location. Search for a place instead.");
            placeInput.current?.focus();
        } finally {
            setPending(false);
        }
    }

    async function searchPlaces(event) {
        event.preventDefault();
        const name = placeInput.current.value.trim();
        setPlaces([]);
        if (!name) {
            setLocationMessage("Enter a city or postal code.");
            return;
        }

        setPending(true);
        setLocationMessage("Searching for places…");
        try {
            const { results = [] } = await lookupLocation("https://geocoding-api.open-meteo.com/v1/search", {
                name, count: 5, language: "en",
            });
            setPlaces(results);
            setLocationMessage(results.length ? "Choose a place below." : "No places found. Try another search.");
        } catch {
            setLocationMessage("Place search is unavailable. Try again.");
        } finally {
            setPending(false);
        }
    }

    async function selectPlace(place) {
        const { latitude, longitude, timezone } = place;
        setPending(true);
        try {
            const timeZone = timezone || await lookupTimeZone(latitude, longitude);
            applyLocation(latitude, longitude, timeZone);
        } catch {
            setLocationMessage("Could not use that place. Choose another search result.");
        } finally {
            setPending(false);
        }
    }

    const { latitude, longitude, timeZone } = location;
    const latitudeLabel = `${Math.abs(latitude).toFixed(4)}° ${latitude < 0 ? "S" : "N"}`;
    const longitudeLabel = `${Math.abs(longitude).toFixed(4)}° ${longitude < 0 ? "W" : "E"}`;
    const { display, error } = getCurrentDisplay(date, location);

    return (
        <main className="calendar">
            <header>
                <p className="eyebrow">Night-first reckoning</p>
                <h1>Germanic Calendar</h1>
                <p className="location">{latitudeLabel}, {longitudeLabel} · {timeZone}</p>
            </header>
            <section className="location" aria-label="Choose calendar location">
                <button type="button" onClick={useDeviceLocation} disabled={pending}>Use my location</button>
                <form onSubmit={searchPlaces}>
                    <label htmlFor="place-search">City or postal code</label>{" "}
                    <input id="place-search" type="search" ref={placeInput} readOnly={pending} required />{" "}
                    <button type="submit" disabled={pending}>Search</button>
                </form>
                <p role="status">{locationMessage}</p>
                {places.length > 0 && (
                    <ul>
                        {places.map(place => (
                            <li key={place.id}>
                                <button type="button" onClick={() => selectPlace(place)} disabled={pending}>
                                    {[...new Set([place.name, place.admin1, place.country].filter(Boolean))].join(", ")}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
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

