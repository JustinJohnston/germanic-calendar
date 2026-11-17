import { Astronomy } from "../astronomy/Astronomy.js";


export const WEEKDAYS = [
    {
        name: "Sunnasday",
        oldEnglishName: "Sunnandæġ",
        modernName: "Sunday"
    },
    {
        name: "Moonsday",
        oldEnglishName: "Mōnandæġ",
        modernName: "Monday"
    },
    {
        name: "Tiwsday",
        oldEnglishName: "Tīƿesdæġ",
        modernName: "Tuesday"
    },
    {
        name: "Wodensday",
        oldEnglishName: "Ƿōdnesdæġ",
        modernName: "Wednesday"
    },
    {
        name: "Thunorsday",
        oldEnglishName: "Þūnresdæġ",
        modernName: "Thursday"
    },
    {
        name: "Frigesday",
        oldEnglishName: "Frīġedæġ",
        modernName: "Friday"
    },
    {
        name: "Sunseve",
        oldEnglishName: "Sæturnesdæġ",
        modernName: "Saturday"
    }
];

const ASTRONOMICAL_DARKNESS_ALTITUDE_DEG = -12;
// Conventional north-zero, clockwise azimuth: 225 degrees = southwest.
const NATTMAL_SOLAR_AZIMUTH_DEG = 225;
const nightBoundaryCache = new Map();




    


export function getLocalDayBounds(date, location) {

    const requestedTime = date.getTime();

    if (!Number.isFinite(requestedTime)) {
        throw new RangeError("A valid date is required for a local day boundary.");
    }

    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: location.timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });

    const localDay = formatter.format(date);
    const searchSpan = 48 * 60 * 60 * 1000;

    // Find where the local date changes, rather than assuming a day
    // lasts 24 hours. This also handles daylight-saving transitions.
    // If midnight is skipped, the day's first real instant is used.
    let lower = requestedTime - searchSpan;
    let upper = requestedTime;

    while (upper - lower > 1) {
        const middle = Math.floor((lower + upper) / 2);

        if (formatter.format(new Date(middle)) === localDay) {
            upper = middle;
        } else {
            lower = middle;
        }
    }

    const start = new Date(upper);

    lower = requestedTime;
    upper = requestedTime + searchSpan;

    while (upper - lower > 1) {
        const middle = Math.floor((lower + upper) / 2);

        if (formatter.format(new Date(middle)) === localDay) {
            lower = middle;
        } else {
            upper = middle;
        }
    }

    return { start, end: new Date(upper) };

}

export function getGermanicDayBoundary(date, location) {
    return getNightBoundary(date, location);
}

export function getNightBoundary(date, location) {
    const invalid = reason => ({ valid: false, reason, method: null,
        name: null, date: null, julianDay: null });
    if (!(date instanceof Date) || !Number.isFinite(+date)) return invalid('INVALID_DATE');
    if (!location || !Number.isFinite(location.latitude) || Math.abs(location.latitude) > 90
        || !Number.isFinite(location.longitude) || Math.abs(location.longitude) > 180) {
        return invalid('INVALID_COORDINATES');
    }
    
    let bounds;
    try { bounds = getLocalDayBounds(date, location); }
    catch { return invalid('INVALID_TIME_ZONE'); }

    const { start, end } = bounds;

    const key = [location.latitude, location.longitude, location.timeZone, +start,
        ASTRONOMICAL_DARKNESS_ALTITUDE_DEG, NATTMAL_SOLAR_AZIMUTH_DEG].join('|');
    if (nightBoundaryCache.has(key)) return structuredClone(nightBoundaryCache.get(key));
    
    const events = Astronomy.calculateSolarEveningEvents(new Date((+start + +end) / 2),
        location.latitude, location.longitude, ASTRONOMICAL_DARKNESS_ALTITUDE_DEG,
        NATTMAL_SOLAR_AZIMUTH_DEG);
    if (!events.valid) return invalid(events.reason);
    
    const boundaryDate = events.altitudeCrossing ?? events.azimuthCrossing;
    if (!boundaryDate) return invalid('NO_NIGHT_BOUNDARY');
    
    const method = events.altitudeCrossing ? 'astronomical_darkness' : 'nattmal';
    
    const sun = Astronomy.calculateHorizontalCoordinates(boundaryDate,
        location.latitude, location.longitude, { includeMoon: false }).sun;
    
    const result = { valid: true, reason: null, method,
        name: method !== 'nattmal' ? (ASTRONOMICAL_DARKNESS_ALTITUDE_DEG === -12 ? 'Nautical Twilight' : 'Astronomical Darkness') : 'Nattmal',
        date: boundaryDate, julianDay: Astronomy.getJulianDay(boundaryDate),
        solarAltitudeDeg: sun.altitudeDeg, solarAzimuthDeg: sun.azimuthDeg,
        solarNoon: events.solarNoon, solarMidnight: events.solarMidnight,
        minimumSolarAltitudeDeg: events.minimumAltitudeDeg,
        localDayStart: start };

    // Bound memory when exploring historical years. Return copies so callers
    // cannot mutate a cached Date and corrupt subsequent boundary lookups.
    if (nightBoundaryCache.size >= 4096) nightBoundaryCache.clear();
    nightBoundaryCache.set(key, result);
    return structuredClone(result);
}

function findGermanicNightBoundary(date, location, next = false) {
    const { start, end } = getLocalDayBounds(date, location);

    const previous = getLocalDayBounds(new Date(+start - 1), location);
    
    const probes = [new Date(+previous.start - 1), new Date(+start - 1), date, end];
    
    const boundaries = probes.map(probe => getNightBoundary(probe, location));
    
    const invalid = boundaries.find(boundary => !boundary.valid);
    if (invalid) {
        throw new RangeError(`Cannot assign Germanic night: ${invalid.reason}`);
    }
    
    const matches = boundaries.filter(boundary => next ? boundary.date > date : boundary.date <= date)
        .sort((a, b) => a.date - b.date);
    
    const result = next ? matches[0] : matches.at(-1);
    if (!result) throw new RangeError('Cannot assign Germanic night: NO_NIGHT_BOUNDARY');
    return result;
}

export function getGermanicNightStart(date, location) {
    return findGermanicNightBoundary(date, location);
}

export function getNextGermanicNightStart(date, location) {
    return findGermanicNightBoundary(date, location, true);
}

export function getGermanicWeekday(date, location, nightStart = null) {

    nightStart ??= getGermanicNightStart(date, location);

    const formatter =
        new Intl.DateTimeFormat(
            "en-US",
            {
                timeZone: location.timeZone,
                weekday: "short"
            }
        );

    // Label by the owning solar cycle, even if twilight ends after midnight.
    const weekdayName = formatter.format(nightStart.solarNoon ?? nightStart.date);

    const weekdayIndexes = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
    };

    const nightStartWeekdayIndex =  weekdayIndexes[weekdayName];

    // Retain the following-weekday convention, advancing once per cycle.
    const germanicWeekdayIndex = (nightStartWeekdayIndex + 1) % 7;

    return WEEKDAYS[germanicWeekdayIndex];

}

/** Advance an owning solar cycle, then calculate its actual boundary.
 * Civil dates only select cycles; neither elapsed days nor midnights count
 * as nights. Avoid four overlapping chronological searches per step during
 * multi-century experiments. Tests compare this with production traversal.
 */
export function getAdjacentLunarNightBoundary(boundary, location, direction = 1) {
    if (![1, -1].includes(direction)) throw new RangeError('INVALID_BOUNDARY_DIRECTION');
    
    const { start, end } = getLocalDayBounds(boundary.solarNoon, location);
    
    const next = getNightBoundary(direction === 1 ? end : new Date(+start - 1), location);
    if (!next.valid) throw new RangeError(`Cannot count lunar night: ${next.reason}`);
    if (direction * (next.date - boundary.date) <= 0
        || Math.abs(next.solarNoon - boundary.solarNoon) > 27 * 3600000) {
        throw new RangeError('NON_ADJACENT_SOLAR_CYCLE');
    }
    return next;
}

export function assignAstronomicalEvent(event, location) {
    const date = event instanceof Date ? event : event.date;
    if (!(date instanceof Date) || !Number.isFinite(+date)) throw new RangeError('INVALID_EVENT');
    
    const previous = getGermanicNightStart(date, location);
    
    const next = getNextGermanicNightStart(date, location);
    
    const opening = date - previous.date <= next.date - date ? previous : next;
    return { instant: date, opening, previous, next,
        offsetMinutes: (date - opening.date) / 60000 };
}

