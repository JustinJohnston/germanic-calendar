import { CalendarCore } from './CalendarCore.js';
import { Astronomy } from '../astronomy/Astronomy.js';

/** Authoritative observational policy shared by production and audit. Astronomy remains
 * the existing engine; calculated visibility is evidence, not an observation.
 */
export class ObservationalCalendar extends CalendarCore {
    static getNightBoundary(date, location) {
        return CalendarCore.getNightBoundary.call(this, date, location);
    }
    static assignAstronomicalEvent(event, location) {
        const date = event instanceof Date ? event : event.date;
        if (!(date instanceof Date) || !Number.isFinite(+date)) throw new RangeError('INVALID_EVENT');
        const previous = this.getGermanicNightStart(date, location);
        const next = this.getNextGermanicNightStart(date, location);
        const opening = date - previous.date <= next.date - date ? previous : next;
        return { instant: date, opening, previous, next,
            offsetMinutes: (date - opening.date) / 60000 };
    }

    static classifySolstice(month, night) {
        if (!Number.isInteger(night) || night < 1 || night > 30) throw new RangeError('INVALID_NIGHT');
        return { leap: month === 'Afteryule' || (month === 'Ereryule' && night >= 19),
            diagnostic: ['Ereryule', 'Afteryule'].includes(month) ? null : 'UNUSUAL_SOLSTICE_MONTH' };
    }

    /** One dating path for any era. Optional established months supply known
     * observations; otherwise reconstruct nearby lunations without an epoch
     * traversal. Astronomical event dating explicitly opts into nearest opening.
     * Names must come from an established year sequence, never inferred from a
     * lunar phase or the Gregorian month.
     */
    static reckonObserved(date, location, { establishedMonths = [], namedMonths = [], event = false } = {}) {
        const opening = event ? this.assignAstronomicalEvent(date, location).opening
            : this.getGermanicNightStart(date, location);
        let month = establishedMonths.find(m => m.start.date <= opening.date && opening.date < m.end.date);
        if (!month) {
            const approximateK = Math.floor(Astronomy.getLunationIndex(Astronomy.getJulianDay(date)));
            const matches = [];
            for (let k = approximateK - 1; k <= approximateK + 1; k++) {
                const result = this.reconstructObservedMonth(k, location);
                if (!result.valid) return { valid: false, reason: result.reason, reconstruction: result };
                const candidate = result.candidates[0];
                if (candidate.start.date <= opening.date && opening.date < candidate.end.date) matches.push(candidate);
            }
            if (matches.length !== 1) return { valid: false, reason: 'DATE_RECONSTRUCTION_AMBIGUOUS' };
            month = matches[0];
        }
        const named = namedMonths.find(m => m.k === month.k);
        return { valid: true, date, opening, k: month.k, month, night: this.getLunarNightNumber(opening.date, month),
            name: named?.name ?? null, year: named?.ownerYear ?? null,
            namingDiagnostic: named ? null : 'ESTABLISHED_YEAR_NAMING_REQUIRED' };
    }

    static getLunarFullMoonPlacement(fullMoon, boundaries) {
        // Boundaries are already an ordered local set: nearest opening, earlier
        // on a tie. Do not use the interval containing the physical instant.
        let index = 0;
        for (let i = 1; i < boundaries.length; i++) {
            if (Math.abs(fullMoon.date - boundaries[i].date) < Math.abs(fullMoon.date - boundaries[index].date)) index = i;
        }
        const nightNumber = index === boundaries.length - 1 ? null : index + 1;
        return { ...fullMoon, nightNumber, assignedOpening: boundaries[index],
            placement: nightNumber === null ? 'OUTSIDE_MONTH' : `NIGHT_${nightNumber}`,
            boundary14To15: boundaries[14],
            fullMoonOffsetFrom14To15BoundaryMinutes: (fullMoon.date - boundaries[14].date) / 60000,
            outsideTargetNights: nightNumber === null || nightNumber < 14 || nightNumber > 16 };
    }

    static evaluateLunarCrescentOverride(visibility, location, night30, normalEnd) {
        if (!visibility?.valid || !(visibility.bestTime instanceof Date) || !Number.isFinite(+visibility.bestTime))
            return { applied: false, reason: visibility?.reason ?? 'INVALID_VISIBILITY', visibility };
        const ownership = this.assignAstronomicalEvent(visibility.bestTime, location);
        const position = Astronomy.calculateHorizontalCoordinates(visibility.bestTime, location.latitude, location.longitude);
        const qualifies = this.isEstablishedWaxingCrescent(visibility, position.cycleAngleDeg);
        const inNight30 = +ownership.opening.date === +night30.date;
        return { applied: qualifies && inNight30,
            reason: !inNight30 ? 'OUTSIDE_NIGHT_30' : qualifies ? 'VISIBLE_CRESCENT_CORRECTION' : 'CRESCENT_NOT_ESTABLISHED',
            containingNight: ownership.opening, assignedOpening: ownership.opening, ownership,
            visibility, bestTime: visibility.bestTime, normalEnd };
    }

    static synchronizeMonthStart(start, fullMoon, location) {
        const assigned = this.assignAstronomicalEvent(fullMoon, location);
        let cursor = start, number = 1;
        const direction = assigned.opening.date >= start.date ? 1 : -1;
        while (+cursor.date !== +assigned.opening.date && Math.abs(number) < 65) {
            cursor = this.getAdjacentLunarNightBoundary(cursor, location, direction);
            number += direction;
        }
        if (+cursor.date !== +assigned.opening.date) throw new RangeError('RECONSTRUCTION_REQUIRED');
        if (number >= 14 && number <= 16) return { start, provisionalNight: number, correction: null };
        const shift = number < 14 ? number - 14 : number - 16;
        let effective = start;
        for (let i = 0; i < Math.abs(shift); i++) effective = this.getAdjacentLunarNightBoundary(effective, location, Math.sign(shift));
        return { start: effective, provisionalNight: number,
            correction: { type: Math.abs(shift) === 1 ? 'FULL_MOON_CORRECTION' : 'RECONSTRUCTION_REQUIRED', shift } };
    }

    static buildObservedMonth(start, k, location, { previousMonth = null } = {}) {
        const fullMoon = { date: Astronomy.calculateLunation(k).fullMoonDate };
        const sync = this.synchronizeMonthStart(start, fullMoon, location);
        // Large discrepancies need surrounding constraints. A caller must use
        // reconstructObservedMonth instead of accepting a shifted isolated count.
        if (sync.correction?.type === 'RECONSTRUCTION_REQUIRED')
            return { valid: false, reason: 'RECONSTRUCTION_REQUIRED', synchronization: sync };
        if (previousMonth && +previousMonth.end.date !== +sync.start.date)
            return { valid: false, reason: 'ADJACENT_MONTH_RECONSTRUCTION_REQUIRED', synchronization: sync };
        const month = super.buildLunarMonth(sync.start, k, location);
        return { ...month, valid: true, observational: true, synchronization: sync,
            decision: { ...month.decision, reason: month.crescentOverride.applied
                ? 'VISIBLE_CRESCENT_CORRECTION' : month.decision.reason },
            corrections: [sync.correction, month.crescentOverride.applied ? { type: 'VISIBLE_CRESCENT_CORRECTION' } : null].filter(Boolean) };
    }

    /** Independent bounded reconstruction: enumerate possible full-moon nights
     * at the start of a nearby window, then use the identical forward policy.
     * Retain ambiguity rather than selecting a path to match a known answer.
     */
    static reconstructObservedMonth(k, location, { lookback = 4 } = {}) {
        if (!Number.isInteger(lookback) || lookback < 1 || lookback > 24) throw new RangeError('INVALID_LOOKBACK');
        const firstK = k - lookback;
        const opening = this.assignAstronomicalEvent(Astronomy.calculateLunation(firstK).fullMoonDate, location).opening;
        const paths = [];
        for (const fullMoonNight of [14, 15, 16]) {
            let start = opening;
            for (let i = 1; i < fullMoonNight; i++) start = this.getAdjacentLunarNightBoundary(start, location, -1);
            const months = [];
            for (let currentK = firstK; currentK <= k; currentK++) {
                const month = this.buildObservedMonth(start, currentK, location, { previousMonth: months.at(-1) });
                if (!month.valid || month.synchronization.correction) break;
                months.push(month); start = month.end;
            }
            if (months.length === lookback + 1) paths.push(months);
        }
        const candidates = [...new Map(paths.map(path => { const m = path.at(-1); return [`${+m.start.date}:${+m.end.date}`, m]; })).values()];
        return { valid: candidates.length === 1, reason: candidates.length === 1 ? null
            : candidates.length ? 'AMBIGUOUS_RECONSTRUCTION' : 'NO_RECONSTRUCTION', candidates, paths };
    }
}
