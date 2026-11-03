import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const data = new URL('../src/docs/data/', import.meta.url);
const prior = JSON.parse(fs.readFileSync(new URL('nordberg-night-intercalation-audit.json', data), 'utf8'));
const location = prior.location;
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
// getNextSunset is inclusive; one millisecond selects a strictly later event.
const nextSunset = d => A.getNextSunset(new Date(+d + 1), location);
function sunsetInterval(date) {
    const start = A.getPreviousSunset(date, location);
    const end = start ? nextSunset(start.date) : null;
    if (!start || !end || !(start.date <= date && date < end.date) || end.date - start.date > 27 * 3600000) return null;
    assert.equal(+A.getPreviousSunset(start.date, location).date, +start.date);
    return { start, end };
}
const rows = prior.years.map(old => {
    const solstice = C.getWinterSolstice(old.year - 1).date;
    let k = A.observe(solstice, location).currentLunation.k;
    while (A.calculateLunation(k).startDate >= solstice) k--;
    while (A.calculateLunation(k).endDate < solstice) k++;
    const lunation = A.calculateLunation(k), conjunction = lunation.endDate;
    assert.ok(lunation.startDate < solstice && conjunction >= solstice);
    assert.equal(solstice.toISOString(), old.solstice);
    assert.equal(conjunction.toISOString(), old.conjunction);
    const ds = C.getGermanicNightStart(solstice, location), dn = C.getGermanicNightStart(conjunction, location);
    const dsNext = C.getAdjacentLunarNightBoundary(ds, location), dnNext = C.getAdjacentLunarNightBoundary(dn, location);
    let cursor = ds, darknessNightOffset = 0;
    while (cursor.date < dn.date) { cursor = C.getAdjacentLunarNightBoundary(cursor, location); darknessNightOffset++; assert.ok(darknessNightOffset < 33); }
    assert.equal(+cursor.date, +dn.date);
    assert.equal(darknessNightOffset, old.nightOffset);
    assert.ok(ds.date <= solstice && solstice < dsNext.date && dn.date <= conjunction && conjunction < dnNext.date);
    const ss = sunsetInterval(solstice), sn = sunsetInterval(conjunction);
    let sunsetNightOffset = null, sunsetStatus = 'SUNSET_UNAVAILABLE';
    const sunsetBoundaries = [];
    if (ss && sn) {
        let current = ss.start;
        sunsetBoundaries.push(current.date.toISOString());
        while (current && current.date < sn.start.date) {
            const following = nextSunset(current.date);
            if (!following || following.date - current.date > 27 * 3600000) { current = null; break; }
            assert.ok(following.date > current.date);
            current = following;
            sunsetBoundaries.push(current.date.toISOString());
            assert.ok(sunsetBoundaries.length <= 33);
        }
        if (current && +current.date === +sn.start.date) {
            sunsetNightOffset = sunsetBoundaries.length - 1;
            assert.ok(Number.isInteger(sunsetNightOffset) && sunsetNightOffset >= 0);
            sunsetStatus = 'VALID';
        }
    }
    const distance = (event, start, end) => Math.min(+event - +start, +end - +event);
    return { year: old.year, precedingWinterSolstice: solstice.toISOString(), firstConjunctionAfterSolstice: conjunction.toISOString(),
        darknessSolsticeNightStart: ds.date.toISOString(), darknessSolsticeNext: dsNext.date.toISOString(),
        darknessConjunctionNightStart: dn.date.toISOString(), darknessConjunctionNext: dnNext.date.toISOString(),
        darknessNightOffset, darknessPrediction: darknessNightOffset <= 11,
        sunsetStatus, sunsetSolsticeNightStart: ss?.start.date.toISOString() ?? null, sunsetSolsticeNext: ss?.end.date.toISOString() ?? null,
        sunsetConjunctionNightStart: sn?.start.date.toISOString() ?? null, sunsetConjunctionNext: sn?.end.date.toISOString() ?? null,
        sunsetNightOffset, sunsetPrediction: sunsetNightOffset === null ? null : sunsetNightOffset <= 11,
        sunsetBoundaries, elapsedHours: (conjunction - solstice) / 3600000, elapsedDays: (conjunction - solstice) / 86400000,
        elapsed11DayPrediction: old.elapsed11DayPrediction, existingAngle: old.existingAngle, existingAnglePrediction: old.existingAnglePrediction,
        anchorMonthCount: old.anchorMonthCount, anchorValid: old.anchorValid, anchorIssue: old.anchorIssue,
        independentExpected: old.independentExpected,
        sensitivityMs: { solsticeDarkness: distance(solstice, ds.date, dsNext.date), conjunctionDarkness: distance(conjunction, dn.date, dnNext.date),
            solsticeSunset: ss ? distance(solstice, ss.start.date, ss.end.date) : null,
            conjunctionSunset: sn ? distance(conjunction, sn.start.date, sn.end.date) : null } };
});
assert.equal(rows.length, 599);
const get = year => { const r = rows.find(r => r.year === year); assert.ok(r); return r; };
const ten = [1612, 1680, 1699, 1775, 1794, 1851, 1870, 1889, 2033, 2185].map(get);
ten.forEach(r => assert.equal(r.darknessNightOffset, 11));
const important = [1623, 1737, 1756, 1966, 2015, 2033, 2109].map(get);
const valid = rows.filter(r => r.sunsetStatus === 'VALID');
const offsetChanges = valid.filter(r => r.darknessNightOffset !== r.sunsetNightOffset);
const classificationChanges = valid.filter(r => r.darknessPrediction !== r.sunsetPrediction);
const cutoff = valid.filter(r => [11, 12].includes(r.darknessNightOffset) || [11, 12].includes(r.sunsetNightOffset));
const histogram = key => valid.reduce((a, r) => { a[r[key]] = (a[r[key]] ?? 0) + 1; return a; }, {});
const transitions = valid.reduce((a, r) => { const key = `${r.darknessNightOffset}->${r.sunsetNightOffset}`; a[key] = (a[key] ?? 0) + 1; return a; }, {});
function matrix(key) {
    const sample = rows.filter(r => r.anchorValid && r[key] !== null);
    const cells = { intercalaryAnchor13: 0, intercalaryAnchor12: 0, normalAnchor12: 0, normalAnchor13: 0 };
    for (const r of sample) cells[r[key] ? r.anchorMonthCount === 13 ? 'intercalaryAnchor13' : 'intercalaryAnchor12'
        : r.anchorMonthCount === 13 ? 'normalAnchor13' : 'normalAnchor12']++;
    const disagreements = cells.intercalaryAnchor12 + cells.normalAnchor13;
    return { total: sample.length, cells, disagreements, agreementPercentage: (sample.length - disagreements) * 100 / sample.length };
}
const matrices = Object.fromEntries(['darknessPrediction', 'sunsetPrediction', 'elapsed11DayPrediction', 'existingAnglePrediction'].map(key => [key, matrix(key)]));
const closest = Object.fromEntries(Object.keys(cutoff[0].sensitivityMs).map(key => [key, [...cutoff].filter(r => r.sensitivityMs[key] !== null).sort((a, b) => a.sensitivityMs[key] - b.sensitivityMs[key]).slice(0, 5)]));
const summary = { total: rows.length, validSunset: valid.length, offsetChanges: offsetChanges.length, classificationChanges: classificationChanges.length,
    offsetIncreases: offsetChanges.filter(r => r.sunsetNightOffset > r.darknessNightOffset).length,
    offsetDecreases: offsetChanges.filter(r => r.sunsetNightOffset < r.darknessNightOffset).length,
    classificationChangeYears: classificationChanges.map(r => r.year), sunsetDistribution: histogram('sunsetNightOffset'), darknessDistribution: histogram('darknessNightOffset'), transitions,
    sunsetVsElapsedChangeYears: valid.filter(r => r.sunsetPrediction !== r.elapsed11DayPrediction).map(r => r.year),
    sunsetVsAngleChangeYears: valid.filter(r => r.sunsetPrediction !== r.existingAnglePrediction).map(r => r.year), matrices };
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('nordberg-sunset-vs-darkness-audit.json', data), JSON.stringify({ location, summary, ten, important, offsetChanges, classificationChanges,
    sensitivityCases: cutoff, closest, case1612: get(1612), unresolvedSunsets: rows.filter(r => r.sunsetStatus !== 'VALID'), invalidAnchors: rows.filter(r => !r.anchorValid), years: rows }, null, 2) + '\n');
const f = n => n.toFixed(9), cls = b => b === null ? 'unresolved' : b ? 'intercalary' : 'normal';
function table(items) {
    return ['| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |', '| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |',
        ...items.map(r => `| ${r.year} | ${r.darknessNightOffset} | ${r.sunsetNightOffset ?? 'unavailable'} | ${f(r.elapsedDays)} | ${cls(r.darknessPrediction)} | ${cls(r.sunsetPrediction)} | ${cls(r.elapsed11DayPrediction)} | ${r.anchorMonthCount ?? 'unavailable'} | ${f(r.existingAngle)} / ${cls(r.existingAnglePrediction)} |`)];
}
function timing(r) {
    return [`### ${r.year}`, '', ...table([r]), '',
        `Solstice ${r.precedingWinterSolstice}; first conjunction ${r.firstConjunctionAfterSolstice}. Darkness solstice interval [${r.darknessSolsticeNightStart}, ${r.darknessSolsticeNext}); conjunction interval [${r.darknessConjunctionNightStart}, ${r.darknessConjunctionNext}). Sunset solstice interval [${r.sunsetSolsticeNightStart}, ${r.sunsetSolsticeNext}); conjunction interval [${r.sunsetConjunctionNightStart}, ${r.sunsetConjunctionNext}).`, '',
        `Nearest-boundary distances (integer ms): ${JSON.stringify(r.sensitivityMs)}. Sunset transitions counted: ${r.sunsetNightOffset}; darkness: ${r.darknessNightOffset}. Elapsed ${f(r.elapsedHours)} hours. ${r.independentExpected ? `Independent context: ${r.independentExpected}.` : ''}`, ''];
}
const r1612 = get(1612);
const timeline1612 = [
    ['Sunset solstice-night opening', r1612.sunsetSolsticeNightStart], ['Darkness solstice-night opening', r1612.darknessSolsticeNightStart], ['Solstice', r1612.precedingWinterSolstice],
    ['Sunset conjunction-night opening', r1612.sunsetConjunctionNightStart], ['Darkness conjunction-night opening', r1612.darknessConjunctionNightStart], ['Conjunction', r1612.firstConjunctionAfterSolstice],
    ['Preceding sunset near conjunction', r1612.sunsetBoundaries.at(-2)],
    ['Next sunset after conjunction', r1612.sunsetConjunctionNext], ['Next darkness after conjunction', r1612.darknessConjunctionNext]].sort((a, b) => new Date(a[1]) - new Date(b[1]));
const doc = ['# Nordberg sunset versus darkness audit', '',
    'Diagnostic only: all production behavior and previous audits remain unchanged. The same offset0-11 criterion is applied independently to both boundary systems. Formal calendar nights and observational intercalation nights could differ; this audit selects neither as historical policy. No Yallop calculation participates.', '',
    '## Method', '',
    'Default location:34.2257,-117.189; America/Los_Angeles. Year Y uses winter solstice Y-1 and first astronomical conjunction >=solstice. Darkness openings use the unchanged Calendar APIs (-18-degree descending solar center, otherwise nattmal225degrees). Sunset openings use Astronomy.getPreviousSunset/getNextSunset, the existing normal physical sunset calculation; no twilight-derived approximation or fallback. getNextSunset is inclusive, so its strictly later successor is requested at opening+1ms. Ownership is [opening,next opening); exact-opening lookup is asserted. UTC timestamps retain engine millisecond precision.', '',
    'Sunsets are counted by enumerating actual successive physical events, not Gregorian date differences. Missing containing events, missing successors, or a gap over27hours mark SUNSET_UNAVAILABLE; this conservative continuity guard prevents spanning missing polar sunsets and is not a replacement boundary. No sunset rule is silently inferred across such gaps.', '',
    `Coverage:${rows.length} years; valid sunset classifications:${valid.length}; unavailable:${rows.length - valid.length}. Numerical offsets change in${offsetChanges.length}; intercalation classifications change in${classificationChanges.length}.`, '',
    `Of the numerical changes, ${summary.offsetIncreases} increase the offset and ${summary.offsetDecreases} decrease it. This is event-dependent ownership, not a uniform shift. The normal physical sunset API uses its existing -0.833-degree horizon criterion and refinement; this audit does not replace it with the Yallop sunset root finder or alter its mathematics.`, '',
    '## Every numerical offset change', '', ...table(offsetChanges), '',
    '## Every actual classification change', '', ...classificationChanges.flatMap(timing), '',
    '## Previous ten discriminating cases', '', ...table(ten), '',
    '## 1612 detailed timeline', '', ...timing(r1612),
    '| Event (chronological) | UTC |', '| --- | --- |', ...timeline1612.map(([label, instant]) => `| ${label} | ${instant} |`), '',
    `The independently counted containing-opening difference is darkness${r1612.darknessNightOffset}, sunset${r1612.sunsetNightOffset}. The conjunction is assigned to the most recent physical sunset, not to the nearest sunset. All traversed sunset openings, including the one preceding conjunction, are retained in JSON. Nearest sunset to conjunction:${r1612.sensitivityMs.conjunctionSunset}ms; nearest darkness:${r1612.sensitivityMs.conjunctionDarkness}ms. Solstice distances:${r1612.sensitivityMs.solsticeSunset}ms sunset,${r1612.sensitivityMs.solsticeDarkness}ms darkness.`, '',
    '## Independently important years', '', ...important.flatMap(timing), '',
    '## DIAGNOSTIC COMPARISON ONLY: anchors', '',
    'The anchors are not ground truth and their corrections depend on the existing angle predicate. In particular the supplied independent intercalary expectations for1756 and2015 must not be overridden by anchor counts. Percentages do not rank historical correctness.', '',
    '| Rule | Valid anchor comparisons | Intercalary /13 | Intercalary /12 | Normal /12 | Normal /13 | Disagreements | Agreement % |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...Object.entries(matrices).map(([key, m]) => `| ${key} | ${m.total} | ${Object.values(m.cells).join(' | ')} | ${m.disagreements} | ${f(m.agreementPercentage)} |`), '',
    `Sunset versus elapsed classification differences:${summary.sunsetVsElapsedChangeYears.join(', ') || 'none'}. Sunset versus existing angle differences:${summary.sunsetVsAngleChangeYears.join(', ') || 'none'}.`, '',
    '## Offset distributions', '', '| Offset | Darkness | Sunset |', '| ---: | ---: | ---: |',
    ...Array.from({ length: 31 }, (_, i) => `| ${i} | ${summary.darknessDistribution[i] ?? 0} | ${summary.sunsetDistribution[i] ?? 0} |`), '',
    '## All observed boundary-change transitions', '', '| Darkness -> Sunset | Years |', '| --- | ---: |', ...Object.entries(transitions).sort(([a], [b]) => Number(a.split('->')[0]) - Number(b.split('->')[0]) || Number(a.split('->')[1]) - Number(b.split('->')[1])).map(([key, count]) => `| ${key} | ${count} |`), '',
    '## Boundary sensitivity around offsets11/12', '',
    'All four nearest-boundary distances for every year with either offset11 or12 appear below and in JSON. Distances use both adjacent openings. Five closest cases for each distance follow. These are proximity measurements, not independently validated astronomical error bounds.', '',
    '| Year | Solstice sunset ms | Conjunction sunset ms | Solstice darkness ms | Conjunction darkness ms |', '| ---: | ---: | ---: | ---: | ---: |', ...cutoff.map(r => `| ${r.year} | ${r.sensitivityMs.solsticeSunset} | ${r.sensitivityMs.conjunctionSunset} | ${r.sensitivityMs.solsticeDarkness} | ${r.sensitivityMs.conjunctionDarkness} |`), '',
    ...Object.entries(closest).flatMap(([key, items]) => [`### Closest ${key}`, '', ...items.map(r => `- ${r.year}: ${r.sensitivityMs[key]}ms (${f(r.sensitivityMs[key] / 60000)}minutes).`), '']),
    '## Existing API limitations retained', '', ...table(rows.filter(r => !r.anchorValid)), '',
    'Sunset resolves the particular 1612 classification toward normal and creates an intercalary classification for2003 relative to darkness. It relocates rather than eliminates delimiter sensitivity: the full cutoff sensitivity table includes events minutes from sunset or darkness. The other nine previous discriminating cases remain intercalary under sunset. All seven specially requested years remain intercalary;1756 moves11->10,1966 moves1->0,and2015 moves0->1,while1623,1737,2033,and2109 retain11. Thus2015 no longer has same-sunset-night ownership, but its intercalary prediction persists. None of these consequences chooses historical correctness or changes formal calendar boundaries.', '',
    ...rows.filter(r => !r.anchorValid).map(r => `- ${r.year}: ${r.anchorIssue}; anchor count ${r.anchorMonthCount ?? 'unavailable'}.`), '',
    `Sunset-unavailable years:${rows.filter(r => r.sunsetStatus !== 'VALID').map(r => r.year).join(', ') || 'none at this location'}. Numerical offset shifts can occur without crossing11/12; the separate complete tables prevent conflating these effects. Any changed classification reflects event ownership under a different delimiter, not a fitted threshold or evidence by itself of historical correctness.`, '',
    '## Reproduction and checks', '',
    '`node scripts/audit-nordberg-sunset-vs-darkness.mjs`. Assertions cover599 event pairs, predecessor<solstice<=selected conjunction, exact reproduction of previous event timestamps and darkness offsets, valid half-open containing intervals, physical successive sunsets, inclusive ownership at sunset, nonnegative integer offsets, all ten offset11 cases, all independently important years, and unchanged source hashes. JSON contains every year and all traversed sunset openings. Previous audits are not overwritten.', ''];
fs.writeFileSync(new URL('../src/docs/Nordberg_Sunset_vs_Darkness_Audit.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ summary, ten: ten.map(r => ({ year: r.year, dark: r.darknessNightOffset, sunset: r.sunsetNightOffset })),
    important: important.map(r => ({ year: r.year, dark: r.darknessNightOffset, sunset: r.sunsetNightOffset })), case1612: r1612,
    closest: Object.fromEntries(Object.entries(closest).map(([key, items]) => [key, items.map(r => ({ year: r.year, ms: r.sensitivityMs[key] }))])) }));
