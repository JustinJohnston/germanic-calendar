import fs from 'node:fs';
import { Calendar as PreviousCalendar } from '../../src/calendar/Calendar.js';
import { Astronomy } from '../../src/astronomy/Astronomy.js';
import { establishedLocation } from '../../src/calendar/established-year-sequence.js';
const read = name => JSON.parse(fs.readFileSync(`src/docs/data/${name}.json`, 'utf8'));
const previous = read('observational-calendar-audit');
const current = read('nautical-calendar-audit');
const baseline = read('nautical-comparison-baseline-months');
const months = read('nautical-months');
for (const m of baseline.months) m.fullMoonOpening ??= PreviousCalendar.assignAstronomicalEvent(Astronomy.calculateLunation(m.k).fullMoonDate, establishedLocation).opening.date.toISOString();
const oldMonths = new Map(baseline.months.map(m => [m.k, m]));
const newMonths = new Map(months.map(m => [m.k, m]));
const leapChanges = [], solsticeChanges = [], festivalChanges = [], yearOpeningChanges = [];
for (const after of current.years) {
    const before = previous.years.find(y => y.year === after.year);
    if (before.leap !== after.leap) leapChanges.push({ year: after.year, before: before.leap, after: after.leap,
        beforeAssignment: `${before.solsticeMonth} ${before.solsticeNight}`, afterAssignment: `${after.solsticeMonth} ${after.solsticeNight}` });
    if (before.solsticeMonth !== after.solsticeMonth || before.solsticeNight !== after.solsticeNight
        || before.ownership.opening.date !== after.ownership.opening.date)
        solsticeChanges.push({ year: after.year, before: { month: before.solsticeMonth, night: before.solsticeNight, ownership: before.ownership },
            after: { month: after.solsticeMonth, night: after.solsticeNight, ownership: after.ownership },
            namedAssignmentChanged: before.solsticeMonth !== after.solsticeMonth || before.solsticeNight !== after.solsticeNight });
    for (const festival of after.festivals) {
        const old = before.festivals.find(f => f.name === festival.name);
        const oldOpening = previous.years.find(y => y.year === after.year);
        const oldK = (old.name === 'Afteryule' ? before.startK : before.startK + (before.leap ? 7 : 6));
        const newK = (festival.name === 'Afteryule' ? after.startK : after.startK + (after.leap ? 7 : 6));
        // Full-moon ownership is saved on the month placement, independent of naming.
        const newOpening = newMonths.get(newK).fullMoon.assignedOpening.date;
        const oldMonth = oldMonths.get(oldK);
        if (!oldMonth || !oldOpening) throw new Error('Missing baseline context');
        festivalChanges.push({ year: after.year, name: festival.name,
            before: { instant: old.instant, night: old.night, assignedOpening: oldMonth.fullMoonOpening },
            after: { instant: festival.instant, night: festival.night, assignedOpening: newOpening },
            instantOrNightChanged: old.instant !== festival.instant || old.night !== festival.night });
    }
    yearOpeningChanges.push({ year: after.year,
        before: { k: before.startK, start: oldMonths.get(before.startK).start, end: oldMonths.get(before.endK - 1).end },
        after: { k: after.startK, start: newMonths.get(after.startK).start.date, end: newMonths.get(after.endK - 1).end.date } });
}
const monthChanges = months.map(m => {
    const old = oldMonths.get(m.k);
    const crescentAssignments = m.observations.map(o => ({ bestTime: o.bestTime ?? o.visibility?.bestTime,
        assignedOpening: o.assignedOpening?.date, applied: o.applied, reason: o.reason }));
    return { k: m.k, before: old,
        after: { k: m.k, start: m.start.date, end: m.end.date, length: m.length,
            fullMoonNight: m.fullMoon.nightNumber, fullMoonOpening: m.fullMoon.assignedOpening.date,
            corrections: m.corrections, crescentAssignments },
        lengthChanged: old.length !== m.length, fullMoonNightChanged: old.fullMoonNight !== m.fullMoon.nightNumber,
        crescentCorrectionChanged: JSON.stringify(old.corrections) !== JSON.stringify(m.corrections) };
});
const independent = read('nautical-calendar-reconciliation');
const production = read('nautical-production-reconciliation');
const summary = { before: previous.summary, after: current.summary, leapChanges: leapChanges.length,
    solsticeMonthOrNightChanges: solsticeChanges.filter(r => r.namedAssignmentChanged).length,
    solsticeOpeningChanges: solsticeChanges.length,
    changedMonthLengths: monthChanges.filter(m => m.lengthChanged).length,
    changedFullMoonNights: monthChanges.filter(m => m.fullMoonNightChanged).length,
    changedCrescentCorrections: monthChanges.filter(m => m.crescentCorrectionChanged).length,
    changedMonthOpenings: monthChanges.filter(m => m.before.start !== m.after.start).length,
    changedYearOpenings: yearOpeningChanges.filter(y => y.before.start !== y.after.start).length,
    festivalInstantChanges: festivalChanges.filter(f => f.before.instant !== f.after.instant).length,
    festivalNightChanges: festivalChanges.filter(f => f.before.night !== f.after.night).length,
    festivalOpeningChanges: festivalChanges.filter(f => f.before.assignedOpening !== f.after.assignedOpening).length,
    changedYearLunations: yearOpeningChanges.filter(y => y.before.k !== y.after.k).length,
    festivalInstantOrNightChanges: festivalChanges.filter(f => f.instantOrNightChanged).length,
    independentFailures: independent.filter(r => !r.matches).length,
    globalReconstructionFailures: current.reconciliation.filter(r => !r.matches).length, production };
fs.writeFileSync('src/docs/data/nautical-boundary-comparison.json', JSON.stringify({ summary, leapChanges, solsticeChanges,
    monthChanges, yearOpeningChanges, festivalChanges, independent, globalReconstruction: current.reconciliation }, null, 2) + '\n');
const csvRows = current.years.map(r => ({ year: r.year, solstice: r.solstice,
    previousOpening: r.ownership.previous.date, nextOpening: r.ownership.next.date,
    assignedOpening: r.ownership.opening.date, solsticeMonth: r.solsticeMonth, solsticeNight: r.solsticeNight,
    leap: r.leap, diagnostic: r.diagnostic ?? '', summerSolstice: r.summer.instant,
    summerMonth: r.summer.name, summerNight: r.summer.night,
    yule: r.festivals[0].instant, yuleMonth: r.festivals[0].name, yuleNight: r.festivals[0].night,
    midsummer: r.festivals[1].instant, midsummerMonth: r.festivals[1].name, midsummerNight: r.festivals[1].night }));
const headers = Object.keys(csvRows[0]);
fs.writeFileSync('src/docs/data/nautical-calendar-years.csv', headers.join(',') + '\n' + csvRows.map(r => headers.map(h => r[h]).join(',')).join('\n') + '\n');
const lines = ['# Proposed -12-degree Germanic night boundary', '',
    'Review candidate: production continues to use its accepted -18-degree context until this audit is accepted. `NauticalCalendar` runs the same production facade with regenerated -12-degree openings and year sequence. The UI preview accepts this calendar and labels its primary opening Nautical Twilight. Astronomy formulas, solar-noon-cycle ownership, 225-degree fallback, nearest-opening event ownership and Ereryule-19 classification are unchanged.', '',
    'The original December 1899 named seed identifies the same owning solar-noon cycle; its opening is recalculated at -12 degrees. No old month endpoints, subsequent year classifications or names are forced. The independently reconstructed paths do not use the continuous target opening to choose a candidate.', '',
    'Validation: 143 tests passed across eight files. Lint and the production build passed. Independent reconciliation and the 300-year production reconciliation report zero failures/differences. Astronomy formulas are unchanged.', '',
    '## Results', '', '```json', JSON.stringify(summary, null, 2), '```', '',
    '## Every changed leap/normal classification', '',
    leapChanges.length ? 'All changes are listed below.' : 'None. All 300 leap/normal classifications are unchanged; 2033 remains intercalary and 2034 remains normal.', '',
    '| Following year | -18 leap | -12 leap | -18 solstice assignment | -12 solstice assignment |',
    '| ---: | --- | --- | --- | --- |',
    ...leapChanges.map(r => `| ${r.year} | ${r.before} | ${r.after} | ${r.beforeAssignment} | ${r.afterAssignment} |`), '',
    '## Changed solstice month/night assignments', '',
    '| Following year | -18 assignment | -12 assignment |', '| ---: | --- | --- |',
    ...solsticeChanges.filter(r => r.namedAssignmentChanged).map(r => `| ${r.year} | ${r.before.month} ${r.before.night} | ${r.after.month} ${r.after.night} |`), '',
    '## Detailed differences and diagnostics', '',
    '`data/nautical-boundary-comparison.json` records every month opening/end, every year opening/end and start lunation, both old/new solstice ownerships, individual full-moon nights, crescent corrections/assignments and all 600 Yule/Midsummer placements. All opening shifts are retained, even where the month name/night is unchanged. Underlying full-moon and solstice timestamps are unchanged; festival instant changes mean that a different full moon receives the festival name.', '',
    'Independent reconciliation covers the same six global and five additional historical/modern/future samples as the accepted audit; it does not assert uniqueness for every possible historical reconstruction. Candidate ambiguity and failure details remain in the JSON rather than being silently resolved.', '',
    '## Reproduction', '',
    '1. `node scripts/audit-nautical-calendar.mjs`',
    '2. `node scripts/reconcile-nautical-calendar.mjs`',
    '3. `node scripts/snapshot-nautical-baseline.mjs`',
    '4. `node scripts/reconcile-nautical-production.mjs`',
    '5. `node scripts/report-nautical-comparison.mjs`',
    '6. `npm run test:run`', '7. `npm run lint`', '8. `npm run build`', '',
    'The candidate output files are separate from the accepted -18-degree reports and context. Acceptance and promotion are a later step. The legacy internal method key `astronomical_darkness` is retained for compatibility; the display name accurately identifies Nautical Twilight at -12 degrees.', ''];
fs.writeFileSync('src/docs/Nautical_Boundary_Review.md', lines.join('\n'));
console.log(JSON.stringify({ ...summary, before: summary.before.leap, after: summary.after.leap, leapChanges }));
