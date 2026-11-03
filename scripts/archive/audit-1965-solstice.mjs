import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { Astronomy as A } from '../../src/astronomy/Astronomy.js';
const location = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };
const rows = fs.readFileSync(new URL('../src/docs/data/experimental-lunar-months.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1)
    .map(line => line.split(',')).filter(r => r[0] === 'Project default');
const cache = new Map();
function event(date) {
    const row = rows.find(r => new Date(r[2]) <= date && date < new Date(r[3]));
    const k = Number(row[1]);
    if (!cache.has(k)) cache.set(k, C.buildLunarMonth(C.getGermanicNightStart(new Date(row[2]), location), k, location));
    const month = cache.get(k);
    return { instant: date, night: C.getGermanicNightStart(date, location), k,
        lunarNight: C.getLunarNightNumber(date, month), monthStart: month.start.date };
}
const solstice = C.getWinterSolstice(1965);
const sky = A.observe(solstice.date, location);
const lunation = A.calculateLunation(sky.currentLunation.k);
const conjunction = lunation.endDate;
const observations = [];
for (let day = 0; day < 6; day++) {
    const probe = new Date(+conjunction + day * 86400000);
    const visibility = A.yallopVisibility(probe, location.latitude, location.longitude);
    const position = visibility.bestTime ? A.calculateHorizontalCoordinates(visibility.bestTime, location.latitude, location.longitude) : null;
    observations.push({ visibility, angle: position?.cycleAngleDeg,
        qualifies: C.isEstablishedWaxingCrescent(visibility, position?.cycleAngleDeg),
        event: visibility.bestTime ? event(visibility.bestTime) : null });
}
const afteryule = C.getAfteryuleFullMoon(1965);
const ereryule = A.calculateLunation(afteryule.k - 1);
const result = { location, solstice: event(solstice.date), moon: sky.moon,
    solsticeHorizontal: A.calculateHorizontalCoordinates(solstice.date, location.latitude, location.longitude),
    boundaryAfterSolstice: C.getNextGermanicNightStart(solstice.date, location),
    conjunction: event(conjunction), observations,
    ereryuleFullMoon: event(ereryule.fullMoonDate), afteryuleFullMoon: event(afteryule.date),
    experimentalYule: cache.get(afteryule.k).start.date,
    productionYule: C.getGermanicMonthStart(afteryule, location) };
assert.equal(result.solstice.lunarNight, 28);
assert.equal(result.conjunction.lunarNight, 29);
assert.ok(conjunction > result.boundaryAfterSolstice.date);
assert.equal(observations.find(o => o.qualifies).event.lunarNight, 1);
assert.equal(result.experimentalYule.toISOString(), '1965-12-24T02:13:59.019Z');
fs.writeFileSync(new URL('../src/docs/data/1965-solstice-audit.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
