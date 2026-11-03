// Reproduce the opt-in experiment: node scripts/experimental-lunar-months.mjs
// About 600 years at the default location, plus matched 50-year comparisons.
// Every run starts from the SAME approved 1601 Afteryule seed; no reseeding.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Calendar } from '../../src/calendar/Calendar.js';

const directory = fileURLToPath(new URL('../src/docs/data/', import.meta.url));
fs.mkdirSync(directory, { recursive: true });
const jobs = [
    { label: 'Project default', latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles', until: '2200-01-01T00:00:00Z' },
    { label: 'Los Angeles', latitude: 34.0522, longitude: -118.2437, timeZone: 'America/Los_Angeles', until: '1651-01-01T00:00:00Z' },
    { label: 'Uppsala', latitude: 59.8586, longitude: 17.6389, timeZone: 'Europe/Stockholm', until: '1651-01-01T00:00:00Z' },
    { label: 'Tromso', latitude: 69.6492, longitude: 18.9553, timeZone: 'Europe/Oslo', until: '1651-01-01T00:00:00Z' }
];

function percentile(sorted, p) {
    const index = (sorted.length - 1) * p;
    const lo = Math.floor(index), hi = Math.ceil(index);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (index - lo);
}

function summarize(rows) {
    const lengths = { 28: 0, 29: 0, 30: 0, 31: 0, other: 0 };
    const decisions = { FULL_MOON_EARLY: 0, FULL_MOON_LATE: 0, CRESCENT_OVERRIDE: 0 };
    const placement = { night13OrEarlier: 0, night14: 0, night15: 0, night16OrLater: 0, outsideMonth: 0 };
    for (const row of rows) {
        lengths[row.length in lengths ? row.length : 'other']++;
        decisions[row.reason]++;
        if (row.night === null) placement.outsideMonth++;
        else if (row.night < 14) placement.night13OrEarlier++;
        else if (row.night === 14) placement.night14++;
        else if (row.night === 15) placement.night15++;
        else placement.night16OrLater++;
    }
    const offsets = rows.map(r => r.offsetMinutes).sort((a, b) => a - b);
    return { totalMonths: rows.length, firstStart: rows[0]?.start, finalEnd: rows.at(-1)?.end,
        lengths, decisions, overridePercentage: 100 * decisions.CRESCENT_OVERRIDE / rows.length,
        fullMoonNights: placement, offsetsMinutes: { min: offsets[0], max: offsets.at(-1),
            mean: offsets.reduce((a, b) => a + b, 0) / offsets.length,
            median: percentile(offsets, 0.5), p01: percentile(offsets, 0.01),
            p05: percentile(offsets, 0.05), p95: percentile(offsets, 0.95), p99: percentile(offsets, 0.99) },
        earliest: rows.find(r => r.offsetMinutes === offsets[0]),
        latest: rows.find(r => r.offsetMinutes === offsets.at(-1)),
        outliers: rows.filter(r => r.night === null || r.night < 14 || r.night > 15) };
}

const report = { seed: 'Afteryule Full Moon of 1601 assigned to its containing Night 15',
    regulator: 'Night <=14: 29; Night >=15: 30; exact 14/15 separator: 30',
    override: 'A and fraction >=0.02 and directed elongation in (0,180), best time in would-be Night 30',
    samples: [] };
const csv = ['location,k,start,end,length,normalLength,reason,fullMoon,fullMoonNight,offsetMinutes,override'];
for (const job of jobs) {
    const anchor = Calendar.getExperimentalLunarAnchor(job);
    const until = new Date(job.until);
    const rows = [], overrides = [], unavailableVisibility = {};
    let start = anchor.start, k = anchor.k, previousEnd = null, lastProgressYear = 1600;
    let failure = null;
    console.log(`Starting ${job.label}: ${start.date.toISOString()} to ${job.until}`);
    try {
        while (start.date < until) {
            const month = Calendar.buildLunarMonth(start, k, job);
            if (month.end.date > until) break; // only report complete months
            if (previousEnd && +month.start.date !== +previousEnd) throw new Error('DISCONTINUOUS_MONTHS');
            if (month.nightStarts.length !== month.length || ![29, 30].includes(month.length)) {
                throw new Error(`INVALID_LENGTH at k=${k}`);
            }
            // Every stored interval must be ordered, even across method jumps.
            const boundaries = [...month.nightStarts, month.end];
            for (let i = 1; i < boundaries.length; i++) {
                if (boundaries[i].date <= boundaries[i - 1].date) throw new Error('DUPLICATE_OR_REVERSED_NIGHT');
                if (Calendar.getLunarNightNumber(new Date(+boundaries[i].date - 1), month) !== i) {
                    throw new Error('INCORRECT_NUMBERED_NIGHT');
                }
            }
            const row = { k, start: month.start.date.toISOString(), end: month.end.date.toISOString(),
                length: month.length, normalLength: month.decision.normalLength, reason: month.decision.reason,
                fullMoon: month.fullMoon.date.toISOString(), night: month.fullMoon.nightNumber,
                offsetMinutes: month.fullMoon.fullMoonOffsetFrom14To15BoundaryMinutes,
                override: month.crescentOverride.applied };
            rows.push(row);
            csv.push([job.label, k, row.start, row.end, row.length, row.normalLength, row.reason,
                row.fullMoon, row.night, row.offsetMinutes, row.override].join(','));
            if (month.crescentOverride.applied) {
                const o = month.crescentOverride;
                if (o.yallopCategory !== 'A' || o.illumination < 0.02 || !o.waxing
                    || +o.containingNight.date !== +month.end.date) throw new Error('INVALID_OVERRIDE');
                overrides.push({ k, oldMonthStart: row.start, newNight1: row.end,
                    q: o.q, category: o.yallopCategory, illumination: o.illumination, waxing: o.waxing,
                    cycleAngleDeg: o.cycleAngleDeg, bestTime: o.bestTime.toISOString(),
                    nightBoundaryMethod: month.end.method, fullMoon: row.fullMoon,
                    fullMoonNight: row.night, fullMoonOffsetMinutes: row.offsetMinutes,
                    normalLength: month.decision.normalLength, finalLength: month.length });
            }
            for (const observation of month.observations) {
                if (!observation.visibility.valid) {
                    const reason = observation.visibility.reason;
                    unavailableVisibility[reason] = (unavailableVisibility[reason] ?? 0) + 1;
                }
            }
            previousEnd = month.end.date; start = month.end; k++;
            const year = start.date.getUTCFullYear();
            if (year >= lastProgressYear + 25) {
                console.log(`${job.label}: ${year}, ${rows.length} months, ${overrides.length} overrides`);
                lastProgressYear = year;
            }
        }
    } catch (error) {
        failure = { k, start: start.date.toISOString(), message: error.message };
        process.exitCode = 1;
    }
    let backward;
    try {
        const result = Calendar.buildLunarMonthSequence(job, { months: 12, direction: 'backward' });
        backward = { valid: result.valid, reason: result.reason, months: result.months.length,
            firstStart: result.months[0]?.start.date, finalEnd: result.months.at(-1)?.end.date,
            candidates: result.unresolved?.candidates.map(m => ({ k: m.k, start: m.start.date, end: m.end.date, length: m.length })) };
    } catch (error) { backward = { valid: false, reason: error.message }; }
    const matched = rows.filter(row => row.end <= '1651-01-01T00:00:00.000Z');
    report.samples.push({ location: job, anchor, ...summarize(rows),
        comparison1601To1651: summarize(matched), overrides, unavailableVisibility, backward, failure });
    fs.writeFileSync(`${directory}/experimental-lunar-months.json`, JSON.stringify(report, null, 2) + '\n');
    fs.writeFileSync(`${directory}/experimental-lunar-months.csv`, csv.join('\n') + '\n');
    console.log(`Finished ${job.label}: ${rows.length} months, ${overrides.length} overrides, failure=${JSON.stringify(failure)}`);
}
