Production promotion accepted November 2, 2026: Calendar now uses the audited -12-degree Nautical Twilight boundary and nautical month/year context. The 225-degree fallback, nearest-opening ownership, astronomy formulas and Ereryule-19 leap rule are unchanged. Earlier review statements below describe the pre-promotion state.

# Proposed -12-degree Germanic night boundary

Review candidate: production continues to use its accepted -18-degree context until this audit is accepted. `NauticalCalendar` runs the same production facade with regenerated -12-degree openings and year sequence. The UI preview accepts this calendar and labels its primary opening Nautical Twilight. Astronomy formulas, solar-noon-cycle ownership, 225-degree fallback, nearest-opening event ownership and Ereryule-19 classification are unchanged.

The original December 1899 named seed identifies the same owning solar-noon cycle; its opening is recalculated at -12 degrees. No old month endpoints, subsequent year classifications or names are forced. The independently reconstructed paths do not use the continuous target opening to choose a candidate.

Validation: 143 tests passed across eight files. Lint and the production build passed. Independent reconciliation and the 300-year production reconciliation report zero failures/differences. Astronomy formulas are unchanged.

## Results

```json
{
  "before": {
    "months": 3714,
    "lengths": {
      "29": 1742,
      "30": 1972
    },
    "fullMoonNights": {
      "14": 1640,
      "15": 2074
    },
    "corrections": {
      "VISIBLE_CRESCENT_CORRECTION": 102
    },
    "failures": 0,
    "years": 300,
    "leap": 111,
    "normal": 189,
    "winterMonths": {
      "Ereryule": 291,
      "Blotemonth": 9
    },
    "changedYears": 153,
    "reconciliationFailures": 0,
    "changedLeapYears": 14,
    "festivalNights": {
      "Afteryule 15": 183,
      "Afterlitha 15": 145,
      "Afterlitha 14": 155,
      "Afteryule 14": 117
    },
    "festivalOutliers": 0,
    "monthScope": "Continuous guard sequence from December 1899 through February 2200; 300 governing winter solstices 1899–2198 and summers/festivals 1900–2199",
    "discontinuities": 0
  },
  "after": {
    "months": 3714,
    "lengths": {
      "29": 1742,
      "30": 1972
    },
    "fullMoonNights": {
      "14": 1625,
      "15": 2089
    },
    "corrections": {
      "VISIBLE_CRESCENT_CORRECTION": 117
    },
    "failures": 0,
    "years": 300,
    "leap": 111,
    "normal": 189,
    "winterMonths": {
      "Ereryule": 292,
      "Blotemonth": 8
    },
    "changedYears": 13,
    "reconciliationFailures": 0
  },
  "leapChanges": 0,
  "solsticeMonthOrNightChanges": 13,
  "solsticeOpeningChanges": 300,
  "changedMonthLengths": 144,
  "changedFullMoonNights": 159,
  "changedCrescentCorrections": 15,
  "changedMonthOpenings": 3714,
  "changedYearOpenings": 300,
  "festivalInstantChanges": 0,
  "festivalNightChanges": 28,
  "festivalOpeningChanges": 600,
  "changedYearLunations": 0,
  "festivalInstantOrNightChanges": 28,
  "independentFailures": 0,
  "globalReconstructionFailures": 0,
  "production": {
    "years": 300,
    "nights": 109588,
    "leap": 111,
    "normal": 189,
    "differences": []
  }
}
```

## Every changed leap/normal classification

None. All 300 leap/normal classifications are unchanged; 2033 remains intercalary and 2034 remains normal.

| Following year | -18 leap | -12 leap | -18 solstice assignment | -12 solstice assignment |
| ---: | --- | --- | --- | --- |

## Changed solstice month/night assignments

| Following year | -18 assignment | -12 assignment |
| ---: | --- | --- |
| 1964 | Ereryule 6 | Ereryule 7 |
| 1997 | Ereryule 11 | Ereryule 12 |
| 1998 | Ereryule 23 | Ereryule 22 |
| 2017 | Ereryule 22 | Ereryule 21 |
| 2034 | Blotemonth 29 | Ereryule 1 |
| 2036 | Ereryule 22 | Ereryule 21 |
| 2067 | Ereryule 4 | Ereryule 5 |
| 2070 | Ereryule 8 | Ereryule 7 |
| 2075 | Ereryule 3 | Ereryule 2 |
| 2100 | Ereryule 8 | Ereryule 9 |
| 2113 | Ereryule 4 | Ereryule 3 |
| 2138 | Ereryule 10 | Ereryule 9 |
| 2170 | Ereryule 2 | Ereryule 3 |

## Detailed differences and diagnostics

`data/nautical-boundary-comparison.json` records every month opening/end, every year opening/end and start lunation, both old/new solstice ownerships, individual full-moon nights, crescent corrections/assignments and all 600 Yule/Midsummer placements. All opening shifts are retained, even where the month name/night is unchanged. Underlying full-moon and solstice timestamps are unchanged; festival instant changes mean that a different full moon receives the festival name.

Independent reconciliation covers the same six global and five additional historical/modern/future samples as the accepted audit; it does not assert uniqueness for every possible historical reconstruction. Candidate ambiguity and failure details remain in the JSON rather than being silently resolved.

## Reproduction

1. `node scripts/audit-nautical-calendar.mjs`
2. `node scripts/reconcile-nautical-calendar.mjs`
3. `node scripts/snapshot-nautical-baseline.mjs`
4. `node scripts/reconcile-nautical-production.mjs`
5. `node scripts/report-nautical-comparison.mjs`
6. `npm run test:run`
7. `npm run lint`
8. `npm run build`

The candidate output files are separate from the accepted -18-degree reports and context. Acceptance and promotion are a later step. The legacy internal method key `astronomical_darkness` is retained for compatibility; the display name accurately identifies Nautical Twilight at -12 degrees.
