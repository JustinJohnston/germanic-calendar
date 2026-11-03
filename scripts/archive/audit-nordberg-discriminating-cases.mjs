import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const data = new URL('../src/docs/data/', import.meta.url);
const prior = JSON.parse(fs.readFileSync(new URL('nordberg-night-intercalation-audit.json', data), 'utf8'));
const expected = [1612, 1680, 1699, 1775, 1794, 1851, 1870, 1889, 2033, 2185];
assert.deepEqual(prior.changed.map(r => r.year), expected);
const location = prior.location;
const protectedPaths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/calendar/leap-year-experiment.js'];
const hashes = () => protectedPaths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
function reconstruct(year) {
    const old = prior.years.find(r => r.year === year);
    assert.ok(old);
    const s = C.getWinterSolstice(year - 1).date;
    let k = A.observe(s, location).currentLunation.k;
    while (A.calculateLunation(k).startDate >= s) k--;
    while (A.calculateLunation(k).endDate < s) k++;
    const lunation = A.calculateLunation(k), n = lunation.endDate;
    assert.ok(lunation.startDate < s && n >= s);
    const b0 = C.getGermanicNightStart(s, location), bn = C.getGermanicNightStart(n, location);
    const b1 = C.getAdjacentLunarNightBoundary(b0, location), bn1 = C.getAdjacentLunarNightBoundary(bn, location);
    assert.ok(b0.date <= s && s < b1.date && bn.date <= n && n < bn1.date);
    let cursor = b0, offset = 0;
    while (cursor.date < bn.date) { cursor = C.getAdjacentLunarNightBoundary(cursor, location); offset++; assert.ok(offset <= 31); }
    assert.equal(+cursor.date, +bn.date);
    assert.equal(offset, old.nightOffset);
    assert.ok(Number.isInteger(offset) && offset >= 0);
    const sAfter = +s - +b0.date, nAfter = +n - +bn.date, openings = +bn.date - +b0.date;
    assert.equal(openings + nAfter - sAfter, +n - +s);
    return { ...old, nextSolsticeNightBoundary: b1.date.toISOString(),
        nextConjunctionNightBoundary: bn1.date.toISOString(), elapsedHours: (+n - +s) / 3600000,
        solsticeAfterOpeningMs: sAfter, conjunctionAfterOpeningMs: nAfter,
        conjunctionToContainingOpeningSignedMs: -nAfter, openingIntervalMs: openings,
        solsticeNearestBoundaryMs: Math.min(sAfter, +b1.date - +s),
        conjunctionNearestBoundaryMs: Math.min(nAfter, +bn1.date - +n),
        conjunctionBeforeNextMs: +bn1.date - +n,
        cutoffBoundary: offset === 11 ? bn1.date.toISOString() : null,
        angleFollows: old.existingAnglePrediction === old.samePlus11Prediction ? 'night' : 'elapsed' };
}
const cases = expected.map(reconstruct);
cases.forEach(r => assert.notEqual(r.samePlus11Prediction, r.elapsed11DayPrediction));
const neighbors = expected.map(year => ({ target: year, years: [year - 1, year, year + 1].map(reconstruct) }));
const csv = fs.readFileSync(new URL('experimental-lunar-months.csv', data), 'utf8').trim().split(/\r?\n/).slice(1)
    .map(line => line.split(',')).filter(r => r[0] === 'Project default');
const cache = new Map();
function event(date) {
    const row = csv.find(r => new Date(r[2]) <= date && date < new Date(r[3]));
    assert.ok(row);
    const k = Number(row[1]);
    if (!cache.has(k)) {
        const month = C.buildLunarMonth(C.getGermanicNightStart(new Date(row[2]), location), k, location);
        assert.equal(month.end.date.toISOString(), row[3]);
        assert.equal(month.length, Number(row[4]));
        cache.set(k, month);
    }
    const month = cache.get(k);
    return { instant: date.toISOString(), k, lunarNight: C.getLunarNightNumber(date, month),
        containingBoundary: C.getGermanicNightStart(date, location).date.toISOString(), monthStart: month.start.date, monthEnd: month.end.date };
}
const c2033 = cases.find(r => r.year === 2033);
const after = C.getAfteryuleFullMoon(2032), erer = A.calculateLunation(after.k - 1);
const observations = [];
const conjunction = new Date(c2033.conjunction);
for (let i = 0; i < 7; i++) {
    const visibility = A.yallopVisibility(new Date(+conjunction + i * 86400000), location.latitude, location.longitude);
    const p = visibility.bestTime ? A.calculateHorizontalCoordinates(visibility.bestTime, location.latitude, location.longitude) : null;
    observations.push({ visibility, qualifies: Boolean(visibility.bestTime >= conjunction && C.isEstablishedWaxingCrescent(visibility, p?.cycleAngleDeg)),
        event: visibility.bestTime ? event(visibility.bestTime) : null });
}
const crescent = observations.find(o => o.qualifies);
assert.ok(crescent);
const detail2033 = { solstice: event(new Date(c2033.solstice)), conjunction: event(conjunction),
    ereryuleFullMoon: event(erer.fullMoonDate), afteryuleFullMoon: event(after.date),
    firstQualifyingCrescent: crescent, observations };
const ererMonth = cache.get(after.k - 1), afterMonth = cache.get(after.k);
assert.ok(ererMonth && afterMonth);
assert.equal(+ererMonth.end.date, +afterMonth.start.date);
detail2033.ereryule = ererMonth;
detail2033.afteryule = afterMonth;
detail2033.numberedNights = [ererMonth, afterMonth].flatMap(m => m.nightStarts.map((b, i) => ({ k: m.k, night: i + 1, start: b.date.toISOString() })));
const groupA = cases.filter(r => r.samePlus11Prediction && !r.elapsed11DayPrediction).map(r => r.year);
const groupB = cases.filter(r => !r.samePlus11Prediction && r.elapsed11DayPrediction).map(r => r.year);
const nearestConjunction = [...cases].sort((a, b) => a.conjunctionNearestBoundaryMs - b.conjunctionNearestBoundaryMs)[0];
const nearestSolstice = [...cases].sort((a, b) => a.solsticeNearestBoundaryMs - b.solsticeNearestBoundaryMs)[0];
const evidence = [
    { source: 'src/calendar/leap-year-experiment.js:135', kind: 'prior explicit project experiment expectation',
        finding: 'asserts 2033 yuleMoonStart equals eleventhBoundary and proposedLeapYear is true; asserts 2034 starts at k421 and is normal. Uses boundary nearest conjunction, not the exact conjunction-containing night rule. Execution passed, 2024-2044 comparison reported zero differences. This is prior project evidence, not external historical proof. File is currently untracked and has no git log history.' },
    { source: 'src/docs/data/nordberg-intercalation-audit.json', kind: 'current algorithm output', finding: '2033: angle intercalary, anchor count13, elapsed normal.' },
    { source: 'src/docs/data/nordberg-night-intercalation-audit.json', kind: 'current algorithm output', finding: '2033 offset11: primary night intercalary, inclusive normal.' },
    { source: 'src/docs/data/experimental-lunar-months.csv and experimental-lunar-months.json', kind: 'accepted continuous experimental output', finding: 'Provide geometry and k408 Afteryule identifying Full Moon; do not independently assign leap status.' },
    { source: 'repository search', kind: 'search scope', finding: 'Searched all ten year numbers and 2032 in source/scripts/docs/TESTING, inspected year matches in audit JSON/CSV, searched tests and git logs. No year-specific test fixture or independent expected classification found for the other nine. Astronomy coefficient values -1794 and -1870 are unrelated numeric matches. Handoff Threelitha entries describe generic leap naming, not a 2033 expectation. Git commit-message search for2033 and path history for the untracked experiment returned no entries.' }
];
assert.deepEqual(hashes(), before);
const output = { location, cases, neighbors, groupA, groupB, nearestConjunction, nearestSolstice, detail2033, evidence };
fs.writeFileSync(new URL('nordberg-night-vs-elapsed-discriminating-cases.json', data), JSON.stringify(output, null, 2) + '\n');
const cls = b => b ? 'intercalary' : 'normal';
const f = n => n.toFixed(9);
const hours = ms => f(ms / 3600000);
const report = ['# Nordberg night versus elapsed-time: ten discriminating cases', '',
    'Diagnostic only. Production behavior and previous audits are unchanged. Default location: 34.2257, -117.189; America/Los_Angeles. UTC timestamps retain engine millisecond precision. Night counting uses actual -18-degree / nattmal boundaries. Anchor agreement is not proof of correctness; no threshold has been fitted.', '',
    '## Compact comparison', '',
    '| Year | Offset | Elapsed days | Night rule | Elapsed rule | Anchor months | Angle / predicate | Old rule follows |', '| ---: | ---: | ---: | --- | --- | ---: | --- | --- |',
    ...cases.map(r => `| ${r.year} | ${r.nightOffset} | ${f(r.elapsedDays)} | ${cls(r.samePlus11Prediction)} | ${cls(r.elapsed11DayPrediction)} | ${r.anchorMonthCount} | ${f(r.existingAngle)} / ${cls(r.existingAnglePrediction)} | ${r.angleFollows} |`), '',
    `Group A (night intercalary / elapsed normal): ${groupA.length}: ${groupA.join(', ')}. Group B: ${groupB.length}: ${groupB.join(', ') || 'none'}. All ten have offset11; offsets10 and12 have zero cases in this selected set.`, '',
    '## Geometry and sign convention', '',
    'Let a=S-B0, b=N-Bn, D=Bn-B0. Exactly N-S=D+b-a. The requested conjunction-to-containing-opening signed interval is Bn-N=-b; b is also reported as the positive time since opening. All ten have eleven transitions, but conjunction sits later within its night than solstice does within its own. Consequently each duration exceeds264 hours while N remains before B12. Table and per-case timings expose the small daily boundary drift as well as the within-night positions.', '',
    ...cases.flatMap(r => [`### ${r.year}`, '',
        `Solstice S=${r.solstice}; containing opening B0=${r.solsticeNightStart}; next B1=${r.nextSolsticeNightBoundary}. Conjunction N=${r.conjunction}; containing B11=${r.conjunctionNightStart}; B12=${r.nextConjunctionNightBoundary}.`, '',
        `Elapsed ${r.elapsedMs} ms = ${f(r.elapsedHours)} h = ${f(r.elapsedDays)} d. S-B0=${r.solsticeAfterOpeningMs} ms (${hours(r.solsticeAfterOpeningMs)} h); N-B11=${r.conjunctionAfterOpeningMs} ms (${hours(r.conjunctionAfterOpeningMs)} h); B11-N=${r.conjunctionToContainingOpeningSignedMs} ms. B11-B0=${r.openingIntervalMs} ms (${hours(r.openingIntervalMs)} h). Identity: ${r.openingIntervalMs}+${r.conjunctionAfterOpeningMs}-${r.solsticeAfterOpeningMs}=${r.elapsedMs} ms.`, '',
        `Timeline B0 < S < B1 < ... < B11 < N < B12. Offset${r.nightOffset} => night intercalary; ${f(r.elapsedHours)} >264h => elapsed normal. Conjunction is ${hours(r.conjunctionBeforeNextMs)} h before B12, which would change the primary classification. Its nearest opening distance is ${hours(r.conjunctionNearestBoundaryMs)} h; solstice nearest opening distance is ${hours(r.solsticeNearestBoundaryMs)} h. Old angle ${r.existingAngle} deg => ${cls(r.existingAnglePrediction)}, follows ${r.angleFollows}; anchor span ${r.anchorMonthCount}.`, '']),
    '## Dedicated 2033 reconstruction', '',
    `Solstice ${c2033.solstice}; conjunction ${c2033.conjunction}; offset11. Elapsed ${c2033.elapsedMs} ms (${f(c2033.elapsedHours)} h), exceeding264h by ${c2033.elapsedMs - 950400000} ms. The two openings are ${hours(c2033.openingIntervalMs)} h apart; conjunction is ${hours(c2033.conjunctionAfterOpeningMs)} h into its night, compared with solstice ${hours(c2033.solsticeAfterOpeningMs)} h into its night. This produces the excess without a twelfth night transition.`, '',
    `Ereryule identifying Full Moon: ${detail2033.ereryuleFullMoon.instant}, k${detail2033.ereryuleFullMoon.k}, Night${detail2033.ereryuleFullMoon.lunarNight}. Afteryule identifying Full Moon: ${detail2033.afteryuleFullMoon.instant}, k${detail2033.afteryuleFullMoon.k}, Night${detail2033.afteryuleFullMoon.lunarNight}.`, '',
    `Accepted continuous sequence: Ereryule k${ererMonth.k} starts ${ererMonth.start.date.toISOString()}, length${ererMonth.length}, ends ${ererMonth.end.date.toISOString()}; Afteryule k${afterMonth.k} starts at that same boundary, length${afterMonth.length}, ends ${afterMonth.end.date.toISOString()}. Solstice is Ereryule Night${detail2033.solstice.lunarNight}; conjunction is k${detail2033.conjunction.k} Night${detail2033.conjunction.lunarNight}. Month names here identify the adjacent Full Moons, not a new production naming implementation.`, '',
    `First qualifying crescent (context only): best time ${crescent.visibility.bestTime.toISOString()}, Yallop ${crescent.visibility.category}, q=${crescent.visibility.q}, illumination=${crescent.visibility.illumination}, age=${crescent.visibility.lunarAgeDays} days; k${crescent.event.k} Night${crescent.event.lunarNight}, containing opening ${crescent.event.containingBoundary}. Earlier candidates and reasons are retained in JSON. This visibility never affects the leap test.`, '',
    `2033 classifications: established anchors ${c2033.anchorMonthCount} months; existing angle ${c2033.existingAngle} deg => ${cls(c2033.existingAnglePrediction)}; primary night => ${cls(c2033.samePlus11Prediction)}; elapsed => ${cls(c2033.elapsed11DayPrediction)}.`, '',
    '| Event in time order | UTC | Experimental numbered night |', '| --- | --- | --- |',
    `| Ereryule Full Moon | ${detail2033.ereryuleFullMoon.instant} | Ereryule 14 |`,
    `| Winter solstice | ${detail2033.solstice.instant} | Ereryule 19 |`,
    `| Ereryule ends / Afteryule opens | ${afterMonth.start.date.toISOString()} | Afteryule 1 begins |`,
    `| Conjunction | ${detail2033.conjunction.instant} | Afteryule 1 |`,
    `| First qualifying crescent best time | ${crescent.event.instant} | Afteryule ${crescent.event.lunarNight} |`,
    `| Afteryule Full Moon | ${detail2033.afteryuleFullMoon.instant} | Afteryule 15 |`, '',
    'In this case the regulated experimental Afteryule opening precedes conjunction. This follows the accepted continuous full-moon-regulated month engine; the first qualifying crescent does not establish the regular month opening. The contextual timeline must not be read as a crescent-start calendar.', '',
    '| Month k | Numbered night | Opening UTC |', '| ---: | ---: | --- |', ...detail2033.numberedNights.map(r => `| ${r.k} | ${r.night} | ${r.start} |`), '',
    '## Prior repository evidence', '', ...evidence.map(e => `- ${e.source} — ${e.kind}: ${e.finding}`), '',
    'The supplied independent conclusions1756=intercalary (offset11) and2015=intercalary (offset0) support the broader formulation but cannot independently decide these ten cases. No expected classification is invented for the other discriminating years.', '',
    '## Immediate neighbors', '', '| Target | Year | Offset | Night rule | Elapsed rule |', '| ---: | ---: | ---: | --- | --- |',
    ...neighbors.flatMap(g => g.years.map(r => `| ${g.target} | ${r.year} | ${r.nightOffset} | ${cls(r.samePlus11Prediction)} | ${cls(r.elapsed11DayPrediction)} |`)), '',
    '## Sensitivity and interpretation', '',
    `Closest conjunction to either adjacent night boundary: ${nearestConjunction.year}, ${nearestConjunction.conjunctionNearestBoundaryMs} ms (${hours(nearestConjunction.conjunctionNearestBoundaryMs)} h). Closest solstice: ${nearestSolstice.year}, ${nearestSolstice.solsticeNearestBoundaryMs} ms (${hours(nearestSolstice.solsticeNearestBoundaryMs)} h). These are event-to-boundary distances, not independently established error bounds.`, '',
    `Old predicate follows the night rule in ${cases.filter(r => r.angleFollows === 'night').length} cases, elapsed in ${cases.filter(r => r.angleFollows === 'elapsed').length}, neither in0 (the two candidate predictions are opposite binary values). Exact source events and adjacent-night containment assertions pass for all targets and neighbors; no event-selection inconsistency was detected. The most boundary-sensitive case is identified above rather than silently reclassified.`, '',
    '## Reproduction', '',
    '`node scripts/audit-nordberg-discriminating-cases.mjs`. Assertions cover all ten exact discriminating years, opposite predictions, first conjunction >=solstice with predecessor <solstice, valid containing intervals, enumerated integer offsets, every immediate neighbor, exact timing identity, continuous experimental month end/length matches to the accepted CSV, full2033 reconstruction, and unchanged source hashes. JSON preserves full timestamps, integer milliseconds, all neighbor records, full lunar month diagnostics, and all crescent candidates. No assertion chooses historical correctness.', ''];
fs.writeFileSync(new URL('../src/docs/Nordberg_Night_vs_Elapsed_Discriminating_Cases.md', import.meta.url), report.join('\n'));
console.log(JSON.stringify({ groupA, groupB, nearestConjunction: { year: nearestConjunction.year, ms: nearestConjunction.conjunctionNearestBoundaryMs },
    nearestSolstice: { year: nearestSolstice.year, ms: nearestSolstice.solsticeNearestBoundaryMs }, detail2033: { ...detail2033, ereryule: undefined, afteryule: undefined, observations: undefined, numberedNights: undefined } }));
