import fs from 'node:fs';
import assert from 'node:assert/strict';
import { NauticalCalendar as C } from '../../src/calendar/NauticalCalendar.js';
import { establishedLocation as location } from '../../src/calendar/established-year-sequence.js';
const audit = JSON.parse(fs.readFileSync('src/docs/data/nautical-calendar-audit.json', 'utf8'));
const differences = [];
let nights = 0;
for (const row of audit.years) {
    const probe = new Date(`${row.year}-06-01T12:00:00Z`);
    try {
        const boundaries = C.getGermanicYearBoundaries(probe, location);
        const leap = C.isLeapYear(probe, location, boundaries);
        const months = C.getGermanicYearMonths(probe, location, boundaries);
        assert.equal(boundaries.year, row.year);
        assert.equal(leap, row.leap);
        assert.equal(months[0].k, row.startK);
        assert.equal(months.at(-1).k + 1, row.endK);
        for (const month of months) {
            nights += month.length;
            for (let index = 0; index < month.length; index++) {
                assert.equal(C.getGermanicNightNumber(month.nightStarts[index].date, location, boundaries, months), index + 1);
                const end = month.nightStarts[index + 1] ?? month.end;
                assert.equal(C.getGermanicNightNumber(new Date(+end.date - 1), location, boundaries, months), index + 1);
            }
        }
        const summer = C.reckonObserved(new Date(row.summer.instant), location, { establishedMonths: months,
            namedMonths: months.map(m => ({ k: m.k, name: m.name, ownerYear: m.ownerYear })), event: true });
        assert.equal(summer.name, row.summer.name);
        assert.equal(summer.night, row.summer.night);
        for (const festival of row.festivals) {
            const moon = months.find(m => m.name === festival.name).fullMoon;
            assert.equal(moon.date.toISOString(), festival.instant);
            const placement = C.reckonObserved(moon.date, location, { establishedMonths: months, event: true });
            assert.equal(placement.night, festival.night);
        }
    } catch (error) { differences.push({ year: row.year, cause: error.message }); }
    if (row.year % 25 === 0) console.log(`Production verified through ${row.year}`);
}
const result = { years: audit.years.length, nights, leap: audit.years.filter(y => y.leap).length,
    normal: audit.years.filter(y => !y.leap).length, differences };
fs.writeFileSync('src/docs/data/nautical-production-reconciliation.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result));
assert.deepEqual(differences, []);
