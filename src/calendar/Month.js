import { Astronomy } from "../astronomy/Astronomy.js";
import { getGermanicNightStart,
        getAdjacentLunarNightBoundary,
        assignAstronomicalEvent
} from './Night.js';


/** Count intervals in an ordered list of actual boundary instants.
 * The final boundary is exclusive. No elapsed-day rounding is used.
 */
export function getLunarNightNumber(date, month) {
    if (!(date instanceof Date) || !Number.isFinite(+date)) throw new RangeError('INVALID_DATE');
    if (date < month.start.date || date >= month.end.date) return null;
    let lo = 0, hi = month.nightStarts.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (month.nightStarts[mid].date <= date) lo = mid + 1; else hi = mid;
    }
    return lo;
}

export function getLunarFullMoonPlacement(fullMoon, boundaries) {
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

/** Normal rule: retain 30; correct early full moons (Night 14 or earlier)
 * with 29. Night 15, including the exact 14/15 boundary, retains 30.
 * This month's decision moves the NEXT start, not its own full moon.
 * Outliers are exposed, never repaired with a 28/31-night month.
 */
export function determineRegulatedMonthLength(fullMoon, nightBoundaries) {
    const placement = getLunarFullMoonPlacement(fullMoon, nightBoundaries);
    if (placement.nightNumber === null) throw new RangeError('FULL_MOON_OUTSIDE_MONTH');
    const normalLength = placement.nightNumber <= 14 ? 29 : 30;
    return { normalLength, reason: normalLength === 29 ? 'FULL_MOON_EARLY' : 'FULL_MOON_LATE',
        fullMoon: placement };
}

/** Fractional illumination, not percent. Waxing is explicitly checked using
 * the existing directed geocentric elongation from Astronomy's positions.
 * Calendar policy only; no change to Yallop's q or A–F classification.
 */
export function isEstablishedWaxingCrescent(visibility, cycleAngleDeg) {
    return visibility?.valid === true && visibility.category === 'A'
        && Number.isFinite(visibility.illumination)
        && visibility.illumination >= 0.02 && visibility.illumination <= 1
        && Number.isFinite(cycleAngleDeg) && cycleAngleDeg > 0 && cycleAngleDeg < 180;
}

export function evaluateLunarCrescentOverride(visibility, location, night30, normalEnd) {
    if (!visibility?.valid || !(visibility.bestTime instanceof Date) || !Number.isFinite(+visibility.bestTime))
        return { applied: false, reason: visibility?.reason ?? 'INVALID_VISIBILITY', visibility };
    const ownership = assignAstronomicalEvent(visibility.bestTime, location);
    const position = Astronomy.calculateHorizontalCoordinates(visibility.bestTime, location.latitude, location.longitude);
    const qualifies = isEstablishedWaxingCrescent(visibility, position.cycleAngleDeg);
    const inNight30 = +ownership.opening.date === +night30.date;
    return { applied: qualifies && inNight30,
        reason: !inNight30 ? 'OUTSIDE_NIGHT_30' : qualifies ? 'VISIBLE_CRESCENT_CORRECTION' : 'CRESCENT_NOT_ESTABLISHED',
        containingNight: ownership.opening, assignedOpening: ownership.opening, ownership,
        visibility, bestTime: visibility.bestTime, normalEnd };
}

/** Enumerate solar dates whose best times could fall in would-be Night 30.
 * Yallop uses local MEAN SOLAR dates, unlike Calendar's civil-date selector.
 * Include the preceding solar date: its best time may spill past midnight.
 * Missing/polar Yallop geometry cannot authorize an override.
 */
export function getLunarCrescentObservations(night30, normalEnd, location) {
    const day = 86400000, longitudeOffset = location.longitude * day / 360;
    const first = Math.floor((+night30.date + longitudeOffset) / day) - 1;
    const last = Math.floor((+normalEnd.date + longitudeOffset) / day);
    const observations = [];
    for (let solarDay = first; solarDay <= last; solarDay++) {
        const date = new Date((solarDay + 0.5) * day - longitudeOffset);
        const visibility = Astronomy.yallopVisibility(date, location.latitude, location.longitude);
        observations.push({ solarDate: date,
            ...evaluateLunarCrescentOverride(visibility, location, night30, normalEnd) });
    }
    return observations;
}

export function buildLunarMonth(start, k, location) {
    if (!Number.isInteger(k)) throw new RangeError('Integer lunation k required');
    if (!start?.valid || !(start.date instanceof Date)
        || +getGermanicNightStart(start.date, location).date !== +start.date) {
        throw new RangeError('Night 1 must be an actual Germanic boundary');
    }
    const boundaries = [start];
    for (let i = 0; i < 30; i++) {
        const next = getAdjacentLunarNightBoundary(boundaries.at(-1), location);
        if (next.date <= boundaries.at(-1).date) throw new RangeError('NON_INCREASING_BOUNDARY');
        boundaries.push(next);
    }
    const fullMoon = Astronomy.createLunarEvent('fullMoon', k, Astronomy.calculateFullMoonJulianDay(k));
    const regulation = determineRegulatedMonthLength(fullMoon, boundaries);
    const observations = regulation.normalLength === 30
        ? getLunarCrescentObservations(boundaries[29], boundaries[30], location) : [];
    const applied = observations.find(observation => observation.applied);
    const length = applied ? 29 : regulation.normalLength;
    return { k, start, end: boundaries[length], length,
        nightStarts: boundaries.slice(0, length), fullMoon: regulation.fullMoon,
        decision: { normalLength: regulation.normalLength, finalLength: length,
            reason: applied ? 'CRESCENT_OVERRIDE' : regulation.reason,
            regulationReason: regulation.reason },
        crescentOverride: applied ?? { applied: false, reason: regulation.normalLength === 29
            ? 'NOT_A_30_NIGHT_MONTH' : 'NO_QUALIFYING_OBSERVATION' }, observations };
}

function getGermanicMonthStart(fullMoon, location, getObservedMonth) {
    return getObservedMonth(fullMoon.k, location).start;
}

export function synchronizeMonthStart(start, fullMoon, location) {
    const assigned = assignAstronomicalEvent(fullMoon, location);
    let cursor = start, number = 1;
    const direction = assigned.opening.date >= start.date ? 1 : -1;
    while (+cursor.date !== +assigned.opening.date && Math.abs(number) < 65) {
        cursor = getAdjacentLunarNightBoundary(cursor, location, direction);
        number += direction;
    }
    if (+cursor.date !== +assigned.opening.date) throw new RangeError('RECONSTRUCTION_REQUIRED');
    if (number >= 14 && number <= 16) return { start, provisionalNight: number, correction: null };
    const shift = number < 14 ? number - 14 : number - 16;
    let effective = start;
    for (let i = 0; i < Math.abs(shift); i++) effective = getAdjacentLunarNightBoundary(effective, location, Math.sign(shift));
    return { start: effective, provisionalNight: number,
        correction: { type: Math.abs(shift) === 1 ? 'FULL_MOON_CORRECTION' : 'RECONSTRUCTION_REQUIRED', shift } };
}

export function buildObservedMonth(start, k, location, { previousMonth = null } = {}) {
    const fullMoon = { date: Astronomy.calculateLunation(k).fullMoonDate };
    const sync = synchronizeMonthStart(start, fullMoon, location);
    // Large discrepancies need surrounding constraints. A caller must use
    // reconstructObservedMonth instead of accepting a shifted isolated count.
    if (sync.correction?.type === 'RECONSTRUCTION_REQUIRED')
        return { valid: false, reason: 'RECONSTRUCTION_REQUIRED', synchronization: sync };
    if (previousMonth && +previousMonth.end.date !== +sync.start.date)
        return { valid: false, reason: 'ADJACENT_MONTH_RECONSTRUCTION_REQUIRED', synchronization: sync };
    const month = buildLunarMonth(sync.start, k, location);
    return { ...month, valid: true, observational: true, synchronization: sync,
        decision: { ...month.decision, reason: month.crescentOverride.applied
            ? 'VISIBLE_CRESCENT_CORRECTION' : month.decision.reason },
        corrections: [sync.correction, month.crescentOverride.applied ? { type: 'VISIBLE_CRESCENT_CORRECTION' } : null].filter(Boolean) };
}

/** Inversion is not presumed unique: test BOTH 29/30-night predecessors
 * against the exact forward rule. Never pick a branch silently.
 */
export function getPreviousLunarMonthCandidates(nextStart, nextK, location) {
    let start = nextStart;
    for (let i = 0; i < 29; i++) start = getAdjacentLunarNightBoundary(start, location, -1);
    const starts = [start, getAdjacentLunarNightBoundary(start, location, -1)];
    const candidates = starts.map(candidate => buildLunarMonth(candidate, nextK - 1, location))
        .filter(month => +month.end.date === +nextStart.date);
    return { valid: candidates.length === 1,
        reason: candidates.length === 1 ? null : candidates.length ? 'AMBIGUOUS_PREDECESSOR' : 'NO_PREDECESSOR',
        candidates };
}


export function buildLunarMonthSequence(
    location,
    {
        months = 12,
        direction = 'forward',
        anchor
    } = {}
    ) {
        if (
            !Number.isInteger(months) ||
            months < 1 ||
            months > 10000 ||
            !['forward', 'backward'].includes(direction)
        ) {
            throw new RangeError('INVALID_SEQUENCE_OPTIONS');
        }

        if (
            !anchor?.start?.valid ||
            !(anchor.start.date instanceof Date) ||
            !Number.isInteger(anchor.k)
        ) {
            throw new RangeError('INVALID_SEQUENCE_ANCHOR');
        }

        const result = {
            anchor,
            direction,
            valid: true,
            reason: null,
            months: []
        };

        let start = anchor.start;
        let k = anchor.k;

        for (let i = 0; i < months; i++) {
            if (direction === 'forward') {
                const month = buildLunarMonth(start, k, location);

                result.months.push(month);

                start = month.end;
                k++;
            } else {
                const previous = getPreviousLunarMonthCandidates(
                    start,
                    k,
                    location
                );

                if (!previous.valid) {
                    return {
                        ...result,
                        valid: false,
                        reason: previous.reason,
                        unresolved: previous
                    };
                }

                const month = previous.candidates[0];

                result.months.unshift(month);

                start = month.start;
                k--;
            }
        }

        return result;
}

export function reconstructObservedMonth(k, location, { lookback = 4 } = {}) {
    if (!Number.isInteger(lookback) || lookback < 1 || lookback > 24) throw new RangeError('INVALID_LOOKBACK');
    const firstK = k - lookback;
    const opening = assignAstronomicalEvent(Astronomy.calculateLunation(firstK).fullMoonDate, location).opening;
    const paths = [];
    for (const fullMoonNight of [14, 15, 16]) {
        let start = opening;
        for (let i = 1; i < fullMoonNight; i++) start = getAdjacentLunarNightBoundary(start, location, -1);
        const months = [];
        for (let currentK = firstK; currentK <= k; currentK++) {
            const month = buildObservedMonth(start, currentK, location, { previousMonth: months.at(-1) });
            if (!month.valid || month.synchronization.correction) break;
            months.push(month); start = month.end;
        }
        if (months.length === lookback + 1) paths.push(months);
    }
    const candidates = [...new Map(paths.map(path => { const m = path.at(-1); return [`${+m.start.date}:${+m.end.date}`, m]; })).values()];
    return { valid: candidates.length === 1, reason: candidates.length === 1 ? null
        : candidates.length ? 'AMBIGUOUS_RECONSTRUCTION' : 'NO_RECONSTRUCTION', candidates, paths };
}