# Calendar testing checklist

## Version 1 scope

The current agreed validation scope is the existing ordinary-location tests
plus Tromso (69.6492, 18.9553, Europe/Oslo). Wider Northern Hemisphere,
International Date Line, and geographic-pole coverage is deferred at Justin's
request. Astronomy.js is treated as already tested; this work validates calendar
interpretation rather than independently revalidating astronomy.

Southern Hemisphere seasonal interpretation is deferred to a later version.
Astronomy.js is treated as the established astronomical foundation. Our current
focus is Calendar.js, particularly the combined output of Calendar.reckon().

## How we design tests

1. Discuss one behavior or related group of cases.
2. Agree on coordinates, time zone, dates, and exact times.
3. Establish expected answers from the calendar rules and offline calculations.
4. Agree whether Justin will enter the test with guidance or the assistant will
   edit the file.
5. Run the tests and discuss the results before moving on.

Do not copy reckon() output into expected answers without independently
establishing why those answers are correct. A test failure is a reason to
investigate, not automatically a reason to change the expectation.

Use `[x]` only for agreed cases implemented and verified as passing. An unchecked
item is planned work, not evidence of an existing bug. Broad checklist items may
need several concrete test cases before they can be marked complete.

## Default location

```js
const DEFAULT_LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};
```

Use these coordinates unless a specialized location is agreed for a case.
Record both the time zone and an explicit UTC offset or UTC timestamp for inputs.

## Existing reckon() coverage

These cases exist in src/calendar/Calendar.test.js and were reported passing
by Justin. They establish behavior for these specific dates and this location;
they do not establish all-date or all-location correctness.

- [x] September 18, 2026, 5:40 p.m. local: Weedmonth, Night 22.
- [x] September 18 sunset, one minute before: Weedmonth, Night 22.
- [x] September 18 sunset, one minute after: Weedmonth, Night 23.
- [x] September 26 sunset, one minute before: Weedmonth, Night 30.
- [x] September 26 sunset, exactly at: Holymonth, Night 1.
- [x] September 26 sunset, one minute after: Holymonth, Night 1.

The calculated sunset timestamps used by these tests are:

| Local date and time (America/Los_Angeles) | UTC |
| --- | --- |
| 2026-09-18 18:50:53.927 -07:00 | 2026-09-19 01:50:53.927Z |
| 2026-09-26 18:39:37.815 -07:00 | 2026-09-27 01:39:37.815Z |

Other existing tests cover helper behavior, including closest-sunset selection
and a month transition using real astronomy. The fixed sunset timestamps above
come from the astronomy engine; these tests check calendar interpretation, not
independent astronomical accuracy.

## Further calendar cases to discuss

- [x] Germanic year boundary: Ereryule's final night becomes Afteryule, Night 1,
      with the year and its boundaries changing consistently.
- [x] An Afteryule opening in February.
- [x] Normal year: 12 months with the agreed sequence.
- [x] Leap year: 13 months, with Threelitha between Ererlitha and Afterlitha.
- [x] Transitions into and out of the leap month.
- [x] Moon names change with lunations, independently of month boundaries.
- [x] Week 8 changes to countdown without resetting the seven-night rhythm.
- [x] Holytide boundaries, previous/next anchors, and night counts (including leap years).
- [x] Tromso: every local date in 2025 and 2026, every counted night in the
      2025 leap and 2026 normal Germanic years, and their surrounding year openings.

## Tromso validation completed

`Calendar.tromso.test.js` builds expected daily boundaries from explicit Oslo
DST-date fixtures and Astronomy's sunset lookup, independently of Calendar's
local-day and boundary helpers. It checks all 730 local dates in 2025–2026,
forward/backward lookups, every counted night of the 13-month and 12-month
Germanic years, closest-boundary month selection, and three year transitions.

`Calendar.test.js` additionally covers full summer/winter reckon outputs,
Holytide and week counting, and actual sunset-disappearance/return fixtures.
Those fixtures include the brief May gap as sunsets cross local midnight.

- [x] Polar summer and winter midnight fallbacks.
- [x] Boundary transitions, with no skipped or double-counted nights in tested cases.
- [x] Month/year openings, normal and leap-year sequences, and month night counts.
- [x] Daily weekday continuity throughout both years, including boundary-type changes.
- [x] Local-day boundaries across both Oslo daylight-saving transitions.
- [x] Full suite: 93 tests passed after these updates.

## Accepted night-boundary rule

Each local date contributes one boundary: its sunset if available, otherwise
midnight at the beginning of that local date. Month/year openings select the
boundary closest to the identifying Full Moon, choosing earlier on a tie.

Weekday names advance exactly once per counted boundary. The existing sunset
convention (the following local weekday) also applies to midnight fallbacks.
For example, Tuesday June 30, 2026 at midnight begins Wodensday. This deliberately
supersedes the earlier rule that named fallback nights after the same local day;
that earlier rule repeated/skipped labels when the boundary type changed.

Fallback boundary objects are named `Midnight`. Astronomy continues to report
physical events, and reckon returns null sunrise/sunset when absent. These tests
establish the stated Tromso scope, not all-location correctness or UI handling.

## Template for the next agreed case

Copy this section when recording a concrete case:

```text
Behavior:
Location (latitude, longitude, time zone):
Input instants (local time with offset, and/or UTC):
Expected reckon() fields and values:
Reason/source for those expectations:
Boundary checks (before / exactly at / after, if applicable):
Who will add the test:
Test name or file:
Result and unresolved questions:
```

## Running and saving the work

- `npm test`: watch mode during development.
- `npm run test:run`: run the complete suite once.
- Review a coherent change, run the relevant tests, then commit and push when
  ready. Check the GitHub Actions result after pushing.
- Update this checklist as agreed cases pass or new questions arise.

This document is a manual planning record. It does not run tests or update its
checkboxes automatically; executable assertions live in the test files.
