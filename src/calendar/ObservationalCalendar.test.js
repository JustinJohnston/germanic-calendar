import { describe, it, expect, vi, afterEach } from 'vitest';
import { ObservationalCalendar as C } from './ObservationalCalendar.js';
import { Astronomy as A } from '../astronomy/Astronomy.js';
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
afterEach(() => vi.restoreAllMocks());

describe('nearest-opening event policy', () => {
    it('assigns every event kind consistently on both sides of a boundary and at the midpoint', () => {
        const opening = C.getNightBoundary(new Date('2025-12-21T12:00:00Z'), location);
        const next = C.getNextGermanicNightStart(opening.date, location);
        for (const type of ['fullMoon', 'winterSolstice', 'summerSolstice', 'newMoon', 'firstQuarter']) {
            for (const offset of [-1, 0, 1]) expect(C.assignAstronomicalEvent({ type, date: new Date(+opening.date + offset) }, location).opening.date).toEqual(opening.date);
            const middle = Math.floor((+opening.date + +next.date) / 2);
            expect(C.assignAstronomicalEvent({ type, date: new Date(middle) }, location).opening.date).toEqual(opening.date);
            expect(C.assignAstronomicalEvent({ type, date: new Date(middle + 1) }, location).opening.date).toEqual(next.date);
        }
    });
    it('keeps classification separate from unusual-month diagnostics', () => {
        expect(C.classifySolstice('Ereryule', 18).leap).toBe(false);
        expect(C.classifySolstice('Ereryule', 19).leap).toBe(true);
        expect(C.classifySolstice('Afteryule', 1).leap).toBe(true);
        expect(C.classifySolstice('Blotemonth', 30)).toEqual({ leap: false, diagnostic: 'UNUSUAL_SOLSTICE_MONTH' });
    });
});

describe('full-moon synchronization', () => {
    it('corrects 13/17 once; preserves 14/15/16; marks larger shifts for reconstruction', () => {
        const start = C.getNightBoundary(new Date('2025-01-01T12:00:00Z'), location);
        const boundaries = [start];
        for (let i = 0; i < 20; i++) boundaries.push(C.getAdjacentLunarNightBoundary(boundaries.at(-1), location));
        for (const night of [10, 13, 14, 15, 16, 17, 20]) {
            const result = C.synchronizeMonthStart(start, { date: boundaries[night - 1].date }, location);
            if (night >= 14 && night <= 16) expect(result.correction).toBeNull();
            else {
                expect(result.correction.type).toBe([13, 17].includes(night) ? 'FULL_MOON_CORRECTION' : 'RECONSTRUCTION_REQUIRED');
                expect(night - result.correction.shift).toBe(night < 14 ? 14 : 16);
            }
        }
    });
    it('rebuilds all nights after a one-night correction and refuses a gap against the preceding month', () => {
        const k = 309;
        const fm = A.calculateLunation(k).fullMoonDate;
        let start = C.assignAstronomicalEvent(fm, location).opening;
        for (let i = 0; i < 12; i++) start = C.getAdjacentLunarNightBoundary(start, location, -1);
        const month = C.buildObservedMonth(start, k, location);
        expect(month.valid).toBe(true);
        expect(month.synchronization.correction.type).toBe('FULL_MOON_CORRECTION');
        month.nightStarts.forEach((b, index) => expect(C.getLunarNightNumber(b.date, month)).toBe(index + 1));
        expect(C.buildObservedMonth(start, k, location, { previousMonth: { end: start } }).reason).toBe('ADJACENT_MONTH_RECONSTRUCTION_REQUIRED');
        let badlyShifted = start;
        for (let i = 0; i < 3; i++) badlyShifted = C.getAdjacentLunarNightBoundary(badlyShifted, location);
        expect(C.buildObservedMonth(badlyShifted, k, location).reason).toBe('RECONSTRUCTION_REQUIRED');
    });
});

describe('crescent synchronization', () => {
    it('suppresses would-be Night 30 using nearest opening, including an instant before it', () => {
        const night30 = C.getNightBoundary(new Date('2025-01-01T12:00:00Z'), location);
        const end = C.getAdjacentLunarNightBoundary(night30, location);
        vi.spyOn(A, 'calculateHorizontalCoordinates').mockReturnValue({ cycleAngleDeg: 15 });
        const visibility = { valid: true, category: 'A', illumination: 0.03, bestTime: new Date(+night30.date - 1) };
        const result = C.evaluateLunarCrescentOverride(visibility, location, night30, end);
        expect(result.applied).toBe(true);
        expect(result.reason).toBe('VISIBLE_CRESCENT_CORRECTION');
        expect(C.evaluateLunarCrescentOverride({ ...visibility, category: 'B' }, location, night30, end).applied).toBe(false);
        expect(C.evaluateLunarCrescentOverride({ ...visibility, bestTime: end.date }, location, night30, end).applied).toBe(false);
    });
});

describe('one current/historical reckoning API', () => {
    it('uses independent reconstruction or established boundaries without changing the resulting date', () => {
        const k = 309;
        const reconstructed = C.reconstructObservedMonth(k, location);
        expect(reconstructed.valid).toBe(true);
        const month = reconstructed.candidates[0];
        const date = A.calculateLunation(k).fullMoonDate;
        const namedMonths = [{ k, name: 'Afteryule', ownerYear: 2025 }];
        const continued = C.reckonObserved(date, location, { establishedMonths: [month], namedMonths, event: true });
        const local = C.reckonObserved(date, location, { namedMonths, event: true });
        expect(local.valid).toBe(true);
        expect([local.k, local.name, local.year, local.night]).toEqual([continued.k, continued.name, continued.year, continued.night]);
        const anonymous = C.reckonObserved(date, location, { establishedMonths: [month] });
        expect(anonymous.namingDiagnostic).toBe('ESTABLISHED_YEAR_NAMING_REQUIRED');
    }, 30000);
});
