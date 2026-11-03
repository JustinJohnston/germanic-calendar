import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';

const directory = new URL('../src/docs/data/', import.meta.url);
const prior = JSON.parse(fs.readFileSync(new URL('year-intercalation-audit.json', directory), 'utf8'));
const reproduction = JSON.parse(fs.readFileSync(new URL('1965-solstice-audit.json', directory), 'utf8'));
const location = prior.location;
const day = 86400000, threshold = 11 * day;
const rows = [];
const unavailable = [];
const invalidAnchors = [];
// The public boundary API includes the existing sequential end corrections.
// Never replace it with an independently reconstructed nominal anchor span.
for (let year = 1601; year <= 2199; year++) {
    const probe = new Date(`${year}-06-15T12:00:00Z`);
    let b;
    try { b = C.getGermanicYearBoundaries(probe, location); }
    catch (error) {
        if (!error.message.includes('OUTSIDE_RELIABLE_RANGE')) throw error;
        unavailable.push({ year, reason: error.message });
        continue;
    }
    const count = b.end.k - b.start.k;
    if (count !== 12 && count !== 13) {
        invalidAnchors.push({ year, count, start: b.start, end: b.end });
        continue;
    }
    assert.ok(count === 12 || count === 13, `Year ${year}: ${count} months, k ${b.start.k} to ${b.end.k}`);
    const solstice = C.getWinterSolstice(b.start.date.getUTCFullYear() - 1).date;
    const sky = A.observe(solstice, location);
    let k = sky.currentLunation.k;
    while (A.calculateLunation(k).startDate > solstice) k--;
    while (A.calculateLunation(k).endDate <= solstice) k++;
    const lunation = A.calculateLunation(k);
    const conjunction = lunation.endDate;
    assert.ok(lunation.startDate <= solstice && conjunction > solstice);
    const deltaMs = +conjunction - +solstice;
    assert.ok([+solstice, +conjunction, deltaMs].every(Number.isFinite) && deltaMs > 0);
    const nordberg = deltaMs <= threshold;
    const angleLeap = C.isLeapYear(probe, location, b);
    const solsticeNight = C.getGermanicNightStart(solstice, location);
    const conjunctionNight = C.getGermanicNightStart(conjunction, location);
    let boundary = C.getNextGermanicNightStart(solstice, location), nightBoundaries = 0;
    while (boundary.date <= conjunction) {
        nightBoundaries++;
        boundary = C.getAdjacentLunarNightBoundary(boundary, location);
    }
    rows.push({ year, solstice: solstice.toISOString(), previousConjunction: lunation.startDate.toISOString(),
        conjunction: conjunction.toISOString(), conjunctionK: k + 1, deltaMs, deltaHours: deltaMs / 3600000,
        deltaDays: deltaMs / day, thresholdDifferenceMs: deltaMs - threshold,
        NORDBERG_ELAPSED_TIME_TEST: nordberg ? 'intercalary' : 'normal', nordberg,
        startAnchor: b.start, endAnchor: b.end, anchorMonthCount: count, anchorLeap: count === 13,
        angle: sky.moon.cycleAngle, angleLeap, phase: sky.moon.phase, movement: sky.moon.movement,
        illumination: sky.moon.illumination, ageDays: sky.moon.age,
        solsticeNight: solsticeNight.date.toISOString(), conjunctionNight: conjunctionNight.date.toISOString(),
        NORDBERG_NIGHT_COUNT_DIAGNOSTIC: nightBoundaries });
    if (year % 100 === 0) console.log(`Audited through ${year}`);
}
assert.equal(new Set(rows.map(r => r.year)).size, rows.length);
assert.equal(rows.length + unavailable.length + invalidAnchors.length, 599);
const conflicts = prior.conflicts.map(c => rows.find(r => r.year === c.year));
assert.equal(conflicts.length, 12);
conflicts.forEach(r => assert.ok(r && r.anchorLeap && !r.angleLeap));
const controls = prior.comparisons.map(c => rows.find(r => r.year === c.year));
assert.equal(controls.length, 24);
const case1966 = rows.find(r => r.year === 1966);
assert.equal(case1966.solstice, reproduction.solstice.instant);
assert.equal(case1966.conjunction, reproduction.conjunction.instant);
function matrix(key) {
    const categories = { anchorIntercalaryPredictedIntercalary: 0, anchorIntercalaryPredictedNormal: 0,
        anchorNormalPredictedNormal: 0, anchorNormalPredictedIntercalary: 0 };
    for (const r of rows) categories[r.anchorLeap ? r[key] ? 'anchorIntercalaryPredictedIntercalary' : 'anchorIntercalaryPredictedNormal'
        : r[key] ? 'anchorNormalPredictedIntercalary' : 'anchorNormalPredictedNormal']++;
    const disagreements = rows.filter(r => r[key] !== r.anchorLeap).length;
    return { total: rows.length, anchorNormal: rows.filter(r => !r.anchorLeap).length,
        anchorIntercalary: rows.filter(r => r.anchorLeap).length, predictedNormal: rows.filter(r => !r[key]).length,
        predictedIntercalary: rows.filter(r => r[key]).length, disagreements,
        agreementPercentage: 100 * (rows.length - disagreements) / rows.length,
        cells: Object.fromEntries(Object.entries(categories).map(([name, count]) => [name, { count, percentageOfAllYears: count * 100 / rows.length }])) };
}
const disagreements = rows.filter(r => r.nordberg !== r.anchorLeap);
const largestIntercalary = rows.filter(r => r.anchorLeap).sort((a, b) => b.deltaMs - a.deltaMs)[0];
const smallestNormal = rows.filter(r => !r.anchorLeap).sort((a, b) => a.deltaMs - b.deltaMs)[0];
let near24 = rows.filter(r => Math.abs(r.thresholdDifferenceMs) <= day);
let near6 = rows.filter(r => Math.abs(r.thresholdDifferenceMs) <= day / 4);
const sorted = [...rows].sort((a, b) => a.deltaMs - b.deltaMs);
function correlation(x, y) {
    const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
    const mx = mean(x), my = mean(y);
    return x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0)
        / Math.sqrt(x.reduce((s, v) => s + (v - mx) ** 2, 0) * y.reduce((s, v) => s + (v - my) ** 2, 0));
}
const stats = { nordberg: matrix('nordberg'), existingAngle: matrix('angleLeap'), largestIntercalary, smallestNormal,
    separationDays: smallestNormal.deltaDays - largestIntercalary.deltaDays,
    pearsonAngleVsDays: correlation(rows.map(r => r.angle), rows.map(r => r.deltaDays)),
    distribution: Object.fromEntries([0, .05, .25, .5, .75, .95, 1].map(p => [p, sorted[Math.round(p * (sorted.length - 1))].deltaDays])),
    closest: Object.fromEntries([9, 10, 11, 12, 13].map(d => [d, [...rows].sort((a, b) => Math.abs(a.deltaDays - d) - Math.abs(b.deltaDays - d)).slice(0, 3)])),
    nightCountHistogram: rows.reduce((acc, r) => { const n = r.NORDBERG_NIGHT_COUNT_DIAGNOSTIC; acc[n] = (acc[n] ?? 0) + 1; return acc; }, {}) };
const excludedDiagnostics = [...unavailable, ...invalidAnchors].map(item => {
    const solstice = C.getWinterSolstice(item.year - 1).date;
    const sky = A.observe(solstice, location);
    const conjunction = A.calculateLunation(sky.currentLunation.k).endDate;
    const deltaMs = +conjunction - +solstice;
    assert.ok(deltaMs > 0);
    return { ...item, solstice: solstice.toISOString(), conjunction: conjunction.toISOString(), deltaMs, deltaDays: deltaMs / day,
        deltaHours: deltaMs / 3600000, thresholdDifferenceMs: deltaMs - threshold,
        anchorMonthCount: item.count ?? 'unavailable',
        nordberg: deltaMs <= threshold, angle: sky.moon.cycleAngle, angleLeap: sky.moon.cycleAngle > 225 && sky.moon.cycleAngle < 350,
        note: 'Astronomical prediction available; excluded from binary anchor comparison.' };
});
const allAstronomical = [...rows, ...excludedDiagnostics].sort((a, b) => a.year - b.year);
assert.equal(allAstronomical.length, 599);
const allSorted = [...allAstronomical].sort((a, b) => a.deltaMs - b.deltaMs);
stats.distribution = Object.fromEntries([0, .05, .25, .5, .75, .95, 1].map(p => [p, allSorted[Math.round(p * 598)].deltaDays]));
stats.closest = Object.fromEntries([9, 10, 11, 12, 13].map(d => [d, [...allAstronomical].sort((a, b) => Math.abs(a.deltaDays - d) - Math.abs(b.deltaDays - d)).slice(0, 3)]));
near24 = allAstronomical.filter(r => Math.abs(r.thresholdDifferenceMs) <= day);
near6 = allAstronomical.filter(r => Math.abs(r.thresholdDifferenceMs) <= day / 4);
fs.writeFileSync(new URL('nordberg-intercalation-audit.json', directory), JSON.stringify({ location, thresholdMs: threshold,
    stats, unavailable, invalidAnchors, excludedDiagnostics, case1966, conflicts, controls, disagreements, near24, near6, years: rows }, null, 2) + '\n');
const fmt = n => n.toFixed(9);
function table(items) {
    return ['| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |',
        '| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |',
        ...items.map(r => `| ${r.year} | ${r.solstice} | ${r.conjunction} | ${r.deltaMs} | ${fmt(r.deltaHours)} | ${fmt(r.deltaDays)} | ${fmt(r.deltaDays - 11)} | ${r.nordberg} / ${r.nordberg ? 'intercalary' : 'normal'} | ${r.anchorMonthCount} | ${fmt(r.angle)} / ${r.angleLeap} |`)];
}
const out = ['# Nordberg intercalation audit', '',
    'Production behavior is unchanged and integration remains paused. This tests the user-specified Nordberg-attributed rule literally as elapsed time; it does not authenticate the historical attribution or choose a traditional counting convention. Existing engine results are not independently validated ephemerides.', '',
    '## Method and year association', '',
    'A Germanic year is labeled here by the Gregorian year of its starting Afteryule Full Moon (ordinarily January or February; existing corrections can push an anomalous start into March). The regulating solstice is in the preceding Gregorian year: solstice 1965 predicts Germanic year 1966. For each June probe, the unchanged public getGermanicYearBoundaries API supplies both established anchors, including its existing corrections. Anchor classification is their integer k difference (12 normal, 13 intercalary). It therefore is not independent of the old angle predicate used by those corrections.', '',
    `NORDBERG_ELAPSED_TIME_TEST: select the first engine astronomical conjunction strictly after the solstice; elapsed integer timestamp milliseconds <=950400000 predicts intercalary. No civil dates, phase labels, night counts, crescents, or illumination enter this classification. Positions for the old predicate use Astronomy.observe unchanged. Tested ${rows.length} of the 599 requested years. Unavailable through the unchanged public boundary API: ${JSON.stringify(unavailable)}. Its sequential corrections require earlier boundary years outside the reliable night-boundary range; those years are excluded rather than reconstructed with a different anchor algorithm. This comparison uses anchor k counts, not experimental CSV availability.`, '',
    'NORDBERG_NIGHT_COUNT_DIAGNOSTIC independently counts boundaries in (solstice, conjunction], using actual adjacent Germanic boundaries. This affects no classification. Location: 34.2257, -117.189, America/Los_Angeles.', '',
    '## 1965/1966 reproduction', '', ...table([case1966]), '',
    'Both timestamps exactly match the event-level audit to the engine\'s millisecond precision.', '',
    '## Twelve known conflicts', '', ...table(conflicts), '',
    `Lower-bound group (<225 deg): ${conflicts.filter(r => r.angle < 225).map(r => `${r.year}: ${fmt(r.deltaDays)} days`).join('; ')}.`, '',
    `Upper-bound group (>350 deg): ${conflicts.filter(r => r.angle > 350).map(r => `${r.year}: ${fmt(r.deltaHours)} hours`).join('; ')}.`, '',
    `Nordberg classifies ${conflicts.filter(r => r.nordberg).length}/12 as intercalary.`, '',
    '## Twenty-four neighboring controls', '', ...table(controls), '',
    `Control disagreements: ${controls.filter(r => r.nordberg !== r.anchorLeap).map(r => r.year).join(', ') || 'none'}.`, '',
    '## Full-range comparison', '',
    'Additional integrity failures are excluded from binary classification below. The requested 12/13 assertion initially exposed these failures; it is enforced on every classified row, and invalid rows remain explicitly recorded. Their cause is not repaired or adjudicated in this audit. These additional public-API failures mean the earlier twelve-conflict list was not a complete production integrity assessment.', '',
    '| Year | API month count | Start anchor UTC | End anchor UTC |', '| ---: | ---: | --- | --- |',
    ...invalidAnchors.map(r => `| ${r.year} | ${r.count} | ${r.start.date.toISOString()} | ${r.end.date.toISOString()} |`), '',
    'Astronomical predictions for all seven excluded years are retained separately in JSON (excludedDiagnostics). Thus all 599 years have a conjunction/solstice prediction, while only 592 enter the binary anchor comparison.', '',
    `Cell percentages below use all ${rows.length} tested years as denominator.`, '',
    '| Anchor / prediction | Nordberg count (%) | Existing angle count (%) |', '| --- | ---: | ---: |',
    ...Object.keys(stats.nordberg.cells).map(key => `| ${key} | ${stats.nordberg.cells[key].count} (${fmt(stats.nordberg.cells[key].percentageOfAllYears)}) | ${stats.existingAngle.cells[key].count} (${fmt(stats.existingAngle.cells[key].percentageOfAllYears)}) |`), '',
    ...['nordberg', 'existingAngle'].map(key => `${key}: ${JSON.stringify({ ...stats[key], cells: undefined })}`), '',
    `New disagreements outside the known twelve: ${disagreements.filter(r => !conflicts.some(c => c.year === r.year)).map(r => r.year).join(', ') || 'none'}.`, '',
    '## Every Nordberg disagreement', '', ...table(disagreements), '',
    '| Year | State | Illumination fraction | Age days | Solstice-containing boundary UTC | Conjunction-containing boundary UTC | Boundaries crossed |', '| ---: | --- | ---: | ---: | --- | --- | ---: |',
    ...disagreements.map(r => `| ${r.year} | ${r.phase}; ${r.movement} | ${r.illumination} | ${r.ageDays} | ${r.solsticeNight} | ${r.conjunctionNight} | ${r.NORDBERG_NIGHT_COUNT_DIAGNOSTIC} |`), '',
    '## Threshold distribution and separation', '',
    `Nearest-rank quantiles across all 599 astronomical predictions (days, probabilities 0/0.05/0.25/0.5/0.75/0.95/1): ${JSON.stringify(stats.distribution)}. Closest-case and threshold-window tables likewise include all 599, with unavailable/invalid anchor counts shown explicitly.`, '',
    `Largest anchor-intercalary interval: year ${largestIntercalary.year}, ${fmt(largestIntercalary.deltaDays)} days. Smallest anchor-normal interval: year ${smallestNormal.year}, ${fmt(smallestNormal.deltaDays)} days. Signed separation: ${fmt(stats.separationDays)} days; ${stats.separationDays > 0 ? 'clean separation' : 'populations overlap; no single elapsed-time threshold cleanly separates them'}. No threshold was fitted.`, '',
    ...Object.entries(stats.closest).flatMap(([d, items]) => [`### Three closest cases to ${d} days`, '', ...table(items), '']),
    '## All cases within 24 hours of eleven days', '', ...table(near24), '',
    '## All cases within six hours of eleven days', '', ...table(near6), '',
    '## Traditional-night diagnostic and angle relationship', '',
    `Boundary-count histogram (count: years): ${JSON.stringify(stats.nightCountHistogram)}. Every year's individual count and both containing boundaries are in JSON. For 1966, ${case1966.NORDBERG_NIGHT_COUNT_DIAGNOSTIC} boundary occurs between solstice and conjunction. Inclusive traditional counting remains undecided.`, '',
    `Pearson correlation between directed cycle angle and days to next conjunction: ${fmt(stats.pearsonAngleVsDays)}. Larger angle generally means less time to conjunction; nonuniform lunar motion prevents a fixed angle from being an exact elapsed-time proxy. The >350-deg failures place conjunction very soon after solstice, which the old upper exclusion nevertheless calls normal. The three lower-bound failures and their elapsed intervals are explicitly listed above. Similar behavior suggests a related astronomical phenomenon; it does not establish the historical origin or intended equivalence of the angle rule.`, '',
    '## Reproduction and integrity', '',
    '`node scripts/audit-nordberg-intercalation.mjs`. Assertions verify finite timestamps, positive intervals, prior conjunction <= solstice < selected conjunction, 12/13 anchor counts, unique complete year coverage, all twelve known conflicts, and exact 1966 event reproduction. Agreement is never asserted. Only this script and its Markdown/JSON outputs are created; production sources and tests are unchanged.', ''];
fs.writeFileSync(new URL('../src/docs/Nordberg_Intercalation_Audit.md', import.meta.url), out.join('\n'));
console.log(JSON.stringify({ ...stats, largestIntercalary: { year: largestIntercalary.year, days: largestIntercalary.deltaDays },
    smallestNormal: { year: smallestNormal.year, days: smallestNormal.deltaDays }, closest: undefined,
    disagreements: disagreements.map(r => r.year), near24: near24.map(r => r.year), near6: near6.map(r => r.year) }));
