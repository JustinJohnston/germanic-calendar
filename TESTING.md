# Calendar testing

Run `npm run test:run`, `npm run lint`, and `npm run build` before saving a
meaningful change. `npm test` starts watch mode. Executable assertions, rather
than this document, establish which behavior is passing.

## Current boundary rule

Each solar cycle contributes one boundary: descending unrefracted solar-center
altitude −18°, otherwise post-noon southwest azimuth 225° (reconstructed
náttmál). There is no sunset prerequisite or midnight fallback. The boundary
may occur after civil midnight and remains associated with its owning solar
noon. Assignment is inclusive at the boundary; the next-boundary lookup is
strictly later. Weekday names advance once per cycle.

Month/year openings retain the existing nearest-Full-Moon-boundary algorithm,
with earlier winning ties. Crescent interpretation and 29/30-night lunar
months have not been implemented. Physical sunrise/sunset remain separate
events, including nulls during polar absence.

## Coverage

- `Calendar.lunar-month.test.js`: opt-in 29/30-night engine, approved 1601
  Afteryule/Night-15 seed, full-moon correction, A/2%/waxing override,
  exact best-time assignment, forward continuity, backward ambiguity and
  production isolation. See [the experiment report](src/docs/Experimental_Lunar_Months.md).
  `node scripts/experimental-lunar-months.mjs` reproduces the multi-century
  default-location sample and matched location comparisons; it does not call
  the experimental engine from production `reckon()`.

- `Astronomy.yallop.test.js`: width units, q and exact A–F thresholds,
  wrapping/parallax, physical and pathological cases, eight published Yallop
  cases spanning every category. These tests remain unchanged by the new
  night-boundary rule.
- `Calendar.test.js`: DST day bounds, mocked closest-boundary month selection,
  ordinary month/year transitions, normal/leap month sequences, moon names at
  conjunction, Week 8/countdown rhythm, and Holytide anchors/counting.
  Event fixtures now target darkness rather than sunset. Existing default
  location: 34.2257, −117.1890, America/Los_Angeles.
- `Calendar.tromso.test.js`: every cycle in 2025 and 2026, independent Oslo
  midnight/DST fixtures, expected event selection from Astronomy primitives,
  previous/next traversal, weekday continuity, all months and counted nights
  of the 2025 leap and 2026 normal Germanic years, and three year openings.
- `Calendar.night-boundary.test.js`: Tromsø polar winter darkness without
  sunrise/sunset, summer náttmál, darkness priority, actual event coordinates,
  exact-boundary assignment, annual continuity and transition discovery,
  near-tangent roots, invalid/unresolved results, polar counting, and reckon
  integration. Includes Los Angeles (34.0522, −118.2437), Uppsala (59.8586,
  17.6389), historical Uppsala (1700), distant longitudes/civil offsets, and
  weekday continuity when twilight ends after civil midnight.

Tromsø is 69.6492, 18.9553, Europe/Oslo. Both tested years yield 191 darkness
and 174 náttmál boundaries with none unresolved. Tests discover seasonal
switches from geometry rather than hard-coding counts or switch dates.

## Interpreting failures

Establish expected answers from the rule and astronomical geometry; do not
copy reckon output merely to make a failing test pass. Check event coordinates
and direction, owning cycle, and exact before/at/after instants. Count cycles
rather than elapsed multiples of 24 hours. Preserve lunar anchors, names, leap
policy and seven-night week formulas when migrating a boundary fixture.

The first unchanged suite after replacing sunset boundaries had 67 obsolete
boundary expectations and 10 expected output changes. Every failure and the
migrated ordinary-location fixture timestamps are recorded in
[the regression audit](src/docs/Night_Boundary_Regression_Audit.md).
Obsolete polar test matrices were replaced by solar-position matrices and
annual enumeration, with no skipped tests.

See [Night_Boundaries.md](src/docs/Night_Boundaries.md) for numerical tolerances,
annual intervals, transition dates, output changes and implementation limits.
Supported boundary epochs are 1600–2200. True geographic poles and extreme
civil-date skips/repeats are not established all-location support. Southern
Hemisphere seasonal calendar interpretation remains outside this change.

## Observational production integration (November 2026)

Production coverage is now in `Calendar.production.test.js`: accepted 2033/2034
classification, historical/current UI queries, calibrated year/month transitions,
and unavailable naming-context diagnostics. The earlier fixed full-moon openings
and containment-based experimental fixtures remain as `*.legacy.test.js` against
`CalendarCore`; they do not define current production behavior.

Run `scripts/reconcile-production-calendar.mjs` after the observational audit to
compare all 300 calibrated years, every night opening and closing minus 1ms,
summer assignments and Yule/Midsummer against accepted audit output. See
`src/docs/Observational_Production_Integration.md` for reproduction and scope.

The proposed -12-degree policy is covered by `NauticalCalendar.test.js`. Its
artifacts and production facade are separate from the accepted -18-degree
context until review: see `src/docs/Nautical_Boundary_Review.md` for reproduction,
all changed assignments/openings, and the promotion boundary.
