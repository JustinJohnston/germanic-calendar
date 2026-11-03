import fs from 'node:fs';
import { Calendar as Current } from '../../src/calendar/Calendar.js';
import { CalendarCore as Previous } from '../../src/calendar/CalendarCore.js';
import { establishedLocation as location } from '../../src/calendar/established-year-sequence.js';
const changes = [];
for (const input of ['2026-09-18T17:40:00-07:00', '2026-09-27T03:02:59.137Z', '2027-01-22T02:35:18.707Z', '2033-06-01T12:00:00Z', '2034-02-03T10:04:33.887Z']) {
    const date = new Date(input);
    const select = result => ({ year: result.germanicYear, month: result.germanicMonth?.name,
        night: result.germanicNightNumber, leap: result.leapYear,
        yearOpening: result.boundaries?.startSunset.date.toISOString(),
        festivals: result.germanicYearMonths?.filter(m => ['Afteryule', 'Afterlitha'].includes(m.name))
            .map(m => ({ name: m.name, instant: m.fullMoon.date.toISOString(),
                opening: (result.boundaries.observational ? Current.assignAstronomicalEvent(m.fullMoon, location).opening : m.start).date.toISOString() })) });
    changes.push({ input, previous: select(Previous.reckon(date, location)), production: select(Current.reckon(date, location)),
        cause: 'Accepted observational month openings, nearest-opening astronomical ownership, calibrated year naming and Ereryule-19 leap classification; astronomy unchanged.' });
}
fs.writeFileSync('src/docs/data/production-policy-transition.json', JSON.stringify(changes, null, 2) + '\n');
console.log(JSON.stringify(changes.map(({input,previous,production})=>({input,previous:[previous.month,previous.night,previous.year],production:[production.month,production.night,production.year]}))));
