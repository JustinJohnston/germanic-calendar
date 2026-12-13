# AGENTS.md --- Germanic Calendar Codex Instructions

## Accepted boundary rules and validation scope

Each solar cycle contributes one boundary: descending solar-center altitude
-12 degrees, otherwise post-noon solar azimuth 225 degrees (reconstructed
nattmal). There is no sunset prerequisite or midnight fallback. Ordinary dates belong to the interval that starts at the latest opening at or before the query. Astronomical events use the nearest opening, with the earlier one winning a tie.
`getGermanicNightStart()` is inclusive; `getNextGermanicNightStart()` is
strictly later than its input.

Weekday names advance once per boundary using the following weekday of the
owning solar noon, even when twilight ends after civil midnight.

`reckon()` returns `germanicNightStart` with `name`, `date`, and `julianDay`.
The name identifies `Nautical Twilight` or `Nattmal`. Physical sunrise/sunset outputs
remain null when absent. Legacy `startSunset`/`endSunset` fields may contain
generic night boundaries; retain these public names for compatibility.

Agreed validation covers existing ordinary-location cases and Tromso
(69.6492, 18.9553, Europe/Oslo), including 2025-2026 local dates, normal/leap
Germanic years, polar summer/winter, and transitions. Broader locations and
independent astronomical validation are outside this agreed update. See
`TESTING.md` and `Calendar.tromso.test.js` for coverage.


Read `docs/Architecture.md` before making architectural
or domain-level changes.

## Project architecture

Preserve this dependency direction:

``` text
Astronomy.js → Calendar.js → GermanicCalendarUI.js → React/UI
```

-   `Astronomy.js` calculates physical astronomy and must remain
    culture/calendar-neutral.
-   `Calendar.js` interprets astronomy according to the Germanic
    calendar rules.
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

The year is derived from:

``` text
winter solstice
→ first New Moon after solstice
→ first Full Moon after that New Moon
→ Afteryule Full Moon
```

Afteryule may occur in January or early February. Never hard-code it to
January.

A Full Moon identifies a Germanic month, but the actual month begins at
the **night boundary closest to that Full Moon**.

Year boundaries therefore carry both Full Moon events and their
associated night boundaries (astronomical darkness or nattmal).

## Leap year

Current rule:

``` text
225° < cycleAngle < 350° → leap year
otherwise → normal year
```

This supersedes older illumination/phase-threshold experiments.

Leap years must align with 13 lunations; normal years with 12. Preserve
the boundary-correction logic that protects this invariant.

## Months

Normal sequence:

``` text
Afteryule
Cakemonth
Hrethemonth
Eastermonth
Threemilkmonth
Ererlitha
Afterlitha
Weedmonth
Holymonth
Winterfull
Blotemonth
Ereryule
```

Leap years insert `Threelitha` between `Ererlitha` and `Afterlitha`.

Do not silently ignore a mismatch between the Full Moon count and the
selected month-name count.

## Moon names

Moon names belong to **lunations**, not Germanic months.

A lunation begins at New Moon, reaches Full Moon, and ends at the next
New Moon. A Germanic month begins near the Full Moon. Therefore the
named moon can begin during the preceding Germanic month and continue
into the next one.

`Calendar.getMoonName()` maps lunation `k` relative to the Yulemoon
sequence.

Normal moon-name sequence:

``` text
Yulemoon
Snow Moon
Lentenmoon
Eastermoon
Hare Moon
Flower Moon
Lithamoon
Grain Moon
Barley Moon
Wintermoon
Goremoon
Oak Moon
```

Leap years insert `Leapmoon` between `Flower Moon` and `Lithamoon`.

Do not tie moon-name changes directly to Germanic month boundaries.

## Nights and weeks

The calendar uses night-first reckoning:

``` text
astronomical darkness (or nattmal when absent) → beginning of a new Germanic night
```

Night 1 begins at the night boundary that opens the month.

Germanic week reckoning uses a continuous seven-night rhythm.

For the first eight weeks after the previous anchor, count forward.
After Week 8, change the wording to a countdown toward the next anchor
without resetting the seven-night rhythm.

Anchor interpretation:

``` text
Winter Nights → Winter
Easter        → Summer
Yule          → Yule
Midsummer     → Midsummer
```

The first two are seasonal anchors; the latter two are Holytide anchors.

## Holytides

Current mappings:

``` text
Yule          → Afteryule
Easter        → Eastermonth
Midsummer     → Afterlitha
Winter Nights → Winterfull
```

A Holytide begins at the same opening night boundary as its associated month.

## Calendar.reckon()

Treat `Calendar.reckon(date, location)` as the main calendar result
compiler for the UI.

Its current result includes:

``` text
date
germanicYear
boundaries
germanicYearMonths
germanicMonth
germanicNightStart
germanicNightNumber
germanicWeekday
germanicWeek
germanicWeekPhase
adjacentHolytides
nightsSincePreviousHolytide
nightsUntilNextHolytide
moonName
moon
leapYear
sunrise
sunset
seasonalEvents
```

When extending `reckon()`, reuse data already calculated in the
function. Pass cached/shared values such as boundaries, months, night
start, adjacent Holytides, and night counts into helpers where supported
instead of recalculating them.

Keep model calculation in `Calendar.js`; keep user-facing wording in the
UI layer.

## Testing

After a meaningful change, run a focused test.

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
