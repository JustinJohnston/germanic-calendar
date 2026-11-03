import { afterEach, describe, expect, it, vi } from 'vitest';
import { NauticalObservationalCalendar as C } from './NauticalObservationalCalendar.js';
import { Calendar } from './Calendar.js';
import { NauticalCalendar } from './NauticalCalendar.js';
import GermanicCalendarUI from '../ui/GermanicCalendarUI.js';
import { Astronomy } from '../astronomy/Astronomy.js';
import { CalendarCore } from './CalendarCore.js';
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
afterEach(() => vi.restoreAllMocks());
describe('proposed nautical night opening', () => {
    it('previews the regenerated production context with accurate UI terminology', () => {
        const date = new Date('2033-06-01T12:00Z');
        const candidate = NauticalCalendar.reckon(date, location);
        expect(candidate.valid).toBe(true);
        expect(candidate.leapYear).toBe(true);
        expect(candidate.germanicNightStart.name).toBe('Nautical Twilight');
        const display = GermanicCalendarUI.getDisplay(date, location, NauticalCalendar);
        expect(display.nightStart).toContain('Nautical Twilight');
        expect(display.nightStart).not.toContain('Astronomical Darkness');
        expect(Calendar.getNightBoundary(date, location).name).toBe('Nautical Twilight');
        expect(Calendar.reckon(date, location)).toEqual(candidate);
        expect(GermanicCalendarUI.getDisplay(date, location).nightStart).toContain('Nautical Twilight');
    }, 30000);
    it('uses the unrefracted topocentric solar center at -12 after the same solar noon', () => {
        const date = new Date('2026-11-01T12:00Z');
        const boundary = C.getNightBoundary(date, location);
        const core = CalendarCore.getNightBoundary(date, location);
        expect(boundary.name).toBe('Nautical Twilight');
        expect(boundary.method).toBe('astronomical_darkness'); // Compatibility key; display name identifies the altitude.
        expect(boundary.solarAltitudeDeg).toBeCloseTo(-12, 5);
        expect(boundary.date > boundary.solarNoon).toBe(true);
        expect(CalendarCore.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG).toBe(-12);
        expect(boundary.solarNoon).toEqual(core.solarNoon);
        expect(boundary.date).toEqual(core.date);
        expect(C.getGermanicNightStart(boundary.date, location)).toEqual(boundary);
        expect(C.getNextGermanicNightStart(boundary.date, location).date > boundary.date).toBe(true);
        expect(core.name).toBe('Nautical Twilight');
    });
    it('uses the unchanged post-noon 225-degree fallback when no -12 crossing occurs', () => {
        const polar = { latitude: 69.6492, longitude: 18.9553, timeZone: 'Europe/Oslo' };
        const date = new Date('2026-06-21T12:00Z');
        const boundary = C.getNightBoundary(date, polar);
        expect(boundary.method).toBe('nattmal');
        expect(boundary.solarAzimuthDeg).toBeCloseTo(225, 5);
        expect(boundary.date > boundary.solarNoon).toBe(true);
        expect(boundary.date).toEqual(Calendar.getNightBoundary(date, polar).date);
    });
    it('passes the policy altitude to astronomy without modifying event ownership', () => {
        const spy = vi.spyOn(Astronomy, 'calculateSolarEveningEvents');
        const boundary = C.getNightBoundary(new Date('2026-11-03T12:00Z'), location);
        expect(spy.mock.calls.some(args => args[3] === -12 && args[4] === 225)).toBe(true);
        const next = C.getNextGermanicNightStart(boundary.date, location);
        const middle = Math.floor((+boundary.date + +next.date) / 2);
        for (const type of ['fullMoon', 'newMoon', 'decemberSolstice', 'juneSolstice']) {
            expect(C.assignAstronomicalEvent({ type, date: new Date(middle) }, location).opening.date).toEqual(boundary.date);
            expect(C.assignAstronomicalEvent({ type, date: new Date(middle + 1) }, location).opening.date).toEqual(next.date);
        }
    });
});
