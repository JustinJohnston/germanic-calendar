Production promotion accepted November 2, 2026: Calendar now uses the audited -12-degree Nautical Twilight boundary and nautical month/year context. The 225-degree fallback, nearest-opening ownership, astronomy formulas and Ereryule-19 leap rule are unchanged. Earlier review statements below describe the pre-promotion state.

# Germanic Calendar Project --- Architecture and AI Handoff

## Proposed -12-degree boundary review

A separate NauticalCalendar candidate recalculates night openings at -12 degrees,
retaining the 225-degree fallback and nearest-opening event ownership. Production
context remains on the accepted -18-degree sequence pending acceptance. See
[Nautical boundary review](Nautical_Boundary_Review.md) for the complete comparison.


## Accepted boundary rules and validation scope

Each solar cycle contributes one boundary: descending solar-center altitude
-18 degrees, otherwise post-noon southwest solar azimuth 225 degrees (nattmal).
No sunset prerequisite or midnight fallback applies. Astronomical instants belong
to the closest opening (earlier on an exact tie). Months follow the accepted
29/30-night observational policy; full moons fall on Nights 14-16.
`getGermanicNightStart()` is inclusive; `getNextGermanicNightStart()` is
strictly later than its input.

Weekday names advance once per boundary, using the following local weekday
of the owning solar noon, including boundaries after civil midnight.

`reckon()` returns `germanicNightStart` with `name`, `date`, and `julianDay`.
The name identifies `Astronomical Darkness` or `Nattmal`. Physical sunrise/sunset outputs
remain null when absent. Legacy `startSunset`/`endSunset` fields may contain
generic night boundaries; retain these public names for compatibility.

Agreed validation covers existing ordinary-location cases and Tromso
(69.6492, 18.9553, Europe/Oslo), including 2025-2026 local dates, normal/leap
Germanic years, polar summer/winter, and transitions. Broader locations and
independent astronomical validation are outside this agreed update. See
`TESTING.md` and `Calendar.tromso.test.js` for coverage.


**Status:** Boundary rules updated September 27, 2026\
**Original source basis:** `Astronomy(20260915-021628).js`,
`Calendar(20260915-021618).js`, `GermanicCalendarUI(2).js`

## Production policy accepted November 1, 2026

This section supersedes older month-opening, solstice-angle and festival rules below.
`Calendar.js` is the production facade over `ObservationalCalendar.js`.
`CalendarCore.js` contains shared physical-boundary/counting helpers and archived
legacy algorithms used only by baseline tests. Production year/month APIs override
those archived algorithms; do not import the core as the application calendar.

Astronomical event ownership uses the closest opening with earlier ties; ordinary
clock queries use their containing night. Classify the following year only after
assigning the winter solstice: Ereryule Night 19 or later, or any Afteryule night,
is intercalary. Earlier assignments, including Blotemonth, are normal. Months
retain audited full-moon/crescent regulation and reconstruction diagnostics.
Holytides use the assigned full moon opening of their named month, rather than Night 1.

Generated calibrated context covers Germanic years 1900-2199 at 34.2257,
-117.189, America/Los_Angeles. Runtime reconstruction checks established month
endpoints; conflicts produce diagnostics. Names and leap status are withheld when
that context is unavailable, including other locations. Bounded independent
reconstruction remains available outside this scope. This does not claim every
historical lunation has a unique reconstruction. See
[production integration](Observational_Production_Integration.md).

## 1. Purpose

This document orients an AI coding agent---especially Codex working
inside VS Code---to the intentions, architecture, domain rules, and
current implementation of the Germanic Calendar project.

The project has two simultaneous goals:

1.  Build a functioning astronomy-driven Germanic lunar calendar.
2.  Remain a learning project in which the developer understands the
    JavaScript, astronomical mathematics, calendar logic, and
    architectural decisions.

Preserve the existing architecture unless the developer explicitly
requests an architectural change. Do not propose or perform broad
rewrites merely because another design is more conventional, shorter,
more abstract, or more familiar.

When a defect is found, explain it and prefer the smallest appropriate
correction.

## 2. Core Architecture

The intended dependency direction is:

``` text
Astronomy.js
    ↓
Calendar.js
    ↓
GermanicCalendarUI.js
    ↓
React/application interface
```

The lower layers must not acquire knowledge that belongs to the layers
above them.

### Astronomy.js --- physical astronomy

Primary question:

> What is happening in the heavens?

`Astronomy.js` calculates physical astronomical state and events. It
must remain calendar-neutral and culture-neutral.

It may calculate:

-   astronomical time;
-   Julian Day and Julian Century;
-   Delta T;
-   solar position and solar events;
-   lunar position, phase, illumination, movement, and age;
-   lunations and phase events;
-   seasonal events;
-   sunrise, solar noon, and sunset;
-   previous and next sunset for a location.

It must not decide:

-   Germanic year boundaries;
-   Germanic month names;
-   Germanic moon names;
-   leap-year cultural rules;
-   Holytides;
-   Germanic week reckoning;
-   user-facing cultural wording.

The astronomy engine is deliberately in-house and primarily Meeus-based.
External astronomy libraries or services may be used for validation, but
should not silently replace it.

### Calendar.js --- Germanic cultural reckoning

Primary question:

> How does the Germanic system reckon time according to the sun and
> moon?

`Calendar.js` consumes astronomy and applies the project's
cultural/calendar rules. This is where Germanic year boundaries, leap
status, months, moon names, nights, weekdays, Holytides, weeks, and
cultural interpretation belong.

`Calendar.observe(date, location)` currently passes through
`Astronomy.observe(date, location)`. The main cultural result compiler
is now `Calendar.reckon(date, location)`.

### GermanicCalendarUI.js --- presentation

This layer converts calendar results into user-facing wording. It must
not become a second calendar engine and must not independently perform
astronomy.

It currently concentrates on formatting Germanic week-phase output,
including ordinal wording, singular/plural handling, and the distinction
between seasonal and Holytide anchors.

## 3. Coding-Agent Rules

When modifying this repository:

1.  Inspect the current implementation before proposing changes.
2.  Identify which architectural layer owns the requested behavior.
3.  Reuse existing public behavior where reasonable.
4.  Prefer extension and localized correction over rewrite.
5.  Preserve working astronomical calculations unless the task
    specifically concerns them.
6.  Preserve explanatory comments; they are part of the project's
    learning/design record.
7.  Preserve stable terminology.
8.  Add or run focused tests after meaningful changes.
9.  Do not edit files when the developer asked only for inspection or
    explanation.
10. Stay within the requested scope.

Do not casually migrate the project to TypeScript, introduce a new
state-management framework, replace the class architecture, replace the
astronomy engine, or reorganize the repository.

## 4. Astronomy Public Observation Model

The central astronomy entry point is:

``` js
Astronomy.observe(date, location)
```

It produces a `Sky` observation containing:

``` text
time
location
sun
moon
currentLunation
solarEvents
lunarEvents
```

This is a physical observation, not a Germanic calendar result.

The current observation pipeline is conceptually:

``` text
Date + Location
      ↓
Time / Julian Day / Julian Century
      ↓
Sun
      ↓
Moon
      ↓
Current Lunation
      ↓
Solar + Lunar Events
      ↓
Sky
```

`Calendar.js` may inspect this object and apply cultural meaning
afterward.

## 5. Astronomical Time and Accuracy

Important astronomy functions include:

``` js
getJulianDay(date)
julianDayToDate(julianDay)
getJulianCenturies(julianDay)
calculateDeltaT(date)
```

Astronomical calculations use UTC-oriented JavaScript `Date` methods to
avoid accidental dependence on the computer's local civil-calendar
fields.

Delta T is retained because calculated lunar and seasonal events
originate in dynamical-time calculations and must be converted
appropriately for UT-compatible event times.

Do not remove Delta T merely because results appear close without it.

The engine uses analytical astronomical approximations. Small stable
differences from a high-precision ephemeris are not automatically
defects. Distinguish an actual algorithmic error from expected
approximation differences before altering formulas.

## 6. Lunar Architecture

Lunations are identified by lunation number `k`.

The engine supports calculation of individual lunations and lunar phase
events, including:

``` text
newMoon
firstQuarter
fullMoon
thirdQuarter
```

The project deliberately favors **on-demand range calculation** rather
than fixed arrays of previous and upcoming lunations.

Use:

``` js
Astronomy.getLunarEventsBetween(startDate, endDate)
```

when a caller needs lunar events over a requested range.

Do not reintroduce fixed `previousLunations` or `upcomingLunations`
arrays as the default architecture.

The current lunation-selection logic verifies the estimated lunation
against actual New Moon boundaries so that `k` remains correct around
boundary instants.

## 7. Seasonal and Solar Events

Seasonal events are available through year/range calculations,
including:

``` js
Astronomy.getSeasonalEventsBetween(startDate, endDate)
```

Seasonal calculations are based on Meeus-style equinox/solstice
estimates, periodic correction, and Delta T conversion.

Solar events are location-sensitive. `Astronomy.observe()` calculates
the solar events relevant to the requested date/location, including
sunrise, solar noon, and sunset under normal conditions.

The astronomy engine also exposes previous/next sunset lookup for physical
events, and generic solar evening altitude/azimuth crossings for Calendar's
darkness/nattmal interpretation. See `Night_Boundaries.md` for the current rule.

Location is therefore a domain input, not merely UI metadata.

## 8. Germanic Year Rule

The calendar associates the beginning of a Germanic year with
Yule/Afteryule.

The astronomical sequence is:

``` text
December winter solstice
        ↓
first New Moon after the solstice
        ↓
first Full Moon after that New Moon
        ↓
Afteryule Full Moon
```

`Calendar.getAfteryuleFullMoon(year)` searches from the relevant winter
solstice through March 1 of the following civil year. This allows
Afteryule to occur in January or, in some years, early February.

Never hard-code Afteryule to January.

## 9. Full Moon vs. Calendar Boundary

A critical distinction must be preserved:

-   the Full Moon astronomically identifies the month;
-   the actual Germanic month begins at the **night boundary closest in time to
    that Full Moon**.

`Calendar.getGermanicMonthStart(fullMoon, location)` compares the
previous and next night boundaries surrounding the Full Moon and selects
whichever is temporally closer.

Each solar cycle uses descending -18-degree darkness when available,
otherwise post-noon 225-degree azimuth (nattmal). The closest boundary wins;
a tie selects the earlier boundary. Lunar anchors and month selection are unchanged.

`getGermanicYearBoundaries()` returns both astronomical and night
boundaries:

``` text
start
startSunset
end
endSunset
```

The function also corrects candidate year boundaries sequentially so
that a corrected ending boundary becomes the next year's starting
boundary.

## 10. Leap-Year Rule

The current validated leap rule is based on the Moon's `cycleAngle` at
the winter solstice preceding the start of the Germanic year.

``` text
NORMAL:
cycleAngle <= 225°
or
cycleAngle >= 350°

LEAP:
225° < cycleAngle < 350°
```

This supersedes older experimental illumination/phase-threshold rules.

The boundary logic also verifies the expected lunation count so that a
leap year does not accidentally receive 12 moons while a neighboring
normal year receives 13.

Do not substitute an older leap rule unless the developer explicitly
reopens that design question.

## 11. Germanic Months

Normal year:

1.  Afteryule --- Æfterra Ġēola
2.  Cakemonth --- Solmōnaþ
3.  Hrethemonth --- Hrēþmōnaþ
4.  Eastermonth --- Ēostremōnaþ
5.  Threemilkmonth --- Þrimilcemōnaþ
6.  Ererlitha --- Ærra Līþa
7.  Afterlitha --- Æftera Līþa
8.  Weedmonth --- Ƿēodmōnaþ
9.  Holymonth --- Hāligmōnaþ
10. Winterfull --- Ƿinterfylleþ
11. Blotemonth --- Blōtmōnaþ
12. Ereryule --- Ærra Ġēola

Leap year inserts:

``` text
Threelitha — Þrilīþa
```

between Ererlitha and Afterlitha.

`getGermanicYearMonths()` maps the year's chronological Full Moons to
the selected month-name array and stores the Full Moon and calculated
night-boundary start with each month.

`getGermanicMonth()` selects the current month using half-open night-boundary
boundaries:

``` text
month.start <= requested time < next month.start
```

with the Germanic year ending at `boundaries.endSunset`.

The month count and Full Moon count are domain invariants. Do not hide a
mismatch with a silent fallback.

## 12. Moon Names Are Lunation Names, Not Month Names

The current code deliberately separates **moon/lunation names** from
**Germanic month names**.

This distinction exists because a lunation begins at New Moon, reaches
Full Moon later, and continues until the next New Moon, while a Germanic
month begins at the night boundary closest to the Full Moon.

Consequently, a named moon can begin during one Germanic month and reach
its Full Moon near the beginning of the next Germanic month. Do not
force moon names to change at month boundaries.

`Calendar.getMoonName(lunation, year, boundaries)` determines the name
from the lunation's `k` relative to the Yulemoon/year lunation sequence.

Normal sequence:

1.  Yulemoon
2.  Snow Moon
3.  Lentenmoon
4.  Eastermoon
5.  Hare Moon
6.  Flower Moon
7.  Lithamoon
8.  Grain Moon
9.  Barley Moon
10. Wintermoon
11. Goremoon
12. Oak Moon

Leap sequence inserts:

``` text
Leapmoon
```

between Flower Moon and Lithamoon.

Each moon-name entry may also contain `otherNames`.

This is a deliberate solution to the discrepancy between lunation
boundaries and Germanic month boundaries.

## 13. Germanic Night Reckoning

The calendar follows night-first reckoning.

``` text
astronomical darkness (or nattmal when absent) → beginning of the new Germanic night
```

`getGermanicNightStart(date, location)` uses the most recent night boundary at
or before the requested moment.

Night 1 of a month begins at the same night boundary selected as that month's
start.

`getGermanicNightNumber()` counts backward through night boundaries until
it reaches the current month's opening boundary.

Do not replace this with a simple civil-date subtraction: sunset timing
is location-dependent and can cross UTC date boundaries.

## 14. Weekdays

The calendar contains Germanic weekday metadata and maps the requested
Germanic night to its weekday.

`getGermanicWeekday(date, location, nightStart)` can reuse a previously
calculated `nightStart`, avoiding unnecessary repeated boundary work
inside `reckon()`.

The weekday label is associated with the night-first calendar reckoning.
Preserve the existing implementation unless the developer explicitly
revisits the weekday model.

## 15. Holytides

Four Holytides are currently modeled:

``` text
Yule          → Afteryule
Easter        → Eastermonth
Midsummer     → Afterlitha
Winter Nights → Winterfull
```

Each Holytide begins at the opening boundary of its associated Germanic
month.

A Holytide object contains calendar-relevant information including its
name, associated month, Full Moon, and opening boundary.

`getAdjacentHolytides()` determines the previous and next Holytide for a
requested date. At the end of the current Germanic year, the next Yule
is represented using the ending Germanic-year boundary.

The calendar can count actual Germanic nights since the previous
Holytide and until the next Holytide using previous/next night-boundary
traversal.

## 16. Germanic Week Reckoning

The week system is a continuous seven-night rhythm anchored to
Holytides/seasons rather than a conventional fixed civil-week
presentation.

`getCurrentGermanicWeek()` returns information including:

``` text
anchorHolytide
completeWeeks
nightsIntoWeek
start
```

The presentation phase has two modes.

### Forward phase

For the first eight weeks after the previous anchor:

``` text
weekNumber = floor(nightsSince / 7) + 1
```

The result is:

``` text
phase: "forward"
anchor
reckoningAnchor
weekNumber
weekStart
```

### Countdown phase

After Week 8, wording switches toward the next anchor without resetting
the underlying seven-night rhythm.

The result is:

``` text
phase: "countdown"
anchor
reckoningAnchor
weeksUntil
remainingNights
weekStart
```

Anchor interpretation:

``` text
Winter Nights → season: Winter
Easter        → season: Summer
Yule          → holytide: Yule
Midsummer     → holytide: Midsummer
```

The wording change does not reset the week rhythm.

## 17. UI Week Formatting

`GermanicCalendarUI.formatWeekPhase(weekPhase)` is responsible for
presentation.

Current intended patterns include:

``` text
1st week of Winter
3 weeks since Yule
2 weeks, 4 nights until Easter
```

Seasonal forward phases use ordinal wording such as `1st`, `2nd`, `3rd`,
etc.

Holytide forward phases use `week/weeks since`.

Countdown phases use `week(s)` and `night(s) until`.

Keep this wording logic out of `Calendar.js` unless a value is genuinely
part of the calendar model rather than presentation.

## 18. Calendar.reckon() Is the Main Calendar Result Compiler

`Calendar.reckon(date, location)` is now implemented and should be
treated as the main entry point for the application/UI when requesting
an interpreted Germanic date.

It deliberately gathers reusable information once and passes it into
lower helpers where supported.

The current process is broadly:

``` text
date + location
      ↓
Calendar.observe()
      ↓
sky / sunrise / sunset
      ↓
Germanic year boundaries
      ↓
leap status
      ↓
seasonal events for Germanic year
      ↓
Germanic year months
      ↓
Germanic night start
      ↓
current Germanic month
      ↓
moon/lunation name
      ↓
night number + weekday
      ↓
adjacent Holytides
      ↓
nights since / until
      ↓
current week + week phase
      ↓
completed reckoning object
```

The current return object is:

``` js
{
    date,
    germanicYear,
    boundaries,
    germanicYearMonths,
    germanicMonth,
    germanicNightStart,
    germanicNightNumber,
    germanicWeekday,
    germanicWeek,
    germanicWeekPhase,
    adjacentHolytides,
    nightsSincePreviousHolytide,
    nightsUntilNextHolytide,
    moonName,
    moon: sky.moon,
    leapYear,
    sunrise,
    sunset,
    seasonalEvents
}
```

This is an important architectural milestone. UI code should normally
consume this result rather than independently reconstructing the same
calendar calculations.

If new UI-required cultural data is needed, first consider whether
`reckon()` should compile it from an existing Calendar/Astronomy
function.

## 19. Performance / Reuse Pattern in reckon()

Recent work deliberately reduces duplicate expensive calculations by
computing shared data once and passing it into helper functions.

Examples include reusing:

-   `boundaries`;
-   `leapYear`;
-   `germanicYearMonths`;
-   `germanicNightStart`;
-   `adjacentHolytides`;
-   night counts;
-   the current week.

Continue this pattern. Do not make every helper recalculate the entire
year, month set, or boundary chain when the caller already has the
required object.

At the same time, helper defaults that calculate missing optional inputs
remain useful for independent calls and testing.

## 20. Current UI Data Available From reckon()

The current result compiler already provides the core information needed
for the planned current-date display:

-   requested modern `date`;
-   Germanic year;
-   astronomical and night year boundaries;
-   leap-year status;
-   all Germanic months for the year;
-   current Germanic month;
-   current Germanic night number;
-   Germanic weekday;
-   current Germanic week;
-   formatted-week source data (`germanicWeekPhase`);
-   previous/next Holytides;
-   night counts since/until those Holytides;
-   current moon/lunation name;
-   current physical Moon object, including astronomy-derived
    phase/illumination information;
-   sunrise;
-   sunset;
-   seasonal events for the Germanic year.

Presentation formatting still belongs in the UI layer.

## 21. Current Implementation vs. Future Application Work

Implemented in the current source basis:

-   calendar-neutral astronomy engine;
-   Julian/UTC astronomical time handling;
-   Delta T;
-   solar calculations;
-   lunar calculations;
-   current lunar phase/illumination/cycle information;
-   lunation `k` and phase-event calculations;
-   on-demand lunar-event ranges;
-   seasonal-event ranges;
-   sunrise/solar noon/sunset;
-   previous/next sunset;
-   Afteryule calculation;
-   corrected Germanic year boundaries;
-   current leap-year rule;
-   12/13 month mapping;
-   darkness-or-nattmal night boundaries and closest-boundary month openings;
-   current month lookup;
-   separate lunation-based moon-name system;
-   night-first reckoning;
-   Germanic night number;
-   Germanic weekday;
-   four Holytides;
-   adjacent Holytides;
-   nights since/until Holytides;
-   continuous seven-night week reckoning;
-   eight-week forward/countdown phase switch;
-   week-phase UI wording;
-   `Calendar.reckon()` result compilation;
-   sunrise, sunset, seasonal events, leap status, moon data, and year
    data exposed through `reckon()`.

Still application/UI work rather than something to assume complete
merely because the model data exists:

-   polished current-date React display;
-   visual Moon rendering;
-   full user-facing year view;
-   date search/conversion interface;
-   richer month/reference information;
-   final local-date/time formatting and presentation decisions.

Headblote has been discussed in earlier project history, but an agent
must inspect the current repository before treating it as an active
implemented feature.

## 22. Historical Decisions That Are Superseded

### Old leap-year thresholds

Older experiments used different phase/illumination thresholds near
winter solstice.

Current rule:

``` text
225° < cycleAngle < 350° → leap
```

Use the current rule.

### Fixed lunation history/forecast arrays

Earlier designs considered storing fixed previous/upcoming lunation
arrays.

Current architecture:

``` text
calculate requested lunar ranges on demand
```

Do not restore fixed arrays as the default.

### Moon names tied directly to months

Moon names are now associated with lunations by `k`, not forced to
change at Germanic month starts.

This is necessary because the New Moon begins the named lunation before
the Full Moon that marks the following Germanic month boundary.

## 23. Stable Terminology

Preserve these terms unless a deliberate rename is discussed:

``` text
Julian Day
Julian Century
Delta T
lunation
lunation number k
lunar event
cycle angle
seasonal event
Afteryule Full Moon
Germanic year boundary
Germanic month start
Germanic night
Holytide
reckoning anchor
week phase
Yulemoon
```

Avoid changing names from explanation to explanation. This project uses
terminology as part of its conceptual model.

## 24. Error Handling and Domain Invariants

Do not replace meaningful invariant checks with silent fallback behavior
unless the domain defines a fallback.

Examples of conditions that should remain explicit include:

-   unknown seasonal-event type;
-   unknown Germanic reckoning anchor;
-   inability to establish/correct a required year boundary;
-   disagreement between the selected month-name count and the year's
    Full Moon count.

Errors that expose a broken calendar invariant are useful.

## 25. Testing Philosophy

The project favors focused, inspectable tests.

When changing behavior:

1.  Test the smallest affected subsystem first.
2.  Print concrete dates, Julian Days, `k` values, boundaries, and
    relevant objects where useful.
3.  Test boundary instants, not only ordinary mid-range dates.
4.  For astronomical math, compare against a trusted external reference
    where appropriate.
5.  For calendar logic, verify that the astronomical event and the
    cultural boundary remain distinct.
6.  Run the application/build after code changes.

Console tests are useful because the developer is learning and wants to
see the actual data flow, not only a pass/fail assertion.

Automated tests can be added later without eliminating inspectable
diagnostic tests.

## 26. Guidance for Codex When Working With the Developer

The developer wants to understand the code rather than have an AI
silently redesign it.

When helping:

-   explain what a function does and why;
-   show the data flow;
-   identify JavaScript built-ins when relevant;
-   prefer incremental implementation;
-   keep formulas explicit;
-   keep terminology stable;
-   provide a concrete test after meaningful changes;
-   avoid changing unrelated systems in the same task;
-   do not edit when asked only to review;
-   report exactly which files and behavior changed.

When the developer supplies a newer source file, the newer source takes
precedence over this document where there is a direct conflict. This
handoff records design intent; it is not permission to ignore later
code.

## 27. Recommended Codex Workflow

Before modifying a feature:

``` text
1. Read AGENTS.md.
2. Read this handoff.
3. Inspect the current source files involved.
4. Identify the owning layer.
5. Trace existing functions/data before adding new logic.
6. State any architectural conflict before making a broad change.
7. Make the smallest appropriate implementation.
8. Run a focused test/build.
9. Report files changed, behavior changed, tests run, and uncertainty.
```

For architectural work, an appropriate inspect-first instruction is:

> Read AGENTS.md and the Germanic Calendar AI handoff, then inspect the
> relevant current source files. Do not modify anything yet. Explain
> which layer owns the requested feature, which existing functions
> should be reused, and whether the proposal conflicts with an
> established project rule.

## 28. Layer Ownership Examples

### Astronomy.js

Appropriate:

-   refine lunar position;
-   add a physical astronomical event;
-   improve sunrise/sunset calculation;
-   calculate an arbitrary event range;
-   correct Julian/Delta T math;
-   expose physically observable Moon data.

Inappropriate:

-   name Yulemoon;
-   determine Afteryule as a cultural year boundary;
-   choose a Germanic leap year;
-   format "3 nights until Yule."

### Calendar.js

Appropriate:

-   determine Afteryule;
-   define Germanic year boundaries;
-   choose normal/leap month sequences;
-   map Full Moons to months;
-   map lunation `k` to moon names;
-   count Germanic nights;
-   determine Holytides;
-   determine Germanic week phase;
-   compile interpreted data in `reckon()`.

Inappropriate:

-   duplicate Meeus lunar equations;
-   independently calculate solar declination;
-   render React markup.

### GermanicCalendarUI.js / React

Appropriate:

-   format labels and dates;
-   format week/countdown wording;
-   display illumination;
-   render the Moon visually from supplied data;
-   render calendar/year views;
-   provide date-search controls.

Inappropriate:

-   decide leap-year status;
-   calculate the next Full Moon;
-   determine year/month boundaries;
-   rename lunations based on UI state.

## 29. Core Rules --- Quick Reference

``` text
ARCHITECTURE
- Astronomy calculates.
- Calendar interprets.
- UI presents.
- React renders/interacts.

ASTRONOMY
- Culture-neutral.
- In-house, primarily Meeus-based.
- UTC/Julian-oriented.
- Delta T retained.
- Lunations use k.
- Requested event ranges are calculated on demand.
- Solar events depend on location.

GERMANIC YEAR
- Find December winter solstice.
- Find first New Moon after it.
- Find first Full Moon after that New Moon.
- That identifies Afteryule.
- Afteryule may be January or early February.
- Actual year/month boundary is the night boundary closest to the relevant Full Moon.
- Boundary correction protects 12/13-lunation consistency.

LEAP YEAR
- Leap when 225° < winter-solstice cycleAngle < 350°.
- Normal otherwise.
- Leap year must align with 13 lunations.

MONTHS
- Normal = 12.
- Leap = 13.
- Threelitha inserted between Ererlitha and Afterlitha.
- Full Moons identify months.
- Closest night boundary starts the month.

MOON NAMES
- Belong to lunations, not months.
- Lunation begins at New Moon.
- Name is selected by k relative to Yulemoon.
- Leap sequence inserts Leapmoon.
- A named moon may span parts of two Germanic months.

NIGHTS
- Night precedes day.
- Descending -18-degree solar altitude begins the Germanic night; post-noon 225-degree solar azimuth substitutes when that crossing is absent.
- Night 1 begins at the month's opening boundary.

HOLYTIDES
- Yule → Afteryule.
- Easter → Eastermonth.
- Midsummer → Afterlitha.
- Winter Nights → Winterfull.
- Holytide starts at its month's opening boundary.

WEEKS
- Seven-night rhythm.
- First 8 weeks count forward.
- After Week 8 wording counts down to the next anchor.
- Rhythm does not reset when wording changes.
- Winter Nights anchors Winter.
- Easter anchors Summer.
- Yule and Midsummer remain Holytide anchors.

RECKON
- Main cultural result compiler.
- Reuse already-calculated boundaries/months/nightStart/etc.
- Return model data; leave wording/rendering to UI.
```

## 30. Final Rule

**Do not treat unfamiliarity as evidence that the architecture is
wrong.**

Before recommending a rewrite, determine:

1.  whether the existing behavior is intentional;
2.  which project requirement it satisfies;
3.  whether the requested feature can reuse the current architecture;
4.  whether a test demonstrates an actual defect.

When uncertain, preserve the current architecture, inspect the current
code, and explain the tradeoff before changing it.
