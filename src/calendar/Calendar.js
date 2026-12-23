import { Astronomy } from '../astronomy/Astronomy.js';
import { establishedMonthOpenings } from './nautical-month-openings.js';
import { establishedYears } from './nautical-year-sequence.js';
import { establishedLocation } from './established-year-sequence.js';
import { 
    getGermanicMonthStart,
    getObservedMonth as lookupObservedMonth,
    buildObservedMonth,
    reconstructObservedMonth,
    getGermanicMonth,
    getLunarNightNumber,
    determineRegulatedMonthLength,
    isEstablishedWaxingCrescent,
    evaluateLunarCrescentOverride,
    getLunarCrescentObservations,
    buildLunarMonth,
    synchronizeMonthStart,
    getPreviousLunarMonthCandidates,
    buildLunarMonthSequence,
    reckonObserved as calculateObservedReckoning,
    getGermanicMonthNightStart as calculateGermanicMonthNightStart,
    getLunarFullMoonPlacement
 } from "./Month.js";
import { 
    getLocalDayBounds,
    getGermanicNightStart,
    getNextGermanicNightStart,
    getNightBoundary,
    getGermanicDayBoundary,
    getAdjacentLunarNightBoundary,
    assignAstronomicalEvent
 } from "./Night.js";
import { 
    getNightsSincePreviousHolytide,
    getNightsUntilNextHolytide,
    getCurrentGermanicWeek,
    getGermanicWeekPhase,
    getGermanicWeekPhaseAnchor,
    getGermanicWeekday
 } from "./Week.js";
 import {
    getGermanicYearBoundaries as calculateGermanicYearBoundaries,
    isLeapYear as calculateLeapYear,
    getGermanicYearMonths as calculateGermanicYearMonths,
    getNamedYearMonths as calculateNamedYearMonths,
    getEstablishedYear as lookupEstablishedYear,
    getGermanicYearFullMoons as calculateGermanicYearFullMoons,
    getAfteryuleFullMoon as calculateAfteryuleFullMoon,
    getYulemoonLunation as calculateYulemoonLunation,
    getGermanicYearHolytides as calculateGermanicYearHolytides,
    getAdjacentHolytides as calculateAdjacentHolytides,
    getMoonName as calculateMoonName,
    getWinterSolstice,
    classifySolstice
} from "./Year.js";


/**
 * Production facade for the Germanic calendar.
 *
 * Astronomy.js provides astronomical calculations.
 * Night.js handles night boundaries and astronomical event assignment.
 * Week.js handles weekdays and seasonal week reckoning.
 * Month.js handles lunar months and observational reconstruction.
 * Year.js handles year boundaries, intercalation, and naming.
 *
 * The calibrated sequence supplies names only where their
 * established context is known.
 */
export class Calendar {
    static ASTRONOMICAL_DARKNESS_ALTITUDE_DEG = -12;
    static establishedLocation = establishedLocation;
    static establishedYears = establishedYears;
    static establishedMonthOpenings = establishedMonthOpenings;

    static getAfteryuleFullMoon(solsticeYear, location = this.establishedLocation) {
        return calculateAfteryuleFullMoon(
            solsticeYear,
            location
        );
    }

    static getYulemoonLunation(year, location = this.establishedLocation) {
        return calculateYulemoonLunation(year, location);
    }

    static getEstablishedYear(year, location) {
        return lookupEstablishedYear(year, location);
    }

    static getObservedMonth(k, location) {
        return lookupObservedMonth(k, location, {
            darknessAltitude: this.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG,

            getNightStart: getGermanicNightStart,

            buildMonth: buildObservedMonth,

            reconstructMonth: reconstructObservedMonth
        });
    }

    static getNamedYearMonths(year, location) {
        return calculateNamedYearMonths(
            year,
            location
        );
    }

    static getGermanicYearBoundaries(date, location) {
        return calculateGermanicYearBoundaries(
            date,
            location
        );
    }

    static getGermanicYearMonths(date, location, boundaries = null) {
        return calculateGermanicYearMonths(
            date,
            location,
            (k, loc) => this.getObservedMonth(k, loc),
            boundaries
        );
    }

    static getGermanicYearFullMoons(date, location, boundaries = null) {
        return calculateGermanicYearFullMoons(
            date,
            location,
            (k, loc) => this.getObservedMonth(k, loc),
            boundaries
        );
    }

    static getGermanicMonthStart(fullMoon, location) {
        return getGermanicMonthStart(
            fullMoon,
            location,
            (k, loc) => this.getObservedMonth(k, loc)
        );
    }

    static getGermanicMonthNightStart(
        date,
        location,
        boundaries = null,
        months = null
    ) {
        boundaries ??= this.getGermanicYearBoundaries(
            date,
            location
        );

        months ??= this.getGermanicYearMonths(
            date,
            location,
            boundaries
        );

        return calculateGermanicMonthNightStart(
            date,
            boundaries,
            months
        );
    }

    static isLeapYear(date, location, boundaries = null) {
        return calculateLeapYear(
            date,
            location,
            boundaries
        );
    }

    static getGermanicMonth(
        date,
        location,
        boundaries = null,
        months = null
    ) {
        boundaries ??= this.getGermanicYearBoundaries(
            date,
            location
        );

        months ??= this.getGermanicYearMonths(
            date,
            location,
            boundaries
        );

        return getGermanicMonth(
            date,
            boundaries,
            months
        );
    }

    static getGermanicNightNumber(date, location, boundaries = null, months = null) {
        boundaries ??= this.getGermanicYearBoundaries(date, location);
        months ??= this.getGermanicYearMonths(date, location, boundaries);

        const month = getGermanicMonth(date, boundaries, months);

        return getLunarNightNumber(date, month);
    }

    static getGermanicYearHolytides(
        date,
        location,
        boundaries = null,
        months = null
    ) {
        return calculateGermanicYearHolytides(
            date,
            location,
            (k, loc) => this.getObservedMonth(k, loc),
            boundaries,
            months
        );
    }

    static getAdjacentHolytides(
        date,
        location,
        boundaries = null,
        months = null
    ) {
        return calculateAdjacentHolytides(
            date,
            location,
            (k, loc) => this.getObservedMonth(k, loc),
            boundaries,
            months
        );
    }

    static getMoonName(lunation, year, boundaries = null, location) {
        return calculateMoonName(
            lunation,
            year,
            boundaries,
            location
        );
    }

    static reckonObserved(date, location, options = {}) {
        return calculateObservedReckoning(
            date,
            location,
            options
        );
    }

    static getGermanicNightStart(date, location) {
        return getGermanicNightStart(date, location);
    }

    static getNextGermanicNightStart(date, location) {
        return getNextGermanicNightStart(date, location);
    }

    static assignAstronomicalEvent(event, location) {
        return assignAstronomicalEvent(event, location);
    }

    static getNightBoundary(date, location) {
        return getNightBoundary(date, location);
    }

    static getLocalDayBounds(date, location) {
        return getLocalDayBounds(date, location);
    }

    static getGermanicDayBoundary(date, location) {
        return getGermanicDayBoundary(date, location);
    }

    static getAdjacentLunarNightBoundary(
        boundary,
        location,
        direction = 1
    ) {
        return getAdjacentLunarNightBoundary(
            boundary,
            location,
            direction
        );
    }

    static findGermanicNightBoundary(
        date,
        location,
        next = false
    ) {
        return next
            ? getNextGermanicNightStart(date, location)
            : getGermanicNightStart(date, location);
    }

    static getGermanicWeekday(
        date,
        location,
        nightStart = null
    ) {
        return getGermanicWeekday(
            date,
            location,
            nightStart
        );
    }

    static getCurrentGermanicWeek(
        date,
        location,
        adjacentHolytides = null,
        nightsSince = null,
        nightStart = null
    ) {
        adjacentHolytides ??= this.getAdjacentHolytides(
            date,
            location
        );

        nightsSince ??= getNightsSincePreviousHolytide(
            date,
            location,
            adjacentHolytides.previous
        );

        return getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince,
            nightStart
        );
    }

    static getGermanicWeekPhase(
        date,
        location,
        adjacentHolytides = null,
        nightsSince = null,
        nightsUntil = null,
        currentWeek = null
    ) {
        adjacentHolytides ??= this.getAdjacentHolytides(
            date,
            location
        );

        nightsSince ??= getNightsSincePreviousHolytide(
            date,
            location,
            adjacentHolytides.previous
        );

        nightsUntil ??= getNightsUntilNextHolytide(
            date,
            location,
            adjacentHolytides.next
        );

        currentWeek ??= this.getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince
        );

        return getGermanicWeekPhase(
            date,
            location,
            adjacentHolytides,
            nightsSince,
            nightsUntil,
            currentWeek
        );
    }

    static getGermanicWeekPhaseAnchor(holytide) {
        return getGermanicWeekPhaseAnchor(holytide);
    }

    static getNightsSincePreviousHolytide(
        date,
        location,
        previousHolytide,
        nightStart = null
    ) {
        return getNightsSincePreviousHolytide(
            date,
            location,
            previousHolytide,
            nightStart
        );
    }

    static getNightsUntilNextHolytide(
        date,
        location,
        nextHolytide,
        nightStart = null
    ) {
        return getNightsUntilNextHolytide(
            date,
            location,
            nextHolytide,
            nightStart
        );
    }

    static getWinterSolstice(year) {
        return getWinterSolstice(year);
    }

    static classifySolstice(month, night) {
        return classifySolstice(month, night);
    }

    static getLunarNightNumber(date, month) {
        return getLunarNightNumber(date, month);
    }

    static getLunarFullMoonPlacement(fullMoon, boundaries) {
        return getLunarFullMoonPlacement(fullMoon, boundaries);
    }

    static determineRegulatedMonthLength(fullMoon, nightBoundaries) {
        return determineRegulatedMonthLength(fullMoon, nightBoundaries);
    }

    static isEstablishedWaxingCrescent(
        visibility,
        cycleAngleDeg
    ) {
        return isEstablishedWaxingCrescent(
            visibility,
            cycleAngleDeg
        );
    }

    static evaluateLunarCrescentOverride(
        visibility,
        location,
        night30,
        normalEnd
    ) {
        return evaluateLunarCrescentOverride(
            visibility,
            location,
            night30,
            normalEnd
        );
    }

    static getLunarCrescentObservations (night30, normalEnd, location){
        return getLunarCrescentObservations(
        night30,
        normalEnd,
        location
    );
    }

    static buildLunarMonth(start, k, location){
        return buildLunarMonth(start, k, location);
    }

    static buildObservedMonth(
        start,
        k,
        location,
        { previousMonth = null } = {}
    ) {
        return buildObservedMonth(
            start,
            k,
            location,
            { previousMonth }
        );
    }

    static reconstructObservedMonth(
        k,
        location,
        { lookback = 4 } = {}
    ) {
        return reconstructObservedMonth(
            k,
            location,
            { lookback }
        );
    }

    static synchronizeMonthStart(start, fullMoon, location) {
        return synchronizeMonthStart(
            start,
            fullMoon,
            location
        );
    }

    static getPreviousLunarMonthCandidates(
        nextStart,
        nextK,
        location
    ) {
        return getPreviousLunarMonthCandidates(
            nextStart,
            nextK,
            location
        );
    }

    static buildLunarMonthSequence(
        location,
        { months = 12, direction = "forward", anchor } = {}
    ) {
        return buildLunarMonthSequence(
            location,
            { months, direction, anchor }
        );
    }

    static observe(date, location) {
        return Astronomy.observe(date, location);
    }

    static getMoonPhase(date) {
        return Astronomy.getMoonPhase(date);
    }

    // =====================================
    // MONTHLY LUNAR EVENTS
    // =====================================

    static getMonthLunarEvents(month, location) {

        const start = month.start.date;
        const end = month.end.date;

        const previousOpening = this.getGermanicNightStart(
            new Date(start.getTime() - 1),
            location
        );

        const lunarEvents = Astronomy.getLunarEventsBetween(
            previousOpening.date,
            end
        );

        return lunarEvents
            .filter(event => event.type !== "fullMoon")
            .map(event => {

                const assignment =
                    this.assignAstronomicalEvent(event, location);

                const assignedOpening = assignment.opening;

                const nightIndex = month.nightStarts.findIndex(
                    night =>
                        night.date.getTime() ===
                        assignedOpening.date.getTime()
                );

                return {
                    ...event,
                    assignedOpening,
                    nightNumber: nightIndex + 1
                };

            })
            .filter(event => event.nightNumber > 0);

    }

    static reckon(date, location) {
        const sky = this.observe(date, location);
        const germanicNightStart = getGermanicNightStart(date, location);
        const { start, end } = getLocalDayBounds(date, location);
        const { sunrise, sunset } = Astronomy.getSunriseAndSunsetBetween(start, end, location);
        const getLunarEvents = (months = []) => (sky.lunarEvents ?? []).map(event => {
            const month = event.type === 'fullMoon' ? months.find(month => month.k === event.k) : null;
            const assignedOpening = month?.fullMoon.assignedOpening ?? assignAstronomicalEvent(event, location).opening;
            return { ...event, assignedOpening };
        });
        const getNextFullMoon = (months = [], nextHolytide = null) => {
            const searchEnd = new Date(date.getTime() + 40 * 86_400_000);
            const events = Astronomy.getLunarEventsBetween(germanicNightStart.date, searchEnd);

            for (const event of events) {
                if (event.type !== 'fullMoon') continue;

                const month = months.find(month => month.k === event.k);
                const holytideOpening = nextHolytide?.fullMoon?.k === event.k
                    ? nextHolytide.start
                    : null;
                const assignedOpening = month?.fullMoon?.assignedOpening
                    ?? holytideOpening
                    ?? assignAstronomicalEvent(event, location).opening;

                if (assignedOpening.date > date) {
                    return { ...event, assignedOpening };
                }
            }

            return null;
        };
        const common = { date, moon: sky.moon, germanicNightStart,
            germanicWeekday: getGermanicWeekday(date, location, germanicNightStart),
            sunrise, sunset };
        try {
            const boundaries = this.getGermanicYearBoundaries(date, location);
            const leapYear = this.isLeapYear(date, location, boundaries);
            const germanicYearMonths = this.getGermanicYearMonths(date, location, boundaries);
            const germanicMonth = getGermanicMonth(date, boundaries, germanicYearMonths);
            const adjacentHolytides = this.getAdjacentHolytides(date, location, boundaries, germanicYearMonths);
            const nightsSincePreviousHolytide = adjacentHolytides.previous ? getNightsSincePreviousHolytide(date, location, adjacentHolytides.previous, germanicNightStart) : null;
            const nightsUntilNextHolytide = getNightsUntilNextHolytide(date, location, adjacentHolytides.next, germanicNightStart);
            const germanicWeek = adjacentHolytides.previous ? getCurrentGermanicWeek(date, location, adjacentHolytides, nightsSincePreviousHolytide, germanicNightStart) : null;
            return {
                ...common,
                nextFullMoon: getNextFullMoon(germanicYearMonths, adjacentHolytides.next),
                lunarEvents: getLunarEvents(germanicYearMonths),
                valid: true,
                namingDiagnostic: null,
                germanicYear: boundaries.year,
                boundaries,
                germanicYearMonths,
                germanicMonth,
                germanicNightNumber: getLunarNightNumber(date, germanicMonth),
                leapYear,
                moonName: this.getMoonName({ k: germanicMonth.k }, boundaries.year, boundaries, location),
                adjacentHolytides,
                holytides: this.getGermanicYearHolytides(
                    date,
                    location,
                    boundaries,
                    germanicYearMonths
                ),
                nightsSincePreviousHolytide,
                nightsUntilNextHolytide,
                germanicWeek,
                germanicWeekPhase: germanicWeek ? getGermanicWeekPhase(date, location, adjacentHolytides,
                    nightsSincePreviousHolytide, nightsUntilNextHolytide, germanicWeek) : null,
                seasonalEvents: Astronomy.getSeasonalEventsBetween(boundaries.startSunset.date, boundaries.endSunset.date)
                    .map(event => ({ ...event, assignedOpening: assignAstronomicalEvent(event, location).opening })) };
        } catch (error) {
            if (!error.code) throw error;
            const observed = this.reckonObserved(date, location);
            return {
                ...common,
                nextFullMoon: getNextFullMoon(observed.month ? [observed.month] : []),
                lunarEvents: getLunarEvents(observed.month ? [observed.month] : []),
                valid: observed.valid,
                reason: observed.reason ?? error.code,
                namingDiagnostic: error.code,
                reconstruction: observed,
                germanicYear: null,
                germanicMonth: observed.month ?? null,
                germanicNightNumber: observed.night ?? null,
                leapYear: null, moonName: null };
        }
    }
}
