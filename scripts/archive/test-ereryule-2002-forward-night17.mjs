import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { propagateEreryule2002Forward } from '../../src/calendar/ereryule-2002-forward-experiment.js';
const data = new URL('../src/docs/data/', import.meta.url);
const previous = JSON.parse(fs.readFileSync(new URL('ereryule-2002-forward-leap-test.json', data), 'utf8'));
assert.ok(previous.calibration.compatible && !previous.stopped);
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv',
    '../src/docs/data/ereryule-2002-forward-leap-test.json', '../src/docs/Ereryule_2002_Forward_Leap_Test.md'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const { events, calibration } = previous;
// Reuse the already verified exact astronomical/month placements. Only the
// named policy threshold changes; names are propagated anew, not relabeled.
assert.deepEqual(propagateEreryule2002Forward(calibration.rawK, events), previous.experiment);
const experiment = propagateEreryule2002Forward(calibration.rawK, events, { firstIntercalaryNight: 17 });
const changed = experiment.results.filter(r => {
    const old = previous.experiment.results.find(v => v.year === r.year);
    return old.leap !== r.leap || old.solsticeMonth !== r.solsticeMonth || old.startK !== r.startK;
}).map(r => ({ year: r.year, previous: previous.experiment.results.find(v => v.year === r.year), current: r, event: events[r.year] }));
const classificationChanges = changed.filter(r => r.previous.leap !== r.current.leap);
const target = experiment.results.find(r => r.year === 2034);
const validation2033 = { predictedMonth: target.solsticeMonth, predictedNight: target.solsticeNight,
    predictedLeap: target.leap, followingMonth: experiment.namedMonths.find(m => m.k === events[2034].k + 1).name,
    matches: target.solsticeMonth === 'Blotemonth' && target.solsticeNight === 30 && !target.leap };
assert.equal(experiment.results.length, 33);
for (const r of experiment.results) assert.equal(r.leap, r.solsticeMonth === 'Ereryule' && r.solsticeNight >= 17);
// Verify both sides of the new threshold through independent tiny forward runs.
for (const night of [16, 17]) {
    const synthetic = Object.fromEntries(Array.from({ length: 33 }, (_, i) => [2003 + i, { k: 36, night: 1 }]));
    synthetic[2003] = { k: 36, night };
    const probe = propagateEreryule2002Forward(36, synthetic, { firstIntercalaryNight: 17 });
    assert.equal(probe.results[0].leap, night === 17);
}
assert.deepEqual(hashes(), before);
const output = { firstIntercalaryNight: 17, calibration, events, experiment, changed, classificationChanges, validation2033 };
fs.writeFileSync(new URL('ereryule-2002-forward-night17.json', data), JSON.stringify(output, null, 2) + '\n');
const cls = b => b ? 'INTERCALARY' : 'NORMAL';
const rows = experiment.results;
const doc = ['# Forward2003-2035 experiment: Ereryule17+ intercalary', '',
    'Only the experimental threshold changes: Ereryule1-16=>NORMAL; Ereryule17 through month end=>INTERCALARY; every other named month=>NORMAL. The same independently supplied December19,2002 opening=Ereryule15 calibration is used. Forward naming is recomputed sequentially with12/13names and the same Threelitha insertion. No backward solver or December2033 seed is used. Production and previous Night16 outputs are unchanged.', '',
    `Calibration:${calibration.boundary}, k${calibration.rawK} Night15. The2002 solstice ${calibration.solstice} remains Ereryule${calibration.calibratedSolsticeNight}. Exact input events and numbered-night placements are reused from the preceding validated run.`, '',
    '| Following year | Preceding winter solstice UTC | Month | Night | Length | Result |', '| ---: | --- | --- | ---: | ---: | --- |',
    ...rows.map(r => `| ${r.year} | ${events[r.year].solstice} | ${r.solsticeMonth} | ${r.solsticeNight} | ${events[r.year].monthLength} | ${cls(r.leap)} |`), '',
    `INTERCALARY YEARS: ${rows.filter(r => r.leap).map(r => r.year).join(', ')}.`, '',
    `NORMAL YEARS: ${rows.filter(r => !r.leap).map(r => r.year).join(', ')}.`, '',
    '## Changes from Night16', '',
    '| Year | Previous position/result | Night17 position/result | Previous/new Afteryule k |', '| ---: | --- | --- | --- |',
    ...changed.map(r => `| ${r.year} | ${r.previous.solsticeMonth}${r.previous.solsticeNight}: ${cls(r.previous.leap)} | ${r.current.solsticeMonth}${r.current.solsticeNight}: ${cls(r.current.leap)} | ${r.previous.startK}/${r.current.startK} |`), '',
    `Classification-change years: ${classificationChanges.map(r => r.year).join(', ') || 'none'}. Sequential effects on month identity/start are retained even where leap status does not change.`, '',
    '## Threshold and boundary cases', '',
    '| Year | Solstice UTC | Opening UTC | Closing UTC | Position | Result |', '| ---: | --- | --- | --- | --- | --- |',
    ...rows.filter(r => r.solsticeMonth === 'Ereryule' && r.solsticeNight >= 14 && r.solsticeNight <= 18
        || r.solsticeMonth === 'Blotemonth' && r.solsticeNight >= 28
        || r.solsticeMonth === 'Ereryule' && r.solsticeNight <= 3).map(r => { const e = events[r.year]; return `| ${r.year} | ${e.solstice} | ${e.nightStart} | ${e.nextNightStart} | ${r.solsticeMonth}${r.solsticeNight} | ${cls(r.leap)} |`; }), '',
    '## Independent December2033 validation target', '',
    `Predicted ${target.solsticeMonth}${target.solsticeNight},2034 ${cls(target.leap)}; following month ${validation2033.followingMonth}. Target Blotemonth30 ->Ereryule1,2034NORMAL matches:${validation2033.matches}. This was checked only after propagation.`, '',
    `Earlier supplied2015INTERCALARY expectation: experiment predicts ${cls(rows.find(r => r.year === 2015).leap)}. It is not imposed as a seed or branch filter.`, '',
    '## Reproduction and checks', '',
    '`node scripts/test-ereryule-2002-forward-night17.mjs`. Assertions verify exact default-Night16 reproduction,33year coverage, every result follows only the named month and new threshold, explicit16-normal/17-intercalary boundary tests, and unchanged production/accepted-data/prior-report hashes. The experiment module defaults to16 for compatibility; only this runner requests17. Lint and diff checks are run separately. No validation target is forced.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule_2002_Forward_Night17_Test.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ leaps: rows.filter(r => r.leap).map(r => r.year), classificationChanges, changedYears: changed.map(r => r.year), validation2033 }));
