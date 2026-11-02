// Archived pre-integration expectations for the legacy/experimental core only.
// Production policy is covered by Calendar.production.test.js.
import { beforeAll, afterEach, describe, expect, it, vi } from 'vitest';
import { CalendarCore as C } from './CalendarCore.js';
import { Astronomy as A } from '../astronomy/Astronomy.js';

const LOCATION = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const TROMSO = { latitude: 69.6492, longitude: 18.9553, timeZone: 'Europe/Oslo' };
let sequence;
beforeAll(() => { sequence = C.buildLunarMonthSequence(LOCATION, { months: 24 }); }, 30000);
afterEach(() => vi.restoreAllMocks());

describe('experimental seed and full-moon regulator', () => {
    it('puts the 1601 Afteryule full moon in Night 15 by counting fourteen boundaries back', () => {
        const { anchor } = sequence;
        expect(anchor.fullMoon.date.toISOString()).toBe('1601-01-18T14:45:45.679Z');
        expect(anchor.start.date.toISOString()).toBe('1601-01-04T02:22:08.422Z');
        expect(anchor.k).toBe(-4935);
        expect(sequence.months[0].nightStarts[14]).toEqual(anchor.night15);
        expect(sequence.months[0].fullMoon.nightNumber).toBe(15);
        expect(sequence.months[0].fullMoon.fullMoonOffsetFrom14To15BoundaryMinutes).toBeGreaterThan(0);
    });

    it('shortens in Night 14, retains 30 in Night 15, and defaults to 30 at the exact separator', () => {
        const month = sequence.months[0];
        const boundaries = [...month.nightStarts, month.end];
        for (const [date, expected, placement] of [
            [boundaries[13].date, 29, 'NIGHT_14'],
            [new Date(+boundaries[14].date - 1), 29, 'NIGHT_14'],
            [boundaries[14].date, 30, 'AT_14_TO_15_BOUNDARY'],
            [new Date(+boundaries[14].date + 1), 30, 'NIGHT_15']
        ]) {
            const r = C.determineRegulatedMonthLength({ date }, boundaries);
            expect(r.normalLength).toBe(expected);
            expect(r.fullMoon.placement).toBe(placement);
            expect(r.fullMoon.fullMoonOffsetFrom14To15BoundaryMinutes)
                .toBe((date - boundaries[14].date) / 60000);
        }
        expect(C.determineRegulatedMonthLength({ date: boundaries[12].date }, boundaries).fullMoon.outsideTargetNights).toBe(true);
        expect(C.determineRegulatedMonthLength({ date: boundaries[15].date }, boundaries).fullMoon.outsideTargetNights).toBe(true);
        expect(() => C.determineRegulatedMonthLength({ date: month.end.date }, boundaries)).toThrow(/FULL_MOON_OUTSIDE_MONTH/);
    });
});

describe('conservative crescent policy', () => {
    it.each([
        ['A', 0.02, 12, true], ['A', 0.02 - Number.EPSILON, 12, false],
        ['A', 0.02 + Number.EPSILON, 12, true], ['B', 0.03, 12, false],
        ['A', 0.03, 350, false], ['A', 0.03, 180, false],
        ['A', 0.03, 0, false], ['A', 2, 12, false], ['A', NaN, 12, false]
    ])('category %s, fraction %s, elongation %s qualifies: %s', (category, illumination, angle, expected) => {
        expect(C.isEstablishedWaxingCrescent({ valid: true, category, illumination }, angle)).toBe(expected);
        expect(C.isEstablishedWaxingCrescent({ valid: false, category, illumination }, angle)).toBe(false);
    });

    function overrideContext() {
        const month = sequence.months.find(m => m.crescentOverride.applied);
        expect(month).toBeDefined();
        const night30 = month.end;
        const normalEnd = C.getNextGermanicNightStart(night30.date, LOCATION);
        const visibility = { ...month.crescentOverride.visibility, illumination: 0.02 };
        return { month, night30, normalEnd, visibility };
    }

    it('assigns a qualifying best time to its containing night at -1ms, exact, and +1ms', () => {
        const { night30, normalEnd, visibility } = overrideContext();
        for (const [offset, applied] of [[-1, false], [0, true], [1, true]]) {
            const v = { ...visibility, bestTime: new Date(+night30.date + offset) };
            const r = C.evaluateLunarCrescentOverride(v, LOCATION, night30, normalEnd);
            expect(r.applied).toBe(applied);
            expect(r.waxing).toBe(true);
            expect(r.containingNight.date).toEqual(C.getGermanicNightStart(v.bestTime, LOCATION).date);
        }
        const late = C.evaluateLunarCrescentOverride({ ...visibility, bestTime: normalEnd.date }, LOCATION, night30, normalEnd);
        expect(late.applied).toBe(false);
        expect(late.reason).toBe('OUTSIDE_NIGHT_30');
    });

    it('never turns a qualifying Night 29 into a 28-night month', () => {
        const { month, night30, normalEnd, visibility } = overrideContext();
        const bestTime = new Date(+month.nightStarts[28].date + 1000);
        const early = C.evaluateLunarCrescentOverride({ ...visibility, bestTime }, LOCATION, night30, normalEnd);
        expect(early.applied).toBe(false);
        expect(early.reason).toBe('OUTSIDE_NIGHT_30');
        expect(month.length).toBe(29);
        expect(month.nightStarts).toHaveLength(29);
    });

    it('keeps full-moon regulation separate and only evaluates overrides for normal 30s', () => {
        const short = sequence.months.find(m => m.decision.normalLength === 29);
        const spy = vi.spyOn(C, 'getLunarCrescentObservations');
        const rebuilt = C.buildLunarMonth(short.start, short.k, LOCATION);
        expect(spy).not.toHaveBeenCalled();
        expect(rebuilt.decision).toEqual({ normalLength: 29, finalLength: 29,
            reason: 'FULL_MOON_EARLY', regulationReason: 'FULL_MOON_EARLY' });
        const overridden = sequence.months.find(m => m.crescentOverride.applied);
        expect(overridden.decision).toMatchObject({ normalLength: 30, finalLength: 29, reason: 'CRESCENT_OVERRIDE' });
        expect(overridden.fullMoon.nightNumber).toBeGreaterThanOrEqual(15);
        expect(overridden.end.date).toEqual(overridden.crescentOverride.containingNight.date);
    });

    it('records unavailable Yallop geometry without granting an override', () => {
        const month = sequence.months[0];
        const r = C.evaluateLunarCrescentOverride({ valid: false, reason: 'NO_SUNSET' },
            LOCATION, month.nightStarts[29], month.end);
        expect(r).toMatchObject({ applied: false, reason: 'NO_SUNSET' });
    });
});

describe('continuous numbered-night sequence', () => {
    it('assigns every interval once, with no gaps, overlaps, or 28/31-night lengths', () => {
        const months = sequence.months;
        for (const [i, month] of months.entries()) {
            expect([29, 30]).toContain(month.length);
            expect(month.nightStarts).toHaveLength(month.length);
            if (i) {
                expect(month.start).toEqual(months[i - 1].end);
                expect(month.k).toBe(months[i - 1].k + 1);
            }
            for (let n = 0; n < month.length; n++) {
                const boundary = month.nightStarts[n];
                expect(C.getLunarNightNumber(boundary.date, month)).toBe(n + 1);
                expect(C.getLunarNightNumber(new Date(+boundary.date + 1), month)).toBe(n + 1);
                expect(C.getLunarNightNumber(new Date(+boundary.date - 1), month)).toBe(n === 0 ? null : n);
            }
            expect(C.getLunarNightNumber(month.end.date, month)).toBeNull();
        }
    });

    it('inverts only unique predecessors and exposes both valid branches when ambiguous', () => {
        const backward = C.buildLunarMonthSequence(LOCATION, { months: 12, direction: 'backward' });
        expect(backward.valid).toBe(true);
        expect(backward.months.at(-1).end).toEqual(sequence.anchor.start);
        for (let i = 1; i < backward.months.length; i++) expect(backward.months[i].start).toEqual(backward.months[i - 1].end);
        const next = sequence.months[1];
        const r = C.getPreviousLunarMonthCandidates(next.start, next.k, LOCATION);
        expect(r.reason).toBe('AMBIGUOUS_PREDECESSOR');
        expect(r.candidates).toHaveLength(2);
        expect(r.candidates.map(m => m.length).sort()).toEqual([29, 30]);
        expect(r.candidates.some(m => +m.start.date === +sequence.months[0].start.date)).toBe(true);
        const stop = C.buildLunarMonthSequence(LOCATION, { months: 1, direction: 'backward',
            anchor: { start: next.start, k: next.k } });
        expect(stop).toMatchObject({ valid: false, reason: 'AMBIGUOUS_PREDECESSOR', months: [] });
    });

    it('counts through both Tromso method transitions using actual successive boundaries', () => {
        const sample = C.buildLunarMonthSequence(TROMSO, { months: 12 });
        const nights = sample.months.flatMap(m => m.nightStarts);
        let changes = 0;
        for (let i = 1; i < nights.length; i++) {
            expect(C.getNextGermanicNightStart(nights[i - 1].date, TROMSO)).toEqual(nights[i]);
            expect(C.getAdjacentLunarNightBoundary(nights[i], TROMSO, -1)).toEqual(nights[i - 1]);
            if (nights[i].method !== nights[i - 1].method) changes++;
        }
        expect(changes).toBe(2);
        expect(sample.months.every(m => m.length === 29 || m.length === 30)).toBe(true);
    }, 30000);

    it('leaves production reckon unchanged and never routes it through experimental helpers', () => {
        const date = new Date('2026-09-18T17:40:00-07:00');
        const before = C.reckon(date, LOCATION);
        const spy = vi.spyOn(C, 'buildLunarMonthSequence');
        const after = C.reckon(date, LOCATION);
        expect(after).toEqual(before);
        expect(after.germanicMonth.name).toBe('Weedmonth');
        expect(after.germanicNightNumber).toBe(22);
        expect(spy).not.toHaveBeenCalled();
        expect(after.moon.illumination).toBeGreaterThanOrEqual(0);
        expect(after.moon.illumination).toBeLessThanOrEqual(1);
        // Raw astronomy retains its original classification contract.
        expect(A.yallopVisibility(new Date('1984-11-23T12:00Z'), 15.6, 35.6)).not.toHaveProperty('visible');
    });
});
