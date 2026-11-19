# Calendar testing

Use Node.js 24 to match [GitHub Actions](.github/workflows/tests.yml).

```sh
npm ci
npm run test:run
```

`npm test` starts Vitest in watch mode. Run one or more suites by passing
their paths after `--`, as shown below.

```sh
npm run test:run -- src/calendar/Night.test.js src/calendar/Night.integration.test.js
npm run test:run -- src/calendar/Calendar.production.test.js
```

Run `npm run lint` and `npm run build` for code changes. Use `npm run dev`
to check the current-date display in a browser.

## Test suites

| Suite | Coverage |
| --- | --- |
| [Astronomy.yallop.test.js](src/astronomy/Astronomy.yallop.test.js) | Crescent width and `q`, A–F thresholds, angular wrapping, parallax, the 4/9 best-time formula, published Yallop examples, and invalid or polar geometry. |

| [Night.test.js](src/calendar/Night.test.js) | Boundary lookup and adjacent-night traversal across five locations, weekday changes at the opening, Tromsø seasonal methods, and event assignment around the midpoint. |

| [Night.integration.test.js](src/calendar/Night.integration.test.js) | Solar geometry at ordinary and polar locations, every Tromsø cycle in 2025 and 2026, exact before/at/after assignment, near-tangent crossings, after-midnight weekday continuity, invalid inputs, and polar reckoning with controlled Holytide anchors. |

| [Week.test.js](src/calendar/Week.test.js) | Weekday labels, week starts, counted nights since/until Holytides, anchor names, and the switch to countdown after Week 8. |

| [Month.test.js](src/calendar/Month.test.js) | Night numbering, nearest-opening Full Moon placement, 29/30-night regulation, Yallop A/2%/waxing override, month synchronization, cached copies, established-boundary conflicts, and reconstruction continuity and ambiguity. |

| [Year.test.js](src/calendar/Year.test.js) | Solstice ownership and Ereryule-19 classification, calibrated range and location checks, year transitions, normal and leap month sequences, Full Moons, Holytides, and lunation names. |

| [Calendar.production.test.js](src/calendar/Calendar.production.test.js) | Public `Calendar.reckon()` and `GermanicCalendarUI.getDisplay()`, sampled normal and leap years including 2033/2034 and the range endpoints, year/month transitions, nautical twilight wording, unavailable naming context, and night numbering with or without precomputed arguments. |

## Reading results

- A night opens at the descending −12° solar-center crossing (Nautical
  Twilight), or at post-noon 225° solar azimuth (Nattmal) when the crossing is
  absent. Verify the expected solar geometry and count boundaries. Weekdays
  follow the owning solar noon even when an opening falls after civil midnight.
- For ordinary date queries, the opening is inclusive and the next opening is
  exclusive. Astronomical events are assigned to the nearest opening, with
  exact ties going to the earlier one. Check both behaviors around the relevant
  instants when updating a fixture.
- The calibrated naming sequence covers Germanic years 1900–2199 at 34.2257° N,
  117.189° W (`America/Los_Angeles`). Tromsø fixtures exercise local geometry,
  traversal, counting, and the unavailable naming diagnostic. Physical sunrise
  and sunset can be null. The solar evening solver limits input UTC years to
  1600–2200.
- When investigating a failure, capture the UTC timestamp, local time zone,
  Julian Day, lunation `k`, and relevant opening times. Compare those values
  with the rule or fixture before changing an assertion.

See the [architecture handoff](src/docs/Germanic_Calendar_AI_Handoff.md) for
the production rules and where they are implemented.

## Calibrated sequence reconciliation

Run the standalone audit from the repository root.

```sh
node scripts/reconcile-production-calendar.mjs
```

It checks the 300 years in the saved [nautical audit](src/docs/data/nautical-calendar-audit.json)
against production. Checks include year ownership, leap status, lunation
endpoints, night numbers at each opening and 1 ms before each closing,
summer event assignment, and the audited festival Full Moons. The script
writes [observational-production-reconciliation.json](src/docs/data/observational-production-reconciliation.json)
and fails if it finds differences. CI runs the Vitest suites.
