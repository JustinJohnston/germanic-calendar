import fs from 'node:fs';
import assert from 'node:assert/strict';
const path = 'src/docs/data/observational-calendar-audit.json';
const audit = JSON.parse(fs.readFileSync(path, 'utf8'));
const reconciliation = JSON.parse(fs.readFileSync('src/docs/data/observational-calendar-reconciliation.json', 'utf8'));
const count = values => values.reduce((a, value) => { a[value] = (a[value] ?? 0) + 1; return a; }, {});
const changedLeapYears = audit.changedYears.filter(r => r.before.leap !== r.after.leap);
audit.summary.changedLeapYears = changedLeapYears.length;
audit.summary.festivalNights = count(audit.years.flatMap(r => r.festivals.map(f => `${f.name} ${f.night}`)));
audit.summary.festivalOutliers = audit.years.flatMap(r => r.festivals).filter(f => f.night < 14 || f.night > 16).length;
audit.summary.monthScope = 'Continuous guard sequence from December 1899 through February 2200; 300 governing winter solstices 1899–2198 and summers/festivals 1900–2199';
audit.summary.discontinuities = audit.failures.length;
audit.boundaryYears = audit.years.filter(r => (r.solsticeMonth === 'Ereryule' && [18, 19, 20].includes(r.solsticeNight)) || r.solsticeMonth === 'Blotemonth');
assert.equal(audit.years.length, 300);
assert.equal(audit.summary.festivalOutliers, 0);
assert.ok(reconciliation.every(r => r.matches));
fs.writeFileSync(path, JSON.stringify(audit, null, 2) + '\n');
const csvRows = audit.years.map(r => ({ year: r.year, solstice: r.solstice,
    previousOpening: r.ownership.previous.date, nextOpening: r.ownership.next.date,
    assignedOpening: r.ownership.opening.date, solsticeMonth: r.solsticeMonth, solsticeNight: r.solsticeNight,
    leap: r.leap, diagnostic: r.diagnostic ?? '', summerSolstice: r.summer.instant,
    summerMonth: r.summer.name, summerNight: r.summer.night,
    yule: r.festivals[0].instant, yuleMonth: r.festivals[0].name, yuleNight: r.festivals[0].night,
    midsummer: r.festivals[1].instant, midsummerMonth: r.festivals[1].name, midsummerNight: r.festivals[1].night }));
const headers = Object.keys(csvRows[0]);
fs.writeFileSync('src/docs/data/observational-calendar-years.csv', headers.join(',') + '\n' + csvRows.map(r => headers.map(h => r[h]).join(',')).join('\n') + '\n');
const doc = ['# Observational lunar calendar audit', '',
    'The new calendar-layer policy is implemented in `src/calendar/ObservationalCalendar.js`. Both current and historical requests use `reckonObserved`; ordinary dates use actual night intervals, while astronomical events use the closest opening (earlier on a tie). Production `Calendar.reckon` and the UI now use the accepted policy and calibrated naming context. The previous accepted experimental CSVs remain unchanged.', '',
    'The continuous sequence retains the existing December 1899 calibration: UTC December 17 opening is Ereryule 15 (local December 16 evening). Astronomical calculations are unchanged. Calculated category-A waxing visibility at >=2% illumination supplies crescent evidence when observation is unavailable; it does not assert an actual historical sighting.', '',
    '## Stress results', '', '```json', JSON.stringify(audit.summary, null, 2), '```', '',
    'The month totals include guard months on both ends of the requested year range. Every generated month has 29/30 ordered night openings; its end is exactly the next start, preventing duplicate/missing intervals or overlaps. No automatic full-moon shifts or larger reconstruction events occurred naturally in this sequence. Synthetic tests exercise Night 13/17 correction and larger-discrepancy diagnostics.', '',
    '## Changed leap classifications', '',
    'Comparison is with the saved Ereryule 19 containment-based experiment. These changes arise from nearest-opening event ownership, the resulting full-moon/crescent month lengths, and propagated names; no astronomical formula or timestamp was tuned. The JSON lists every changed placement (including unchanged leap status) with both versions.', '',
    '| Following year | Previous leap | New leap | New solstice date |', '| ---: | --- | --- | --- |',
    ...changedLeapYears.map(r => `| ${r.year} | ${r.before.leap} | ${r.after.leap} | ${r.after.solsticeMonth} ${r.after.solsticeNight} |`), '',
    '## Boundary-year diagnostics', '',
    'All Ereryule 18/19/20 and Blotemonth cases appear below. CSV/JSON retain the exact solstice, both nearby openings, chosen opening and assigned date. Blotemonth is flagged as unusual without changing classification.', '',
    '| Following year | Solstice UTC | Earlier opening | Later opening | Assigned opening | Germanic date | Leap |', '| ---: | --- | --- | --- | --- | --- | --- |',
    ...audit.boundaryYears.map(r => `| ${r.year} | ${r.solstice} | ${r.ownership.previous.date} | ${r.ownership.next.date} | ${r.ownership.opening.date} | ${r.solsticeMonth} ${r.solsticeNight} | ${r.leap} |`), '',
    '## Independent paths', '',
    'Independent reconstruction enumerates all three initial full-moon placements (14/15/16) in a bounded nearby window and applies the same forward rule to every branch. It never reads the continuous target opening to select a candidate. All six global traversal comparisons agreed; the additional five historical/modern/future comparisons traverse twelve lunations from an earlier accepted boundary and test every opening, each closing minus one millisecond, and full-moon ownership.', '',
    ...reconciliation.map(r => `- k=${r.targetK}: ${r.checks.length} event/date checks; match=${r.matches}; divergence=${r.divergence?.reason ?? 'none'}.`), '',
    '## Synchronization limits and integration', '',
    'An isolated one-night discrepancy is corrected by rebuilding the whole month from the effective opening. If that opening conflicts with the preceding established end, the API returns `ADJACENT_MONTH_RECONSTRUCTION_REQUIRED`; a larger shift returns `RECONSTRUCTION_REQUIRED`. The bounded reconstruction API exposes all valid candidates and reports ambiguity rather than silently choosing. This protects continuity, but an arbitrary contradictory sequence of real observations is not automatically resolved by a global constraint solver.', '',
    '`reckonObserved` can use established month observations or reconstruct locally with the same policy. Named dates require an established named-year context (`namedMonths`), because astronomical month reconstruction alone cannot prove a unique historical year naming. Without that context it returns k/night with `ESTABLISHED_YEAR_NAMING_REQUIRED`, not a fabricated name. The 300-year audit supplies the calibrated forward naming sequence and leap rule.', '',
    'Production `Calendar.js` extends the authoritative observational policy. The calibrated openings and named-year sequence cover Germanic years 1900-2199 at the project location. Each requested established month is rebuilt and checked against its calibrated endpoints. Outside that naming context, reconstruction diagnostics remain available and the UI withholds unsupported names and leap status. Current and historical dates share this path. See `Observational_Production_Integration.md` for compatibility changes and verification.', '',
    '## Reproduction', '',
    '1. `node scripts/audit-observational-calendar.mjs`',
    '2. `node scripts/reconcile-observational-calendar.mjs`',
    '3. `node scripts/report-observational-calendar.mjs`',
    '4. `node scripts/export-established-year-sequence.mjs`',
    '5. `node scripts/reconcile-production-calendar.mjs`',
    '6. `npm run test:run`', '',
    'These are internal engine and consistency tests, not independent ephemeris validation.', ''];
fs.writeFileSync('src/docs/Observational_Calendar_Audit.md', doc.join('\n'));
console.log(JSON.stringify(audit.summary));
