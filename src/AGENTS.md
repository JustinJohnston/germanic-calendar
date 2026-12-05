# AGENTS.md --- Germanic Calendar Codex Instructions

## Night boundaries and event assignment

Each resolved solar cycle opens at the descending solar-center crossing at
−12° (Nautical Twilight), or at the post-noon 225° solar azimuth crossing
(Nattmal) when the altitude crossing is absent. The calculation uses solar
geometry independently of sunrise and sunset. The altitude branch retains
the existing `astronomical_darkness` method value.

`getGermanicNightStart()` finds the latest opening at or before the query.
`getNextGermanicNightStart()` finds the first opening strictly after it.
An ordinary date belongs to the interval from its containing opening up
to the next opening. Astronomical events use the nearest opening, with
the earlier opening winning a tie. See the month synchronization rule
below for the Full Moon continuity exception.

Weekday names advance once per boundary using the following weekday of the
owning solar noon, even when twilight ends after civil midnight.

Read [Architecture.md](docs/Architecture.md) before making architectural
or domain-level changes.

## Project architecture

Preserve the production call path and module responsibilities.

``` text
App.jsx → GermanicCalendarUI.getDisplay() → Calendar.reckon()
```

-   `Astronomy.js` supplies calendar-neutral astronomy, including Yallop
    crescent visibility.
-   `Calendar.js` is the public facade and assembles the reckoning result.
-   `Night.js` owns openings and event assignment, `Month.js` owns month
    construction and reconstruction, `Year.js` owns naming, intercalation,
    and Holytides, and `Week.js` owns weekdays and week reckoning.
-   `GermanicCalendarUI.js` formats calendar results for presentation.
-   React renders/interacts; it should not duplicate astronomy or
    calendar logic.

Do not collapse these layers merely to simplify the code.

## Working style

This is also a JavaScript/astronomy learning project. Prefer
understandable, incremental code over clever abstraction.

Before editing:

1.  Inspect the current source.
2.  Trace existing functions and data flow.
3.  Determine which layer owns the requested behavior.
4.  Reuse existing calculations where possible.
5.  Make the smallest appropriate change.

Do not perform broad refactors, architecture migrations, TypeScript
migrations, framework changes, or replacement of the astronomy engine
unless explicitly requested.

Preserve explanatory comments and stable terminology.

If asked only to review, inspect, explain, or test, do not modify files.

## Astronomy rules

The in-house astronomy engine is intentional and is primarily based on
Jean Meeus, *Astronomical Algorithms*.

Do not replace it with an external astronomy library/API. External
sources may be used to validate results.

Preserve:

-   UTC/Julian-oriented astronomical calculations;
-   Delta T;
-   lunation number `k`;
-   boundary verification for current lunations;
-   on-demand event-range calculation;
-   location-sensitive solar events;
-   previous/next sunset functionality.

Do not add Germanic names, holidays, leap rules, or cultural
interpretation to `Astronomy.js`.

## Germanic year

[Year.js](calendar/Year.js) reconstructs Ereryule 2024 (`k = 308`) at
the selected location and builds named years 2025–2199 forward from it.
Each year begins on Afteryule Night 1 and ends at the next Afteryule
opening. Named-year lookup includes the start and excludes the end.
Preserve the distinction between the Afteryule Full Moon events and the
year openings exposed by `getGermanicYearBoundaries()`.

## Leap year

Assign the December solstice to its nearest opening. An assignment on
Ereryule Night 19 or later, or on any Afteryule night, makes the following
Germanic year intercalary. Earlier Ereryule nights give a normal year.
For other months, `classifySolstice()` returns a normal classification
with `UNUSUAL_SOLSTICE_MONTH`.

Build 12 consecutive lunations in a normal year and 13 in an intercalary
year. Preserve continuity between their boundaries.

## Months

The name tables live in [Year.js](calendar/Year.js). Intercalary years insert
`Threelitha` between `Ererlitha` and `Afterlitha`.

[Month.js](calendar/Month.js) builds continuous months of 29 or 30 nights.
Night 1 starts at the month's opening. Night numbering follows the
ordered solar-cycle openings, and the month's end is exclusive. An
assigned Full Moon on Night 14 or earlier gives 29 nights. A later
assignment gives 30. A would-be 30-night month shortens to 29 when a valid
Yallop category A observation finds a waxing Moon with at least 2%
illumination and its best time is assigned to Night 30.

Synchronization targets Full Moon Nights 14–16. A provisional Night 13
or 17 placement can shift an opening by one night. When the provisional
start already equals the previous month's end, the month can keep that
start and use the other opening bracketing the Full Moon if it restores
Nights 14–16 and is at most 60 seconds farther from the Full Moon than
the nearest opening.
Preserve diagnostics for unresolved reconstruction and continuity
conflicts.

## Moon names

`Calendar.getMoonName()` maps lunation `k` relative to Yulemoon. The name
tables live in [Year.js](calendar/Year.js). Intercalary years insert
`Leapmoon` between `Flower Moon` and `Lithamoon`.

`reckon()` uses the selected Germanic month's `k` for the displayed moon
name. Its `moon` object describes the physical sky at the query instant.

## Weeks

Count seven-night intervals from the previous Holytide. The first eight
weeks count forward. After 56 elapsed nights, switch to a countdown
toward the next Holytide while preserving the week-start rhythm. Dates
before the first available Yule anchor can have a named year with a null
week and week phase.

Anchor interpretation:

``` text
Winter Nights → Winter
Easter        → Summer
Yule          → Yule
Midsummer     → Midsummer
```

The first two are seasonal anchors; the latter two are Holytide anchors.

## Holytides

The four Holytides pair with these months.

``` text
Yule          → Afteryule
Easter        → Eastermonth
Midsummer     → Afterlitha
Winter Nights → Winterfull
```

A Holytide starts at the opening assigned to its month's Full Moon.

## Calendar.reckon()

Treat `Calendar.reckon(date, location)` as the main calendar result
compiler for the UI.

Both result paths include the date, physical Moon, night opening
(`germanicNightStart`), weekday, lunar events, sunrise, and sunset. The
night opening includes `name`, `date`, and `julianDay`. Physical sunrise
and sunset are selected from the location's local civil day and are null
when absent. Returned lunar and seasonal events carry `assignedOpening`.

-   Named reckoning returns `valid: true` and `namingDiagnostic: null`
    with year boundaries, named months, the selected month and night,
    leap status, moon name, adjacent Holytides, night counts, week
    context, and seasonal events. Preserve the compatibility names
    `startSunset` and `endSunset` for the actual year openings.
-   A coded failure in named reckoning calls `reckonObserved()` and
    returns its result as `reconstruction`. The fallback has a
    `namingDiagnostic` and can return `valid: true` with an unnamed month
    and night. The named year, leap status, and moon name are null.
    Check both `valid` and `namingDiagnostic`. Uncoded errors propagate.

When extending `reckon()`, reuse data already calculated in the
function. Pass cached/shared values such as boundaries, months, night
start, adjacent Holytides, and night counts into helpers where supported
instead of recalculating them.

Keep calendar rules in the calendar modules and user-facing wording in
`GermanicCalendarUI.js`.

## Testing

After a meaningful change, run a focused test.

See [TESTING.md](../TESTING.md) for the active Night, Month, Year, Week,
Yallop, and production suites. The Night suites cover Tromsø. The
2025–2199 reconciliation covers the named-year sequence at Lake Arrowhead.

Prefer tests that expose the relevant intermediate values, especially:

-   dates and UTC strings;
-   Julian Days;
-   lunation `k`;
-   Full Moon/New Moon boundaries;
-   Germanic year start/end;
-   month opening boundaries;
-   leap status;
-   Holytide anchors;
-   week phase and anchor;
-   `reckon()` output.

Test boundary instants as well as ordinary dates.

When modifying astronomical mathematics, distinguish an actual bug from
an expected approximation difference before changing formulas.

## Reporting changes

After editing, report:

-   files changed;
-   behavior changed;
-   tests/build run;
-   result;
-   remaining uncertainty.

Do not claim a planned feature is implemented unless it exists in the
current repository.

If the current source directly conflicts with the handoff because the
source is newer, flag the conflict and treat the newer source as
authoritative rather than silently reverting it.
