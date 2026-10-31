import { describe, expect, it, vi } from 'vitest';
import { Astronomy as A } from '../astronomy/Astronomy.js';
import { Calendar as C } from './Calendar.js';

const DAY = 86400000;
const TROMSO = { latitude: 69.6492, longitude: 18.9553, timeZone: 'Europe/Oslo' };
const LA = { latitude: 34.0522, longitude: -118.2437, timeZone: 'America/Los_Angeles' };
const UPPSALA = { latitude: 59.8586, longitude: 17.6389, timeZone: 'Europe/Stockholm' };
const noon = day => new Date(`${day}T12:00:00Z`);
const sunAt = (date, location) => A.calculateHorizontalCoordinates(date,
    location.latitude, location.longitude, { includeMoon: false }).sun;

function verifyPosition(boundary, location) {
    expect(boundary.valid).toBe(true);
    const sun = sunAt(boundary.date, location);
    expect(boundary.date > boundary.solarNoon).toBe(true);
    expect(boundary.date <= boundary.solarMidnight).toBe(true);
    expect(boundary.solarAltitudeDeg).toBe(sun.altitudeDeg);
    expect(boundary.solarAzimuthDeg).toBe(sun.azimuthDeg);
    if (boundary.method === 'astronomical_darkness') {
        expect(Math.abs(sun.altitudeDeg + 18)).toBeLessThan(0.000005);
        expect(sunAt(new Date(+boundary.date - 1000), location).altitudeDeg).toBeGreaterThan(-18);
        expect(sunAt(new Date(+boundary.date + 1000), location).altitudeDeg).toBeLessThan(-18);
    } else {
        expect(boundary.method).toBe('nattmal');
        expect(Math.abs(sun.azimuthDeg - 225)).toBeLessThan(0.00001);
        expect(boundary.minimumSolarAltitudeDeg).toBeGreaterThanOrEqual(-18 - 1e-7);
    }
}

describe('solar-position night boundary hierarchy', () => {
    it('uses darkness during polar night even with no sunrise or sunset', () => {
        const date = noon('2026-12-21');
        const sky = A.observe(date, TROMSO);
        expect(sky.solarEvents.find(event => event.name === 'Sunset')).toBeUndefined();
        expect(sky.solarEvents.find(event => event.name === 'Sunrise')).toBeUndefined();
        const boundary = C.getNightBoundary(date, TROMSO);
        expect(boundary.method).toBe('astronomical_darkness');
        const events = A.calculateSolarEveningEvents(date, TROMSO.latitude, TROMSO.longitude, -18, 225);
        // Southwest occurs earlier; darkness still takes priority.
        expect(events.azimuthCrossing < events.altitudeCrossing).toBe(true);
        expect(boundary.date).toEqual(events.altitudeCrossing);
        verifyPosition(boundary, TROMSO);
    });

    it('uses southwest solar azimuth during midnight sun', () => {
        const boundary = C.getNightBoundary(noon('2026-06-21'), TROMSO);
        expect(boundary.method).toBe('nattmal');
        expect(boundary.minimumSolarAltitudeDeg).toBeGreaterThan(0);
        verifyPosition(boundary, TROMSO);
    });

    it.each([
        ['Los Angeles', LA, '2026-03-20'], ['Los Angeles', LA, '2026-06-21'],
        ['Los Angeles', LA, '2026-12-21'], ['Uppsala', UPPSALA, '2026-03-20'],
        ['Uppsala', UPPSALA, '2026-12-21'], ['Tromso', TROMSO, '2026-02-01'],
        ['historical Uppsala', UPPSALA, '1700-03-20']
    ])('%s %s has a descending darkness boundary', (name, location, day) => {
        const boundary = C.getNightBoundary(noon(day), location);
        expect(boundary.method).toBe('astronomical_darkness');
        verifyPosition(boundary, location);
    });

    it.each([LA, UPPSALA, TROMSO])('assigns exact boundaries inclusively at latitude $latitude', location => {
        for (const day of ['2026-03-20', '2026-06-21', '2026-12-21']) {
            const boundary = C.getNightBoundary(noon(day), location);
            const previous = C.getGermanicNightStart(new Date(+boundary.date - 1000), location);
            expect(previous.date < boundary.date).toBe(true);
            expect(C.getGermanicNightStart(boundary.date, location)).toEqual(boundary);
            expect(C.getGermanicNightStart(new Date(+boundary.date + 1000), location)).toEqual(boundary);
            expect(C.getNextGermanicNightStart(previous.date, location)).toEqual(boundary);
            expect(C.getNextGermanicNightStart(boundary.date, location).date > boundary.date).toBe(true);
        }
    });

    it('uses solar geometry at distant longitudes and unconventional civil offsets', () => {
        for (const longitude of [-179.9, -120, 0, 120, 179.9]) {
            for (const timeZone of ['UTC', 'Pacific/Kiritimati', 'America/Los_Angeles']) {
                const location = { latitude: 51, longitude, timeZone };
                const b = C.getNightBoundary(noon('2026-02-01'), location);
                verifyPosition(b, location);
                expect(C.getGermanicNightStart(b.date, location).date).toEqual(b.date);
                expect(C.getNextGermanicNightStart(b.date, location).date > b.date).toBe(true);
            }
        }
    });

    it('exposes invalid inputs and unresolved geometry without manufacturing a time', () => {
        expect(C.getNightBoundary(new Date(NaN), TROMSO).reason).toBe('INVALID_DATE');
        expect(C.getNightBoundary(noon('2026-01-01'), { ...TROMSO, latitude: 91 }).reason).toBe('INVALID_COORDINATES');
        expect(C.getNightBoundary(noon('2026-01-01'), { ...TROMSO, timeZone: 'invalid/zone' }).reason).toBe('INVALID_TIME_ZONE');
        expect(C.getNightBoundary(noon('1500-01-01'), TROMSO).reason).toBe('OUTSIDE_RELIABLE_RANGE');
        const polar = { ...TROMSO, latitude: 90 };
        expect(C.getNightBoundary(noon('2026-06-21'), polar)).toMatchObject({
            valid: false, date: null, method: null, reason: 'UNDEFINED_POLAR_AZIMUTH'
        });
        expect(() => C.getGermanicNightStart(noon('2026-06-21'), polar)).toThrow(/UNDEFINED_POLAR_AZIMUTH/);
        // In the southern summer the Sun can remain north of the observer:
        // neither -18 degrees nor a southwest bearing occurs after transit.
        const southern = { latitude: -30, longitude: 0, timeZone: 'UTC' };
        const events = A.calculateSolarEveningEvents(noon('2026-12-21'), -30, 0, -89, 90);
        expect(events.altitudeCrossing).toBeNull();
        expect(events.azimuthCrossing).toBeNull();
        expect(C.getNightBoundary(noon('2026-03-20'), southern).valid).toBe(true);
        const solver = vi.spyOn(A, 'calculateSolarEveningEvents').mockReturnValue({
            valid: true, altitudeCrossing: null, azimuthCrossing: null
        });
        try {
            expect(C.getNightBoundary(noon('1981-05-03'), southern)).toMatchObject({
                valid: false, date: null, method: null, reason: 'NO_NIGHT_BOUNDARY'
            });
        } finally { solver.mockRestore(); }
    });
});

describe('Tromso yearly continuity and seasonal thresholds', () => {
    it.each([2025, 2026])('checks every solar cycle in %i', year => {
        const days = Array.from({ length: 367 }, (_, i) => C.getNightBoundary(
            new Date(Date.UTC(year, 0, i, 12)), TROMSO));
        let changes = 0;
        const intervals = [];
        for (let i = 1; i < days.length - 1; i++) {
            const previous = days[i - 1], current = days[i], next = days[i + 1];
            verifyPosition(current, TROMSO);
            expect(current.date > previous.date).toBe(true);
            expect(current.date < next.date).toBe(true);
            expect(C.getGermanicNightStart(new Date(+current.date - 1), TROMSO).date).toEqual(previous.date);
            expect(C.getGermanicNightStart(current.date, TROMSO).date).toEqual(current.date);
            expect(C.getGermanicNightStart(new Date(+current.date + 1), TROMSO).date).toEqual(current.date);
            expect(C.getNextGermanicNightStart(current.date, TROMSO).date).toEqual(next.date);
            intervals.push((current.date - previous.date) / 3600000);
            if (current.method !== previous.method) changes++;
        }
        // One contiguous summer fallback interval, no method jitter.
        expect(changes).toBe(2);
        expect(Math.min(...intervals)).toBeGreaterThan(12);
        expect(Math.max(...intervals)).toBeLessThan(36);
        expect(days.some(b => b.method === 'nattmal')).toBe(true);
        expect(days.some(b => b.method === 'astronomical_darkness')).toBe(true);
    }, 30000);

    it('retains a narrow descending crossing near the tangent instead of missing its bracket', () => {
        const date = noon('2026-03-25');
        const eventsAt = latitude => A.calculateSolarEveningEvents(date, latitude, TROMSO.longitude, -18, 225);
        let low = 65, high = 75;
        // Locate the actual limiting latitude using continuous solar geometry.
        for (let i = 0; i < 35; i++) {
            const mid = (low + high) / 2;
            if (eventsAt(mid).minimumAltitudeDeg < -18) low = mid; else high = mid;
        }
        const critical = (low + high) / 2;
        const below = eventsAt(critical - 0.00001);
        const above = eventsAt(critical + 0.00001);
        expect(below.altitudeCrossing).not.toBeNull();
        expect(above.altitudeCrossing).toBeNull();
        expect(eventsAt(critical).altitudeCrossing).toBeNull(); // numerical tangent
        expect(+below.solarMidnight - +below.altitudeCrossing).toBeLessThan(60000);
        const location = { ...TROMSO, latitude: critical - 0.00001 };
        verifyPosition(C.getNightBoundary(date, location), location);
        expect(eventsAt(critical - 0.00001).altitudeCrossing).toEqual(below.altitudeCrossing);
    });

    it('preserves the owning weekday when darkness falls after civil midnight', () => {
        // Discover the case instead of assuming a fixed transition date.
        let boundary;
        for (let day = 1; day <= 31; day++) {
            const candidate = C.getNightBoundary(new Date(Date.UTC(2026, 3, day, 12)), UPPSALA);
            const owner = C.getLocalDayBounds(candidate.solarNoon, UPPSALA);
            if (+candidate.date >= +owner.end) { boundary = candidate; break; }
        }
        expect(boundary).toBeDefined();
        const previous = C.getGermanicNightStart(new Date(+boundary.date - 1), UPPSALA);
        const next = C.getNextGermanicNightStart(boundary.date, UPPSALA);
        const names = ['Sunnasday','Moonsday','Tiwsday','Wodensday','Thunorsday','Frigesday','Washday'];
        const index = b => names.indexOf(C.getGermanicWeekday(b.date, UPPSALA).name);
        expect(index(boundary)).toBe((index(previous) + 1) % 7);
        expect(index(next)).toBe((index(boundary) + 1) % 7);
    });
});

describe('boundary counting without changing month or week policy', () => {
    it.each([0, 1, 2, 7, 8])('counts %i nattmal boundaries from a controlled anchor', offset => {
        const anchor = C.getNightBoundary(noon('2026-06-30'), TROMSO);
        const target = C.getNightBoundary(new Date(+noon('2026-06-30') + offset * DAY), TROMSO);
        const end = C.getNightBoundary(new Date(+noon('2026-06-30') + 10 * DAY), TROMSO);
        expect(C.getNightsSincePreviousHolytide(target.date, TROMSO, { start: anchor })).toBe(offset);
        expect(C.getNightsUntilNextHolytide(target.date, TROMSO, { start: end })).toBe(10 - offset);
        const week = C.getCurrentGermanicWeek(target.date, TROMSO, { previous: { start: anchor } });
        expect(week.completeWeeks).toBe(Math.floor(offset / 7));
        expect(week.nightsIntoWeek).toBe(offset % 7);
        expect(week.start.method).toBe('nattmal');
    });

    it.each(['2026-06-30', '2026-12-24'])('integrates exact month openings and physical solar events on %s', day => {
        const probe = noon(day);
        const year = C.getGermanicYearBoundaries(probe, TROMSO);
        const months = C.getGermanicYearMonths(probe, TROMSO, year);
        const month = months.find(m => m.name === (day.includes('06-') ? 'Ererlitha' : 'Ereryule'));
        const before = C.reckon(new Date(+month.start.date - 1), TROMSO);
        const at = C.reckon(month.start.date, TROMSO);
        const after = C.reckon(new Date(+month.start.date + 1), TROMSO);
        expect(before.germanicMonth.name).not.toBe(month.name);
        expect(at.germanicMonth.name).toBe(month.name);
        expect(at.germanicNightNumber).toBe(1);
        expect(after.germanicNightStart).toEqual(at.germanicNightStart);
        expect(after.germanicNightNumber).toBe(1);
        expect(at.sunrise).toBeNull();
        expect(at.sunset).toBeNull();
        expect(at.leapYear).toBe(false);
        expect(at.germanicYearMonths).toHaveLength(12);
    });
});
