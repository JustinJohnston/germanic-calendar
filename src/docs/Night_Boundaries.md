# Astronomical night boundaries

Calendar now interprets the descending, unrefracted **topocentric solar-center
altitude −18°** as the start of a night. When that crossing is absent, the
post-solar-noon crossing of **azimuth 225°** supplies reconstructed náttmál.
Azimuth is clockwise from true north; 225° is southwest. Darkness always has
priority, even when náttmál occurs earlier. Neither calculation requires a
sunrise or sunset. There is no midnight or fixed-duration fallback.

## API and ownership

`Calendar.getNightBoundary(date, location)` selects the solar cycle nearest
the midpoint of the civil date containing `date` in `location.timeZone`.
The midpoint selects a cycle, **not** a boundary time. The actual event is
calculated from solar motion after that cycle's upper meridian transit.
The event can occur after the civil date ends; it still belongs to its owning
solar noon. `getGermanicDayBoundary` remains as a compatibility wrapper.

Successful objects contain:

```js
{
    valid: true,
    reason: null,
    method: 'astronomical_darkness', // or 'nattmal'
    name: 'Astronomical Darkness',  // or 'Nattmal'
    date,                          // Date, UTC instant
    julianDay,
    solarAltitudeDeg,
    solarAzimuthDeg,
    solarNoon,
    solarMidnight,                 // actual minimum altitude near lower transit
    minimumSolarAltitudeDeg,
    localDayStart
}
```

Failure objects have null date/JD/method/name, `valid: false`, and an explicit
reason: `INVALID_DATE`, `INVALID_COORDINATES`, `INVALID_TIME_ZONE`,
`OUTSIDE_RELIABLE_RANGE`, `UNDEFINED_POLAR_AZIMUTH`, `NUMERICAL_FAILURE`, or
`NO_NIGHT_BOUNDARY`. True geographic poles have no unique conventional
azimuth. Counting/assignment callers throw a descriptive RangeError when
required cycles cannot be resolved; they never skip an unresolved night.

`getGermanicNightStart` chooses the latest boundary **at or before** its input.
`getNextGermanicNightStart` chooses the first boundary **strictly after** it.
Both search neighboring solar cycles instead of assuming the event lies
within its owning civil date. Weekday naming retains the following-weekday
convention using the owning solar noon, preventing repeats when darkness
ends after midnight. The seven-night week formulas have not changed.

The bounded cache includes location, time zone, civil date, and both targets.
Returned Date objects are copied, so a caller cannot change cached events.

## Astronomy changes

`Astronomy.calculateSolarEveningEvents(date, latitude, longitude, altitudeDeg,
azimuthDeg)` accepts arbitrary targets and contains no calendar policy.
It finds upper solar transit using hour angle, then minimizes actual solar
altitude near lower transit. It brackets a descending altitude crossing
between noon and that minimum. This avoids missing narrow pairs of crossings
with a coarse time-step scan. Azimuth crossings are sought on the post-noon
limb, rejecting angular-wrap discontinuities opposite the target bearing.

`Astronomy.bisectEventTime` resolves brackets to one millisecond, the precision
of JavaScript Date. A **1e−7 degree** minimum-altitude tolerance distinguishes
a descending crossing from a numerical tangent. A tangent alone is not a
descending crossing. Tests locate the limiting latitude numerically and check
both sides, including a crossing less than a minute before the minimum.

`calculateHorizontalCoordinates` adds an optional `{ includeMoon: false }`
path and a solar hour-angle diagnostic. Solar coordinates reuse exactly the
existing TT ephemeris, apparent sidereal rotation, and topocentric correction;
the optional path avoids calculating the Moon during solar root searches.
Existing Yallop, phase, equinox/solstice and sunrise/sunset paths are unchanged.

The same conservative support interval as Yallop, **1600–2200**, applies.
UTC approximates UT1; Delta T and the low-precision Meeus solar model retain
their existing approximation limits. No atmospheric refraction, semidiameter,
terrain, horizon dip, or observer-elevation correction is applied to these
solar-center events. They are separate from physical upper-limb sunset.

## Verified annual continuity

At Tromsø, 69.6492° N, 18.9553° E, Europe/Oslo:

| Solar-cycle year | Darkness | Náttmál | Unresolved | Minimum interval | Maximum interval |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2025 | 191 | 174 | 0 | 15.305351 h | 32.811020 h |
| 2026 | 191 | 174 | 0 | 15.432772 h | 33.131559 h |

Both years switch to náttmál on **March 26**, and return to darkness on
**September 16**. These dates were discovered from the computed geometry;
annual tests do not hard-code the category counts or transition dates.
They verify an ordered boundary per cycle, exact inclusive/exclusive lookup,
actual solar altitude/azimuth, uninterrupted weekday labels, and a single
contiguous fallback season. The short and long intervals at the two method
switches are consequences of the requested hierarchy, not missed nights.

2026 transition event pairs (UTC):

| Switch | Previous event | Following event |
| --- | --- | --- |
| Darkness → náttmál | March 25 22:14:05.286 | March 26 13:40:03.265 |
| Náttmál → darkness | September 15 13:29:03.396 | September 16 22:36:57.009 |

## Ordinary locations and regression changes

Los Angeles (34.0522, −118.2437) has descending darkness boundaries on the
tested March equinox, June solstice and December solstice dates. Uppsala
(59.8586, 17.6389) uses darkness in March/December and náttmál in June.
Event altitudes are verified within 0.000005°, and náttmál azimuths within
0.00001°. Historical Uppsala in 1700, longitude/date-line cases, time-zone
offsets, and an Uppsala post-midnight twilight event are also tested.

Month starts still select the night boundary closest to the identifying Full
Moon, with earlier winning a tie. That algorithm, month names, leap predicate,
year anchors, Holytide mappings, moon names and week reckoning are unchanged.
Their boundary timestamps necessarily move; no crescent-based month start or
29/30-night rule has been added. Legacy `startSunset`/`endSunset` field names
are retained and now contain darkness/náttmál events. `reckon().sunrise` and
`.sunset` remain physical events and remain null during polar absence.

Examples at the existing project default location (34.2257, −117.189):

- 2026 Afteryule opening moves from Feb 2 01:19:07.586Z to 02:44:56.140Z.
- 2025 Winter Nights selects the preceding solar cycle under the unchanged
  nearest-boundary rule; its interval to Yule becomes 89 nights rather than 88.
- The September 2026 Grain/Barley lunation transition remains at the same
  conjunction, but lies within Weedmonth Night 14 rather than Night 15.
- The July 2028 Leapmoon/Lithamoon transition remains at the same conjunction,
  but lies within Threelitha Night 15 rather than Night 16.

The initial unchanged suite produced 77 failures: **67 obsolete sunset/midnight
expectations and 10 expected output changes**, with no actual implementation
regression identified in that set. Every original failing test is classified
in [Night_Boundary_Regression_Audit.md](Night_Boundary_Regression_Audit.md).
Obsolete polar fixture groups were replaced with position-based boundary and
counting matrices; ordinary event fixtures retain their before/at/after
offsets, and the full normal/leap Germanic-year enumeration remains in place.
No tests are skipped to hide old expectations.

## Change inventory and final verification

Added `Calendar.getNightBoundary` and `findGermanicNightBoundary`.
Modified `getGermanicDayBoundary`, `getGermanicNightStart`,
`getNextGermanicNightStart`, and the cycle-date source in
`getGermanicWeekday`. The sunset lookup and midnight substitution formerly
inside these boundary helpers were removed. `reckon` consumes the updated
helpers without duplicating boundary logic.

Added `Astronomy.calculateSolarEveningEvents` and `bisectEventTime`; modified
`calculateHorizontalCoordinates` only to expose hour angle and optionally
omit the Moon. These small generic astronomy additions were necessary because
the existing event solver handled upper-limb setting, not arbitrary center
altitudes, azimuths, or narrow near-tangent crossings.

Changed files:

- `src/astronomy/Astronomy.js`, `src/calendar/Calendar.js`.
- `src/calendar/Calendar.test.js`, `Calendar.tromso.test.js`, and new
  `Calendar.night-boundary.test.js`.
- `TESTING.md`, `src/AGENTS.md`, `src/docs/Germanic_Calendar_AI_Handoff.md`.
- New `src/docs/Night_Boundaries.md` and `Night_Boundary_Regression_Audit.md`.

Final verification: **101 tests pass in four files**; lint and production
build pass. The smaller test count reflects consolidation of obsolete polar
midnight matrices into solar-position matrices and annual enumeration, not
skipped tests. Yallop's existing test file is unchanged. The unrelated,
untracked leap-year experiment was left untouched.

Unvalidated edges include unsupported historical epochs, extreme time-zone
rule changes that skip/repeat an entire civil date, and all-location seasonal
calendar interpretation in the Southern Hemisphere. These are not fallback
models. Supported ordinary and Tromsø tests have no unresolved boundary cases.
