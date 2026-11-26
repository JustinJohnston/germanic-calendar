import { useCallback, useEffect, useRef, useState } from "react";
import GermanicCalendarUI from "./ui/GermanicCalendarUI.js";
import "./styles/App.css";
import CalendarDashboard from './components/CalendarDashboard';
import DashboardInfoCards from './components/DashboardInfoCards';
import nebraImage from "./assets/nebra.png";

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
    const [locationOpen, setLocationOpen] = useState(false);
    const [locationLabel, setLocationLabel] = useState("Default location");
    const requestedDeviceLocation = useRef(false);
    const [locationMessage, setLocationMessage] = useState("");
    const placeInput = useRef(null);
    const locationButton = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 60_000);
        return () => clearInterval(timer);
    }, []);

    const applyLocation = useCallback((latitude, longitude, timeZone) => {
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
    }, []);

    const requestDeviceLocation = useCallback(async () => {
        setPending(true);
        setLocationMessage("Requesting your location…");
        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10_000 });
            });
            const { latitude, longitude } = position.coords;
            setLocationMessage("Looking up the time zone…");
            applyLocation(latitude, longitude, await lookupTimeZone(latitude, longitude)); setLocationLabel("Current Location"); setLocationOpen(false);
        } catch (error) {
            setLocationMessage(error.code === 1
                ? "Location permission was denied. Search for a place instead."
                : "Could not use your device location. Search for a place instead.");
            setLocationOpen(true);
        } finally {
            setPending(false);
        }
    }, [applyLocation]);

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
            setLocationLabel([place.name, place.country].filter(Boolean).join(", "));
            setLocationOpen(false);
            locationButton.current?.focus();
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

    useEffect(() => {
        if (locationOpen) {
            placeInput.current?.focus();
        }
    }, [locationOpen]);

    useEffect(() => {
        if (requestedDeviceLocation.current) return;

        requestedDeviceLocation.current = true;
        void requestDeviceLocation();
    }, [requestDeviceLocation]);

    return (

        <main className="calendar">
            <header>
                <div className="row mb-3">
                    <div className="col-6">
                        <img className="header-emblem" src={nebraImage} alt="" />
                    </div>
                    <div className="col-6">
                        <div className="location-picker">
                            <button
                                ref={locationButton}
                                type="button"
                                aria-expanded={locationOpen}
                                aria-controls="location-panel"
                                onClick={() => setLocationOpen(open => !open)}
                            >
                                {locationLabel} ▾
                            </button>

                            <div id="location-panel" className="location-panel" hidden={!locationOpen}>
                                <form onSubmit={searchPlaces}>
                                    <label htmlFor="place-search">City or postal code</label>{" "}
                                    <input id="place-search" type="search" ref={placeInput} readOnly={pending} required />{" "}
                                    <button type="submit" disabled={pending}>Search</button>
                                </form>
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
                            </div>
                            <p role="status">{locationMessage}</p>
                        </div>
                    </div>
                </div>
                <h1>Germanic Calendar</h1>
                <p className="location">{latitudeLabel}, {longitudeLabel} · {timeZone}</p>
                <p className="location" style={{ fontSize: '0.75rem', lineHeight: '1.75' }}>
                    Local time: <u>{display.date}</u> · Updates every minute
                </p>
                
            </header>
            {error ? <p role="alert">Unable to reckon the current date: {error}</p> : (
                <>
                <CalendarDashboard display={display}/>
                    
                <hr style={{ borderTopWidth: '3px', width: '90%', margin: '1em auto', borderColor: '#c6a675'}}></hr>

                <DashboardInfoCards display={display}/>
                </>
            )}
        </main>
    );
}

export default App;

