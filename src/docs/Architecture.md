# Germanic Calendar architecture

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

| [Year.js](../calendar/Year.js) | Location-specific year construction and caching, solstice intercalation, month and moon names, and Holytides. |

| [Week.js](../calendar/Week.js) | Weekday labels, night counts, week starts, and forward/countdown phases. |

| [GermanicCalendarUI.js](../ui/GermanicCalendarUI.js) | Formats local dates, calendar labels, week wording, and unavailable-context messages. |

| [App.jsx](../App.jsx) | Manages application state, location selection, user interaction, and the automatic minute refresh. |

| [locationService.js](../services/locationService.js) | Handles geographic time zone resolution, location validation, persistent location storage, geocoding requests, and search caching. |

`Astronomy.observe(date, location)` returns `time`, `location`, `sun`,
`moon`, `currentLunation`, `solarEvents`, and `lunarEvents`. Lunations use
the integer index `k`. Current lunation selection checks actual New Moon
boundaries. Use `Astronomy.getLunarEventsBetween()` and
`Astronomy.getSeasonalEventsBetween()` for on-demand ranges. Preserve UTC
and Delta T handling. When investigating numerical differences, check
against an independent reference and account for the engine's approximations.

## Location and local time

The app passes `{ latitude, longitude, timeZone }` through `GermanicCalendarUI.getDisplay()` to `Calendar.reckon()`.

On initialization, the app attempts to retrieve a validated
location from localStorage. If no valid saved location exists,
the app requests browser geolocation.

The location dropdown allows users to search for a city or
postal code or explicitly request their current device
location through the "Use my location" button.

Both automatic and user-initiated device location requests
use the same location acquisition logic. Geographic time
zones are resolved locally using `@photostructure/tz-lookup`,
with the device's configured time zone serving as a fallback
for device location only.

If geolocation permission is denied, the application provides
instructions for enabling location access through the
browser's site settings. Manual location search remains
available, and any previously selected location is preserved.

Manual city and postal code searches use the Open-Meteo
Geocoding API. The time zone supplied by the geocoding result
is preferred, with local geographic resolution used when
necessary.

Successful location selections are persisted across browser
sessions without expiration. Selecting a new place or
successfully requesting the device location replaces the
previously saved location.

Successful, non-empty geocoding search results are cached for
30 days, with a maximum of 50 search entries per browser.
Search queries are normalized to prevent redundant requests.

The automatic minute refresh reuses the selected location
without making external API requests. Unavailable or
corrupted localStorage does not prevent normal location
acquisition or searching.

For the displayed sunrise and sunset, `Calendar.reckon()` gets the selected
location's civil-day interval from `Night.getLocalDayBounds()` and passes it
to `Astronomy.getSunriseAndSunsetBetween(start, end, location)`. Astronomy
checks surrounding UTC date seeds and keeps the events within the interval,
including its start and excluding its end. An absent event is `null`.
The display formatter uses the selected location's time zone.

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
When the proposed start already equals the previous month's end, moving it
would break continuity. In that case `buildObservedMonth()` can keep Night 1
and use the other opening that brackets the Full Moon, provided it puts the
Full Moon on Nights 14–16 and is at most 60 seconds farther from the physical
event than the nearest opening. The month records the original opening, the
chosen opening, and the distance difference in
`synchronization.fullMoonReassignment`. Month regulation, Holytides, and
the lunar event display use the chosen assignment when the month is
available. Larger discrepancies or unresolved continuity conflicts return
a reconstruction diagnostic. Backward sequence construction tests both
predecessor lengths. Independent reconstruction tries continuous paths
seeded from Full Moon Nights 14–16 and reports ambiguous or missing results.

At the established location, `getObservedMonth()` uses the saved
[nautical month openings](../calendar/nautical-month-openings.js), reconstructs
the month, and checks the stored start and end against the result. Without a
matching row it uses bounded independent reconstruction. This standalone
lookup returns copies from its cache. Named-year reckoning uses the continuous
month sequence built in `Year.js`.

## Named years and intercalation

`getEstablishedYear(year, location)` reconstructs Ereryule 2024
(`k = 308`) at the selected location and builds forward. The first complete
named year starts at the local opening of Afteryule 2025. The lookup accepts
year numbers through 2199 and can report a diagnostic if a local sequence
cannot be resolved. The [saved nautical year sequence](../calendar/nautical-year-sequence.js)
provides comparison data for Lake Arrowhead.

Completed years are cached in memory by latitude, longitude, and time zone,
with up to four location entries. A cold lookup builds the intervening
years. Later requests reuse completed years or continue from the latest
completed boundary. Callers receive copies of cached year records.

- A year begins on Night 1 of Afteryule. The year lookup includes the first
  month's opening and excludes the final month's end.
  The year record holds the local `start` and `end` boundaries, named months,
  leap status, solstice placement, and the opening and exclusive ending
  lunation indexes `startK` and `endK`. The separate result from
  `getGermanicYearBoundaries()` exposes the two Afteryule Full Moon events
  as `start` and `end` and the corresponding year boundaries as
  `startSunset` and `endSunset`. `getAfteryuleFullMoon(solsticeYear, location)`
  returns the first month's Full Moon from the local year `solsticeYear + 1`.
- The December solstice is assigned to the closest opening. Ereryule Night 19
  or later, or any Afteryule night, makes the following Germanic year
  intercalary. Earlier Ereryule assignments are normal. Other months such as
  Blotemonth classify as normal with `UNUSUAL_SOLSTICE_MONTH` in
  `classifySolstice()`. The year builder stores the result, and
  `isLeapYear()` reads it from the same local record.
- Normal years have 12 months. Intercalary years insert Threelitha between
  Ererlitha and Afterlitha for 13. Named months are built from consecutive
  lunations and checked for adjoining endpoints. The name tables, including
  Old English spellings, live in `Year.js`.
- `getMoonName()` maps a lunation's `k` relative to Yulemoon, with Leapmoon
  inserted between Flower Moon and Lithamoon in intercalary years.
  `reckon()` supplies the selected calendar month's `k` and the user's
  location for the displayed moon name. Its `moon` object comes directly
  from the physical sky observation for the requested instant.

## Holytides and weeks

Yule belongs to Afteryule, Easter to Eastermonth, Midsummer to Afterlitha, and
Winter Nights to Winterfull. Each Holytide starts at the opening assigned
to its month's Full Moon. Adjacent Holytide lookup reads the previous local
year's anchors when available before Yule. After Winter Nights it builds
the next Afteryule from the current year's ending boundary and uses that
month's assigned Full Moon opening. Early dates in 2025 can lack a previous
anchor.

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

Use [TESTING.md](../../TESTING.md) for the active suites, browser checks,
and reconciliation scope. For code changes, start with the affected module
and check the public facade when callers depend on the result. Inspect exact
boundary instants and preserve diagnostics for unresolved reconstruction.
The Lake Arrowhead audit covers all 175 production named years, 2025–2199.
The last reconciliation against production found zero differences.
[Saved nautical audit](data/nautical-calendar-audit.json)
