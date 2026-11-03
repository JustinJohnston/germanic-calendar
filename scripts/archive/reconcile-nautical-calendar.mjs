import fs from 'node:fs';
import { NauticalObservationalCalendar as C } from '../../src/calendar/NauticalObservationalCalendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const raw = fs.readFileSync('src/docs/data/experimental-lunar-months.csv', 'utf8').trim().split(/\r?\n/).slice(1).map(r => r.split(','));
const comparisons = [];
for (const targetK of [-4920, -2760, 309, 419, 2460]) {
    const seedK = targetK - 12;
    const seed = raw.find(r => r[0] === 'Project default' && Number(r[1]) === seedK);
    let start = C.getNightBoundary(new Date(Date.parse(seed[2]) - 12 * 3600000), location);
    const continuous = [];
    let divergence = null;
    for (let k = seedK; k <= targetK; k++) {
        const month = C.buildObservedMonth(start, k, location, { previousMonth: continuous.at(-1) });
        if (!month.valid) { divergence = { k, reason: month.reason, synchronization: month.synchronization }; break; }
        continuous.push(month); start = month.end;
    }
    const reconstructed = C.reconstructObservedMonth(targetK, location);
    const last = continuous.at(-1);
    const checks = [];
    if (!divergence && reconstructed.valid) {
        const local = reconstructed.candidates[0];
        // Entire lunation: every opening and the millisecond before the next
        // opening. This includes crescent/month transitions and full-moon nights.
        for (let i = 0; i < last.length; i++) {
            for (const instant of [last.nightStarts[i].date, new Date(+(last.nightStarts[i + 1] ?? last.end).date - 1)]) {
                const a = C.getLunarNightNumber(instant, last), b = C.getLunarNightNumber(instant, local);
                checks.push({ instant, continuousNight: a, reconstructedNight: b, matches: a === b });
            }
        }
        const fullMoon = A.calculateLunation(targetK).fullMoonDate;
        const opening = C.assignAstronomicalEvent(fullMoon, location).opening;
        checks.push({ instant: fullMoon, kind: 'fullMoon', continuousNight: C.getLunarNightNumber(opening.date, last),
            reconstructedNight: C.getLunarNightNumber(opening.date, local),
            matches: C.getLunarNightNumber(opening.date, last) === C.getLunarNightNumber(opening.date, local) });
    }
    comparisons.push({ targetK, seedK, seedOpening: seed[2], establishedBoundarySource: 'Accepted month CSV, twelve lunations earlier',
        divergence, reconstructionReason: reconstructed.reason,
        candidates: reconstructed.candidates.map(m => ({ start: m.start.date, end: m.end.date })), checks,
        matches: !divergence && reconstructed.valid && checks.length > 0 && checks.every(c => c.matches) });
}
fs.writeFileSync('src/docs/data/nautical-calendar-reconciliation.json', JSON.stringify(comparisons, null, 2) + '\n');
console.log(JSON.stringify(comparisons.map(({ targetK, divergence, reconstructionReason, matches }) => ({ targetK, divergence, reconstructionReason, matches }))));
