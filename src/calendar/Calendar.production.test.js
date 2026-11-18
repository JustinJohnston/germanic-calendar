import { describe, expect, it } from 'vitest';
import { Calendar as C } from './Calendar.js';
import { ObservationalCalendar } from './ObservationalCalendar.js';
import { establishedLocation as location } from './established-year-sequence.js';
import GermanicCalendarUI from '../ui/GermanicCalendarUI.js';
import { 
    getGermanicMonth,
    getLunarNightNumber
 } from './Month.js';

describe('production observational reckoning', () => {
    it('uses the audited policy through the production facade', () => {
        expect(C.buildObservedMonth).not.toBe(ObservationalCalendar.buildObservedMonth);
        expect(C.assignAstronomicalEvent).not.toBe(ObservationalCalendar.assignAstronomicalEvent);
        expect(C.classifySolstice("Ereryule", 19)).toEqual(ObservationalCalendar.classifySolstice("Ereryule", 19));
    });
    
    it.each([
        [1900, true],
        [1976, false],
        [1977, true],
        [2033, true],
        [2034, false],
        [2199, true]
    ])(
        'uses the established naming context and observed leap rule in %i',
        (year, leap) => {
            const location = C.establishedLocation;
            const result = C.reckon(
                new Date(`${year}-06-01T12:00:00Z`),
                location
            );

            const event = new Date("2026-01-15T12:00:00Z");

            expect(
                C.assignAstronomicalEvent(event, location)
            ).toEqual(
                ObservationalCalendar.assignAstronomicalEvent(event, location)
            );

            expect(result.valid).toBe(true);
            expect(result.namingDiagnostic).toBeNull();
            expect(result.germanicYear).toBe(year);
            expect(result.leapYear).toBe(leap);
            expect(result.germanicYearMonths).toHaveLength(leap ? 13 : 12);
            expect(
                result.germanicYearMonths.every(
                    month => [29, 30].includes(month.length)
                )
            ).toBe(true);
        },
        30000
    );

    it('owns full moons by the nearest opening and keeps ordinary dates in their interval', () => {
        const months = C.getNamedYearMonths(2034, location);
        const yule = months[0];
        const event = C.reckonObserved(yule.fullMoon.date, location, { establishedMonths: months, event: true });
        expect(event.night).toBe(14);
        expect(yule.fullMoon.date.toISOString()).toBe('2034-02-03T10:04:33.887Z');
        const tides = C.getGermanicYearHolytides(yule.fullMoon.date, location, { year: 2034 }, months);
        expect(tides[0].start).toEqual(C.assignAstronomicalEvent(yule.fullMoon, location).opening);
        const next = months[1];
        expect(C.reckon(new Date(+next.start.date - 1), location).germanicMonth.name).toBe('Afteryule');
        for (const offset of [0, 1]) {
            const result = C.reckon(new Date(+next.start.date + offset), location);
            expect(result.germanicMonth.name).toBe('Cakemonth');
            expect(result.germanicNightNumber).toBe(1);
        }
    }, 30000);

    it('changes named year at its reconstructed month opening', () => {
        const opening = C.getNamedYearMonths(2027, location)[0].start.date;
        expect(C.reckon(new Date(+opening - 1), location).germanicYear).toBe(2026);
        const result = C.reckon(opening, location);
        expect(result.germanicYear).toBe(2027);
        expect(result.germanicMonth.name).toBe('Afteryule');
        expect(result.germanicNightNumber).toBe(1);
    }, 30000);

    it.each(['2026-11-01T12:00:00Z', '1900-06-01T12:00:00Z', '2034-02-03T10:04:33.887Z'])(
        'formats current and historical queries through Calendar.reckon: %s', input => {
            const date = new Date(input), result = C.reckon(date, location);
            const display = GermanicCalendarUI.getDisplay(date, location);
            expect(display.night).toBe(`Night ${result.germanicNightNumber} of ${result.germanicMonth.name}`);
            expect(display.year).toBe(`Germanic year ${result.germanicYear}`);
        }, 30000);

    it('preserves historical naming diagnostics outside the calibrated sequence', () => {
        const result = C.reckon(new Date('1700-06-01T12:00:00Z'), location);
        expect(result.namingDiagnostic).toBe('ESTABLISHED_YEAR_NAMING_REQUIRED');
        expect(result.germanicYear).toBeNull();
        expect(result.leapYear).toBeNull();
        expect(GermanicCalendarUI.getDisplay(result.date, location).year).toBe('Named year undetermined');
    }, 30000);

    it('uses the accepted nautical twilight policy in production', () => {
        const date = new Date('2033-06-01T12:00:00Z');

        const result = C.reckon(date, location);
        const display = GermanicCalendarUI.getDisplay(date, location);

        expect(result.valid).toBe(true);
        expect(result.leapYear).toBe(true);
        expect(result.germanicNightStart.name).toBe('Nautical Twilight');

        expect(display.nightStart).toContain('Nautical Twilight');
        expect(display.nightStart).not.toContain('Astronomical Darkness');
    });

    it("preserves public Germanic night numbering with optional arguments", () => {
        const location = C.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const date = new Date(Date.UTC(year, 5, 15, 12));

            const boundaries = C.getGermanicYearBoundaries(
                date,
                location
            );

            const months = C.getGermanicYearMonths(
                date,
                location,
                boundaries
            );

            const month = getGermanicMonth(
                date,
                boundaries,
                months
            );

            const expected = getLunarNightNumber(date, month);

            expect(
                C.getGermanicNightNumber(
                    date,
                    location,
                    boundaries,
                    months
                )
            ).toBe(expected);

            expect(
                C.getGermanicNightNumber(date, location)
            ).toBe(expected);
        }
    });

});
