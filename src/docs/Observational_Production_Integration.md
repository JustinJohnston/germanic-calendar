# Observational production integration

## Proposed -12-degree boundary review

A separate NauticalCalendar candidate recalculates night openings at -12 degrees,
retaining the 225-degree fallback and nearest-opening event ownership. Production
context remains on the accepted -18-degree sequence pending acceptance. See
[Nautical boundary review](Nautical_Boundary_Review.md) for the complete comparison.


The accepted observational policy now governs `Calendar.reckon` and the UI.
Current and historical queries use the same production facade and the same
`ObservationalCalendar` month reconstruction and event ownership methods.
Astronomy.js has not changed.

## Layers and established context

- `CalendarCore.js`: shared boundary traversal and counting helpers, plus archived
  legacy algorithms retained for comparison tests. Applications import Calendar.js.
- `ObservationalCalendar.js`: authoritative astronomical-event assignment,
  29/30-night regulation, visible-crescent correction and independent reconstruction.
- `Calendar.js`: calibrated year/month naming, assigned-solstice classification,
  full-moon holytides, weeks and compiled production results.
- `GermanicCalendarUI.js`: formatting, including unresolved named-year context.

Generated context records the audited continuous month openings and calibrated
named-year sequence for Germanic years 1900–2199 at the project location
(34.2257, -117.189, America/Los_Angeles). These are established observations and
identities, not a replacement ephemeris or a second calendar algorithm. Every
requested month is rebuilt through the observational policy and checked against
both established endpoints. Year classification is recomputed from the assigned
solstice month/night and checked against the calibrated sequence. Conflicts
return diagnostics, including `ESTABLISHED_MONTH_BOUNDARY_CONFLICT` and
`ESTABLISHED_YEAR_SEQUENCE_CONFLICT`.

This extends production naming across the audited range without pretending that
an isolated astronomical reconstruction proves a historical name. Outside this
location/range, `reckon` retains reconstruction results and
`ESTABLISHED_YEAR_NAMING_REQUIRED`, with null named year/leap status. The UI shows
undetermined names. Tromso's solar boundaries, weekdays and absent physical solar
events remain supported; its historical named-year calibration has not been
established by the accepted default-location audit. Bounded reconstruction can
also remain ambiguous; those diagnostics are preserved.

The first calibrated year's early nights may lack the preceding holytide/week
context. Month/year naming remains available while week formatting explicitly
reports that missing earlier context. Guard months establish the following Yule
at the end of the calibrated range without guessing the next year's leap status.

## Changes from retired production behavior

The old production algorithm opened months at full moons. It now uses observed
month boundaries, placing full moons naturally on Nights 14–15 in the accepted
audit. Holytides use the full moon's assigned opening in the named month. Month
and year openings therefore occur earlier than the former full-moon openings.
Moon names follow the named observational month, rather than the retired
conjunction-to-conjunction naming path. Seasonal and lunar-event results expose
`assignedOpening`; ordinary clock dates retain interval containment.

| Instant | Previous production | Observational production |
| --- | --- | --- |
| 2026-09-18 17:40 PDT | 2026 Weedmonth 22 | 2026 Holymonth 6 |
| 2026-09-27T03:02:59.137Z | 2026 Holymonth 1 | 2026 Holymonth 15 |
| 2027-01-22T02:35:18.707Z | 2027 Afteryule 1 | 2027 Afteryule 14 |
| 2033-06-01T12:00:00Z | 2033 Threemilkmonth 19 | 2033 Ererlitha 3 |
| 2034-02-03T10:04:33.887Z | 2034 Afteryule 1 | 2034 Afteryule 14 |

Exact old/new year openings and Yule/Midsummer instants and openings are recorded
in `data/production-policy-transition.json`. The observational audit separately
records all 153 changed solstice placements and 14 changed leap classifications
against the earlier containment-based Ereryule-19 experiment. These differences
were not repaired to match obsolete fixtures.

The old production and experimental fixtures were retained in explicitly named
`*.legacy.test.js` files against CalendarCore. They are historical comparison
checks, not evidence for current production policy. `Calendar.production.test.js`
covers the production facade, accepted leap cases, historical naming safeguards,
exact month/year transitions and current/historical UI formatting. Physical
boundary regression tests continue to exercise production Calendar.

## Reproduction and safeguards

Final verification: 139 tests passed across seven files; lint and the production
build passed. Vite reports a 515 kB main bundle warning, partly reflecting the
calibrated context. The observational audit reproduced 3,714 guard-inclusive
months (1,742 of 29 nights and 1,972 of 30), 102 crescent corrections, 111
intercalary/189 normal years and zero failures. The independent reconstruction
comparisons all matched. The production comparison checked 300 years and
109,588 nights, including each opening and closing minus 1ms, with zero
differences in boundaries, names, leap classification, summer assignments or
Yule/Midsummer placement. Machine-readable results are in
`data/observational-production-reconciliation.json`.

1. `node scripts/audit-observational-calendar.mjs`
2. `node scripts/reconcile-observational-calendar.mjs`
3. `node scripts/report-observational-calendar.mjs`
4. `node scripts/export-established-year-sequence.mjs`
5. `node scripts/reconcile-production-calendar.mjs`
6. `node scripts/report-production-transition.mjs`
7. `npm run test:run`
8. `npm run lint`
9. `npm run build`

The audit checks existing calibrated openings before writing its reports and
refuses to overwrite changed established openings. Replacing that context after
a future policy change requires explicit review of the differences. The separate
year export is a deliberate regeneration step after review.

Audit and reconstruction APIs remain available, including `reckonObserved`,
`assignAstronomicalEvent`, `buildObservedMonth`, `reconstructObservedMonth` and
all diagnostic candidates/paths. No current-versus-historical algorithm split
or astronomical timestamp tuning was introduced.
