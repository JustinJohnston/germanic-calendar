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

## Browser location checks

1. Clear the saved location from localStorage and reload the application. Allow browser geolocation and verify the coordinates, time zone, and displayed local time.

2. Reload the application and verify that the saved location is restored without requesting geolocation again.

3. Search for Uppsala, Sweden, and select the appropriate result. Verify that the calendar switches to Europe/Stockholm.

4. Reload the application and verify that the manually selected location persists.

5. Clear the search cache and search for Uppsala. Verify that one Open-Meteo geocoding request is made.

6. Repeat the search using different capitalization. Verify that cached results are returned without another API request.

7. Wait for the automatic minute refresh. Verify that the selected location remains unchanged and no external API requests are made.

8. Clear the saved location, deny browser geolocation permission, and reload. Verify that manual location search remains available.

## Test suites

| Suite | Coverage |
| --- | --- |
| [Astronomy.yallop.test.js](src/astronomy/Astronomy.yallop.test.js) | Crescent width and `q`, A–F thresholds, angular wrapping, parallax, the 4/9 best-time formula, published Yallop examples, and invalid or polar geometry. |

| [Night.test.js](src/calendar/Night.test.js) | Boundary lookup and adjacent-night traversal across five locations, weekday changes at the opening, Tromsø seasonal methods, and event assignment around the midpoint. |

| [Night.integration.test.js](src/calendar/Night.integration.test.js) | Solar geometry at ordinary and polar locations, every Tromsø cycle in 2025 and 2026, exact before/at/after assignment, near-tangent crossings, after-midnight weekday continuity, polar reckoning and absent solar events, and local-day sunrise and sunset across UTC midnight at Lake Arrowhead and Tokyo. |

| [Week.test.js](src/calendar/Week.test.js) | Weekday labels, week starts, counted nights since/until Holytides, anchor names, and the switch to countdown after Week 8. |

| [Month.test.js](src/calendar/Month.test.js) | Night numbering, nearest-opening Full Moon placement, the 60-second continuity exception and Uppsala 2039 regression, 29/30-night regulation, Yallop A/2%/waxing override, cached copies, and reconstruction continuity and ambiguity. |

| [Year.test.js](src/calendar/Year.test.js) | The 2024 epoch and continuous 2025 year at Lake Arrowhead and Uppsala, solstice ownership and Ereryule-19 classification, named-year range checks, year transitions, normal and leap month sequences, Full Moons, Holytides, and lunation names. |

| [Calendar.production.test.js](src/calendar/Calendar.production.test.js) | Public `Calendar.reckon()` and `GermanicCalendarUI.getDisplay()`, sampled normal and leap years through 2040, year/month transitions, nautical twilight wording, unavailable naming context, and night numbering with or without precomputed arguments. |

| [locationService.test.js](src/services/locationService.test.js) | Geographic time zone resolution, device time zone fallback, location validation, persistent storage, search normalization, cache expiration and eviction, API failures, and storage failures. |

## Reading results

- A night opens at the descending −12° solar-center crossing (Nautical
  Twilight), or at post-noon 225° solar azimuth (Nattmal) when the crossing is
  absent. Verify the expected solar geometry and count boundaries. Weekdays
  follow the owning solar noon even when an opening falls after civil midnight.
- For ordinary date queries, the opening is inclusive and the next opening is
  exclusive. Astronomical events ordinarily use the nearest opening, with exact
  ties going to the earlier one. A Full Moon may use the alternate opening
  when it preserves month continuity and is at most 60 seconds farther away.
- Named-year reckoning starts at the local opening of Afteryule 2025 and
  accepts Germanic year numbers through 2199. Building a distant year from
  a cold cache requires calculating the intervening months. The upper-range
  check in `Year.test.js` has its own longer timeout.
- The Lake Arrowhead comparison fixtures use 34.2257° N, 117.189° W
  (`America/Los_Angeles`). Tromsø tests verify named local results during
  polar day and night, when physical sunrise and sunset can be null. The solar
  evening solver accepts input UTC years 1600–2200.
- When investigating a failure, capture the UTC timestamp, local time zone,
  Julian Day, lunation `k`, and relevant opening times. Compare those values
  with the rule or fixture before changing an assertion.

See the [architecture handoff](src/docs/Architecture.md) for
the production rules and where they are implemented.

## Calibrated sequence reconciliation

Run the standalone reconciliation command from the repository root. CI runs
the Vitest suites.

```sh
node scripts/reconcile-production-calendar.mjs
```

The script compares all 175 named years for 2025–2199 with production at
Lake Arrowhead. It checks year and lunation boundaries, leap status, night
numbering at each opening and just before each closing, summer solstice
assignment, and festival Full Moons. The last verification found zero
differences across 63,934 nights. [Saved nautical audit](src/docs/data/nautical-calendar-audit.json)

The command writes its report to
`src/docs/data/observational-production-reconciliation.json` and fails if
it finds any differences.
