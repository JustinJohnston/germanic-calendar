// Read-only calendar audit; writes only its report artifacts.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Calendar } from '../../src/calendar/Calendar.js';
import { Astronomy } from '../../src/astronomy/Astronomy.js';

const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const years = [1623, 1643, 1737, 1757, 1776, 1795, 1852, 1871, 1966, 2109, 2129, 2148];
const dataUrl = new URL('../src/docs/data/', import.meta.url);
const lines = fs.readFileSync(new URL('experimental-lunar-months.csv', dataUrl), 'utf8').trim().split(/\r?\n/);
const headers = lines.shift().split(',');
const months = lines.map(line => Object.fromEntries(line.split(',').map((v, i) => [headers[i], v])))
    .filter(row => row.location === 'Project default').map(row => ({ ...row, k: Number(row.k), length: Number(row.length) }));
const byK = new Map(months.map(row => [row.k, row]));
function solstice(year, startK, endK) {
    const event = Calendar.getWinterSolstice(year);
    const sky = Astronomy.observe(event.date, location);
    const containingMonth = months.find(m => new Date(m.start) <= event.date && event.date < new Date(m.end));
    assert.ok(containingMonth);
    return { year, instant: event.date.toISOString(), julianDay: sky.time.julianDay,
        phase: sky.moon.phase, ageDays: sky.moon.age, illumination: sky.moon.illumination,
        movement: sky.moon.movement, moonLongitude: sky.moon.eclipticLongitude,
        sunApparentLongitude: sky.sun.apparentLongitude, cycleAngle: sky.moon.cycleAngle,
        greaterThan225: sky.moon.cycleAngle > 225, lessThan350: sky.moon.cycleAngle < 350,
        containingMonth, ordinal: containingMonth.k >= startK && containingMonth.k < endK ? containingMonth.k - startK + 1 : null };
}
function audit(year) {
    const date = new Date(`${year}-06-15T12:00:00Z`);
    const b = Calendar.getGermanicYearBoundaries(date, location);
    const leap = Calendar.isLeapYear(date, location, b);
    const fullMoons = Calendar.getGermanicYearFullMoons(date, location, b);
    const enclosed = Array.from({ length: b.end.k - b.start.k }, (_, i) => byK.get(b.start.k + i));
    assert.equal(fullMoons.length, enclosed.length);
    enclosed.forEach((m, i) => { assert.ok(m); assert.equal(m.fullMoon, fullMoons[i].date.toISOString());
        if (i) assert.equal(enclosed[i - 1].end, m.start); });
    let mappingError = null;
    try { Calendar.getGermanicYearMonths(date, location, b); } catch (error) { mappingError = error.message; }
    const governing = solstice(b.start.date.getUTCFullYear() - 1, b.start.k, b.end.k);
    assert.equal(leap, governing.greaterThan225 && governing.lessThan350);
    return { year, startAnchor: b.start, endAnchor: b.end, productionStart: b.startSunset,
        productionEnd: b.endSunset, leap, count: enclosed.length, agrees: enclosed.length === (leap ? 13 : 12),
        mappingError, governing, inYearSolstice: solstice(year, b.start.k, b.end.k), months: enclosed };
}
const conflicts = years.map(audit);
conflicts.forEach(r => { assert.equal(r.count, 13); assert.equal(r.leap, false); assert.equal(r.mappingError, 'Germanic month count does not match full moon count.'); });
const comparisons = [...new Set(years.flatMap(y => [y - 1, y + 1]))].map(audit);
comparisons.forEach(r => { assert.ok(r.agrees); assert.equal(r.mappingError, null); });
const n = x => x.toFixed(6);
function state(s) {
    return `${s.instant}; ${s.phase}; age ${n(s.ageDays)} d; illuminated ${n(s.illumination * 100)}%; ${s.movement}; angle ${n(s.cycleAngle)} deg`;
}
function containment(s) {
    const m = s.containingMonth;
    return `k=${m.k}, [${m.start}, ${m.end}), ${s.ordinal === null ? 'outside this anchor year' : `month ${s.ordinal} of this year`}`;
}
const report = ['# Twelve-year intercalation audit', '',
    'Production integration remains paused. This report uses the unchanged public production year APIs and the accepted continuous experimental month CSV at the project default location (34.2257, -117.189; America/Los_Angeles). All instants are UTC. These are internal engine results, not an independent ephemeris validation.', '',
    'An Afteryule anchor below is an identifying Full Moon. Months are selected by k in [start k, end k); their experimental Night 1 openings precede their identifying Full Moons. Production month openings still use the boundary nearest the Full Moon. The experimental openings listed here have not been integrated.', '',
    'The leap predicate uses the winter solstice BEFORE the starting Afteryule, not the December solstice inside the year. Both solstices are shown to remove that ambiguity. Month intervals are half-open. Conflicting months have ordinal numbers, without inventing a thirteenth normal-year name.', '',
    '## Existing calculation and failure mechanism', '',
    '`Astronomy.observe(solstice.date, location)` evaluates positions using Julian centuries from UTC JD. Its cycle angle is `normalizeAngle(moon.eclipticLongitude - sun.apparentLongitude)`. The exact leap test is `(angle > 225) && (angle < 350)`. No illumination, age, phase label, or month count participates in that test. The TT-based horizontal-coordinate angle is a different diagnostic and is not substituted here.', '',
    'Three conflicts fail the lower bound; nine fail the upper bound. All are waning. The coarse eight-bin label "New Moon" covers angles >=337.5 deg as well as <22.5 deg, so its use below does not imply waxing or exact conjunction. Age is elapsed days since the engine\'s previous astronomical New Moon; illumination is the engine\'s illuminated fraction converted to percent.', '',
    'The anchor correction extends a candidate end by one lunation when the predicate says leap and the candidate spans 12. It has no inverse correction for normal with 13. Thus a false predicate selects 12 month names while the corrected anchors enclose 13 identifying Full Moons; the existing month-mapping API throws. This is a year-rule inconsistency, independent of experimental 29/30-night starts.', '',
    '| Year | Start k | End k | Months | Governing angle (deg) | Why normal |', '| --- | ---: | ---: | ---: | ---: | --- |'];
for (const r of conflicts) report.push(`| ${r.year} | ${r.startAnchor.k} | ${r.endAnchor.k} | ${r.count} | ${n(r.governing.cycleAngle)} | ${r.governing.greaterThan225 ? 'angle >=350; upper test false' : 'angle <=225; lower test false'} |`);
for (const r of conflicts) {
    const s = r.governing;
    report.push('', `## ${r.year}`, '', `Afteryule Full Moon anchors: **${r.startAnchor.date.toISOString()}** (k=${r.startAnchor.k}) to **${r.endAnchor.date.toISOString()}** (k=${r.endAnchor.k}, exclusive).`, '',
        `Governing solstice: ${state(s)}. Contains: ${containment(s)}.`, '',
        `Calculation: normalize(${n(s.moonLongitude)} - ${n(s.sunApparentLongitude)}) = ${n(s.cycleAngle)} deg. Lower test: **${s.greaterThan225}**; upper test: **${s.lessThan350}**; leap: **false**, hence normal. Failed-bound distance: ${n(s.greaterThan225 ? s.cycleAngle - 350 : 225 - s.cycleAngle)} deg. Tests use full precision (JSON), without rounding.`, '',
        `December solstice inside the year: ${state(r.inYearSolstice)}. Contains: ${containment(r.inYearSolstice)}. This solstice does not decide this year's leap status.`, '',
        '| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |', '| ---: | ---: | --- | --- | ---: | --- | ---: | --- |');
    r.months.forEach((m, i) => report.push(`| ${i + 1} | ${m.k} | ${m.start} | ${m.end} | ${m.length} | ${m.fullMoon} | ${m.fullMoonNight} | ${m.reason} |`));
}
report.push('', '## Nearby agreeing years', '', 'Both immediate neighboring years of every conflict agree: the anchor span equals the predicate-selected 12 or 13 months, and the production month-mapping API succeeds. This is the comparison criterion; agreement does not constitute independent validation of either rule. Full month lists, both solstice states, and anchor instants for these 24 controls are included in the JSON.', '',
    '| Conflict | Control | Afteryule Full Moon anchors (UTC) | Start/end k | Count | Governing angle (deg) | Phase; age d; illuminated %; state | Predicate |', '| ---: | ---: | --- | --- | ---: | ---: | --- | --- |');
for (const y of years) for (const control of [y - 1, y + 1]) {
    const r = comparisons.find(c => c.year === control), s = r.governing;
    report.push(`| ${y} | ${control} | ${r.startAnchor.date.toISOString()} / ${r.endAnchor.date.toISOString()} | ${r.startAnchor.k} / ${r.endAnchor.k} | ${r.count} | ${n(s.cycleAngle)} | ${s.phase}; ${n(s.ageDays)}; ${n(s.illumination * 100)}; ${s.movement} | ${r.leap ? 'leap (13)' : 'normal (12)'} |`);
}
report.push('', 'Reproduce: `node scripts/audit-year-intercalation.mjs`. Assertions check all 12 conflicts through public APIs, all 24 neighboring controls, exact identifying Full Moon timestamps against the accepted CSV, contiguous month intervals, and predicate reproduction. No production source is changed.', '');
fs.writeFileSync(new URL('year-intercalation-audit.json', dataUrl), JSON.stringify({ location, conflicts, comparisons }, null, 2) + '\n');
fs.writeFileSync(new URL('../src/docs/Year_Intercalation_Audit.md', import.meta.url), report.join('\n'));
console.log(JSON.stringify({ conflicts: conflicts.length, agreeingControls: comparisons.length, lowerBoundFailures: conflicts.filter(r => !r.governing.greaterThan225).length, upperBoundFailures: conflicts.filter(r => !r.governing.lessThan350).length }));
