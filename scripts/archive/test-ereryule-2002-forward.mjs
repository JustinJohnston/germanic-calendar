import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { propagateEreryule2002Forward } from '../../src/calendar/ereryule-2002-forward-experiment.js';
const data = new URL('../src/docs/data/', import.meta.url);
const raw = fs.readFileSync(new URL('experimental-lunar-months.csv', data), 'utf8').trim().split(/\r?\n/).slice(1)
    .map(line => line.split(',')).filter(r => r[0] === 'Project default');
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv', '../src/docs/data/experimental-lunar-months.json'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
// Find actual openings on the requested UTC date, without using civil-date
// ownership to label the night. Calendar's selectors use local solar cycles.
const candidates = [-1, 0, 1].map(i => C.getNightBoundary(new Date(Date.UTC(2002, 11, 19 + i, 12)), location))
    .filter(b => b.valid && b.date.toISOString().startsWith('2002-12-19'));
assert.equal(candidates.length, 1);
const night15 = candidates[0];
let seedStart = night15;
for (let i = 0; i < 14; i++) seedStart = C.getAdjacentLunarNightBoundary(seedStart, location, -1);
const bounds = [seedStart];
for (let i = 0; i < 30; i++) bounds.push(C.getAdjacentLunarNightBoundary(bounds.at(-1), location));
assert.equal(+bounds[14].date, +night15.date);
bounds.forEach((b, i) => { if (i) assert.ok(b.date > bounds[i - 1].date); });
const surrounding = Array.from({ length: 9 }, (_, i) => ({ night: i + 12, start: bounds[i + 11].date.toISOString(), end: bounds[i + 12].date.toISOString() }));
const row = raw.find(r => new Date(r[2]) <= night15.date && night15.date < new Date(r[3]));
assert.ok(row);
const m = C.buildLunarMonth(C.getGermanicNightStart(new Date(row[2]), location), Number(row[1]), location);
const rawNight = C.getLunarNightNumber(night15.date, m);
const solstice = C.getWinterSolstice(2002).date;
const calibratedNight = bounds.findIndex((b, i) => i < 30 && b.date <= solstice && solstice < bounds[i + 1].date) + 1;
const compatible = +seedStart.date === +m.start.date && rawNight === 15;
const calibration = { interpretation: 'opening boundary occurs on UTC December19,2002', suppliedName: 'Ereryule', suppliedNight: 15,
    boundary: night15.date.toISOString(), calibratedNight1: seedStart.date.toISOString(), rawK: m.k, rawNight,
    rawMonthStart: m.start.date.toISOString(), rawMonthEnd: m.end.date.toISOString(), rawLength: m.length,
    rawNight15Boundary: m.nightStarts[14].date.toISOString(), numberedDifference: 15 - rawNight,
    compatible, solstice: solstice.toISOString(), calibratedSolsticeNight: calibratedNight, surrounding };
console.log(JSON.stringify({ calibration }));
let experiment = null, validation2033 = null, events = {};
if (compatible) {
    for (let year = 2003; year <= 2035; year++) {
        const s = C.getWinterSolstice(year - 1).date;
        const r = raw.find(v => new Date(v[2]) <= s && s < new Date(v[3]));
        assert.ok(r);
        const month = C.buildLunarMonth(C.getGermanicNightStart(new Date(r[2]), location), Number(r[1]), location);
        assert.ok([29, 30].includes(month.length));
        assert.equal(month.length, Number(r[4]));
        assert.equal(month.end.date.toISOString(), r[3]);
        const night = C.getLunarNightNumber(s, month);
        events[year] = { k: month.k, night, solstice: s.toISOString(), monthLength: month.length,
            nightStart: month.nightStarts[night - 1].date.toISOString(), nextNightStart: (night === month.length ? month.end : month.nightStarts[night]).date.toISOString() };
    }
    experiment = propagateEreryule2002Forward(m.k, events);
    const r = experiment.results.find(v => v.year === 2034);
    validation2033 = { predictedMonth: r.solsticeMonth, predictedNight: r.solsticeNight, predictedLeap: r.leap,
        expectedMonth: 'Blotemonth', expectedNight: 30, expectedLeap: false,
        followingMonth: experiment.namedMonths.find(v => v.k === events[2034].k + 1)?.name ?? null,
        matches: r.solsticeMonth === 'Blotemonth' && r.solsticeNight === 30 && !r.leap,
        numberedNightDifference: r.solsticeNight - 30,
        namedMonthDifferenceAtTarget: r.solsticeMonth === 'Blotemonth' ? 0 : null };
    assert.equal(experiment.results.length, 33);
    assert.equal(experiment.results[0].solsticeNight, calibratedNight);
    assert.equal(experiment.results.find(r => r.year === 2011).leap, false);
    assert.equal(experiment.results.find(r => r.year === 2030).leap, true);
}
assert.deepEqual(hashes(), before);
const output = { location, calibration, stopped: !compatible,
    stopReason: compatible ? null : 'Independent Night15 requires a different Night1 boundary; relabeling alone cannot preserve accepted month structure.',
    experiment, events, validation2033,
    secondarySuppliedExpectationCheck: experiment?.results.filter(r => [2003, 2015, 2033, 2034].includes(r.year))
        .map(r => ({ year: r.year, predictedLeap: r.leap, suppliedExpectedLeap: r.year !== 2034,
            agrees: r.leap === (r.year !== 2034), evidence: r.year === 2033 ? 'prior project expectation' : 'user-supplied independent classification' })) ?? [] };
fs.writeFileSync(new URL('ereryule-2002-forward-leap-test.json', data), JSON.stringify(output, null, 2) + '\n');
const cls = b => b ? 'INTERCALARY' : 'NORMAL';
const results = experiment?.results ?? [];
const doc = ['# December2002 calibration: forward-only leap experiment', '',
    'Production, accepted boundaries, lunar regulator, Yallop and previous experiments are unchanged. The only seed is the user-supplied Ereryule15 opening during UTC December19,2002. December2033 is a later validation target only. No backward year/name branching is used; stepping14 actual boundaries back merely locates the Night1 implied by the supplied Night15.', '',
    `Exact Ereryule15 opening:${calibration.boundary}. Raw accepted k=${m.k}, Night${rawNight}; supplied Night15. Numbered difference:${calibration.numberedDifference}. Raw month [${calibration.rawMonthStart},${calibration.rawMonthEnd}), length${m.length}; raw Night15 opening:${calibration.rawNight15Boundary}; implied calibrated Night1:${calibration.calibratedNight1}. Compatible without boundary changes:${compatible}.`, '',
    '| Calibrated Ereryule night | Opening UTC | Closing UTC |', '| ---: | --- | --- |', ...surrounding.map(n => `| ${n.night} | ${n.start} | ${n.end} |`), '',
    `Exact2002 solstice:${calibration.solstice}, contained in calibrated Ereryule${calibratedNight}. December2002 determines following year2003.`, '',
    ...(!compatible ? ['## STOP: calibration conflicts with accepted month boundaries', '', output.stopReason,
        'No2003-2035 propagation, leap-year list, or2033 drift result is generated. A nonzero night-number offset within an existing month cannot be maintained while keeping Night1 at that month\'s accepted opening. The independent datum is preserved separately; neither it nor raw data is altered.'] : [
        '## Forward results', '', '| Following year | Winter solstice UTC | Month | Night | Length | Result |', '| ---: | --- | --- | ---: | ---: | --- |',
        ...results.map(r => `| ${r.year} | ${events[r.year].solstice} | ${r.solsticeMonth} | ${r.solsticeNight} | ${events[r.year].monthLength} | ${cls(r.leap)} |`), '',
        '## Compact verification list', '', ...results.map(r => `- ${r.year} — ${r.solsticeMonth} ${r.solsticeNight} — ${cls(r.leap)}`), '',
        `PREDICTED INTERCALARY YEARS:${results.filter(r => r.leap).map(r => r.year).join(', ')}`, '',
        `PREDICTED NORMAL YEARS:${results.filter(r => !r.leap).map(r => r.year).join(', ')}`, '',
        '## Threshold-adjacent and month-boundary cases', '',
        '| Year | Solstice UTC | Night opening | Night closing | Position | Result |', '| ---: | --- | --- | --- | --- | --- |',
        ...results.filter(r => (r.solsticeMonth === 'Ereryule' && (r.solsticeNight <= 3 || (r.solsticeNight >= 14 && r.solsticeNight <= 18)))
            || (r.solsticeMonth === 'Blotemonth' && r.solsticeNight >= 28)).map(r => { const e = events[r.year]; return `| ${r.year} | ${e.solstice} | ${e.nightStart} | ${e.nextNightStart} | ${r.solsticeMonth} ${r.solsticeNight} | ${cls(r.leap)} |`; }), '',
        '## December2033 independent validation', '', JSON.stringify(validation2033, null, 2), '',
        'This target was checked after forward generation and never supplied to propagation. Night-number differences are reported without modifying accepted data. Named cycles advance through the specified12/13names; Threelitha is inserted only at the requested position. If the solstice falls just after a new Afteryule opening, the first six names can be resolved without knowing the insertion decision. Missing established name ownership throws rather than inventing a branch.'
        , '', '## Earlier supplied classifications: secondary check only', '',
        ...output.secondarySuppliedExpectationCheck.map(r => `- ${r.year}: experiment ${cls(r.predictedLeap)}; supplied ${cls(r.suppliedExpectedLeap)} (${r.evidence}); agrees:${r.agrees}.`), '',
        'The first disagreement with the previously supplied classifications inside this run is2015: the forward rule assigns the December2014 solstice Blotemonth30 and predicts NORMAL, whereas the user previously supplied2015 INTERCALARY. This is reported without pruning or reseeding. The later2033-month alignment target still matches exactly; endpoint synchronization does not establish that every intervening year classification is correct.'
    ]), '',
    '## Checks', '',
    '`node scripts/test-ereryule-2002-forward.mjs`. Assertions check the unique actual opening on UTC December19, continuous actual surrounding boundaries, raw-versus-calibrated synchronization, unchanged production/accepted-data hashes, exact engine solstice and numbered-night assignment. Full forward calculations run only if the initial month-boundary compatibility gate passes. No assertion requires2033 validation to match. No broad audit is regenerated.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule_2002_Forward_Leap_Test.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ stopped: !compatible, leaps: results.filter(r => r.leap).map(r => r.year), validation2033 }));
