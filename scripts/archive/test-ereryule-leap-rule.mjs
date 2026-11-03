import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { ereryuleLeapRule, namesForYear, solveEreryuleExperiment } from '../../src/calendar/ereryule-leap-rule-experiment.js';
const data = new URL('../src/docs/data/', import.meta.url);
const broad = JSON.parse(fs.readFileSync(new URL('ereryule-solstice-intercalation-audit.json', data), 'utf8'));
const protectedPaths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv', '../src/docs/data/experimental-lunar-months.json'];
const hashes = () => protectedPaths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const events = Object.fromEntries(broad.years.filter(r => r.followingGermanicYear >= 2003 && r.followingGermanicYear <= 2035)
    .map(r => [r.followingGermanicYear, { k: r.k, night: r.solsticeNightNumber, ...r }]));
assert.equal(Object.keys(events).length, 33);
for (const e of Object.values(events)) {
    const m = C.buildLunarMonth(C.getGermanicNightStart(new Date(e.experimentalMonthStart), broad.location), e.k, broad.location);
    assert.ok([29, 30].includes(m.length));
    assert.equal(m.end.date.toISOString(), e.experimentalMonthEnd);
    assert.equal(m.length, e.experimentalMonthLength);
    const s = C.getWinterSolstice(e.followingGermanicYear - 1).date;
    assert.equal(s.toISOString(), e.winterSolsticeInstant);
    assert.equal(C.getLunarNightNumber(s, m), e.night);
    e.nightStart = m.nightStarts[e.night - 1].date.toISOString();
    e.nextNightStart = (e.night === m.length ? m.end : m.nightStarts[e.night]).date.toISOString();
}
assert.equal(ereryuleLeapRule('Ereryule', 15), false);
assert.equal(ereryuleLeapRule('Ereryule', 16), true);
assert.equal(ereryuleLeapRule('Blotemonth', 30), false);
const solved = solveEreryuleExperiment(events);
// Independent exhaustive check of the branching solver on2029-2035.
// Enumerate every type assignment including the2028 left guard, then validate
// all named event placements only after constructing the entire candidate.
const small = solveEreryuleExperiment(events, { firstYear: 2029 });
const brute = [];
for (let bits = 0; bits < 256; bits++) {
    const types = Object.fromEntries(Array.from({ length: 8 }, (_, i) => [2028 + i, Boolean(bits & (1 << i))]));
    if (types[2034]) continue;
    const starts = { 2034: 421 };
    for (let y = 2033; y >= 2028; y--) starts[y] = starts[y + 1] - namesForYear(types[y]).length;
    starts[2035] = starts[2034] + namesForYear(types[2034]).length;
    const cycles = Object.keys(starts).map(Number).sort().map(y => ({ year: y, startK: starts[y], leap: types[y] }));
    const result = [];
    for (let y = 2029; y <= 2035; y++) {
        const e = events[y];
        const owner = cycles.find(c => e.k >= c.startK && e.k < c.startK + namesForYear(c.leap).length);
        if (!owner) break;
        const name = namesForYear(owner.leap)[e.k - owner.startK];
        if (ereryuleLeapRule(name, e.night) !== types[y]) break;
        result.push({ year: y, startK: starts[y], leap: types[y], endK: starts[y] + namesForYear(types[y]).length,
            placement: { month: name, night: e.night, ownerYear: owner.year } });
    }
    if (result.length === 7) brute.push(JSON.stringify(result));
}
assert.deepEqual([...new Set(small.solutions.map(s => JSON.stringify(s.results)))].sort(), [...new Set(brute)].sort());
for (const solution of solved.solutions) {
    for (const r of solution.results) {
        assert.ok(r.placement);
        assert.equal(r.leap, ereryuleLeapRule(r.placement.month, r.placement.night));
        assert.equal(r.endK - r.startK, r.leap ? 13 : 12);
        const names = namesForYear(r.leap);
        assert.equal(names.includes('Threelitha'), r.leap);
        if (r.leap) assert.equal(names[6], 'Threelitha');
    }
    const calibrationCycle = solution.cycles.find(c => c.year === 2033);
    const names = namesForYear(calibrationCycle.leap);
    assert.equal(names[419 - calibrationCycle.startK], 'Blotemonth');
    assert.equal(names[420 - calibrationCycle.startK], 'Ereryule');
    const r = solution.results.find(v => v.year === 2034);
    assert.equal(r.placement.month, 'Blotemonth'); assert.equal(r.placement.night, 30); assert.equal(r.leap, false);
}
// Two otherwise identical guard cycles may describe the same requested2003-2035 result.
const requestedSequences = [...new Map(solved.solutions.map(s => [JSON.stringify(s.results), s.results])).values()];
const perYear = Object.keys(events).map(Number).map(y => ({ year: y, event: events[y], alternatives:
    [...new Map(requestedSequences.map(seq => { const r = seq.find(v => v.year === y); return [JSON.stringify(r), r]; })).values()] }));
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('ereryule-leap-rule-2003-2035.json', data), JSON.stringify({ calibration: { Blotemonth: 419, Ereryule: 420 },
    scope: 'following years2003-2035; solstice in GregorianY-1; year cycles run Afteryule through Ereryule',
    ...solved, requestedSequenceCount: requestedSequences.length, requestedSequences, perYear }, null, 2) + '\n');
const cls = b => b ? 'INTERCALARY' : 'NORMAL';
function table(seq) {
    return ['| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |', '| ---: | --- | --- | ---: | ---: | ---: | --- |',
        ...seq.map(r => { const e = events[r.year]; return `| ${r.year} | ${e.winterSolsticeInstant} | ${r.placement.month} | ${r.placement.night} | ${e.k} | ${e.experimentalMonthLength} | ${cls(r.leap)} |`; })];
}
const doc = ['# Standalone Ereryule16+ leap experiment:2003-2035', '',
    'Experimental policy only; production and the accepted lunar sequence are unchanged. Following yearY uses December solsticeY-1. The sole named calibration is k419=Blotemonth,k420=Ereryule. Therefore the2034 Afteryule cycle starts k421. The policy uses only named month===Ereryule and numbered night>=16. Prior expectations and comparison algorithms do not prune branches.', '',
    '## Solver and completeness', '',
    `Backward propagation explicitly tries both normal12 and leap13 lengths. For each predecessor cycle it assigns all month names and tests the already assigned following year against that preceding solstice. A memoized DAG retains all consistent branches. Forward propagation likewise tests both types. Complete guard-inclusive solutions:${solved.solutionCount}; distinct requested2003-2035 sequences:${requestedSequences.length}. The2002 guard cycle names the solstice preceding2003; its own leap rule is outside scope. Duplicate guard histories are not arbitrarily selected. The JSON DAG is the exhaustive representation even if more than10000 materialized paths would be needed.`, '',
    'Year ownership means consecutive Afteryule-through-Ereryule named cycles indexed by following Gregorian year, seeded from2034; no production year opening is consulted. A solstice is located in the actual adjacent assigned cycles; it is not automatically forced into the preceding year. Missing containment rejects a candidate with an explicit reason in the DAG. This assumption and rejected alternatives remain reviewable.', '',
    ...requestedSequences.flatMap((seq, index) => [`## Requested sequence ${index + 1}`, '', ...table(seq), '',
        `INTERCALARY YEARS: ${seq.filter(r => r.leap).map(r => r.year).join(', ') || 'none'}.`, '',
        `NORMAL YEARS: ${seq.filter(r => !r.leap).map(r => r.year).join(', ') || 'none'}.`, '',
        'Compact solstice-month sequence:', '', ...seq.map(r => `- ${r.year} -> ${r.placement.month} ${r.placement.night}: ${cls(r.leap)}`), '',
        '### Threshold-adjacent Ereryule14-18', '',
        '| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |', '| ---: | --- | --- | --- | --- | --- |',
        ...seq.filter(r => r.placement.month === 'Ereryule' && r.placement.night >= 14 && r.placement.night <= 18)
            .map(r => { const e = events[r.year]; return `| ${r.year} | ${e.winterSolsticeInstant} | ${e.nightStart} | ${e.nextNightStart} | Ereryule ${e.night} | ${cls(r.leap)} |`; }), '',
        '### Month-boundary cases', '', ...table(seq.filter(r => { const e = events[r.year]; return (r.placement.month === 'Blotemonth' && e.night >= e.experimentalMonthLength - 1)
            || (r.placement.month === 'Ereryule' && (e.night <= 2 || e.night >= e.experimentalMonthLength - 1)); })), '',
        '### Secondary comparison only', '',
        '| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |', '| ---: | --- | --- | --- | --- | --- |',
        ...seq.map(r => { const e = events[r.year]; return `| ${r.year} | ${cls(r.leap)} | ${cls(e.existingAnglePrediction)} | ${cls(e.currentNightOffsetPrediction)} | ${cls(e.elapsed11DayPrediction)} | ${e.anchorMonthCount} |`; }), '']),
    '## Calibration2033-2034', '',
    'The December2033 solstice is recalculated at2033-12-21T13:45:32.404Z in k419 Night30. All retained solutions must label it Blotemonth30 and2034 NORMAL. k420 remains Ereryule, opening2033-12-22T02:13:04.973Z. Astronomical conjunction at2033-12-21T18:46:31.760Z is not a month-opening override. Names are propagated over the accepted sequence, not timestamps moved to fit them.', '',
    '## Ambiguous and impossible points', '',
    ...perYear.filter(r => r.alternatives.length !== 1).map(r => `- ${r.year}: ${r.alternatives.length} requested-range alternatives: ${r.alternatives.map(a => `start k${a.startK}, ${a.placement.month}${a.placement.night}, ${cls(a.leap)}`).join('; ')}.`), '',
    `${requestedSequences.length === 1 ? 'The requested-range sequence is unique; any multiplicity in the full solver is confined to out-of-range guard history.' : requestedSequences.length === 0 ? 'No requested-range solution survives. No year list is fabricated.' : 'Multiple requested-range solutions survive; all materialized requested sequences are shown, with the exhaustive DAG retained in JSON.'}`, '',
    '## Validation', '',
    '`node scripts/test-ereryule-leap-rule.mjs`. Checks rebuild33 containing months using the accepted engine and match exact starts/ends,lengths,and numbered nights; reproduce solstice timestamps; verify29/30lengths; test Ereryule15 normal,Ereryule16 intercalary,outside-Ereryule normal; validate each surviving year type and naming sequence; assert k419/k420 calibration and2034 Blotemonth30 normal; and compare SHA-256 hashes of production astronomy/calendar and both accepted data files. No production module imports the policy experiment. Historical correctness is not asserted.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule_Leap_Rule_2003_2035.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ completeSolutions: solved.solutionCount, requestedSequences: requestedSequences.length,
    nodes: solved.nodes.length, leapLists: requestedSequences.map(seq => seq.filter(r => r.leap).map(r => r.year)),
    alternatives: perYear.filter(r => r.alternatives.length !== 1).map(r => [r.year, r.alternatives.length]) }));
