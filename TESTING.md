# Calendar testing checklist

## Version 1 scope

The calendar must support any location in the Northern Hemisphere, including
polar regions without a daily sunset. Passing tests at the default location (Los Angeles)
alone does not establish that this requirement is met.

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
- [ ] Wider date-range consistency checks, after agreeing on the range and rules.

## Northern Hemisphere location cases required for version 1

Choose specific coordinates, dates, and expected answers together for each item.

- [ ] Polar day: no daily sunset while the sun stays above the horizon.
- [ ] Polar night: no daily sunset while the sun stays below the horizon.
- [ ] Entering periods without sunset: transition from the last ordinary sunset
      to the agreed fallback boundaries.
- [ ] Leaving periods without sunset: transition back to real sunsets without
      skipping or double-counting Germanic nights.
- [ ] Month openings during periods without sunset.
- [ ] Year openings during periods without sunset.
- [ ] Night numbers, weekdays, weeks, and Holytide night counts during those periods.
- [ ] High-latitude locations with very short nights and nearby solar events.
- [ ] Northern locations on both sides of the International Date Line: local dates
      and UTC instants are interpreted consistently.
- [ ] Daylight-saving changes in both directions: clock changes do not introduce
      extra or repeated Germanic nights.
- [ ] Geographic North Pole: explicitly agree on longitude/time-zone conventions
      and the meaning of a calendar night there.

## Open design decision: night boundaries without sunset

**Status: UNDECIDED. No fallback rule is selected by this document.**

Before writing expected polar results, agree on:

- [ ] What event or convention marks each Germanic night when sunset is absent.
- [ ] When the fallback begins and ends, including transition-day behavior.
- [ ] How to choose month/year openings near Full Moon when sunset is absent.
- [ ] How that rule supports continuous night, week, and Holytide counting.
- [ ] How reckon() represents absent solar events and any fallback boundary so
      the UI can explain the result accurately.
- [ ] How the rule applies at the geographic North Pole.

Any cultural fallback belongs in Calendar.js. Astronomy.js should continue to
report physical astronomical conditions rather than inventing a sunset.
Inspect the current behavior before proposing changes; this checklist does not
claim that polar handling has been implemented or verified.

Northern Hemisphere readiness requires resolving this decision and implementing
and passing the agreed specialized tests before release.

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
