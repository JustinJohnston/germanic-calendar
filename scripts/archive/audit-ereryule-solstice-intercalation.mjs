import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const data = new URL('../src/docs/data/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, data), 'utf8'));
const prior = read('nordberg-sunset-vs-darkness-audit.json');
const old1966 = read('1965-solstice-audit.json');
const old2033 = read('nordberg-night-vs-elapsed-discriminating-cases.json');
const location = prior.location;
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv', '../src/docs/data/experimental-lunar-months.json'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const months = fs.readFileSync(new URL('experimental-lunar-months.csv', data), 'utf8').trim().split(/\r?\n/).slice(1).map(line => line.split(','))
    .filter(r => r[0] === 'Project default').map(r => ({ k: Number(r[1]), start: r[2], end: r[3], length: Number(r[4]), fullMoon: r[7], fullMoonNight: Number(r[8]) }));
months.forEach((m, i) => { assert.ok([29, 30].includes(m.length)); if (i) assert.equal(months[i - 1].end, m.start); });
const extensions = [];
while (new Date(months.at(-1).end) <= C.getWinterSolstice(2199).date) {
    const last = months.at(-1);
    const m = C.buildLunarMonth(C.getGermanicNightStart(new Date(last.end), location), last.k + 1, location);
    const row = { k: m.k, start: m.start.date.toISOString(), end: m.end.date.toISOString(), length: m.length,
        fullMoon: A.calculateLunation(m.k).fullMoonDate.toISOString(), fullMoonNight: m.fullMoon.nightNumber };
    extensions.push(row); months.push(row);
}
const expectations = new Map([1612, 1756, 1966, 2003, 2015, 2033].map(y => [y, { intercalary: true,
    basis: y === 2033 ? 'prior project experiment' : 'user-supplied independent expectation' }]));
const rows = [];
for (let solsticeYear = 1601; solsticeYear <= 2199; solsticeYear++) {
    const s = C.getWinterSolstice(solsticeYear).date;
    const row = months.find(m => new Date(m.start) <= s && s < new Date(m.end));
    assert.ok(row);
    const m = C.buildLunarMonth(C.getGermanicNightStart(new Date(row.start), location), row.k, location);
    assert.equal(m.end.date.toISOString(), row.end);
    assert.equal(m.length, row.length);
    const night = C.getLunarNightNumber(s, m);
    assert.ok(night >= 1 && night <= m.length);
    const b = prior.years.find(r => r.year === solsticeYear + 1);
    if (b) assert.equal(b.precedingWinterSolstice, s.toISOString());
    const sky = A.observe(s, location);
    const fullMoon = A.calculateLunation(row.k).fullMoonDate;
    const endingConjunction = A.calculateLunation(row.k).endDate;
    const next = A.calculateLunation(sky.currentLunation.k).endDate;
    const conjunctionBoundary = C.getGermanicNightStart(next, location);
    let cursor = C.getGermanicNightStart(s, location), offset = 0;
    while (cursor.date < conjunctionBoundary.date) { cursor = C.getAdjacentLunarNightBoundary(cursor, location); offset++; assert.ok(offset <= 31); }
    if (b) assert.equal(offset, b.darknessNightOffset);
    const beforeFM = s < fullMoon;
    rows.push({ followingGermanicYear: solsticeYear + 1, solsticeYear, winterSolsticeInstant: s.toISOString(),
        experimentalMonth: 'UNASSIGNED (name not established by experimental engine)', ereryuleStatus: 'UNVERIFIABLE_WITHOUT_NAMING_POLICY',
        k: m.k, experimentalMonthStart: row.start, experimentalMonthEnd: row.end, experimentalMonthLength: m.length,
        solsticeNightNumber: night, fullMoonInstantForThatMonth: fullMoon.toISOString(), fullMoonNightNumber: C.getLunarNightNumber(fullMoon, m),
        conjunctionEndingThatLunation: endingConjunction.toISOString(), nextConjunctionAfterSolstice: next.toISOString(),
        solsticeBeforeOrAtFullMoon: s <= fullMoon, exactMovement: sky.moon.movement, phaseLabel: sky.moon.phase,
        fullMoonRegion: sky.moon.phase === 'Full Moon', cycleAngle: sky.moon.cycleAngle, illumination: sky.moon.illumination,
        monthFullMoonRelation: beforeFM ? 'before identifying Full Moon' : s > fullMoon ? 'after identifying Full Moon' : 'at identifying Full Moon',
        remainingNightsExclusive: m.length - night, nightsIncludingCurrent: m.length - night + 1,
        boundariesToMonthEnd: m.length - night + 1, nextConjunctionNightOffset: offset,
        offsetMinusBoundariesToMonthEnd: offset - (m.length - night + 1),
        existingAnglePrediction: sky.moon.cycleAngle > 225 && sky.moon.cycleAngle < 350,
        currentNightOffsetPrediction: offset <= 11, elapsed11DayPrediction: next - s <= 950400000,
        sunsetNightPrediction: b?.sunsetPrediction ?? null, anchorMonthCount: b?.anchorMonthCount ?? null,
        anchorValid: b?.anchorValid ?? false, comparisonUnavailable: b ? null : 'following year2200 outside previous comparison range',
        independentExpectation: expectations.get(solsticeYear + 1) ?? null });
}
assert.equal(rows.length, 599);
const get = year => { const r = rows.find(r => r.followingGermanicYear === year); assert.ok(r); return r; };
assert.equal(get(1966).solsticeNightNumber, old1966.solstice.lunarNight);
assert.equal(get(2033).solsticeNightNumber, old2033.detail2033.solstice.lunarNight);
function distribution(sample) {
    return Array.from({ length: 30 }, (_, i) => {
        const part = sample.filter(r => r.solsticeNightNumber === i + 1);
        const counts = key => ({ normal: part.filter(r => r[key] === false).length, intercalary: part.filter(r => r[key] === true).length });
        return { night: i + 1, count: part.length, followingYears: part.map(r => r.followingGermanicYear),
            anchor12: part.filter(r => r.anchorMonthCount === 12).length, anchor13: part.filter(r => r.anchorMonthCount === 13).length,
            anchorInvalidOrUnavailable: part.filter(r => !r.anchorValid).length,
            nightRule: counts('currentNightOffsetPrediction'), elapsedRule: counts('elapsed11DayPrediction'), angleRule: counts('existingAnglePrediction'),
            waxing: part.filter(r => r.exactMovement === 'waxing').length, waning: part.filter(r => r.exactMovement === 'waning').length,
            fullMoonRegion: part.filter(r => r.fullMoonRegion).length,
            fullMoonNights: [...new Set(part.map(r => r.fullMoonNightNumber))], offsets: [...new Set(part.map(r => r.nextConjunctionNightOffset))].sort((a, b) => a - b) };
    });
}
function compare(sample, predicate) {
    const targets = { independent: r => r.independentExpectation?.intercalary ?? null,
        angle: r => r.existingAnglePrediction, night: r => r.currentNightOffsetPrediction,
        elapsed: r => r.elapsed11DayPrediction, anchor: r => r.anchorValid ? r.anchorMonthCount === 13 : null };
    return Object.fromEntries(Object.entries(targets).map(([key, target]) => {
        const available = sample.filter(r => target(r) !== null);
        const disagreements = available.filter(r => predicate(r) !== target(r));
        return [key, { total: available.length, agreements: available.length - disagreements.length,
            disagreements: disagreements.length, disagreementYears: disagreements.map(r => r.followingGermanicYear) }];
    }));
}
const thresholds = sample => Array.from({ length: 29 }, (_, i) => ({ N: i + 1, comparison: compare(sample, r => r.solsticeNightNumber > i + 1) }));
const models = sample => ({ fullMoonNight: compare(sample, r => r.solsticeNightNumber > r.fullMoonNightNumber),
    fullMoonNightPlus1: compare(sample, r => r.solsticeNightNumber > r.fullMoonNightNumber + 1),
    fullMoonNightPlus2: compare(sample, r => r.solsticeNightNumber > r.fullMoonNightNumber + 2),
    lunarHalfExactWaning: compare(sample, r => r.exactMovement === 'waning'),
    lunarHalfWaningOutsideFullMoonRegion: compare(sample, r => r.exactMovement === 'waning' && !r.fullMoonRegion),
    numberedSecondHalf: compare(sample, r => r.solsticeNightNumber > r.experimentalMonthLength / 2) });
const dist = distribution(rows), fixed = thresholds(rows), relative = models(rows);
const split = Object.fromEntries([29, 30].map(length => { const sample = rows.filter(r => r.experimentalMonthLength === length); return [length, { count: sample.length, distribution: distribution(sample), thresholds: thresholds(sample), models: models(sample) }]; }));
const important = [1612, 1623, 1680, 1699, 1737, 1756, 1775, 1794, 1851, 1870, 1889, 1966, 2003, 2015, 2033, 2109, 2185].map(get);
const offsetResiduals = rows.reduce((a, r) => { const v = r.offsetMinusBoundariesToMonthEnd; a[v] = (a[v] ?? 0) + 1; return a; }, {});
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('ereryule-solstice-intercalation-audit.json', data), JSON.stringify({ location,
    scope: 'Solstices1601-2199, following Germanic years1602-2200. Experimental month names unresolved; all analyses use actual unnamed solstice-containing months.',
    extensions, distribution: dist, thresholds: fixed, models: relative, byLength: split, important, offsetResiduals,
    nameUnresolvedYears: rows.map(r => r.followingGermanicYear), verifiedNonEreryuleExceptions: null, years: rows }, null, 2) + '\n');
const cls = b => b === null ? 'unavailable' : b ? 'intercalary' : 'normal';
const rowTable = sample => ['| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |', '| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |',
    ...sample.map(r => `| ${r.followingGermanicYear} | ${r.winterSolsticeInstant} | ${r.k} | ${r.solsticeNightNumber} | ${r.experimentalMonthLength} | ${r.fullMoonNightNumber} | ${r.anchorMonthCount ?? 'unavailable'} | ${cls(r.currentNightOffsetPrediction)} | ${cls(r.existingAnglePrediction)} | ${r.independentExpectation ? `intercalary; ${r.independentExpectation.basis}` : 'not supplied'} |`)];
const distTable = d => ['| Night | Count | Following years | Anchor12/13/invalid | Night N/I | Elapsed N/I | Angle N/I | Waxing/waning | Full-region count |', '| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: |',
    ...d.map(r => `| ${r.night} | ${r.count} | ${r.followingYears.join(', ')} | ${r.anchor12}/${r.anchor13}/${r.anchorInvalidOrUnavailable} | ${r.nightRule.normal}/${r.nightRule.intercalary} | ${r.elapsedRule.normal}/${r.elapsedRule.intercalary} | ${r.angleRule.normal}/${r.angleRule.intercalary} | ${r.waxing}/${r.waning} | ${r.fullMoonRegion} |`)];
const thresholdTable = t => ['| N (normal through N) | Independent disagreements /total | Angle | Night | Elapsed | Anchors |', '| ---: | --- | --- | --- | --- | --- |', ...t.map(r => `| ${r.N} | ${Object.values(r.comparison).map(c => `${c.disagreements}/${c.total}`).join(' | ')} |`)];
const modelTable = m => ['| Model | Independent disagreements /total | Angle | Night | Elapsed | Anchors |', '| --- | --- | --- | --- | --- | --- |', ...Object.entries(m).map(([name, comparisons]) => `| ${name} | ${Object.values(comparisons).map(c => `${c.disagreements}/${c.total}`).join(' | ')} |`)];
const clean = Object.fromEntries(['independent', 'angle', 'night', 'elapsed', 'anchor'].map(key => [key, fixed.filter(t => t.comparison[key].disagreements === 0).map(t => t.N)]));
const doc = ['# Solstice position in the experimental lunar month: intercalation audit', '',
    'Production behavior and previous audits are unchanged. This is the requested calendar-native diagnostic, with a material naming limitation: the accepted experimental engine establishes an UNNAMED continuous sequence. It does not assign Ereryule or other month names independently. Therefore it cannot establish that every solstice is in Ereryule, or identify a verified differently named exception. All599 month names are unresolved; none is silently forced to Ereryule. The prior1966/2033 Ereryule labels identified months relative to production Afteryule, which this request explicitly forbids using to reconstruct Ereryule. Their numerical placements remain independently reproducible.', '',
    '## Scope and method', '',
    `This report audits winter solstices1601-2199 (following years1602-2200). This is distinct from the earlier following-year1601-2199 range. The accepted CSV begins January1601, so solstice1600 lacks an established forward-sequence month. For solstice2199 the CSV ends too early; ${extensions.length} month was extended continuously from its last end/k using the accepted forward engine, without reseeding or modifying the saved sequence. Following-year2200 lacks prior comparison data; primary placement remains available.`, '',
    'Actual half-open month/night containment is used. Each containing month is rebuilt by buildLunarMonth at its accepted start/k and checked for exact end and length agreement; getLunarNightNumber assigns the solstice and identifying Full Moon. No nearest-boundary experiment, old anchor selection, phase threshold, or prior leap output selects the month. Comparison columns are attached afterward. Full engine timestamps and month starts/ends are in JSON.', '',
    '## Raw distribution (actual unnamed solstice-containing months)', '', ...distTable(dist), '',
    '## Every case on Nights13-20', '', ...Array.from({ length: 8 }, (_, i) => i + 13).flatMap(n => [`### Night ${n}`, '', ...rowTable(rows.filter(r => r.solsticeNightNumber === n)), '']),
    '## Important years and independent/prior expectations', '', ...rowTable(important), '',
    `Recomputed1966 night=${get(1966).solsticeNightNumber};2033 night=${get(2033).solsticeNightNumber}. Both match the previous engine audit fields, asserted after calculation. Independent/prior classifications are only the six supplied cases; other comparisons remain algorithm outputs.`, '',
    '## Every fixed-night threshold (diagnostic, none selected)', '', ...thresholdTable(fixed), '',
    `Thresholds with zero disagreements by comparison target: ${JSON.stringify(clean)}. Independent expectations contain only intercalary cases, no independently established normal cases for this series. Thus satisfying those positive examples cannot establish a clean separating boundary. The existing project experiment's2034-normal expectation refers to its own recursively assigned Yulemoon scheme, not an independently named experimental Ereryule classification; it is not promoted into independent ground truth here.`, '',
    'The14/15,15/16,16/17,and17/18 candidates are rowsN14,15,16,17 above. Exact disagreement-year lists for every threshold and comparator are in JSON. The raw distribution precedes this enumeration; anchor agreement is diagnostic only and no optimum is selected.', '',
    '## Full-moon-relative and lunar-half formulations', '', ...modelTable(relative), '',
    'FullMoonNight means normal on/before the identifying Full Moon night; +1/+2 move that discrete dividing point. Exact waning uses the unchanged directed astronomical phase angle>=180degrees. The full-moon-region variant additionally treats the engine eight-bin Full Moon region as normal. This region overlaps both waxing and waning states and is not a third disjoint physical state. NumberedSecondHalf uses night>monthLength/2; it differs for29versus30 nights. All these are explicitly defined diagnostics, not established policy.', '',
    '## Separate month-length results', '', ...[29, 30].flatMap(length => [`### ${length}-night containing months (${split[length].count})`, '', ...distTable(split[length].distribution), '', ...thresholdTable(split[length].thresholds), '', ...modelTable(split[length].models), '']),
    '## Waxing/waning versus numbered nights', '',
    'The experimental months begin around astronomical New Moon/crescent and identify a Full Moon near Night14/15/16. The night itself is a discrete bucket: before/after the identifying Full Moon instant can differ within its numbered night. Raw per-night waxing/waning and full-region counts are above; each JSON row records exact phase, angle, illumination, fullMoonNightNumber, and temporal relation to the identifying Full Moon. Neither coarse phase nor night number is assumed authoritative.', '',
    '## Relationship to conjunction-night distance', '',
    `Remaining nights exclusive of current night =length-night. Boundaries from current night opening to month end =length-night+1. For each row we record offset to NEXT conjunction at/after solstice separately from the conjunction ending the containing month's identifying lunation. The latter can already precede a very late-month solstice, so the two conjunctions must not be conflated. Residual histogram (next conjunction night offset minus boundaries to month end): ${JSON.stringify(offsetResiduals)}.`, '',
    '| Solstice night | Observed full-moon nights | Next-conjunction offsets |', '| ---: | --- | --- |', ...dist.map(r => `| ${r.night} | ${r.fullMoonNights.join(', ')} | ${r.offsets.join(', ')} |`), '',
    'Late-month position generally reduces the distance to conjunction, but variable29/30length and conjunction position relative to the regulated opening prevent assuming exact equivalence. For each29/30 subgroup the threshold and full-moon-relative results expose counterexamples rather than repairing them. Full disagreement-year lists support review.', '',
    '## Interpretation and remaining prerequisite', '',
    'A fixed numbered-night comparison is operationally the simplest candidate because it uses the existing night assignment directly. Full-moon-relative formulations accommodate the varying identifying Full Moon night but add another input; exact waxing/waning reintroduces an astronomical phase condition. No formulation is adopted. An independent experimental month-naming/year policy is required before calling any of these an Ereryule rule or verifying Ereryule exceptions. Numerical containment alone does not supply that missing policy, and positive-only independent expectations cannot determine a unique normal/intercalary dividing point.', '',
    '## Reproduction and checks', '',
    '`node scripts/audit-ereryule-solstice-intercalation.mjs`. Assertions verify599 solstice placements, unchanged astronomical timestamps against prior data where available, exact containing-month end/length reproduction,29/30lengths, numbered-night containment from the accepted API, prior1966/2033 placements, conjunction offsets, saved CSV continuity, and unchanged SHA-256 hashes of Calendar.js, Astronomy.js, and both accepted experimental data files. No threshold is asserted. JSON explicitly records all unresolved names and unavailable comparison fields. No production or prior audit file is overwritten.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule_Solstice_Intercalation_Audit.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ extensions, clean, distribution: dist.map(r => [r.night, r.count]), important: important.map(r => [r.followingGermanicYear, r.solsticeNightNumber, r.experimentalMonthLength]),
    split: { 29: split[29].count, 30: split[30].count }, models: relative, offsetResiduals }));
