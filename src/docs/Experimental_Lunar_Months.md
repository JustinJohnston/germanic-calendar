# Experimental numbered lunar months

This API runs **alongside** production reckoning. `Calendar.reckon()` does not
call it. Production month names, month openings, years, leap years, Holytides,
moon names, and week reckoning have not been migrated. Astronomy.js is unchanged.

**Result:** 9,262 generated months across the reported samples have only
29/30-night lengths and continuous numbering. However, **297 of 7,408 default-
location full moons (4.01%) fall in Night 16**, outside the intended Night 14/15
region. Backward reconstruction is not universally unique. These results need
review before replacing production reckoning; no rule was tuned to remove them.

## Approved anchor

The user approved **Afteryule full moon of 1601 as Night 15**. The existing
`getAfteryuleFullMoon` function accepts the winter-solstice year, so the seed
uses `getAfteryuleFullMoon(1600)`, lunation **k = −4935**.

The full moon is **1601-01-18T14:45:45.679Z**. For each location, its containing
Germanic night is Night 15. Fourteen previous Germanic boundaries establish
Night 1. At the project default location (34.2257, −117.189,
America/Los_Angeles), Night 15 begins **1601-01-18T02:33:10.125Z**, and initial
Night 1 begins **1601-01-04T02:22:08.422Z**.

These are calculated night boundaries, not times obtained by subtracting
fourteen elapsed 24-hour periods. Other locations use the same astronomical
full moon and the same seed rule, with their own containing nights.

## Exact rules implemented

Each month starts at an actual Germanic night boundary. Its prospective
30-night span is enumerated from **31 successive boundaries**, including
the exclusive end. Numbered night intervals are left-inclusive and
right-exclusive. Night 15 begins at boundary index 14, counting the initial
Night 1 boundary as index 0.

The assigned full moon is `calculateFullMoonJulianDay(k)`. Its actual containing
numbered night controls the normal decision:

- Full moon in Night 14 or earlier: **29**, `FULL_MOON_EARLY`.
- Full moon in Night 15 or later: **30**, `FULL_MOON_LATE` (the retained/default
  case, including an ordinary on-target Night 15).
- Exactly at the Night 14/15 separator: Night 15 has begun, so **30**.

The original “shorten when early” principle is applied to Night 13 or earlier
as well; these are explicitly flagged as outliers, not normalized or hidden.
Night 16 or later is likewise flagged. A full moon outside the entire
prospective month raises `FULL_MOON_OUTSIDE_MONTH`, rather than inventing a
different lunation association. The seed k increments once per generated month.

This is **not** “negative full-moon offset means shorten”: the containing
numbered night is checked. The offset is a separate diagnostic. This month's
length determines the next month's start; it cannot move its own full moon.
There is no fixed 29/30 alternation or conjunction-based length decision.

Only when the normal length is 30, consider its would-be Night 30 interval
`[boundary[29], boundary[30])`. Enumerate potentially relevant Yallop solar
dates, including the preceding mean solar date because best time can spill
past midnight. A candidate must satisfy all of:

1. Yallop geometry is valid and category is **A**.
2. Directed elongation, from the existing horizontal-coordinate astronomy,
   is strictly between 0° and 180°: explicitly waxing.
3. `illumination >= 0.02`. The existing astronomy API stores a **fraction**
   in [0, 1], not a percent.
4. Its best observation time belongs to the would-be Night 30, according to
   `getGermanicNightStart(bestTime, location)`.

If qualified, that containing night becomes the next month's Night 1,
shortening the old month to 29. The observation may occur after that night
begins; the boundary is not moved forward to the following night. A qualifying
observation in Night 29 cannot create a 28-night month. At the exclusive end
of Night 30 it is too late to suppress that night. Invalid or polar Yallop
geometry grants no override; its reason is recorded. Astronomy's raw q,
categories, and absence of a calendar-specific `visible` Boolean are preserved.

## API and diagnostics

```js
const experiment = Calendar.buildLunarMonthSequence(location, { months: 24 });
const month = experiment.months[0];
const number = Calendar.getLunarNightNumber(date, month); // null outside month
```

Added Calendar helpers:

- `getExperimentalLunarAnchor(location)` returns the approved seed.
- `getAdjacentLunarNightBoundary(boundary, location, direction)` advances the
  owning solar cycle and calculates its actual boundary. Civil dates only
  select cycles; midnights and elapsed-day differences never count as nights.
  Tests compare it with production chronological boundary traversal.
- `getLunarNightNumber(date, month)` searches stored real boundary instants.
- `getLunarFullMoonPlacement(fullMoon, boundaries)` returns the containing
  night, placement label, target separator and signed offset in minutes.
- `determineRegulatedMonthLength(fullMoon, boundaries)` performs only the
  full-moon regulation.
- `isEstablishedWaxingCrescent(visibility, cycleAngleDeg)` implements the
  Calendar-only A/2%/waxing policy.
- `evaluateLunarCrescentOverride(visibility, location, night30, normalEnd)`
  assigns the observation to its actual containing night and checks eligibility.
- `getLunarCrescentObservations(night30, normalEnd, location)` enumerates
  astronomical evaluations without changing their raw classification.
- `buildLunarMonth(start, k, location)` composes regulation and override.
- `getPreviousLunarMonthCandidates(nextStart, nextK, location)` tests both
  possible predecessors by replaying the same forward rule.
- `buildLunarMonthSequence(location, options)` propagates continuously.

Every month contains `start`, exclusive `end`, `length`, ordered `nightStarts`,
and `k`. `decision` records `normalLength`, `finalLength`, final `reason`, and
`regulationReason`. `fullMoon` includes
`fullMoonOffsetFrom14To15BoundaryMinutes`, `nightNumber`, `placement`,
`boundary14To15`, and `outsideTargetNights`. Negative offset is before the
Night 15 boundary; positive is after it. No intermediate values are rounded.

`crescentOverride` records the applied observation, including q, category,
fractional illumination, explicit waxing result/elongation, best time, and
containing boundary. `observations` retains all tested evenings, including
invalid geometry and nonqualifying candidates. Normal 29-night months bypass
the override entirely.

Forward propagation uses each exclusive end as the next start, incrementing
k once. Thus an override affects all subsequent months; nothing is reseeded
annually. No production function has been modified beyond adding these opt-in
helpers to Calendar.js.

## Backward propagation and ambiguity

With `direction: 'backward'`, the engine steps back 29 and 30 real boundaries,
builds both prospective preceding months, and retains only candidates whose
computed end matches the supplied next start. A unique predecessor can be
propagated. Multiple candidates produce `AMBIGUOUS_PREDECESSOR`; none produces
`NO_PREDECESSOR`. The result includes the already resolved chronological
months and all candidates at the unresolved step. It does not select a branch.

An example exists at the first default-location month end,
**1601-02-03T02:46:43.577Z**: two different preceding Night 1 boundaries lead
to this same end with valid 29/30 decisions. The approved initial seed resolves
the forward experiment, but the forward rule alone does not establish a
unique history for every possible later starting point. Optional `anchor`
input supports inspecting previously generated states; all reported forward
runs use the approved 1601 seed unchanged.

## Reproduction and verification

Run:

```text
npm run test:run
npm run lint
npm run build
node scripts/experimental-lunar-months.mjs
```

The experiment runs complete months from the approved seed through the last
complete month before **2200-01-01** at the project default location, staying
within 1600–2200. Los Angeles, Uppsala and Tromsø comparisons cover the first
50 years, again propagated from the same seed. A matched first-50-year default
summary is included to permit comparison without changing the anchor.

The script checks ordered boundaries, continuous month starts/ends, every
numbered night interval, legal lengths, and all applied override predicates.
It writes all months to `data/experimental-lunar-months.csv`, and statistics,
all overrides, outliers and backward-reconstruction results to
`data/experimental-lunar-months.json`. It records errors instead of repairing
invalid lengths or changing rules. Yallop unavailable-event counts describe
all probed evenings, including adjacent dates, not distinct failed months.

The new focused tests cover the exact seed, full-moon separator, 2% fractional
units and neighboring floating-point values, A versus B, waning rejection,
Night 29/30/after-30 eligibility, bestTime ±1ms, continuity, backward ambiguity,
Tromsø method switches, and isolation from production reckoning.

## Completed experiment: lengths and decisions

All dates below are UTC. Complete months were reported, with no partial final
month. The full default run spans nearly 599 years; comparisons span nearly
50 years. Every run uses the original 1601 anchor and propagates continuously.

| Sample | First Night 1 | Exclusive final end |
| --- | --- | --- |
| Project default | 1601-01-04 02:22:08.422 | 2199-12-18 02:10:49.490 |
| Default, matched comparison | 1601-01-04 02:22:08.422 | 1650-12-23 02:14:18.017 |
| Los Angeles | 1601-01-04 02:26:35.861 | 1650-12-23 02:18:46.250 |
| Uppsala | 1601-01-03 16:42:08.128 | 1650-12-23 16:31:55.763 |
| Tromsø | 1601-01-03 16:10:43.394 | 1650-12-23 15:57:41.415 |

Coordinates/time zones:

- Project default: 34.2257, −117.189, America/Los_Angeles.
- Los Angeles: 34.0522, −118.2437, America/Los_Angeles.
- Uppsala: 59.8586, 17.6389, Europe/Stockholm.
- Tromsø: 69.6492, 18.9553, Europe/Oslo.

| Sample | Months | 29 | 30 | 28 | 31 | Other | Overrides | Override % |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Default, full run | 7,408 | 3,477 | 3,931 | 0 | 0 | 0 | 1,082 | 14.61% |
| Default, matched 50 years | 618 | 290 | 328 | 0 | 0 | 0 | 89 | 14.40% |
| Los Angeles | 618 | 290 | 328 | 0 | 0 | 0 | 88 | 14.24% |
| Uppsala | 618 | 289 | 329 | 0 | 0 | 0 | 31 | 5.02% |
| Tromsø | 618 | 289 | 329 | 0 | 0 | 0 | 14 | 2.27% |

The matched default row is a subset, not an additional independent run.

| Sample | 29, full-moon regulation | 30, full-moon regulation | Normal 30 shortened by crescent |
| --- | ---: | ---: | ---: |
| Default, full run | 2,395 | 3,931 | 1,082 |
| Default, matched 50 years | 201 | 328 | 89 |
| Los Angeles | 202 | 328 | 88 |
| Uppsala | 258 | 329 | 31 |
| Tromsø | 275 | 329 | 14 |

There were no invalid lengths to normalize, no forward failures, no full moon
outside its assigned month, and no continuity/counting failures. The script
checked **273,515 numbered night intervals** across the four actual runs.
Legal lengths are guaranteed by the stated decision model; their occurrence
alone is not proof that the full-moon placement objective is achieved.

## Full-moon placement results

Offsets are **minutes from the Night 14/15 separator**. Negative means before
the beginning of Night 15; positive means after it. Values below are rounded
only for reporting; the JSON/CSV retain unrounded calculations.

| Sample | Earliest | Latest | Mean | Median | 5th–95th percentile |
| --- | ---: | ---: | ---: | ---: | --- |
| Default, full run | −1,016.70 | +1,881.39 | +317.39 | +312.05 | −632.89 to +1,372.76 |
| Default, matched 50 years | −1,000.85 | +1,852.14 | +333.16 | +350.47 | −571.11 to +1,371.73 |
| Los Angeles | −1,004.25 | +1,847.79 | +333.86 | +352.44 | −574.63 to +1,368.21 |
| Uppsala | −1,253.67 | +2,029.89 | +163.23 | +169.31 | −659.21 to +1,055.26 |
| Tromsø | −1,007.41 | +1,717.39 | +122.10 | +113.06 | −654.18 to +939.09 |

The full default run's 1st–99th percentiles are −811.99 to +1,672.15 minutes.

| Sample | Night ≤13 | Night 14 | Night 15 | Night ≥16 | Outside 14/15 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Default, full run | 0 | 2,395 | 4,716 | 297 | 4.01% |
| Default, matched 50 years | 0 | 201 | 394 | 23 | 3.72% |
| Los Angeles | 0 | 202 | 393 | 23 | 3.72% |
| Uppsala | 0 | 258 | 354 | 6 | 0.97% |
| Tromsø | 0 | 275 | 341 | 2 | 0.32% |

All observed late outliers were specifically **Night 16**; none was Night 17
or later. No Night 13-or-earlier case occurred, so the documented handling of
such early outliers was not exercised by these long-range samples.

Representative extremes:

- Default earliest: full moon **1933-07-07 11:50:23.974Z**, Night 14,
  −1,016.70495 minutes; month starts June 24 04:49:13.796Z, length 29.
- Default latest: full moon **1886-12-11 09:30:08.979Z**, Night 16,
  +1,881.38632 minutes; month starts November 26 02:08:19.581Z, length 30.
- Uppsala latest: full moon **1643-05-03 22:55:17.766Z**, Night 16,
  +2,029.88695 minutes; month starts April 18 21:44:35.796Z, length 30.
- Tromsø latest: full moon **1624-04-03 18:12:19.771Z**, Night 16,
  +1,717.38905 minutes; month starts March 19 20:59:51.336Z, length 30.

Every outlier is listed in the JSON. In particular, 297 default-location
outliers are a meaningful limitation of the stated rules, not an assertion
failure to conceal or a reason to adjust the seed/thresholds.

## Crescent override examples

All examples below have raw category **A**, explicitly waxing motion, normal
length 30, and final length 29. All observation and boundary times are UTC.
The full moon column records its placement in the OLD month that normally
called for 30 nights. Complete diagnostics for every applied override appear
in the JSON, including elongation, containing-boundary method and k.

| Location | q | Illumination % | Best observation time | Resulting next Night 1 | Old full-moon placement / offset min |
| --- | ---: | ---: | --- | --- | --- |
| Default | +0.472853 | 3.854845 | 1601-07-31 03:10:55.778 | 1601-07-30 04:28:40.771 | Night 15 / +209.03885 |
| Los Angeles | +0.483025 | 3.866881 | 1601-07-31 03:14:56.039 | 1601-07-30 04:32:13.361 | Night 15 / +205.61723 |
| Uppsala | +0.611726 | 3.983532 | 1603-12-04 14:43:22.249 | 1603-12-03 16:31:26.957 | Night 15 / +91.52650 |
| Tromsø | +0.558092 | 2.321024 | 1604-02-01 14:55:01.189 | 1604-01-31 17:17:53.309 | Night 15 / +334.63422 |
| Default, near threshold | +0.360123 | 2.000066 | 1865-05-26 03:16:43.319 | 1865-05-25 04:30:45.951 | Night 15 / +968.31055 |

For the first default example, the old full moon is July 15
08:11:32.995Z. The best observation time is almost 23 hours after its
containing-night boundary. That current night becomes Night 1; using the
following darkness boundary would violate the requested rule. The near-2%
example uses an actual illumination fraction of **0.020000663109391248**;
it passes without rounding or any threshold adjustment.

Every applied override in these samples belongs to an astronomical-darkness
night; no override selected a náttmál night. This is an observed outcome,
not a restriction in the policy. Tromsø's probes include 333 `NO_SUNSET` and
69 `NO_MOONSET` evaluations; these grant no override. Probe counts include
adjacent solar dates and are not counts of distinct affected months.

## Location dependence and backward results

The matched default and Los Angeles samples have the same total numbers of
29/30 months but differ in **four individual month lengths** and **five
override decisions**. Uppsala differs from the matched default in 397 month
lengths and 116 override decisions; Tromsø differs in 381 and 103 respectively.
Similar aggregate counts therefore do not imply identical sequences.

Local boundaries affect both initial containing-night assignment and every
full-moon night number. Local crescent circumstances and their containing
nights affect the override. The higher-latitude samples have substantially
fewer overrides, and more of their 29-night decisions come from full-moon
regulation. Bright-season náttmál changes the timing of numbered nights;
Tromsø may also lack the sunset/moonset required by Yallop even though the
Germanic boundary remains valid. No substitute polar visibility model is used.
These comparisons establish dependence on both geometry and calendar-night
assignment; no control run has isolated a single causal contribution.

Backward reconstruction of twelve months from the approved anchor succeeds
uniquely at the default location, Uppsala, and Tromsø, reaching January 1600.
At Los Angeles it is ambiguous immediately:

- 29-night predecessor begins **1600-12-06 02:13:03.121Z**.
- 30-night predecessor begins **1600-12-05 02:12:55.781Z**.
- Both end at the approved seed, **1601-01-04 02:26:35.861Z**.

Neither branch is silently chosen. This does not prevent deterministic forward
experiments from the approved anchor, but it prevents claiming a universally
unique backward history without an additional rule or recorded history.

## Final implementation and recommendation

Changed files:

- `src/calendar/Calendar.js`: only the eleven experimental helpers listed above
  were added. Existing production functions were not modified.
- New `src/calendar/Calendar.lunar-month.test.js`: 19 focused tests.
- New `scripts/experimental-lunar-months.mjs`: reproducible experiment and
  validation/export script.
- New `src/docs/Experimental_Lunar_Months.md` (this report).
- New `src/docs/data/experimental-lunar-months.json` and `.csv` (full results).
- `TESTING.md`: added the experimental coverage and reproduction command.

**Final verification: 120 tests pass in five files, including all 101 existing
tests unchanged. Lint and production build pass.** No production output
regression or forward experimental failure was found. The unrelated untracked
leap-year experiment remains untouched.

The engine is mechanically stable for continuous 29/30-night forward counting
in the tested samples. **I do not recommend replacing production reckoning
yet**: the 4.01% Night-16 rate at the default location needs review against
the intended Night-14/15 objective, and backward nonuniqueness needs an explicit
policy if unique historical reconstruction is required. The 1601 seed is now
resolved, and the zero-offset case retains 30 by the Night-15 default. No new
year, naming, leap-year or Holytide mapping has been assumed for these unnamed
experimental months. Existing astronomy precision, historical time-zone data,
proleptic Gregorian Date conventions and the supported 1600–2200 interval
remain implementation limits. The result remains opt-in pending review.
