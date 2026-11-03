import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
import { propagateEreryule2002Forward } from '../../src/calendar/ereryule-2002-forward-experiment.js';
const data = new URL('../src/docs/data/', import.meta.url);
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const protectedPaths = ['../src/calendar/Calendar.js', '../src/astronomy/Astronomy.js', '../src/docs/data/experimental-lunar-months.csv'];
const hashes = () => protectedPaths.map(p => crypto.createHash('sha256').update(fs.readFileSync(new URL(p, import.meta.url))).digest('hex'));
const before = hashes();
const priorResultPath = new URL('ereryule19-1900-2199.json', data);
const priorResult = fs.existsSync(priorResultPath) ? JSON.parse(fs.readFileSync(priorResultPath, 'utf8')) : null;
const raw = fs.readFileSync(new URL('experimental-lunar-months.csv', data), 'utf8').trim().split(/\r?\n/).slice(1)
    .map(line => line.split(',')).filter(r => r[0] === 'Project default');
// Retain the previous experiment's explicit UTC-opening date convention.
const candidates = [-1, 0, 1].map(i => C.getNightBoundary(new Date(Date.UTC(1899, 11, 17 + i, 12)), location))
    .filter(b => b.valid && b.date.toISOString().startsWith('1899-12-17'));
assert.equal(candidates.length, 1);
const boundary = candidates[0];
const rawRow = raw.find(r => new Date(r[2]) <= boundary.date && boundary.date < new Date(r[3]));
assert.ok(rawRow);
const seed = C.buildLunarMonth(C.getGermanicNightStart(new Date(rawRow[2]), location), Number(rawRow[1]), location);
const rawNight = C.getLunarNightNumber(boundary.date, seed);
let impliedStart = boundary;
for (let i = 0; i < 14; i++) impliedStart = C.getAdjacentLunarNightBoundary(impliedStart, location, -1);
const calibration = { utcOpeningDate: '1899-12-17', boundary: boundary.date.toISOString(),
    localOpening: new Intl.DateTimeFormat('en-US', { timeZone: location.timeZone, dateStyle: 'full', timeStyle: 'long' }).format(boundary.date),
    suppliedMonth: 'Ereryule', suppliedNight: 15, rawK: seed.k, rawNight, difference: 15 - rawNight,
    rawStart: seed.start.date.toISOString(), rawEnd: seed.end.date.toISOString(), length: seed.length,
    impliedStart: impliedStart.date.toISOString(), compatible: +impliedStart.date === +seed.start.date && rawNight === 15 };
console.log(JSON.stringify({ calibration }));
if (!calibration.compatible) {
    fs.writeFileSync(new URL('ereryule19-1900-2199.json', data), JSON.stringify({ calibration, stopped: true,
        reason: 'Night15 calibration requires changing accepted month boundaries; forward propagation not run.' }, null, 2));
    fs.writeFileSync(new URL('../src/docs/Ereryule19_1900_2199.md', import.meta.url), '# Calibration conflict\n\n' + JSON.stringify(calibration, null, 2) + '\n\nStopped before forward propagation: supplied Night15 conflicts with accepted month opening.\n');
    assert.deepEqual(hashes(), before);
    process.exit(0);
}
const events = {};
for (let year = 1900; year <= 2199; year++) {
    const solstice = C.getWinterSolstice(year - 1).date;
    const row = raw.find(r => new Date(r[2]) <= solstice && solstice < new Date(r[3]));
    assert.ok(row);
    const month = C.buildLunarMonth(C.getGermanicNightStart(new Date(row[2]), location), Number(row[1]), location);
    assert.equal(month.end.date.toISOString(), row[3]); assert.equal(month.length, Number(row[4]));
    assert.ok([29, 30].includes(month.length));
    const night = C.getLunarNightNumber(solstice, month);
    const lun = A.calculateLunation(month.k);
    events[year] = { k: month.k, night, solstice: solstice.toISOString(), monthLength: month.length,
        monthStart: month.start.date.toISOString(), monthEnd: month.end.date.toISOString(),
        nightStart: month.nightStarts[night - 1].date.toISOString(), nextNightStart: (night === month.length ? month.end : month.nightStarts[night]).date.toISOString(),
        conjunction: lun.startDate.toISOString(), nextConjunction: lun.endDate.toISOString(),
        synodicDays: (lun.endDate - lun.startDate) / 86400000 };
}
const experiment = propagateEreryule2002Forward(seed.k, events, { firstYear: 1900, finalYear: 2199, firstIntercalaryNight: 19 });
const rows = experiment.results.map(r => ({ ...r, ...events[r.year] }));
const namedByK = new Map(experiment.namedMonths.map(m => [m.k, m]));
const localDateTime = date => new Intl.DateTimeFormat('en-CA', {
    timeZone: location.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3,
    hourCycle: 'h23', timeZoneName: 'longOffset'
}).format(date);
function festival(year, monthName) {
    const named = experiment.namedMonths.filter(m => m.ownerYear === year && m.name === monthName);
    assert.equal(named.length, 1);
    const k = named[0].k;
    const source = raw.find(m => Number(m[1]) === k);
    assert.ok(source);
    const month = C.buildLunarMonth(C.getGermanicNightStart(new Date(source[2]), location), k, location);
    assert.equal(month.end.date.toISOString(), source[3]);
    const fullMoon = A.calculateLunation(k).fullMoonDate;
    const night = C.getLunarNightNumber(fullMoon, month);
    assert.ok(night >= 1 && night <= month.length);
    const opening = month.nightStarts[night - 1].date;
    const closing = (night === month.length ? month.end : month.nightStarts[night]).date;
    assert.ok(opening <= fullMoon && fullMoon < closing);
    return { fullMoon: fullMoon.toISOString(), localDateTime: localDateTime(fullMoon),
        germanicDate: `${year} ${monthName} ${night}`, month: monthName, night, k,
        nightStart: opening.toISOString(), nextNightStart: closing.toISOString(),
        nightStartLocal: localDateTime(opening), nextNightStartLocal: localDateTime(closing) };
}
for (const r of rows) {
    for (const [prefix, name] of [['yule', 'Afteryule'], ['midsummer', 'Afterlitha']]) {
        const f = festival(r.year, name);
        for (const [key, value] of Object.entries(f)) r[prefix + key[0].toUpperCase() + key.slice(1)] = value;
    }
    // Pair winter Y-1 (which decides year Y) with summer Y in that year.
    const seasonal = A.getSeasonalEventsBetween(new Date(Date.UTC(r.year, 5, 1)), new Date(Date.UTC(r.year, 6, 1)));
    const summer = seasonal.find(e => e.type === 'juneSolstice');
    assert.ok(summer, `Missing June solstice for ${r.year}`);
    const source = raw.find(m => new Date(m[2]) <= summer.date && summer.date < new Date(m[3]));
    assert.ok(source);
    const month = C.buildLunarMonth(C.getGermanicNightStart(new Date(source[2]), location), Number(source[1]), location);
    assert.equal(month.end.date.toISOString(), source[3]);
    assert.equal(month.length, Number(source[4]));
    const night = C.getLunarNightNumber(summer.date, month);
    const named = namedByK.get(month.k);
    assert.ok(named);
    assert.equal(named.ownerYear, r.year);
    const start = month.nightStarts[night - 1].date;
    const end = (night === month.length ? month.end : month.nightStarts[night]).date;
    assert.ok(start <= summer.date && summer.date < end);
    Object.assign(r, { summerSolstice: summer.date.toISOString(), summerSolsticeMonth: named.name,
        summerSolsticeNight: night, summerMonthLength: month.length, summerK: month.k,
        summerNightStart: start.toISOString(), summerNextNightStart: end.toISOString() });
}
assert.equal(rows.length, 300);
rows.forEach(r => assert.equal(r.leap, r.solsticeMonth === 'Ereryule' && r.solsticeNight >= 19));
if (priorResult?.rows) for (const r of rows) {
    const old = priorResult.rows.find(v => v.year === r.year);
    for (const key of ['solstice', 'solsticeMonth', 'solsticeNight', 'leap', 'startK', 'endK']) assert.equal(r[key], old[key]);
}
const leaps = rows.filter(r => r.leap).map(r => r.year), normals = rows.filter(r => !r.leap).map(r => r.year);
const lengths = rows.map(r => r.synodicDays);
const summary = { leapCount: leaps.length, normalCount: normals.length, leaps, normals,
    summerSolsticeMonths: rows.reduce((a, r) => { a[r.summerSolsticeMonth] = (a[r.summerSolsticeMonth] ?? 0) + 1; return a; }, {}),
    solsticeMonths: rows.reduce((a, r) => { a[r.solsticeMonth] = (a[r.solsticeMonth] ?? 0) + 1; return a; }, {}),
    synodicDaysForSolsticeMonths: { min: Math.min(...lengths), max: Math.max(...lengths), mean: lengths.reduce((a, b) => a + b, 0) / lengths.length },
    caution: 'Synodic statistics sample only the300 solstice-containing identifying lunations, not every lunation or an independent ephemeris validation.' };
assert.deepEqual(hashes(), before);
fs.writeFileSync(new URL('ereryule19-1900-2199.json', data), JSON.stringify({ location, calibration, rule: 'Ereryule>=19 only; other months normal; no Afteryule clause',
    scope: 'following years1900-2199, December solstices1899-2198', summary, rows, namedMonths: experiment.namedMonths }, null, 2) + '\n');
const csvHeaders = ['year', 'solstice', 'solsticeMonth', 'solsticeNight', 'monthLength', 'k', 'leap', 'nightStart', 'nextNightStart', 'conjunction', 'nextConjunction', 'synodicDays',
    'summerSolstice', 'summerSolsticeMonth', 'summerSolsticeNight', 'summerMonthLength', 'summerK', 'summerNightStart', 'summerNextNightStart',
    ...['yule', 'midsummer'].flatMap(p => ['FullMoon', 'LocalDateTime', 'GermanicDate', 'Month', 'Night', 'K', 'NightStart', 'NextNightStart', 'NightStartLocal', 'NextNightStartLocal'].map(s => p + s))];
const csvCell = value => /[",\r\n]/.test(String(value)) ? '"' + String(value).replaceAll('"', '""') + '"' : String(value);
fs.writeFileSync(new URL('ereryule19-1900-2199.csv', data), csvHeaders.join(',') + '\n' + rows.map(r => csvHeaders.map(key => csvCell(r[key])).join(',')).join('\n') + '\n');
const doc = ['# Ereryule19 forward test:1900-2199', '',
    'Standalone diagnostic; production and earlier results remain unchanged. Following yearY is classified from DecemberY-1 solstice. Rule: Ereryule Night19 through its end=>INTERCALARY; every other month=>NORMAL. No Afteryule clause. Names propagate forward using12/13months with Threelitha after Ererlitha; no previous classifications determine naming.', '',
    `Calibration uses the preceding experiment's UTC-opening convention: ${calibration.boundary} (${calibration.localOpening})=Ereryule15. Raw k${seed.k} Night${rawNight}, difference${calibration.difference}; accepted month [${calibration.rawStart},${calibration.rawEnd}) is preserved. UTC December17 opening is local December16 evening; the local December17 evening is a different boundary and is not silently substituted.`, '',
    `Total300 following years1900-2199; solstices1899-2198. Leap:${leaps.length}; normal:${normals.length}. Solstice month counts:${JSON.stringify(summary.solsticeMonths)}.`, '',
    'Each row pairs the December solstice in Y-1, which determines leap status for Y, with the June solstice in Y. Summer dates use the same propagated month names and accepted half-open numbered-night intervals; they do not affect leap decisions. CSV and JSON retain exact UTC events and containing-night openings/closings.', '',
    '| Following year | Solstice UTC | Named month | Night | Month nights | Result |', '| ---: | --- | --- | ---: | ---: | --- |',
    ...rows.map(r => `| ${r.year} | ${r.solstice} | ${r.solsticeMonth} | ${r.solsticeNight} | ${r.monthLength} | ${r.leap ? 'INTERCALARY' : 'NORMAL'} |`), '',
    '## Summer solstices1900-2199', '',
    `Summer month counts:${JSON.stringify(summary.summerSolsticeMonths)}.`, '',
    '| Year | Summer solstice UTC | Germanic month | Night | Month nights | Year type |', '| ---: | --- | --- | ---: | ---: | --- |',
    ...rows.map(r => `| ${r.year} | ${r.summerSolstice} | ${r.summerSolsticeMonth} | ${r.summerSolsticeNight} | ${r.summerMonthLength} | ${r.leap ? 'INTERCALARY' : 'NORMAL'} |`), '',
    '## Festival full moons: Yule and Midsummer', '',
    'For this experiment, as requested, Yule is the identifying full moon of the named Afteryule month; Midsummer is the identifying full moon of Afterlitha. These are exact astronomical instants, distinct from the beginning of those months or the opening of their containing nights. Production Holytide behavior is unchanged. Gregorian local dates use America/Los_Angeles with the engine environment\'s historical timezone rules and explicit UTC offset; UTC timestamps are also retained. Germanic year is the propagated named year, not inferred from the Gregorian date of each instant. Night numbers use the same half-open containment as the rest of the experiment and are not forced to15.', '',
    'CSV/JSON include each festival\'s k, exact full-moon UTC timestamp, local Gregorian timestamp/offset, Germanic year/month/night, and the UTC and local opening/closing of that Germanic night. This distinguishes the modern civil date of the full moon from the earlier evening on which its Germanic night begins.', '',
    '| Germanic year | Yule full moon UTC | Yule local Gregorian | Yule Germanic date | Midsummer full moon UTC | Midsummer local Gregorian | Midsummer Germanic date |',
    '| ---: | --- | --- | --- | --- | --- | --- |',
    ...rows.map(r => `| ${r.year} | ${r.yuleFullMoon} | ${r.yuleLocalDateTime} | ${r.yuleGermanicDate} | ${r.midsummerFullMoon} | ${r.midsummerLocalDateTime} | ${r.midsummerGermanicDate} |`), '',
    `INTERCALARY YEARS: ${leaps.join(', ')}.`, '', `NORMAL YEARS: ${normals.join(', ')}.`, '',
    '## Astronomical comparison data', '',
    `Existing engine synodic intervals for the300 solstice-containing identifying lunations, in elapsed days:${JSON.stringify(summary.synodicDaysForSolsticeMonths)}. These are exact engine event differences, not an independent validation against modern observations. The accepted29/30night calendar lengths are counts of actual night boundaries, not elapsed24-hour durations. CSV/JSON include both conjunction timestamps and interval days for each row so these quantities can be compared without conflating them. No external astronomical model was introduced.`, '',
    '## Reproduction', '',
    '`node scripts/test-ereryule19-1900-2199.mjs`. Checks unique UTC calibration opening, raw Night15 agreement, unchanged month boundaries,300 exact containing-month rebuilds,29/30lengths, numbered-night containment, named-rule application and unchanged production/accepted-CSV hashes. The shared experimental propagator now accepts a date range while retaining its previous defaults. No historical correctness is asserted.', ''];
fs.writeFileSync(new URL('../src/docs/Ereryule19_1900_2199.md', import.meta.url), doc.join('\n'));
console.log(JSON.stringify({ summary }));
