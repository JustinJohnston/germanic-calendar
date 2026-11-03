import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';

const data = new URL('../src/docs/data/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, data), 'utf8'));
const previous = read('nordberg-intercalation-audit.json');
const original = read('year-intercalation-audit.json');
const eventAudit = read('1965-solstice-audit.json');
const location = previous.location;
const protectedFiles = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js'];
const hashes = () => protectedFiles.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const priorRows = [...previous.years, ...previous.excludedDiagnostics].sort((a, b) => a.year - b.year);
const rows = priorRows.map(old => {
    const solstice = C.getWinterSolstice(old.year - 1).date;
    let k = A.observe(solstice, location).currentLunation.k;
    while (A.calculateLunation(k).startDate >= solstice) k--;
    while (A.calculateLunation(k).endDate < solstice) k++;
    const lunation = A.calculateLunation(k), conjunction = lunation.endDate;
    assert.ok(lunation.startDate < solstice && conjunction >= solstice);
    assert.equal(solstice.toISOString(), old.solstice);
    assert.equal(conjunction.toISOString(), old.conjunction);
    const start = C.getGermanicNightStart(solstice, location);
    const end = C.getGermanicNightStart(conjunction, location);
    const boundaries = [start];
    while (boundaries.at(-1).date < end.date) {
        boundaries.push(C.getAdjacentLunarNightBoundary(boundaries.at(-1), location));
        assert.ok(boundaries.length <= 33);
    }
    assert.equal(+boundaries.at(-1).date, +end.date);
    const next = C.getAdjacentLunarNightBoundary(end, location);
    const firstNext = C.getAdjacentLunarNightBoundary(start, location);
    assert.ok(start.date <= solstice && solstice < firstNext.date);
    assert.ok(end.date <= conjunction && conjunction < next.date);
    const nightOffset = boundaries.length - 1;
    assert.ok(Number.isInteger(nightOffset) && nightOffset >= 0);
    const angle = A.observe(solstice, location).moon.cycleAngle;
    const count = old.anchorMonthCount ?? old.count ?? null;
    const anchorValid = count === 12 || count === 13;
    return { year: old.year, solstice: solstice.toISOString(), conjunction: conjunction.toISOString(),
        elapsedMs: +conjunction - +solstice, elapsedDays: (+conjunction - +solstice) / 86400000,
        solsticeNightStart: start.date.toISOString(), conjunctionNightStart: end.date.toISOString(),
        nextConjunctionNightStart: next.date.toISOString(), nightOffset,
        samePlus11Prediction: nightOffset <= 11, inclusive11Prediction: nightOffset <= 10,
        elapsed11DayPrediction: +conjunction - +solstice <= 950400000,
        existingAngle: angle, existingAnglePrediction: angle > 225 && angle < 350,
        anchorMonthCount: count, anchorValid, anchorPrediction: anchorValid ? count === 13 : null,
        anchorIssue: anchorValid ? null : previous.unavailable.find(r => r.year === old.year)?.reason ?? 'INVALID_ANCHOR_SPAN',
        independentExpected: [1756, 2015].includes(old.year) ? 'intercalary (user-supplied independent conclusion)' : null,
        hoursAfterContainingOpening: (+conjunction - +end.date) / 3600000,
        hoursBeforeNextOpening: (+next.date - +conjunction) / 3600000,
        boundaries: boundaries.map((b, offset) => ({ offset, instant: b.date.toISOString(), method: b.method })) };
});
assert.equal(rows.length, 599);
assert.equal(new Set(rows.map(r => r.year)).size, 599);
const get = y => { const r = rows.find(r => r.year === y); assert.ok(r); return r; };
const case1966 = get(1966);
assert.equal(case1966.solsticeNightStart, eventAudit.solstice.night.date);
assert.equal(case1966.conjunctionNightStart, eventAudit.conjunction.night.date);
// Count independent containing-night boundaries, not elapsed hours or civil dates.
assert.equal(case1966.nightOffset, eventAudit.conjunction.lunarNight - eventAudit.solstice.lunarNight);
const conflicts = original.conflicts.map(r => get(r.year));
assert.equal(conflicts.length, 12);
const oldDisagreements = previous.disagreements.map(r => get(r.year));
assert.equal(oldDisagreements.length, 20);
get(1756); get(2015);
assert.deepEqual(hashes(), before);
const valid = rows.filter(r => r.anchorValid);
function matrix(key) {
    const cells = { intercalaryAnchor13: 0, intercalaryAnchor12: 0, normalAnchor12: 0, normalAnchor13: 0 };
    for (const r of valid) cells[r[key] ? r.anchorPrediction ? 'intercalaryAnchor13' : 'intercalaryAnchor12'
        : r.anchorPrediction ? 'normalAnchor13' : 'normalAnchor12']++;
    const disagreements = valid.filter(r => r[key] !== r.anchorPrediction);
    return { total: valid.length, cells, percentages: Object.fromEntries(Object.entries(cells).map(([k, v]) => [k, v * 100 / valid.length])),
        disagreementYears: disagreements.map(r => r.year), disagreements: disagreements.length,
        agreementPercentage: (valid.length - disagreements.length) * 100 / valid.length };
}
const matrices = Object.fromEntries(['samePlus11Prediction', 'inclusive11Prediction', 'elapsed11DayPrediction', 'existingAnglePrediction'].map(key => [key, matrix(key)]));
assert.equal(matrices.elapsed11DayPrediction.disagreements, previous.stats.nordberg.disagreements);
assert.equal(matrices.existingAnglePrediction.disagreements, previous.stats.existingAngle.disagreements);
const changed = rows.filter(r => r.samePlus11Prediction !== r.elapsed11DayPrediction);
const semanticsChanged = rows.filter(r => r.samePlus11Prediction !== r.inclusive11Prediction);
const nearOpening = rows.filter(r => r.hoursAfterContainingOpening <= 2);
const nearNext = rows.filter(r => r.hoursBeforeNextOpening <= 2);
const histogram = rows.reduce((a, r) => { a[r.nightOffset] = (a[r.nightOffset] ?? 0) + 1; return a; }, {});
const excluded = rows.filter(r => !r.anchorValid);
const output = { location, definitions: { SAME_PLUS_11_RULE: 'offset 0..11', INCLUSIVE_11_RULE: 'offset 0..10',
    conjunction: 'first at or after solstice', boundaryIntervals: 'opening inclusive; next opening exclusive',
    predictionBooleans: 'true intercalary; false normal', anchorComparison: 'diagnostic, not ground truth' },
    matrices, histogram, changed, semanticsChanged, nearOpening, nearNext, excluded, conflicts, oldDisagreements,
    independentChecks: [get(1756), get(2015)], case1966, years: rows };
fs.writeFileSync(new URL('nordberg-night-intercalation-audit.json', data), JSON.stringify(output, null, 2) + '\n');
const classification = b => b ? 'intercalary' : 'normal';
const f = n => n.toFixed(9);
function table(items) {
    return ['| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |',
        '| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |',
        ...items.map(r => `| ${r.year} | ${r.solstice} | ${r.conjunction} | ${f(r.elapsedDays)} | ${r.solsticeNightStart} | ${r.conjunctionNightStart} | ${r.nightOffset} | ${classification(r.elapsed11DayPrediction)} | ${classification(r.samePlus11Prediction)} | ${classification(r.inclusive11Prediction)} | ${f(r.existingAngle)} / ${classification(r.existingAnglePrediction)} | ${r.anchorMonthCount ?? 'unavailable'} |`)];
}
const doc = ['# Nordberg Germanic-night intercalation audit', '',
    'Diagnostic only: production leap behavior, anchors, lunar months, names, reckon(), Yallop, and night boundaries are unchanged. The previous elapsed-time audit is preserved. True in JSON means intercalary; false means normal.', '',
    '## Definitions and method', '',
    'At the project default location (34.2257, -117.189; America/Los_Angeles), year Y is regulated by the winter solstice in Y-1. Existing astronomy APIs independently select the first conjunction N >= S. Calendar.getGermanicNightStart assigns each event to [opening, next opening). Actual getAdjacentLunarNightBoundary events are enumerated from the solstice-containing opening B0 through the conjunction-containing opening. nightOffset is the number of transitions, not a duration rounded to days.', '',
    'SAME_PLUS_11_RULE accepts offsets 0-11. INCLUSIVE_11_RULE accepts offsets 0-10. Neither uses crescent visibility. The existing boundary system uses descending unrefracted topocentric solar-center -18 degrees, otherwise reconstructed nattmal at azimuth 225 degrees, without a sunset prerequisite or civil-midnight fallback. All timestamps below are UTC engine timestamps; millisecond representation does not imply independent observational accuracy.', '',
    'Anchor counts are retained from the unchanged public API results in the previous audit and are not ground truth. Its anchor corrections themselves depend on the old predicate. The independently expected intercalary classifications for 1756 and 2015 are user-supplied conclusions, explicitly retained rather than overridden by anchor counts.', '',
    '## 1965 solstice / Germanic year 1966', '', ...table([case1966]), '',
    `The solstice is Ereryule Night ${eventAudit.solstice.lunarNight}; conjunction is Ereryule Night ${eventAudit.conjunction.lunarNight}. The intervening boundary is ${case1966.boundaries[1].instant}. Both night interpretations predict intercalary.`, '',
    '## Independent expected classification: 1756', '', ...table([get(1756)]), '',
    'Independent expectation: intercalary. Timeline (offset, opening UTC, method):', '',
    ...get(1756).boundaries.map(b => `- ${b.offset}: ${b.instant} (${b.method})`), '',
    `Solstice ${get(1756).solstice} follows opening 0; conjunction ${get(1756).conjunction} is in offset ${get(1756).nightOffset}. Next opening: ${get(1756).nextConjunctionNightStart}. Same +11: ${classification(get(1756).samePlus11Prediction)}; inclusive 11: ${classification(get(1756).inclusive11Prediction)}.`, '',
    '## Independent expected classification: 2015', '', ...table([get(2015)]), '',
    'Independent expectation: intercalary. Timeline (offset, opening UTC, method):', '',
    ...get(2015).boundaries.map(b => `- ${b.offset}: ${b.instant} (${b.method})`), '',
    `Solstice ${get(2015).solstice} follows opening 0; conjunction ${get(2015).conjunction} is in offset ${get(2015).nightOffset}. Next opening: ${get(2015).nextConjunctionNightStart}. Same +11: ${classification(get(2015).samePlus11Prediction)}; inclusive 11: ${classification(get(2015).inclusive11Prediction)}.`, '',
    '## Original twelve angle conflicts', '', ...table(conflicts), '',
    `Lower-angle group: ${conflicts.filter(r => r.existingAngle < 225).map(r => `${r.year}: offset ${r.nightOffset}`).join('; ')}. Upper-angle group: ${conflicts.filter(r => r.existingAngle > 350).map(r => `${r.year}: offset ${r.nightOffset}`).join('; ')}. Same +11 intercalary: ${conflicts.filter(r => r.samePlus11Prediction).length}/12; inclusive 11 intercalary: ${conflicts.filter(r => r.inclusive11Prediction).length}/12.`, '',
    '## All twenty previous elapsed-rule / anchor disagreements', '', ...table(oldDisagreements), '',
    '| Year | Same +11 preserves elapsed result? | Same +11 agrees with anchors? | Inclusive 11 agrees with anchors? | Independent expectation |', '| ---: | --- | --- | --- | --- |',
    ...oldDisagreements.map(r => `| ${r.year} | ${r.samePlus11Prediction === r.elapsed11DayPrediction} | ${r.samePlus11Prediction === r.anchorPrediction} | ${r.inclusive11Prediction === r.anchorPrediction} | ${r.independentExpected ?? 'not supplied'} |`), '',
    '## Full-range matrices', '',
    `All ${rows.length} years 1601-2199 have astronomical and Germanic-night predictions. Matrices use only ${valid.length} valid binary anchor intervals. Agreement is a comparison, not evidence that the anchors are correct. Cell percentages use ${valid.length} as denominator.`, '',
    '| Rule | Intercalary / 13 | Intercalary / 12 | Normal / 12 | Normal / 13 | Disagreements | Agreement % |', '| --- | --- | --- | --- | --- | ---: | ---: |',
    ...Object.entries(matrices).map(([key, m]) => `| ${key} | ${Object.keys(m.cells).map(c => `${m.cells[c]} (${f(m.percentages[c])}%)`).join(' | ')} | ${m.disagreements} | ${f(m.agreementPercentage)} |`), '',
    ...Object.entries(matrices).map(([key, m]) => `${key} disagreement years: ${m.disagreementYears.join(', ')}.`), '',
    '## Every primary-night / elapsed-rule classification change', '',
    `${changed.length} changes among all 599 years.`, '', ...table(changed), '',
    '## Counting-semantics differences: same +11 versus inclusive 11', '',
    `${semanticsChanged.length} differences, precisely the offset-11 bucket.`, '', ...table(semanticsChanged), '',
    '## Night-offset distribution', '',
    '| Offset | Years |', '| ---: | ---: |', ...Object.entries(histogram).map(([n, count]) => `| ${n} | ${count} |`), '',
    ...[9, 10, 11, 12, 13].flatMap(n => [`### All offset-${n} cases (${histogram[n] ?? 0})`, '', ...table(rows.filter(r => r.nightOffset === n)), '']),
    '## Boundary-sensitive conjunctions', '',
    'A containing-night opening cannot follow its event, so proximity to that opening has a nonnegative time difference. The first table includes all events within two hours after their containing opening. The second additionally catches events within two hours before the next opening, providing both sides of the boundary sensitivity check.', '',
    `Within two hours after containing opening: ${nearOpening.length} cases.`, '', ...table(nearOpening), '',
    `Within two hours before next opening: ${nearNext.length} cases.`, '', ...table(nearNext), '',
    'Exact distances and the next opening are in JSON. The prediction is evaluated at the engine conjunction timestamp without perturbing the event or choosing a preferred interpretation.', '',
    '## Existing anchor API limitations', '', ...table(excluded), '',
    ...excluded.map(r => `- ${r.year}: ${r.anchorIssue}; anchor count ${r.anchorMonthCount ?? 'unavailable'}. Both night predictions remain available.`), '',
    '## Complete per-year record', '',
    'The JSON years array contains all 599 records, including every exact event instant, elapsed interval, both containing openings, actual traversed boundary sequence, offset, four predictions, angle, anchor count/status, and proximity to neighboring boundaries. Tables above show every changed, formerly disputed, cutoff, and boundary-sensitive case.', '',
    '## Validation', '',
    'Run `node scripts/audit-nordberg-night-intercalation.mjs`. Assertions verify N >= S and its predecessor < S; event containment; exact traversal to the independently calculated conjunction-night opening; nonnegative integer offsets; complete unique 599-year coverage; all twelve original conflicts; all twenty previous disagreements; both independent cases; exact reproduction of prior solstice/conjunction timestamps; 1966 offset against independently audited lunar-night numbers; prior elapsed/angle matrix disagreement counts; and unchanged SHA-256 hashes of Calendar.js and Astronomy.js during execution. No agreement-with-anchors assertion is made.', ''];
fs.writeFileSync(new URL('../src/docs/Nordberg_Night_Intercalation_Audit.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ matrices, histogram, changed: changed.map(r => r.year), semanticsChanged: semanticsChanged.map(r => r.year),
    nearOpening: nearOpening.map(r => r.year), nearNext: nearNext.map(r => r.year),
    independent: [get(1756), get(2015), case1966].map(r => ({ year: r.year, offset: r.nightOffset, primary: r.samePlus11Prediction, inclusive: r.inclusive11Prediction })) }));
