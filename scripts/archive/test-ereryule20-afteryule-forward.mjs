import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { propagateEreryule2002Forward } from '../../src/calendar/ereryule-2002-forward-experiment.js';
const data = new URL('../src/docs/data/', import.meta.url);
const previous = JSON.parse(fs.readFileSync(new URL('ereryule-2002-forward-leap-test.json', data), 'utf8'));
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv',
    '../src/docs/data/ereryule-2002-forward-leap-test.json', '../src/docs/data/ereryule-2002-forward-night17.json'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const verifiedLeapYears = [2004, 2006, 2009, 2012, 2015, 2017, 2020, 2023, 2025, 2028, 2031, 2033, 2036];
const leapRule = (month, night) => month === 'Ereryule' && night >= 20 || month === 'Afteryule';
assert.equal(leapRule('Ereryule', 19), false);
assert.equal(leapRule('Ereryule', 20), true);
assert.equal(leapRule('Afteryule', 1), true);
assert.equal(leapRule('Afteryule', 30), true);
assert.equal(leapRule('Blotemonth', 30), false);
const { calibration, events } = previous;
assert.ok(calibration.compatible);
assert.deepEqual(propagateEreryule2002Forward(calibration.rawK, events), previous.experiment);
const experiment = propagateEreryule2002Forward(calibration.rawK, events, { leapRule });
const rows = experiment.results.map(r => ({ ...r, ...events[r.year], expectedLeap: verifiedLeapYears.includes(r.year),
    matches: r.leap === verifiedLeapYears.includes(r.year) }));
assert.equal(rows.length, 33);
rows.forEach(r => assert.equal(r.leap, leapRule(r.solsticeMonth, r.solsticeNight)));
const mismatches = rows.filter(r => !r.matches);
const predictedLeaps = rows.filter(r => r.leap).map(r => r.year);
const predictedNormals = rows.filter(r => !r.leap).map(r => r.year);
const blotemonthCases = rows.filter(r => r.solsticeMonth === 'Blotemonth');
const summary = { total: rows.length, agreements: rows.length - mismatches.length, mismatches: mismatches.map(r => r.year),
    agreementPercentage: (rows.length - mismatches.length) * 100 / rows.length, predictedLeaps, predictedNormals,
    falsePositives: rows.filter(r => r.leap && !r.expectedLeap).map(r => r.year), falseNegatives: rows.filter(r => !r.leap && r.expectedLeap).map(r => r.year),
    outsideRangeVerified: verifiedLeapYears.filter(y => y > 2035 || y < 2003),
    noBlotemonthSolsticeGoalMet: blotemonthCases.length === 0,
    blotemonthCases: blotemonthCases.map(r => ({ followingYear: r.year, solstice: r.solstice, night: r.solsticeNight })) };
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('ereryule20-afteryule-forward-test.json', data), JSON.stringify({ rule: 'Ereryule night>=20 OR any Afteryule night',
    calibration, verifiedLeapYears, expectationConvention: 'supplied list treated as complete within2003-2035; unlisted years expected normal;2036 outside scope',
    summary, rows, namedMonths: experiment.namedMonths }, null, 2) + '\n');
const cls = b => b ? 'INTERCALARY' : 'NORMAL';
const doc = ['# Forward leap test: Ereryule20+ or any Afteryule', '',
    'Standalone diagnostic; production and previous tests are unchanged. Uses the same independent December19,2002 opening=Ereryule15 seed (k36). Only the policy changes: Ereryule20 through end OR any Afteryule night predicts the following year INTERCALARY; otherwise NORMAL. Names are propagated anew forward, inserting Threelitha after Ererlitha when predicted. No supplied expected result determines the propagation.', '',
    'YearY uses the exact DecemberY-1 solstice. Exact event/month/night inputs are reused from the preceding validated2003-2035 experiment. The supplied leap list is treated as complete within that timeframe; unlisted years are expected normal.2036 is retained as independently verified but outside this run, not silently tested or used as a seed.', '',
    '| Following year | Preceding winter solstice UTC | Named position | Month length | Prediction | Supplied expectation | Match |',
    '| ---: | --- | --- | ---: | --- | --- | --- |',
    ...rows.map(r => `| ${r.year} | ${r.solstice} | ${r.solsticeMonth} ${r.solsticeNight} | ${r.monthLength} | ${cls(r.leap)} | ${cls(r.expectedLeap)} | ${r.matches} |`), '',
    `PREDICTED INTERCALARY: ${predictedLeaps.join(', ')}.`, '', `PREDICTED NORMAL: ${predictedNormals.join(', ')}.`, '',
    `Agreement:${summary.agreements}/${summary.total} (${summary.agreementPercentage.toFixed(6)}%). False positives:${summary.falsePositives.join(', ') || 'none'}. False negatives:${summary.falseNegatives.join(', ') || 'none'}.2036 not tested.`, '',
    '## All mismatches', '', ...mismatches.map(r => `- ${r.year}: ${r.solsticeMonth}${r.solsticeNight}, predicted ${cls(r.leap)}, expected ${cls(r.expectedLeap)}.`), '',
    '## Goal: no winter solstice in Blotemonth', '',
    `Goal met: ${summary.noBlotemonthSolsticeGoalMet}. Blotemonth solstice count: ${blotemonthCases.length}. This is measured after propagation; names are not forced to satisfy the goal.`, '',
    ...blotemonthCases.map(r => `- Following year ${r.year}: solstice ${r.solstice}, Blotemonth ${r.solsticeNight}.`), '',
    '## Threshold and month-boundary examples', '',
    '| Year | Position | Solstice UTC | Opening UTC | Closing UTC | Prediction |', '| ---: | --- | --- | --- | --- | --- |',
    ...rows.filter(r => r.solsticeMonth === 'Ereryule' && r.solsticeNight >= 19 && r.solsticeNight <= 22 || r.solsticeMonth === 'Afteryule')
        .map(r => `| ${r.year} | ${r.solsticeMonth} ${r.solsticeNight} | ${r.solstice} | ${r.nightStart} | ${r.nextNightStart} | ${cls(r.leap)} |`), '',
    '## Reproduction and checks', '',
    '`node scripts/test-ereryule20-afteryule-forward.mjs`. Assertions cover Ereryule19 normal/20 intercalary, Afteryule1 and30 intercalary, Blotemonth30 normal, exact reproduction of the prior default experiment,33year coverage, all results following only the new named policy, and unchanged production/accepted-data/previous-output hashes. Expected classifications are comparison only; no assertion forces agreement.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule20_Afteryule_Forward_Test.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ summary, rows: rows.map(r => ({ year: r.year, position: `${r.solsticeMonth} ${r.solsticeNight}`, leap: r.leap })) }));
