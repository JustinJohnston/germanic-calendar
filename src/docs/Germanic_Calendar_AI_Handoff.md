# Germanic Calendar architecture and AI handoff

This is an astronomy-driven calendar. Keep
the formulas and data flow readable, preserve explanatory comments, and prefer
small changes in the module that owns the behavior. Read the current source
before editing. The calendar rules and test filenames in [src/AGENTS.md](../AGENTS.md)
predate the current modules. Use the production source for runtime behavior.

## Production code path

```text
React App → GermanicCalendarUI.getDisplay() → Calendar.reckon()
                                                  ├─ Astronomy.observe()
                                                  └─ Night, Month, Year, Week
```

| File | Responsibility |
| --- | --- |

| [Astronomy.js](../astronomy/Astronomy.js) | Calendar-neutral physical astronomy. The in-house, primarily Meeus-based engine handles UTC and Julian time, Delta T, solar and lunar positions, phase events, seasonal events, and Yallop crescent visibility. |

| [Calendar.js](../calendar/Calendar.js) | Public calendar facade. Delegates to the reckoning modules and combines astronomy and calendar data for the UI. `Calendar.observe()` passes through to `Astronomy.observe()`. |

| [Night.js](../calendar/Night.js) | Local civil-day bounds, solar-cycle openings, chronological lookup, adjacent-cycle traversal, and astronomical event assignment. |

| [Month.js](../calendar/Month.js) | Night numbering, lunar month construction, regulation and synchronization, calibrated month lookup, and reconstruction. |

| [Year.js](../calendar/Year.js) | Calibrated year lookup, solstice intercalation, month and moon names, and Holytides. |

| [Week.js](../calendar/Week.js) | Weekday labels, night counts, week starts, and forward/countdown phases. |

| [GermanicCalendarUI.js](../ui/GermanicCalendarUI.js) | Formats local dates, calendar labels, week wording, and unavailable-context messages. |

| [App.jsx](../App.jsx) | Renders the current date at the established location and refreshes it every minute. |

`Astronomy.observe(date, location)` returns `time`, `location`, `sun`,
`moon`, `currentLunation`, `solarEvents`, and `lunarEvents`. Lunations use
the integer index `k`. Current lunation selection checks actual New Moon
boundaries. Use `Astronomy.getLunarEventsBetween()` and
`Astronomy.getSeasonalEventsBetween()` for on-demand ranges. Preserve UTC
and Delta T handling. When investigating numerical differences, check
against an independent reference and account for the engine's approximations.

## Nights and event ownership

The opening for each solar cycle is the descending, unrefracted solar-center
crossing at −12° (`Nautical Twilight`). If that crossing is absent, the
opening is the post-noon 225° solar-azimuth crossing (`Nattmal`). The solver
uses solar geometry independently of physical sunrise and sunset. An opening
can fall after civil midnight and still belong to the preceding solar noon.
The existing method value for the altitude branch is `astronomical_darkness`.

- `getGermanicNightStart()` returns the latest opening at or before a date.
  `getNextGermanicNightStart()` returns the first opening strictly after it.
  An ordinary query belongs to the interval starting at its containing opening.
- `assignAstronomicalEvent()` chooses the closest opening, with the earlier
  opening winning a tie. The physical instant and assigned opening are both
  available. Lunar and seasonal events returned by `reckon()` carry
  `assignedOpening`.
- Night 1 begins at the month's start. Night numbers come from the ordered
  `nightStarts` array. Week counts advance by solar-cycle boundaries.
  The weekday label uses the weekday following the owning solar noon's local
  weekday. Saturday is called Sunseve.

## Observed months

A month is associated with the Full Moon of its lunation. Its start and end
define a half-open interval of 29 or 30 nights. The assigned Full Moon opening
normally lands on Night 14, 15, or 16. `getGermanicMonthStart(fullMoon, location)`
looks up the observed month by `fullMoon.k` and returns its Night 1 opening.

`Month.js` normally sets the length to 29 nights when the Full Moon is
assigned to Night 14 or earlier, and to 30 otherwise. A would-be 30-night
month shortens to 29 when a valid Yallop category A observation has at least
2% illumination, the Moon is waxing, and the observation's best time is
assigned to Night 30. The resulting end is the next month's opening.

Synchronization preserves a start placing the Full Moon on Nights 14–16.
Placement on Night 13 or 17 can shift the provisional start by one night.
Larger discrepancies or a conflict with the previous month's end require
reconstruction. Backward sequence construction tests both predecessor
lengths. Independent reconstruction tries continuous paths seeded from
Full Moon Nights 14–16 and reports ambiguous or missing results.

At the established location, `getObservedMonth()` uses the saved
[nautical month openings](../calendar/nautical-month-openings.js), reconstructs
the month, and checks the stored start and end against the result. Without a
matching row it uses bounded independent reconstruction. The cache returns
copies so callers can work with a month independently.

## Named years and intercalation

The [nautical year sequence](../calendar/nautical-year-sequence.js) supplies
named Germanic years 1900–2199 for the exact location tuple 34.2257° N,
117.189° W, `America/Los_Angeles`. Each row records the opening lunation
`startK`, the following year's opening lunation `endK`, leap status, and
the assigned winter-solstice month and night.

- A year begins on Night 1 of Afteryule. The year lookup includes the first
  month's opening and excludes the final month's end.
  Its `start` and `end` fields are the two Afteryule Full Moon events.
  The compatibility fields `startSunset` and `endSunset` hold the actual
  year openings. `getAfteryuleFullMoon(solsticeYear)` uses the calibrated
  row for `solsticeYear + 1`.
- The December solstice is assigned to the closest opening. Ereryule Night 19
  or later, or any Afteryule night, makes the following Germanic year
  intercalary. Earlier Ereryule assignments are normal. Other months such as
  Blotemonth classify as normal with `UNUSUAL_SOLSTICE_MONTH` in
  `classifySolstice()`. `isLeapYear()` checks the assigned month, night, and
  classification against the established row.
- Normal years have 12 months. Intercalary years insert Threelitha between
  Ererlitha and Afterlitha for 13. Named months are built from consecutive
  lunations and checked for adjoining endpoints. The name tables, including
  Old English spellings, live in `Year.js`.
- `getMoonName()` maps a lunation's `k` relative to Yulemoon, with Leapmoon
  inserted between Flower Moon and Lithamoon in intercalary years.
  `reckon()` supplies the selected calendar month's `k` for the displayed
  moon name. Its `moon` object comes directly from the physical sky
  observation for the requested instant.

## Holytides and weeks

Yule belongs to Afteryule, Easter to Eastermonth, Midsummer to Afterlitha, and
Winter Nights to Winterfull. Each Holytide starts at the opening assigned
to its month's Full Moon. Adjacent Holytide lookup uses the previous year's
anchors when available before Yule and the following Yule after Winter
Nights. Early dates in the first calibrated year can lack a previous anchor.

Weeks use seven-night intervals measured from the previous Holytide. The
first eight weeks count forward. From the 56th elapsed night the display
counts down to the next Holytide while keeping the same week-start rhythm.
Winter Nights and Easter anchor Winter and Summer wording. Yule and
Midsummer retain their Holytide names. The UI formats the resulting phase,
including ordinals and singular/plural wording.

## Reckoning result and unavailable context

`Calendar.reckon(date, location)` gathers the physical Moon, night start,
weekday, assigned lunar events, and physical sunrise and sunset, which may
be null. For named results it returns `valid: true`, `namingDiagnostic: null`,
the year and its boundaries, the named month list and current month, the
night number, leap status, moon name, adjacent Holytides, night counts,
week and phase, and assigned seasonal events.

When named reckoning fails with a coded diagnostic, `reckon()` calls
`reckonObserved()` and includes that result as `reconstruction`. A
successful reconstruction may still determine an unnamed month and night.
The year, leap status, and moon name are null on this path. Check
`namingDiagnostic` as well as `valid`. The latter reflects reconstruction
success on this path. The UI shows unavailable-context wording and formats
the available physical and night data. Uncoded errors propagate to the
application's error handler.

Reuse precomputed boundaries, months, night starts, and Holytide counts
when passing data between helpers. Keep UI wording in the formatter and
calendar policy in the calendar modules.

## Validation and project history

Use [TESTING.md](../../TESTING.md) for the active suites, calibration scope,
and standalone reconciliation command. For code changes, start with the
affected module and check the public facade when callers depend on the
result. Inspect exact boundary instants and preserve diagnostics for
unresolved reconstruction or conflicting calibrated data.

The [observational integration record](Observational_Production_Integration.md)
and [nautical boundary review](Nautical_Boundary_Review.md) document the
policy's development. Their file names and reproduction steps reflect
earlier repository layouts. The active implementation is the code path above.
