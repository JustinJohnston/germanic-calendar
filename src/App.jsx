import { useCallback, useEffect, useRef, useState } from "react";
import GermanicCalendarUI from "./ui/GermanicCalendarUI.js";
import "./styles/App.css";
import CalendarDashboard from './components/CalendarDashboard';
import DashboardInfoCards from './components/DashboardInfoCards';
import CalendarAbout from './components/CalendarAbout';
import nebraImage from "./assets/nebra.png";
import telegramImage from "./assets/telegram.png";
import {
    lookupTimeZone,
    lookupDeviceTimeZone,
    validateLocation,
    saveLocation,
    loadSavedLocation,
    searchLocations
} from "./services/locationService.js";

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


function App() {
    const [initialSavedLocation] = useState(loadSavedLocation);

    const [location, setLocation] = useState(
        initialSavedLocation ?? LOCATION
    );
    const [date, setDate] = useState(() => new Date());

    const [places, setPlaces] = useState([]);
    const [pending, setPending] = useState(false);
    const [locationOpen, setLocationOpen] = useState(false);
    const requestedDeviceLocation = useRef(initialSavedLocation !== null);
    const [locationMessage, setLocationMessage] = useState("");
    const placeInput = useRef(null);
    const locationButton = useRef(null);
    const locationPicker = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 60_000);
        return () => clearInterval(timer);
    }, []);

    const applyLocation = useCallback(
        (latitude, longitude, timeZone) => {
            const nextLocation = validateLocation({
                latitude,
                longitude,
                timeZone
            });

            setLocation(nextLocation);
            saveLocation(nextLocation);

            setDate(new Date());
            setPlaces([]);
            setLocationMessage("Calendar location updated.");
        },
        []
    );

    const requestDeviceLocation = useCallback(async () => {
        setPending(true);
        setLocationMessage("Requesting your location…");
        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10_000 });
            });
            const { latitude, longitude } = position.coords;
            setLocationMessage("Looking up the time zone…");
            applyLocation(latitude, longitude, await lookupDeviceTimeZone(latitude, longitude)); setLocationOpen(false); locationButton.current?.focus();
        } catch (error) {
            setLocationMessage(error.code === 1
                ? "Location access denied. Enable location access in your browser's site settings and try again, or search for a place."
                : "Could not use your device location. Try again or search for a place.");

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
            const results = await searchLocations(name);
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
            setLocationOpen(false);
            locationButton.current?.focus();
        } catch {
            setLocationMessage("Could not use that place. Choose another search result.");
        } finally {
            setPending(false);
        }
    }

    const { timeZone } = location;
    const { display, error } = getCurrentDisplay(date, location);

    useEffect(() => {
        if (locationOpen) {
            placeInput.current?.focus();
        }
    }, [locationOpen]);

    useEffect(() => {
        if (!locationOpen) return;

        function handleOutsideClick(event) {
            const picker = locationPicker.current;

            if (picker && !picker.contains(event.target)) {
                setLocationOpen(false);
            }
        }

        document.addEventListener("click", handleOutsideClick);
        return () => document.removeEventListener("click", handleOutsideClick);
    }, [locationOpen]);

    useEffect(() => {
        if (requestedDeviceLocation.current) return;

        requestedDeviceLocation.current = true;
        void requestDeviceLocation();
    }, [requestDeviceLocation]);

    return (

        <main className="calendar">
            <header>
                {/*
                <div className="row mb-3">
                    <div className="col-12 text-center">
                        <p>For News and Updates Follow Us on <a href="https://t.me/germaniccalendar" target="_blank" rel="noopener noreferrer">Telegram</a></p>
                    </div>
                </div>
                */}
                <div className="row mb-3">
                    <div className="col-4">
                        <img className="header-emblem" src={nebraImage} alt="nebra skydisc artifact" />
                    </div>
                    <div className="col-8 ">
                        <div className="location-picker" ref={locationPicker}>
                            <button
                                ref={locationButton}
                                type="button"
                                className="location-picker-button"
                                aria-expanded={locationOpen}
                                aria-controls="location-panel"
                                onClick={() => setLocationOpen(open => !open)}
                            >
                                {timeZone} ▾
                            </button>

                            <div id="location-panel" className="location-panel" hidden={!locationOpen}>
                                <form onSubmit={searchPlaces}>
                                    <label htmlFor="place-search">City or postal code</label>{" "}
                                    <input id="place-search" type="search" ref={placeInput} readOnly={pending} required />{" "}
                                    <button type="submit" disabled={pending}>Search</button>
                                </form>
                                <div className="location-alternative">
                                    <span>or</span>

                                    <button
                                        type="button"
                                        className="use-location-button"
                                        disabled={pending}
                                        onClick={() => void requestDeviceLocation()}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                            focusable="false"
                                        >
                                            <circle cx="12" cy="12" r="8" />
                                            <circle cx="12" cy="12" r="3" />
                                            <path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2" />
                                        </svg>
                                        Use my location
                                    </button>
                                </div>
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
                            <p role="status" style={{ opacity: 0.75}}>{locationMessage}</p>
                        </div>
                    </div>
                </div>
                <p className="header-masthead">Timeteller &amp; Rimebook</p>
                <h1>Germanic Calendar</h1>
                <p className="header-subtitle">A Traditional Astronomy-Driven Lunisolar Calendar</p>
                <p style={{fontSize: '0.85rem', opacity: 0.75 }}>Local time: <u>{display?.date ?? "Unavailable"}</u> · Updates every minute</p>
                
                
            </header>
            {error ? <p role="alert">Unable to reckon the current date: {error}</p> : (
                <>
                <CalendarDashboard display={display}/>
                    
                <hr style={{ borderTopWidth: '3px', width: '90%', margin: '1em auto'}}></hr>
                
                <CalendarAbout />

                <DashboardInfoCards />

                <footer className="container d-flex flex-column flex-md-row align-items-center justify-content-md-between gap-2 text-center">
                    <div className="d-inline-flex align-items-center gap-2">
                        <p className="mb-0">Follow the Project on </p>
                        <a href="https://t.me/germaniccalendar" target="_blank" rel="noopener noreferrer">
                            <img className="mb-1" src= {telegramImage} alt="Telegram Logo" width="24" height="24" />
                        </a>
                    </div>
                    <p>© {new Date().getFullYear()} Germanic Calendar. All Rights Reserved</p>
                </footer>
                
                </>
                
            )}
        </main>
    );
}

export default App;

