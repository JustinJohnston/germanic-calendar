import fs from 'node:fs';
const audit = JSON.parse(fs.readFileSync('src/docs/data/observational-calendar-audit.json', 'utf8'));
const rows = audit.years.map(({ year, startK, endK, leap, solsticeMonth, solsticeNight, solstice }) =>
    ({ year, startK, endK, leap, solsticeMonth, solsticeNight, solstice }));
fs.writeFileSync('src/calendar/established-year-sequence.js',
    '// Generated from the accepted calibrated observational audit; names only for this location.\n' +
    "export const establishedLocation = { latitude: 34.2257, longitude: -117.189, timeZone: 'America/Los_Angeles' };\n" +
    'export const establishedYears = ' + JSON.stringify(rows) + ';\n');
