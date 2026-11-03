import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const data = new URL('../src/docs/data/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, data), 'utf8'));
const broad = read('ereryule-solstice-intercalation-audit.json');
const location = broad.location;
const paths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv', '../src/docs/data/experimental-lunar-months.json'];
const hashes = () => paths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const rows = fs.readFileSync(new URL('experimental-lunar-months.csv', data), 'utf8').trim().split(/\r?\n/).slice(1)
    .map(line => line.split(',')).filter(r => r[0] === 'Project default');
const cache = new Map();
function month(k) {
    if (cache.has(k)) return cache.get(k);
    const r = rows.find(row => Number(row[1]) === k);
    assert.ok(r);
    const m = C.buildLunarMonth(C.getGermanicNightStart(new Date(r[2]), location), k, location);
    assert.equal(m.end.date.toISOString(), r[3]);
    assert.equal(m.length, Number(r[4]));
    assert.ok([29, 30].includes(m.length));
    const lunation = A.calculateLunation(k);
    const result = { k, start: m.start.date.toISOString(), end: m.end.date.toISOString(), length: m.length,
        identifyingFullMoon: lunation.fullMoonDate.toISOString(), fullMoonNight: C.getLunarNightNumber(lunation.fullMoonDate, m),
        conjunctionStartingIdentifyingLunation: lunation.startDate.toISOString(), conjunctionEndingIdentifyingLunation: lunation.endDate.toISOString(),
        decision: m.decision, nights: m.nightStarts.map((b, i) => ({ night: i + 1, opening: b.date.toISOString(), method: b.method })), engine: m };
    cache.set(k, result); return result;
}
function event(date) {
    const r = rows.find(row => new Date(row[2]) <= date && date < new Date(row[3]));
    assert.ok(r);
    const m = month(Number(r[1]));
    return { instant: date.toISOString(), k: m.k, rawExperimentalNight: C.getLunarNightNumber(date, m.engine),
        containingBoundary: C.getGermanicNightStart(date, location).date.toISOString() };
}
const s2033 = C.getWinterSolstice(2033).date;
const sky = A.observe(s2033, location);
const conjunction = A.calculateLunation(sky.currentLunation.k).endDate;
assert.ok(conjunction >= s2033);
const solsticeEvent = event(s2033), conjunctionEvent = event(conjunction);
const containing = month(solsticeEvent.k), following = month(solsticeEvent.k + 1);
assert.equal(containing.end, following.start);
// User supplies the identity; engine supplies k, intervals, and night numbers.
// No production anchor is consulted to choose the calibrated months.
const calibration = { followingYear: 2034, independentlyVerifiedClassification: 'NORMAL', source: 'USER INDEPENDENTLY VERIFIED CALENDAR CASE',
    suppliedConjunction: 'December21,2033 approximately10:48AM; timezone unspecified',
    blotemonthK: containing.k, ereryuleK: following.k, ereryuleOpening: following.start,
    basis: 'user identifies solstice/end-month as Blotemonth and the following renewal as Ereryule; names are a supplied local alignment, not inferred from phase or anchors' };
const coordinate = ev => ev.k === containing.k ? ev.rawExperimentalNight - containing.length - 1
    : ev.k === following.k ? ev.rawExperimentalNight - 1 : null;
const cases = [1612, 1756, 1966, 2003, 2015, 2033, 2034].map(year => {
    const s = C.getWinterSolstice(year - 1).date, ev = event(s);
    const old = broad.years.find(r => r.followingGermanicYear === year);
    assert.equal(ev.rawExperimentalNight, old.solsticeNightNumber);
    const resolved = ev.k === containing.k || ev.k === following.k;
    return { followingYear: year, classification: year === 2034 ? 'NORMAL' : 'INTERCALARY',
        classificationEvidence: year === 2034 ? 'USER INDEPENDENTLY VERIFIED' : year === 2033 ? 'PRIOR PROJECT EXPECTATION (not external historical validation)' : 'USER-SUPPLIED INDEPENDENT EXPECTATION',
        ...ev, namedMonth: resolved ? ev.k === containing.k ? 'Blotemonth' : 'Ereryule' : 'UNRESOLVED',
        namedNight: resolved ? ev.rawExperimentalNight : null, ereryuleRelativeNightCoordinate: resolved ? coordinate(ev) : null,
        namingEvidence: resolved ? calibration.source : 'Earlier Ereryule wording inherited production Afteryule/full-moon adjacency; no independent local identity supplied.' };
});
assert.equal(solsticeEvent.rawExperimentalNight, broad.years.find(r => r.followingGermanicYear === 2034).solsticeNightNumber);
const timeline = Array.from({ length: following.k - event(C.getWinterSolstice(2032).date).k + 2 }, (_, i) => month(event(C.getWinterSolstice(2032).date).k + i));
const signedNights = [...containing.nights.map(n => ({ name: 'Blotemonth', night: n.night, opening: n.opening, coordinate: n.night - containing.length - 1 })),
    ...following.nights.map(n => ({ name: 'Ereryule', night: n.night, opening: n.opening, coordinate: n.night - 1 }))];
const alignmentCounts = { Ereryule: 0, Blotemonth: 0, anotherMonth: 0, unresolved: 0 };
for (const r of broad.years) {
    if (r.k === containing.k) alignmentCounts.Blotemonth++;
    else if (r.k === following.k) alignmentCounts.Ereryule++;
    else alignmentCounts.unresolved++;
}
assert.equal(Object.values(alignmentCounts).reduce((a, b) => a + b, 0), 599);
assert.deepEqual(hashes(), before);
const strip = m => { const { engine, ...rest } = m; assert.ok(engine); return rest; };
const output = { location, calibration, solsticeEvent, conjunctionEvent,
    solsticeToConjunctionMs: conjunction - s2033, solsticeToEreryuleOpeningMs: new Date(following.start) - s2033,
    localEngineConjunction: new Intl.DateTimeFormat('en-US', { timeZone: location.timeZone, dateStyle: 'full', timeStyle: 'long' }).format(conjunction),
    cases, surroundingMonths: [month(containing.k - 1), containing, following].map(strip), timeline: timeline.map(strip), signedNights,
    namedSolsticeCoordinate: coordinate(solsticeEvent), namedConjunctionCoordinate: coordinate(conjunctionEvent), alignmentCounts };
fs.writeFileSync(new URL('blotemonth-ereryule-alignment-audit.json', data), JSON.stringify(output, null, 2) + '\n');
const doc = ['# Blotemonth to Ereryule alignment audit', '',
    'Diagnostic only. Production behavior, accepted lunar sequence, astronomy, night boundaries and previous audit files are unchanged. A raw experimental night number is never used as a month name. The previous anonymous threshold counts remain computational data but are not evidence for or against a named-Ereryule threshold.', '',
    '## December2033 -> following year2034: independent user calibration', '',
    '**2034=NORMAL is independently verified by the user for this diagnostic.** The user independently identifies the renewal near December21,2033 as associated with the beginning of Ereryule, and the preceding/end-month position as Blotemonth. This new supplied identification supersedes the earlier treatment of2034 as merely a prior experiment expectation; it does not change engine timestamps.', '',
    `Exact solstice: ${solsticeEvent.instant}. Exact next conjunction: ${conjunctionEvent.instant}. Engine conjunction at project default timezone: ${output.localEngineConjunction}. The supplied approximate10:48AM has no explicit timezone; if intended as Los Angeles time, the engine gives about10:46:31.760AM PST, roughly1m28s earlier. No timestamp is adjusted to force agreement.`, '',
    `The solstice-containing month is k${containing.k}, [${containing.start}, ${containing.end}), ${containing.length} nights. Its final Night${solsticeEvent.rawExperimentalNight} opens at ${solsticeEvent.containingBoundary}. The solstice therefore remains raw Night${solsticeEvent.rawExperimentalNight}. Under the USER-SUPPLIED LOCAL ALIGNMENT that is **Blotemonth${solsticeEvent.rawExperimentalNight}**, not Ereryule${solsticeEvent.rawExperimentalNight}.`, '',
    `Conjunction falls at k${conjunctionEvent.k} raw Night${conjunctionEvent.rawExperimentalNight}, containing boundary ${conjunctionEvent.containingBoundary}. The established experimental Ereryule opening under this calibration is ${following.start}. The solstice precedes conjunction by ${output.solsticeToConjunctionMs}ms and Ereryule opening by ${output.solsticeToEreryuleOpeningMs}ms. Astronomical renewal and regulated lunar-month opening are distinct instants; the approximate cusp identification does not make them equal.`, '',
    '## Surrounding lunar months', '',
    '| Role | k | Name status | Start UTC | End UTC | Length | Full Moon UTC | Starting conjunction UTC | Ending conjunction UTC |', '| --- | ---: | --- | --- | --- | ---: | --- | --- | --- |',
    ...[month(containing.k - 1), containing, following].map((m, i) => `| ${['preceding', 'solstice-containing', 'following'][i]} | ${m.k} | ${i === 1 ? 'Blotemonth: user calibration' : i === 2 ? 'Ereryule: user calibration' : 'UNRESOLVED'} | ${m.start} | ${m.end} | ${m.length} | ${m.identifyingFullMoon} | ${m.conjunctionStartingIdentifyingLunation} | ${m.conjunctionEndingIdentifyingLunation} |`), '',
    'Both conjunctions for each identifying astronomical lunation are retained to avoid confusing the conjunction at the end of Blotemonth with the conjunction associated with its own identifying Full Moon. Month night boundaries are regulated separately.', '',
    '## Actual signed named-night coordinate', '',
    'Ereryule Night1 has coordinate0; Night2 is+1. Blotemonth final night is-1; penultimate is-2. Coordinates are enumerated actual opening-boundary buckets, not elapsed24-hour days. Event containment remains [opening,next opening).', '',
    `Solstice coordinate=${output.namedSolsticeCoordinate}; conjunction coordinate=${output.namedConjunctionCoordinate}. Neither raw Night30 is relabeled+29 merely because its number is30.`, '',
    '| Named month | Night | Signed coordinate | Opening UTC |', '| --- | ---: | ---: | --- |', ...signedNights.map(n => `| ${n.name} | ${n.night} | ${n.coordinate} | ${n.opening} |`), '',
    '## Consecutive2032/33 and2033/34 comparison', '',
    '| Following year | Classification evidence | Raw k/night | Correct independently aligned name/night | Signed coordinate |', '| ---: | --- | --- | --- | --- |',
    ...cases.map(r => `| ${r.followingYear} | ${r.classification}: ${r.classificationEvidence} | ${r.k}/${r.rawExperimentalNight} | ${r.namedMonth}${r.namedNight === null ? '' : ` ${r.namedNight}`} | ${r.ereryuleRelativeNightCoordinate ?? 'UNRESOLVED'} |`), '',
    'For2033 the December2032 solstice placement is recalculated Night19, but its Ereryule identity is unresolved independently of production anchors. The2033 intercalary classification is retained as a prior project expectation. For2034 the December2033 solstice is now independently aligned Blotemonth30 at coordinate-1 and independently supplied Normal. These are consecutive facts, not permission to infer all intermediate month names.', '',
    '## Full continuous timeline across2033', '',
    '| k | Name evidence | Opening UTC | End UTC | Nights | Identifying Full Moon UTC | Full Moon night |', '| ---: | --- | --- | --- | ---: | --- | ---: |',
    ...timeline.map(m => `| ${m.k} | ${m.k === containing.k ? 'Blotemonth: supplied' : m.k === following.k ? 'Ereryule: supplied' : 'UNRESOLVED'} | ${m.start} | ${m.end} | ${m.length} | ${m.identifyingFullMoon} | ${m.fullMoonNight} |`), '',
    'The timeline preserves all months through the two solstices and into the following renewal. The intercalary year is supplied/previously expected, but the physical sequence itself is not regenerated differently when leap status changes. Intercalation determines naming/alignment, not the existence of these continuous lunar months. Claiming which2033 month was inserted requires a naming/year-ownership policy. We do not propagate the new2034 label backward using the old Afteryule system.', '',
    '## What currently defines the names?', '',
    '- ALREADY IMPLEMENTED: approved1601 seed, continuous29/30night regulation, identifying Full Moon k, numbered-night containment, and the separate Night30 crescent override. These do not assign recurring historical month names.',
    '- PREVIOUS PRODUCTION ASSUMPTION: first New Moon after solstice -> following Full Moon identifies Afteryule; corrected year anchors plus leap status select12/13 names, inserting Threelitha. This remains production behavior and is not used to label this audit.',
    '- INDEPENDENTLY SUPPLIED CALENDAR IDENTIFICATION: the December2033 end-month is Blotemonth and following renewal Ereryule;2034 normal. This resolves that local pair only.',
    '- NEW RULE/EVIDENCE REQUIRED: specify a recurring, independently justified Ereryule lunation identification, a year/naming seed and ownership convention, and how intercalation changes the name progression. A single calibrated pair plus anonymous numbered nights does not uniquely determine599 named seasons. Inferring names from the leap threshold being tested would be circular.', '',
    '##1966 evidentiary review', '',
    'The1966 raw Night28 is reproduced. The earlier audit called it Ereryule by taking the Full Moon immediately before the production Afteryule identifying Full Moon. That was inherited production-anchor adjacency, not independently supplied month identity. Its supplied intercalary expectation remains valid as evidence, but Ereryule28 and signed+27 remain UNRESOLVED under this audit. If independent Ereryule identity is later supplied, comparing it to2034 Blotemonth30/-1 would be meaningful and noncontradictory.', '',
    '## Reassessment of the anonymous threshold dataset', '',
    `Of599 solstice cases: independently aligned Ereryule=${alignmentCounts.Ereryule}; Blotemonth=${alignmentCounts.Blotemonth}; another month=${alignmentCounts.anotherMonth}; unresolved=${alignmentCounts.unresolved}. These count only the new independently supplied local identity; the Ereryule month itself begins after the calibrated solstice and contains no audited winter solstice. The previous neutral reports did not actually assign all599 names, but treating their raw threshold results or2034 as an Ereryule counterexample was unsupported. This report corrects that interpretation while preserving the numerical data.`, '',
    'Only one named solstice calibration is established here, and it is a Normal case at-1. No clean named-Ereryule threshold can be established or refuted from one calibrated pair. The2034 anonymous-Night30 Normal case is specifically NOT a counterexample to a late-Ereryule intercalation rule. Previously supplied intercalary classifications without named-month identity cannot fill that gap. No universal threshold is evaluated or adopted.', '',
    '## Reproduction and validation', '',
    '`node scripts/audit-blotemonth-ereryule-alignment.mjs`. All seven solstices are recalculated; containing months are rebuilt from accepted CSV starts/k and checked for exact end/length matches,29/30length, all prior raw-night placements, interval continuity, and unchanged source/accepted-data hashes. Names and signed coordinates are stored separately from raw nights. Only the user-calibrated pair receives names. All other identities explicitly remain UNRESOLVED. Full numbered nights and astronomical conjunctions for the three surrounding months and entire transition are in JSON. Previous audit files and production behavior are unchanged.', ''];
fs.writeFileSync(new URL('../src/docs/Blotemonth_Ereryule_Alignment_Audit.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ calibration, solsticeEvent, conjunctionEvent, solsticeToConjunctionMs: output.solsticeToConjunctionMs,
    solsticeToOpeningMs: output.solsticeToEreryuleOpeningMs, localConjunction: output.localEngineConjunction, cases, alignmentCounts }));
