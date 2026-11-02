import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const data = new URL('../src/docs/data/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, data), 'utf8'));
const broad = read('ereryule-solstice-intercalation-audit.json');
const sunsets = read('nordberg-sunset-vs-darkness-audit.json');
const rows = broad.years;
const protectedPaths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv'];
const hashes = () => protectedPaths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const year = y => { const r = rows.find(r => r.followingGermanicYear === y); assert.ok(r); return r; };
const targets = { conjunction: r => r.currentNightOffsetPrediction, angle: r => r.existingAnglePrediction,
    elapsed: r => r.elapsed11DayPrediction, sunset: r => r.sunsetNightPrediction,
    anchor: r => r.anchorValid ? r.anchorMonthCount === 13 : null,
    supplied: r => r.independentExpectation?.intercalary ?? null };
function compare(sample, prediction) {
    return Object.fromEntries(Object.entries(targets).map(([key, get]) => {
        const available = sample.filter(r => get(r) !== null);
        const disagreements = available.filter(r => prediction(r) !== get(r));
        return [key, { total: available.length, agreements: available.length - disagreements.length,
            disagreements: disagreements.length, agreementPercentage: 100 * (available.length - disagreements.length) / available.length,
            disagreementYears: disagreements.map(r => r.followingGermanicYear) }];
    }));
}
const thresholds = Array.from({ length: 7 }, (_, i) => ({ N: i + 14, comparisons: compare(rows, r => r.solsticeNightNumber > i + 14) }));
thresholds.forEach(t => {
    const old = broad.thresholds.find(r => r.N === t.N);
    for (const [name, oldName] of [['conjunction', 'night'], ['angle', 'angle'], ['elapsed', 'elapsed'], ['anchor', 'anchor'], ['supplied', 'independent']])
        assert.equal(t.comparisons[name].disagreements, old.comparison[oldName].disagreements);
});
const counts = r => r.solsticeNightNumber > 16;
const predictionCounts = { normal: rows.filter(r => !counts(r)).length, intercalary: rows.filter(counts).length };
const disagreements = rows.filter(r => counts(r) !== r.currentNightOffsetPrediction)
    .sort((a, b) => a.solsticeNightNumber - b.solsticeNightNumber || a.followingGermanicYear - b.followingGermanicYear);
const focus = rows.filter(r => r.solsticeNightNumber >= 15 && r.solsticeNightNumber <= 20);
const distribution = sample => Object.fromEntries(Object.entries(targets).map(([name, get]) => [name,
    { normal: sample.filter(r => get(r) === false).length, intercalary: sample.filter(r => get(r) === true).length, unavailable: sample.filter(r => get(r) === null).length }]));
const nights = Array.from({ length: 6 }, (_, i) => {
    const night = i + 15, sample = focus.filter(r => r.solsticeNightNumber === night);
    return { night, count: sample.length, years: sample, distribution: distribution(sample),
        byLength: Object.fromEntries([29, 30].map(length => { const part = sample.filter(r => r.experimentalMonthLength === length); return [length,
            { count: part.length, distribution: distribution(part), fullMoonOffsets: part.reduce((a, r) => { const v = r.solsticeNightNumber - r.fullMoonNightNumber; a[v] = (a[v] ?? 0) + 1; return a; }, {}) }]; })) };
});
const expectedNights = { 1612: 18, 1756: 18, 1966: 28, 2003: 17, 2015: 30, 2033: 19 };
const supplied = Object.entries(expectedNights).map(([y, night]) => { const r = year(Number(y)); assert.equal(r.solsticeNightNumber, night); assert.ok(r.independentExpectation); return r; });
const priorNormals = [
    { year: 2034, source: 'src/calendar/leap-year-experiment.js:141', context: 'assert.equal(year2034.proposedLeapYear, false)',
        status: 'PRIOR PROJECT EXPECTATION; generated experiment, not externally independent validation', row: year(2034) },
    { year: 2026, source: 'src/calendar/Calendar.test.js:383; TESTING.md:43', context: 'normal Germanic year regression explicitly asserts leapYear false; TESTING labels2026 normal',
        status: 'PRIOR REGRESSION EXPECTATION; preserves production convention, not externally independent validation', row: year(2026) }
];
// Existing documented expectations are recorded separately from the six supplied positives.
const normalCounterexamples = priorNormals.filter(r => r.row.solsticeNightNumber >= 17);
const candidates = focus.filter(r => r.solsticeNightNumber >= 16 && r.solsticeNightNumber <= 19)
    .map(r => {
        const b = sunsets.years.find(v => v.year === r.followingGermanicYear);
        return { ...r, solsticeBoundaryDistanceMs: b?.sensitivityMs.solsticeDarkness ?? null,
            reason: r.independentExpectation ? 'existing supplied/prior intercalary expectation' : 'modern date and comparator disagreement; independent classification not established' };
    });
const selected = [2003, 2033, 1965, 1973, 1984, 2022, 2030, 2041].map(y => candidates.find(r => r.followingGermanicYear === y)).filter(Boolean);
// If a named modern candidate is outside16-19, fill with other modern, well-separated cases.
for (const r of candidates.filter(r => r.followingGermanicYear >= 1900 && r.followingGermanicYear <= 2100 && r.solsticeBoundaryDistanceMs > 2 * 3600000)
    .sort((a, b) => a.followingGermanicYear - b.followingGermanicYear)) {
    if (selected.length >= 10) break;
    if (!selected.some(v => v.followingGermanicYear === r.followingGermanicYear)) selected.push(r);
}
const remainingModel = compare(rows, r => r.remainingNightsExclusive <= 13);
const remainingByLength = Object.fromEntries([29, 30].map(length => [length, compare(rows.filter(r => r.experimentalMonthLength === length), r => r.remainingNightsExclusive <= 13)]));
const fmHistogram = focus.filter(r => r.solsticeNightNumber <= 19).reduce((a, r) => { const key = `${r.solsticeNightNumber}:delta${r.solsticeNightNumber - r.fullMoonNightNumber}`; a[key] = (a[key] ?? 0) + 1; return a; }, {});
const aggregate = compare(rows, counts);
assert.equal(disagreements.length, aggregate.conjunction.disagreements);
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('solstice-night-threshold-discrimination.json', data), JSON.stringify({ scope: broad.scope,
    thresholds, predictionCounts, aggregate, disagreements, nights, supplied, priorNormals, normalCounterexamples,
    selectedDiscriminators: selected, remainingModel, remainingByLength, fullMoonOffsetHistogram: fmHistogram,
    focused2003: year(2003), focused1612: year(1612), focused1756: year(1756), focused2033: year(2033) }, null, 2) + '\n');
const cls = b => b === null ? 'unavailable' : b ? 'I' : 'N';
function table(sample) {
    return ['| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |',
        '| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |',
        ...sample.map(r => `| ${r.followingGermanicYear} | ${r.winterSolsticeInstant} | ${r.solsticeNightNumber} | ${r.experimentalMonthLength} | ${r.fullMoonNightNumber} / ${r.solsticeNightNumber - r.fullMoonNightNumber} | ${r.exactMovement} | ${cls(r.existingAnglePrediction)} | ${cls(r.currentNightOffsetPrediction)} | ${cls(r.elapsed11DayPrediction)} | ${cls(r.sunsetNightPrediction)} | ${r.anchorMonthCount ?? 'unavailable'} | ${r.independentExpectation?.basis ?? priorNormals.find(p => p.year === r.followingGermanicYear)?.status ?? 'none independent supplied'} |`)];
}
const doc = ['# Solstice night threshold discrimination', '',
    'Hypothesis only: NORMAL through Night16 / INTERCALARY from17. Production behavior is unchanged. All calculations below reuse the existing tested audit JSON; no599-year astronomical or lunar-sequence run was repeated. SOLSTICE-CONTAINING LUNAR MONTH is neutral and unnamed. I=intercalary; N=normal. Numbered-night ownership remains the accepted half-open containment semantics.', '',
    '## 1. Complete threshold sequence', '', '| Normal through N | Intercalary begins | Conjunction disagreements | Angle | Elapsed | Valid anchors | Supplied expectations contradicted |', '| ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...thresholds.map(t => `| ${t.N} | ${t.N + 1} | ${t.comparisons.conjunction.disagreements} | ${t.comparisons.angle.disagreements} | ${t.comparisons.elapsed.disagreements} | ${t.comparisons.anchor.disagreements} | ${t.comparisons.supplied.disagreements} |`), '',
    '## 2. Proposed16/17 result', '',
    `599 solstices1601-2199 correspond to following years1602-2200. Normal:${predictionCounts.normal}; intercalary:${predictionCounts.intercalary}. Anchor/sunset comparisons retain missing or invalid entries and use their available denominator. Comparators are diagnostic only; no majority vote establishes correctness.`, '',
    '| Comparator | Available | Agreements | Disagreements | Agreement % |', '| --- | ---: | ---: | ---: | ---: |',
    ...Object.entries(aggregate).map(([key, m]) => `| ${key} | ${m.total} | ${m.agreements} | ${m.disagreements} | ${m.agreementPercentage.toFixed(9)} |`), '',
    '## 3. Every conjunction-rule disagreement (night, then year)', '',
    '| Year | Night | Length | Threshold | Conjunction | Offset | Elapsed days to next conjunction | Angle | Elapsed | Sunset | Anchors |', '| ---: | ---: | ---: | --- | --- | ---: | ---: | --- | --- | --- | --- |',
    ...disagreements.map(r => `| ${r.followingGermanicYear} | ${r.solsticeNightNumber} | ${r.experimentalMonthLength} | ${cls(counts(r))} | ${cls(r.currentNightOffsetPrediction)} | ${r.nextConjunctionNightOffset} | ${(new Date(r.nextConjunctionAfterSolstice) - new Date(r.winterSolsticeInstant)) / 86400000} | ${cls(r.existingAnglePrediction)} | ${cls(r.elapsed11DayPrediction)} | ${cls(r.sunsetNightPrediction)} | ${r.anchorMonthCount ?? 'unavailable'} |`), '',
    ...nights.map(n => `Night${n.night}: ${disagreements.filter(r => r.solsticeNightNumber === n.night).length} conjunction disagreements.`), '',
    '## 4-6. Complete Night15-20 records, including separate Night16 and17 tables', '',
    ...nights.flatMap(n => [`### Night ${n.night} (${n.count} cases)`, '', ...table(n.years), '',
        '| Comparator | Normal | Intercalary | Unavailable |', '| --- | ---: | ---: | ---: |',
        ...Object.entries(n.distribution).map(([key, d]) => `| ${key} | ${d.normal} | ${d.intercalary} | ${d.unavailable} |`), '']),
    '## 7. Supplied independent/prior intercalary examples', '', ...table(supplied), '',
    'These six are SUPPLIED INDEPENDENT/PRIOR EXPECTATION: INTERCALARY, not labels inferred from algorithm agreement.2033 specifically is PRIOR PROJECT EXPECTATION, not external historical validation. Within N14-20, N14,15,16 preserve all six. N17 contradicts2003; N18 additionally contradicts1612 and1756; N19/20 additionally contradict2033.1966 and2015 remain intercalary throughout.', '',
    '## 8-9. Normal-side repository evidence', '',
    ...priorNormals.map(p => `- ${p.year}: ${p.source}; ${p.context}. ${p.status}. Solstice Night${p.row.solsticeNightNumber}, month length${p.row.experimentalMonthLength}.`), '',
    `Prior explicitly expected Normal cases at Night17+: ${normalCounterexamples.map(p => `${p.year} (Night${p.row.solsticeNightNumber})`).join(', ') || 'none found'}. These are prior project/regression expectations, not independently sourced historical classifications. The2034 experiment assertion is a concrete prior expectation and is included here rather than silently discarded because its algorithm differs.`, '',
    'Search covered Calendar test suites, leap-year-experiment.js, TESTING.md, handoff documentation and existing audit data. Other false assertions concern mocked boundaries, visibility flags, or production outputs rather than independently supplied calendar classifications. Tests documenting production2026 normal and the explicit2034 experiment expectation are retained separately; no broad set of algorithm-generated normals is manufactured.', '',
    'The current evidence constrains the intercalary side of the threshold but does not yet independently establish the upper limit of the Normal range. If prior regression expectations are treated as binding, any17+ counterexample listed above is a direct policy conflict requiring review; if external historical evidence is required, that evidence remains absent.', '',
    '## 10-11. Focused supplied examples', '', ...table([year(2003), year(1612), year(1756), year(2033)]), '',
    `2003 solstice=${year(2003).winterSolsticeInstant}; next conjunction=${year(2003).nextConjunctionAfterSolstice}; offset=${year(2003).nextConjunctionNightOffset}. Its Night17 means N16=>I and N17=>N. This is why the supplied I expectation constrains N<=16.`, '',
    '| Year | N14 | N15 | N16 | N17 | N18 | N19 | N20 |', '| ---: | --- | --- | --- | --- | --- | --- | --- |',
    ...[1612, 1756, 2033].map(y => `| ${y} | ${thresholds.map(t => cls(year(y).solsticeNightNumber > t.N)).join(' | ')} |`), '',
    '## 12.29-night versus30-night behavior', '',
    '| Night | Length | Cases | Conjunction N/I | Angle N/I | Elapsed N/I | Sunset N/I | Anchor12/13 |', '| ---: | ---: | ---: | --- | --- | --- | --- | --- |',
    ...nights.filter(n => n.night <= 19).flatMap(n => [29, 30].map(length => { const p = n.byLength[length], d = p.distribution;
        return `| ${n.night} | ${length} | ${p.count} | ${d.conjunction.normal}/${d.conjunction.intercalary} | ${d.angle.normal}/${d.angle.intercalary} | ${d.elapsed.normal}/${d.elapsed.intercalary} | ${d.sunset.normal}/${d.sunset.intercalary} | ${d.anchor.normal}/${d.anchor.intercalary} |`; })), '',
    'A fixed numbered-night threshold is identical operationally for both lengths, but comparator transitions can differ because the end of a29-night month is one boundary closer at the same night number. Zero-count cells supply no evidence. The separate counts above preserve that distinction.', '',
    '## 13. Full-moon-relative behavior', '',
    `Histogram night:delta-from-FM-night=${JSON.stringify(fmHistogram)}. Every Night15-19 row above includes its exact discrete difference. Night17+ is not identically at least two nights after the identifying FM night: a Night17 solstice paired with FM Night16 is only one night later, while FM Night14 makes it three. The fullMoonNight+1 formulation is available in the broad audit and is not substituted for the numbered-night hypothesis.`, '',
    '## 14. Remaining-night diagnostic', '',
    'Remaining numbered nights AFTER the solstice-containing night =length-night; the current night is excluded. No fractional duration is implied. All case rows in JSON retain that exact field. The requested example remaining<=13 means Night16+ for29-night months, but Night17+ for30-night months; hence it cannot be identical to a fixed17+ threshold across both lengths.', '',
    `Example remaining<=13 comparisons:${JSON.stringify(remainingModel)}. Separate29/30 comparisons are in JSON. No residual-night rule is selected or optimized.`, '',
    '## 15. Useful discriminator years for manual verification', '', ...table(selected), '',
    ...selected.map(r => `- ${r.followingGermanicYear}: Night${r.solsticeNightNumber}; solstice distance to nearest containing/next darkness opening=${r.solsticeBoundaryDistanceMs}ms; ${r.reason}.`), '',
    'Night16 distinguishes normal-through15 from16; Night17 distinguishes16 from17; Night18 distinguishes17 from18; Night19 distinguishes18 from19. Modern dates and available boundary margins make these useful review candidates, not independently validated examples. Forward sequence construction is deterministic from its accepted seed; historical observational accuracy and backward uniqueness are not thereby established.', '',
    '## 16-17. Assessment and needed evidence', '',
    'The16/17 hypothesis is compatible with all six supplied intercalary examples. Comparator distributions and any prior-normal counterexamples above must be assessed separately; numerical disagreement does not itself establish historical error. No independent normal/intercalary discontinuity at16/17 is established by the current positive-only supplied examples. To distinguish15/16 from16/17, obtain an independently Normal Night16 case; to constrain the other side, independently confirm a Night17 intercalary case such as the supplied2003 expectation and document its basis. Independently Normal17+ evidence would contradict the proposed rule directly. Resolve the status of prior2034 normal before adopting any policy.', '',
    '## 18. Reproduction and checks', '',
    '`node scripts/audit-solstice-night-threshold.mjs`. Assertions reproduce all N14-20 broad comparison counts, six supplied night values, disagreement-list size, and unchanged source/accepted-CSV hashes. Existing audit calculations are reused, not regenerated. JSON contains all Night15-20 cases, every disagreement, threshold comparison lists, length splits, evidence provenance and candidate boundary margins. No production behavior or previous report is changed.', ''];
fs.writeFileSync(new URL('../src/docs/Solstice_Night_Threshold_Discrimination.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ thresholds, predictionCounts, aggregate, priorNormals: priorNormals.map(p => ({ year: p.year, night: p.row.solsticeNightNumber, length: p.row.experimentalMonthLength })),
    nightDistributions: nights.map(n => ({ night: n.night, count: n.count, distribution: n.distribution })), selected: selected.map(r => [r.followingGermanicYear, r.solsticeNightNumber]) }));
