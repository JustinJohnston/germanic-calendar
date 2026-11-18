// Read-only with respect to production: all artifacts go to diagnostics/ereryule20.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { Calendar } from '../src/calendar/Calendar.js';
import { Astronomy as A } from '../src/astronomy/Astronomy.js';
import { namesForYear } from '../src/calendar/ereryule-leap-rule-experiment.js';

const directory = 'diagnostics/ereryule20';
fs.mkdirSync(directory, { recursive: true });
const protectedPaths = ['src/calendar', 'src/astronomy', 'src/ui'].flatMap(p =>
    fs.readdirSync(p).filter(n => fs.statSync(`${p}/${n}`).isFile()).map(n => `${p}/${n}`));
const hashes = () => Object.fromEntries(protectedPaths.map(p => [p,
    crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')]));
const before = hashes();
const location = Calendar.establishedLocation;
// Cache only identical calls; no changes to astronomical or observational policy.
const monthCache = new Map();
class C extends Calendar {
    static buildObservedMonth(start, k, loc, options = {}) {
        const key = `${k}:${+start.date}:${options.previousMonth ? +options.previousMonth.end.date : ''}`;
        if (!monthCache.has(key)) monthCache.set(key, super.buildObservedMonth(start, k, loc, options));
        return monthCache.get(key);
    }
}
const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: location.timeZone,
    year: 'numeric', month: '2-digit', day: '2-digit' });
function localDate(date) {
    const p = Object.fromEntries(fmt.formatToParts(date).map(v => [v.type, v.value]));
    return `${p.year.padStart(4, '0')}-${p.month}-${p.day}`;
}
const moon = k => { const instant = A.calculateLunation(k).fullMoonDate;
    return { k, instant: instant.toISOString(), localDate: localDate(instant), utcDate: instant.toISOString().slice(0, 10) }; };
const inWindow = (m, year, field = 'localDate') => m[field] >= `${String(year).padStart(4, '0')}-01-03`
    && m[field] <= `${String(year).padStart(4, '0')}-02-02`;
const leapRule = (name, night) => name === 'Afteryule' || name === 'Ereryule' && night >= 20;
const region = (name, night, strict) => name === 'Ereryule' || name === 'Afteryule' && (!strict || night <= 2);
assert.equal(leapRule('Ereryule', 19), false);
assert.equal(leapRule('Ereryule', 20), true);
assert.equal(leapRule('Afteryule', 3), true);
assert.equal(C.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG, -12);

const events = new Map();
const lunarFailures = [];
const cachedEvents = process.argv.includes('--reuse-lunar') ? new Map(JSON.parse(
    fs.readFileSync(`${directory}/results.json`, 'utf8')).rows.map(r => [r.year, r])) : new Map();
for (let year = 598; year <= 2201; year++) {
    if (cachedEvents.has(year)) {
        const e = cachedEvents.get(year);
        events.set(year, e);
        if (!e.valid) lunarFailures.push(e);
        continue;
    }
    const instant = C.getWinterSolstice(year - 1).date;
    try {
    const opening = C.assignAstronomicalEvent(instant, location).opening;
    const hint = Math.floor(A.getLunationIndex(A.getJulianDay(instant)));
    const matches = [], diagnostics = [];
    for (let k = hint - 1; k <= hint + 1; k++) {
        const r = C.reconstructObservedMonth(k, location);
        diagnostics.push({ k, reason: r.reason, candidates: r.candidates.map(m => ({
            start: m.start.date, end: m.end.date, fullMoonNight: m.fullMoon.nightNumber })) });
        for (const m of r.candidates) if (m.start.date <= opening.date && opening.date < m.end.date)
            matches.push({ k, night: C.getLunarNightNumber(opening.date, m), start: m.start.date,
                end: m.end.date, length: m.length, corrections: m.corrections, reconstructionUnique: r.valid,
                fullMoon: m.fullMoon.date, fullMoonNight: m.fullMoon.nightNumber,
                containingInstantNight: C.getLunarNightNumber(instant, m) });
    }
    const unique = matches.length === 1 && matches[0].reconstructionUnique;
    const e = { year, solsticeYear: year - 1, instant: instant.toISOString(), opening: opening.date,
        deltaTSeconds: A.calculateDeltaT(instant), valid: unique, ...(unique ? matches[0] : {}),
        ...(!unique ? { diagnostics, matches } : {}) };
    events.set(year, e);
    if (!unique) lunarFailures.push(e);
    } catch (error) {
        const e = { year, solsticeYear: year - 1, instant: instant.toISOString(), valid: false,
            deltaTSeconds: A.calculateDeltaT(instant), reason: error.message, k: null, night: null };
        events.set(year, e); lunarFailures.push(e);
    }
    monthCache.clear();
    if (year % 25 === 0) {
        fs.writeFileSync(`${directory}/progress.json`, JSON.stringify({ throughYear: year, failures: lunarFailures.length }));
        console.log(`Independent lunar reconstruction through following year ${year}; failures ${lunarFailures.length}`);
    }
}

function position(event, startK, leap) {
    const offset = event.k - startK;
    // Tail names are identical in both normal and intercalary preceding cycles.
    return offset < 0 ? ['Ereryule', 'Blotemonth', 'Winterfull', 'Holymonth'][-offset - 1] ?? 'OUTSIDE_LOCAL_CYCLES'
        : namesForYear(leap)[offset] ?? 'OUTSIDE_LOCAL_CYCLES';
}
function backward(startK, previous) {
    if (!previous?.valid) return [];
    return [false, true].map(leap => {
        const previousStartK = startK - (leap ? 13 : 12);
        const name = position(previous, previousStartK, leap);
        return { previousStartK, leap, name, night: previous.night,
            ruleConsistent: leapRule(name, previous.night) === leap,
            broadRegion: region(name, previous.night, false), earlyRegion: region(name, previous.night, true) };
    });
}
const rows = [];
for (let year = 599; year <= 2200; year++) {
    const e = events.get(year), previous = events.get(year - 1);
    if (!e.valid) { rows.push({ ...e, status: 'LUNAR_RECONSTRUCTION_FAILURE', selected: null }); continue; }
    const hypotheses = ['Ereryule', 'Afteryule'].map(name => {
        const startK = e.k + (name === 'Ereryule' ? 1 : 0);
        const leap = leapRule(name, e.night), yule = moon(startK);
        const predecessors = backward(startK, previous);
        return { name, night: e.night, startK, leap, yule,
            midsummer: moon(startK + (leap ? 7 : 6)), windowPass: inWindow(yule, year),
            utcWindowPass: inWindow(yule, year, 'utcDate'), predecessors,
            backwardBroad: predecessors.some(p => p.ruleConsistent && p.broadRegion),
            backwardEarly: predecessors.some(p => p.ruleConsistent && p.earlyRegion) };
    });
    const initial = hypotheses.filter(h => h.windowPass);
    const finalists = initial.length === 2 ? initial.filter(h => h.backwardEarly) : initial;
    const broadFinalists = initial.length === 2 ? initial.filter(h => h.backwardBroad) : initial;
    rows.push({ ...e, hypotheses, initiallyAmbiguous: initial.length === 2,
        backwardRequired: initial.length === 2,
        status: finalists.length === 1 ? 'SELECTED' : initial.length === 0 ? 'NEITHER_WINDOW_VALID'
            : finalists.length === 0 ? 'BOTH_REJECTED_BACKWARD' : 'UNRESOLVED',
        selected: finalists.length === 1 ? finalists[0] : null,
        broadSelected: broadFinalists.length === 1 ? broadFinalists[0].name : null,
        windowIndependentCandidates: hypotheses.filter(h => h.backwardBroad).map(h => h.name) });
}

// Locally seeded century runs: never a backward propagation from 2002.
// No Yule-window filter or solstice-region cap is applied after each local seed.
const forwardRuns = [];
for (let first = 600; first <= 2200; first += 100) {
    const last = Math.min(first + 99, 2200);
    const anchor = rows.find(r => r.year >= first && r.year <= last && r.selected);
    if (!anchor) { forwardRuns.push({ first, last, failure: 'NO_LOCAL_SEED' }); continue; }
    const named = new Map([[anchor.k, anchor.selected.name]]);
    let startK = anchor.selected.startK;
    const segmentSeeds = [{ year: anchor.year, startK }];
    const sequence = [];
    for (let year = anchor.year; year <= last; year++) {
        const e = events.get(year);
        if (!e.valid) {
            sequence.push({ year, failure: 'LUNAR_RECONSTRUCTION_FAILURE' });
            named.clear(); startK = null; continue;
        }
        if (startK === null) {
            const seed = rows.find(r => r.year === year)?.selected;
            if (!seed) { sequence.push({ year, failure: 'NO_LOCAL_SEED' }); continue; }
            startK = seed.startK; named.set(e.k, seed.name);
            segmentSeeds.push({ year, startK });
        }
        const name = named.get(e.k) ?? (e.k >= startK && e.k < startK + 6 ? namesForYear(false)[e.k - startK] : null);
        if (!name) { sequence.push({ year, failure: 'UNNAMED_SOLSTICE', k: e.k, startK }); break; }
        const leap = leapRule(name, e.night);
        const yule = moon(startK), local = rows.find(r => r.year === year);
        sequence.push({ year, name, night: e.night, leap, startK, yule,
            midsummer: moon(startK + (leap ? 7 : 6)), windowPass: inWindow(yule, year),
            solsticeRegionViolation: !region(name, e.night, true),
            independentStartK: local?.selected?.startK ?? null,
            disagreesWithIndependent: !!local?.selected && local.selected.startK !== startK });
        namesForYear(leap).forEach((n, i) => named.set(startK + i, n));
        startK += leap ? 13 : 12;
    }
    forwardRuns.push({ first, last, anchorYear: anchor.year, anchor: anchor.selected, segmentSeeds, sequence });
}

const tested = rows.filter(r => r.year >= 600);
const allForward = forwardRuns.flatMap(r => r.sequence ?? []);
const extrema = (list, field) => {
    const sorted = list.filter(r => r[field]).sort((a, b) => a[field].localDate.slice(5).localeCompare(b[field].localDate.slice(5))
        || a[field].instant.localeCompare(b[field].instant));
    return { earliest: sorted[0] ? { year: sorted[0].year, ...sorted[0][field] } : null,
        latest: sorted.at(-1) ? { year: sorted.at(-1).year, ...sorted.at(-1)[field] } : null };
};
function summarize(first, last) {
    const subset = tested.filter(r => r.year >= first && r.year <= last);
    const selected = subset.filter(r => r.selected).map(r => ({ year: r.year, ...r.selected }));
    const forward = allForward.filter(r => r.year >= first && r.year <= last);
    const nights = name => selected.filter(r => r.name === name).map(r => r.night);
    const positions = selected.map(r => ({ name: r.name, night: r.night }))
        .sort((a, b) => (a.name === 'Afteryule' ? 30 : 0) + a.night - ((b.name === 'Afteryule' ? 30 : 0) + b.night));
    const leap = selected.filter(r => r.leap).length;
    return { period: `${first}-${last}`, years: subset.length, selected: selected.length,
        normal: selected.length - leap, intercalary: leap, intercalaryPercent: 100 * leap / selected.length,
        Ereryule: nights('Ereryule').length, Afteryule: nights('Afteryule').length,
        Blotemonth: nights('Blotemonth').length, minimumSolstice: positions[0], maximumSolstice: positions.at(-1),
        maximumAfteryuleNight: nights('Afteryule').length ? Math.max(...nights('Afteryule')) : null,
        yule: extrema(selected, 'yule'), midsummer: extrema(selected, 'midsummer'),
        initiallyAmbiguous: subset.filter(r => r.initiallyAmbiguous).length,
        resolvedBackward: subset.filter(r => r.initiallyAmbiguous && r.selected).length,
        remainingUnresolved: subset.filter(r => !r.selected).length,
        neitherWindowValid: subset.filter(r => r.status === 'NEITHER_WINDOW_VALID').length,
        bothRemainValid: subset.filter(r => r.status === 'UNRESOLVED').length,
        bothRejectedBackward: subset.filter(r => r.status === 'BOTH_REJECTED_BACKWARD').length,
        lunarFailures: subset.filter(r => !r.valid).length,
        selectedYulesOutside: selected.filter(r => !inWindow(r.yule, r.year)).length,
        selectedAfteryuleBeyond2: selected.filter(r => r.name === 'Afteryule' && r.night > 2).length,
        selectedBackwardInconsistent: selected.filter(r => !r.backwardBroad && events.get(r.year - 1)?.valid).length,
        selectedBackwardUnavailable: selected.filter(r => !events.get(r.year - 1)?.valid).length,
        selectedEarlyRegionInconsistent: selected.filter(r => !r.backwardEarly && events.get(r.year - 1)?.valid).length,
        regionCapChangesResult: subset.filter(r => (r.selected?.name ?? null) !== (r.broadSelected ?? null)).length,
        utcVsLocalWindowDifferences: subset.filter(r => r.hypotheses?.some(h => h.windowPass !== h.utcWindowPass)).length,
        forward: { years: forward.length, validYears: forward.filter(r => !r.failure).length,
            normal: forward.filter(r => r.leap === false).length,
            intercalary: forward.filter(r => r.leap).length,
            months: Object.fromEntries(['Ereryule', 'Afteryule', 'Blotemonth'].map(n => [n, forward.filter(r => r.name === n).length])),
            maximumAfteryuleNight: Math.max(0, ...forward.filter(r => r.name === 'Afteryule').map(r => r.night)),
            yule: extrema(forward, 'yule'), midsummer: extrema(forward, 'midsummer'),
            outsideWindow: forward.filter(r => r.windowPass === false).length,
            regionViolations: forward.filter(r => r.solsticeRegionViolation).length,
            independentDisagreements: forward.filter(r => r.disagreesWithIndependent).length,
            failures: forward.filter(r => r.failure).length } };
}
const periods = [[700,799],[1000,1099],[1200,1299],[1500,1599],[1800,1899],[1900,2199],[600,2200]];
const summaries = periods.map(p => summarize(...p));
const centuries = Array.from({ length: 17 }, (_, i) => summarize(600 + i * 100, Math.min(699 + i * 100, 2200)));
const adjacency = [];
for (let i = 1; i < tested.length; i++) {
    const previous = tested[i - 1], current = tested[i];
    if (previous.selected && current.selected) {
        const expected = previous.selected.startK + (previous.selected.leap ? 13 : 12);
        if (expected !== current.selected.startK) adjacency.push({ year: current.year, expectedStartK: expected,
            actualStartK: current.selected.startK, previousYear: previous.year });
    }
}
const forwardOutliers = allForward.filter(r => r.windowPass === false || r.solsticeRegionViolation || r.disagreesWithIndependent || r.failure);
const anomalyYears = new Set([...tested.filter(r => !r.selected || !r.selected.backwardBroad
    || r.selected.name === 'Afteryule' && r.night > 2 || r.selected.name !== r.broadSelected).map(r => r.year),
    ...adjacency.map(r => r.year), ...forwardOutliers.map(r => r.year)]);
const neighborhoods = [...anomalyYears].sort((a,b) => a-b).map(year => ({ year,
    independent: rows.filter(r => Math.abs(r.year - year) <= 2),
    forward: allForward.filter(r => Math.abs(r.year - year) <= 2) }));
assert.deepEqual(hashes(), before);
const report = { methodology: { location, boundary: -12, leapThreshold: 20,
    yearConvention: 'Following Germanic year Y uses December solstice Y-1. Dates are proleptic Gregorian; primary window uses project local civil date, UTC sensitivity also recorded.',
    lunarReconstruction: 'Existing reconstructObservedMonth, default four-lunation lookback; all three nearby k checked. No established month/year tables used to select or name a candidate.',
    ownership: 'Astronomical events use nearest opening, earlier ties, exactly as production; containing-instant night is recorded separately.',
    tieBreaker: 'Enumerate preceding 12- and 13-lunation cycles; enforce proposed leap rule and region. Both Afteryule<=2 and uncapped Afteryule variants retained.',
    falsification: 'Century forward probes start from first locally selected candidate, never from modern epoch. No window or region enforcement after seed. A lunar failure ends a segment; next uniquely selected year starts a new segment, explicitly recorded in segmentSeeds. These are conditional probes, not independent ground truth.',
    uncertainty: 'Project Delta-T model retained; no independent ephemeris or ancient uncertainty model. A date-window rejection alone cannot establish astronomical drift.' },
    summaries, centuries, adjacency, lunarFailures, forwardOutliers, rows: tested, forwardRuns,
    anomalyNeighborhoods: neighborhoods, protectedFileHashesUnchanged: true, hashes: before };
fs.writeFileSync(`${directory}/results.json`, JSON.stringify(report, null, 2) + '\n');
fs.writeFileSync(`${directory}/summary.json`, JSON.stringify({ summaries, centuries, adjacency,
    lunarFailures: lunarFailures.length, forwardOutliers: forwardOutliers.length, anomalyYears: [...anomalyYears] }, null, 2) + '\n');
console.log(JSON.stringify({ summaries, adjacencyCount: adjacency.length, lunarFailures: lunarFailures.length,
    forwardOutliers: forwardOutliers.length, hashesUnchanged: true }, null, 2));
