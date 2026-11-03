import fs from 'node:fs';
import { Calendar as C } from '../../src/calendar/Calendar.js';
import { establishedLocation as location, establishedYears } from '../../src/calendar/established-year-sequence.js';
import { establishedMonthOpenings } from '../../src/calendar/established-month-openings.js';
const rows = [];
for (const [k] of establishedMonthOpenings) {
    const month = C.getObservedMonth(k, location);
    rows.push({ k, start: month.start.date, end: month.end.date, length: month.length,
        fullMoonNight: month.fullMoon.nightNumber, fullMoonOpening: month.fullMoon.assignedOpening.date, corrections: month.corrections,
        crescentAssignments: month.observations.map(o => ({ bestTime: o.bestTime ?? o.visibility?.bestTime,
            assignedOpening: o.assignedOpening?.date, applied: o.applied, reason: o.reason })) });
    if (k % 480 === 0) console.log(`Baseline compared through k=${k}`);
}
fs.writeFileSync('src/docs/data/nautical-comparison-baseline-months.json', JSON.stringify({ years: establishedYears, months: rows }) + '\n');
