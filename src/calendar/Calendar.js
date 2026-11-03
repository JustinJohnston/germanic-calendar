import { ObservationalCalendar } from './ObservationalCalendar.js';
import { Astronomy } from '../astronomy/Astronomy.js';
import { NORMAL_MONTHS, LEAP_MONTHS, NORMAL_MOON_NAMES, LEAP_MOON_NAMES, HOLYTIDES } from './CalendarCore.js';
import { establishedMonthOpenings } from './nautical-month-openings.js';
import { establishedYears } from './nautical-year-sequence.js';
import { establishedLocation } from './established-year-sequence.js';

const monthCache = new Map();
const diagnostic = reason => Object.assign(new Error(reason), { code: reason });

/** Production facade. Physical astronomy and boundary traversal live in
 * CalendarCore; all lunar reconstruction comes from ObservationalCalendar.
 * The calibrated sequence supplies names only where their context is known.
 */
export class Calendar extends ObservationalCalendar {
    static ASTRONOMICAL_DARKNESS_ALTITUDE_DEG = -12;
    static establishedLocation = establishedLocation;
    static establishedYears = establishedYears;
    static establishedMonthOpenings = establishedMonthOpenings;
    static getAfteryuleFullMoon(solsticeYear, location = this.establishedLocation) {
        const row = this.getEstablishedYear(solsticeYear + 1, location);
        return this.getObservedMonth(row.startK, location).fullMoon;
    }

    static getYulemoonLunation(year, location = this.establishedLocation) {
        return Astronomy.calculateLunation(this.getEstablishedYear(year, location).startK);
    }

    static getEstablishedYear(year, location) {
        if (Object.keys(this.establishedLocation).some(key => location[key] !== this.establishedLocation[key]))
            throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
        const row = this.establishedYears.find(row => row.year === year);
        if (!row) throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
        return row;
    }

    static getObservedMonth(k, location) {
        const key = JSON.stringify([location.latitude, location.longitude, location.timeZone, this.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG, k]);
        if (!monthCache.has(key)) {
            const established = Object.keys(this.establishedLocation).every(key => location[key] === this.establishedLocation[key])
                ? this.establishedMonthOpenings.find(row => row[0] === k) : null;
            if (established) {
                const start = this.getGermanicNightStart(new Date(established[1]), location);
                const month = this.buildObservedMonth(start, k, location);
                if (!month.valid) throw diagnostic(month.reason);
                if (+month.start.date !== Date.parse(established[1]) || +month.end.date !== Date.parse(established[2]))
                    throw diagnostic('ESTABLISHED_MONTH_BOUNDARY_CONFLICT');
                monthCache.set(key, month);
            } else {
                const reconstruction = this.reconstructObservedMonth(k, location);
                if (!reconstruction.valid) throw diagnostic(reconstruction.reason);
                monthCache.set(key, reconstruction.candidates[0]);
            }
        }
        return structuredClone(monthCache.get(key));
    }

    static getNamedYearMonths(year, location) {
        const row = this.getEstablishedYear(year, location);
        const names = row.leap ? LEAP_MONTHS : NORMAL_MONTHS;
        const months = names.map((name, index) => ({ ...this.getObservedMonth(row.startK + index, location),
            ...name, ownerYear: year, experimental: false }));
        for (let index = 1; index < months.length; index++) {
            if (+months[index - 1].end.date !== +months[index].start.date)
                throw diagnostic('ADJACENT_MONTH_RECONSTRUCTION_REQUIRED');
        }
        return months;
    }

    static getGermanicYearBoundaries(date, location) {
        // Gregorian year is only a search hint. The established lunar openings
        // determine the year; no Gregorian date is used to invent a name.
        const hint = date.getUTCFullYear();
        for (const year of [hint, hint - 1, hint + 1]) {
            if (!this.establishedYears.some(row => row.year === year)) continue;
            const row = this.getEstablishedYear(year, location);
            const first = this.getObservedMonth(row.startK, location);
            const last = this.getObservedMonth(row.endK - 1, location);
            if (date >= first.start.date && date < last.end.date) {
                const end = Astronomy.createLunarEvent('fullMoon', row.endK, Astronomy.calculateFullMoonJulianDay(row.endK));
                return { year, start: first.fullMoon, end, startSunset: first.start,
                    endSunset: last.end, observational: true };
            }
        }
        throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
    }

    static getGermanicYearMonths(date, location, boundaries = null) {
        boundaries ??= this.getGermanicYearBoundaries(date, location);
        return this.getNamedYearMonths(boundaries.year, location);
    }

    static getGermanicYearFullMoons(date, location, boundaries = null) {
        return this.getGermanicYearMonths(date, location, boundaries).map(month => month.fullMoon);
    }

    static getGermanicMonthStart(fullMoon, location) {
        return this.getObservedMonth(fullMoon.k, location).start;
    }

    static isLeapYear(date, location, boundaries = null) {
        boundaries ??= this.getGermanicYearBoundaries(date, location);
        const row = this.getEstablishedYear(boundaries.year, location);
        const solstice = this.getWinterSolstice(row.year - 1);
        const opening = this.assignAstronomicalEvent(solstice, location).opening;
        const month = this.getObservedMonth(Math.floor(Astronomy.getLunationIndex(Astronomy.getJulianDay(solstice.date))), location);
        // The event may be owned by the neighboring lunation's month.
        const candidates = [month];
        if (opening.date < month.start.date) candidates.push(this.getObservedMonth(month.k - 1, location));
        if (opening.date >= month.end.date) candidates.push(this.getObservedMonth(month.k + 1, location));
        const owning = candidates.find(m => m.start.date <= opening.date && opening.date < m.end.date);
        if (!owning) throw diagnostic('DATE_RECONSTRUCTION_AMBIGUOUS');
        const context = this.establishedYears.find(y => owning.k >= y.startK && owning.k < y.endK);
        const name = owning.k === -1238 ? 'Ereryule' : context
            ? (context.leap ? LEAP_MONTHS : NORMAL_MONTHS)[owning.k - context.startK].name : null;
        if (!name) throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
        const night = this.getLunarNightNumber(opening.date, owning);
        const result = this.classifySolstice(name, night);
        if (result.leap !== row.leap || name !== row.solsticeMonth || night !== row.solsticeNight)
            throw diagnostic('ESTABLISHED_YEAR_SEQUENCE_CONFLICT');
        return result.leap;
    }

    static getGermanicNightNumber(date, location, boundaries = null, months = null) {
        const month = this.getGermanicMonth(date, location, boundaries, months);
        return this.getLunarNightNumber(date, month);
    }

    static getGermanicYearHolytides(date, location, boundaries = null, months = null) {
        months ??= this.getGermanicYearMonths(date, location, boundaries);
        return HOLYTIDES.map(holy => {
            const month = months.find(month => month.name === holy.month);
            return { name: holy.name, month: month.name, fullMoon: month.fullMoon,
                start: this.assignAstronomicalEvent(month.fullMoon, location).opening };
        });
    }

    static getAdjacentHolytides(date, location, boundaries = null, months = null) {
        boundaries ??= this.getGermanicYearBoundaries(date, location);
        const events = this.getGermanicYearHolytides(date, location, boundaries, months);
        if (date < events[0].start.date && this.establishedYears.some(row => row.year === boundaries.year - 1))
            events.unshift(...this.getGermanicYearHolytides(date, location, { year: boundaries.year - 1 }));
        if (date >= events.at(-1).start.date) {
            const row = this.getEstablishedYear(boundaries.year, location);
            const moon = this.getObservedMonth(row.endK, location).fullMoon;
            events.push({ name: 'Yule', month: 'Afteryule', fullMoon: moon,
                start: this.assignAstronomicalEvent(moon, location).opening });
        }
        return { previous: events.filter(event => event.start.date <= date).at(-1),
            next: events.find(event => event.start.date > date) };
    }

    static getMoonName(lunation, year, boundaries = null) {
        const row = this.establishedYears.find(row => row.year === (boundaries?.year ?? year));
        if (!row) throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
        const names = row.leap ? LEAP_MOON_NAMES : NORMAL_MOON_NAMES;
        const index = lunation.k - row.startK;
        if (index === -1) return { ...names.at(-1) };
        if (index === names.length) return { ...names[0] };
        if (!names[index]) throw diagnostic('ESTABLISHED_YEAR_NAMING_REQUIRED');
        return { ...names[index] };
    }

    static reckon(date, location) {
        const sky = this.observe(date, location);
        const germanicNightStart = this.getGermanicNightStart(date, location);
        const common = { date, moon: sky.moon, germanicNightStart,
            lunarEvents: (sky.lunarEvents ?? []).map(event => ({ ...event, assignedOpening: this.assignAstronomicalEvent(event, location).opening })),
            germanicWeekday: this.getGermanicWeekday(date, location, germanicNightStart),
            sunrise: sky.solarEvents.find(event => event.name === 'Sunrise') ?? null,
            sunset: sky.solarEvents.find(event => event.name === 'Sunset') ?? null };
        try {
            const boundaries = this.getGermanicYearBoundaries(date, location);
            const leapYear = this.isLeapYear(date, location, boundaries);
            const germanicYearMonths = this.getGermanicYearMonths(date, location, boundaries);
            const germanicMonth = this.getGermanicMonth(date, location, boundaries, germanicYearMonths);
            const adjacentHolytides = this.getAdjacentHolytides(date, location, boundaries, germanicYearMonths);
            const nightsSincePreviousHolytide = adjacentHolytides.previous ? this.getNightsSincePreviousHolytide(date, location, adjacentHolytides.previous, germanicNightStart) : null;
            const nightsUntilNextHolytide = this.getNightsUntilNextHolytide(date, location, adjacentHolytides.next, germanicNightStart);
            const germanicWeek = adjacentHolytides.previous ? this.getCurrentGermanicWeek(date, location, adjacentHolytides, nightsSincePreviousHolytide, germanicNightStart) : null;
            return { ...common, valid: true, namingDiagnostic: null, germanicYear: boundaries.year, boundaries,
                germanicYearMonths, germanicMonth, germanicNightNumber: this.getLunarNightNumber(date, germanicMonth),
                leapYear, moonName: this.getMoonName({ k: germanicMonth.k }, boundaries.year, boundaries),
                adjacentHolytides, nightsSincePreviousHolytide, nightsUntilNextHolytide, germanicWeek,
                germanicWeekPhase: germanicWeek ? this.getGermanicWeekPhase(date, location, adjacentHolytides,
                    nightsSincePreviousHolytide, nightsUntilNextHolytide, germanicWeek) : null,
                seasonalEvents: Astronomy.getSeasonalEventsBetween(boundaries.startSunset.date, boundaries.endSunset.date)
                    .map(event => ({ ...event, assignedOpening: this.assignAstronomicalEvent(event, location).opening })) };
        } catch (error) {
            if (!error.code) throw error;
            const observed = this.reckonObserved(date, location);
            return { ...common, valid: observed.valid, reason: observed.reason ?? error.code,
                namingDiagnostic: error.code, reconstruction: observed,
                germanicYear: null, germanicMonth: observed.month ?? null,
                germanicNightNumber: observed.night ?? null, leapYear: null, moonName: null };
        }
    }
}
