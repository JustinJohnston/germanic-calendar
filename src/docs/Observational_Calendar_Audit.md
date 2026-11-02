# Observational lunar calendar audit

The new calendar-layer policy is implemented in `src/calendar/ObservationalCalendar.js`. Both current and historical requests use `reckonObserved`; ordinary dates use actual night intervals, while astronomical events use the closest opening (earlier on a tie). Production `Calendar.reckon` and the UI now use the accepted policy and calibrated naming context. The previous accepted experimental CSVs remain unchanged.

The continuous sequence retains the existing December 1899 calibration: UTC December 17 opening is Ereryule 15 (local December 16 evening). Astronomical calculations are unchanged. Calculated category-A waxing visibility at >=2% illumination supplies crescent evidence when observation is unavailable; it does not assert an actual historical sighting.

## Stress results

```json
{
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
}
```

The month totals include guard months on both ends of the requested year range. Every generated month has 29/30 ordered night openings; its end is exactly the next start, preventing duplicate/missing intervals or overlaps. No automatic full-moon shifts or larger reconstruction events occurred naturally in this sequence. Synthetic tests exercise Night 13/17 correction and larger-discrepancy diagnostics.

## Changed leap classifications

Comparison is with the saved Ereryule 19 containment-based experiment. These changes arise from nearest-opening event ownership, the resulting full-moon/crescent month lengths, and propagated names; no astronomical formula or timestamp was tuned. The JSON lists every changed placement (including unchanged leap status) with both versions.

| Following year | Previous leap | New leap | New solstice date |
| ---: | --- | --- | --- |
| 1976 | true | false | Ereryule 18 |
| 1977 | false | true | Ereryule 30 |
| 2052 | false | true | Ereryule 19 |
| 2053 | true | false | Blotemonth 29 |
| 2090 | true | false | Ereryule 18 |
| 2091 | false | true | Ereryule 29 |
| 2128 | true | false | Ereryule 18 |
| 2129 | false | true | Ereryule 30 |
| 2147 | false | true | Ereryule 19 |
| 2148 | true | false | Blotemonth 29 |
| 2166 | false | true | Ereryule 19 |
| 2167 | true | false | Blotemonth 29 |
| 2185 | true | false | Ereryule 18 |
| 2186 | false | true | Ereryule 28 |

## Boundary-year diagnostics

All Ereryule 18/19/20 and Blotemonth cases appear below. CSV/JSON retain the exact solstice, both nearby openings, chosen opening and assigned date. Blotemonth is flagged as unusual without changing classification.

| Following year | Solstice UTC | Earlier opening | Later opening | Assigned opening | Germanic date | Leap |
| ---: | --- | --- | --- | --- | --- | --- |
| 1900 | 1899-12-22T00:56:28.720Z | 1899-12-21T02:12:35.843Z | 1899-12-22T02:13:05.257Z | 1899-12-22T02:13:05.257Z | Ereryule 20 | true |
| 1908 | 1907-12-22T23:51:29.543Z | 1907-12-22T02:12:36.312Z | 1907-12-23T02:13:05.778Z | 1907-12-23T02:13:05.778Z | Ereryule 18 | false |
| 1919 | 1918-12-22T15:41:29.258Z | 1918-12-22T02:12:45.098Z | 1918-12-23T02:13:14.972Z | 1918-12-23T02:13:14.972Z | Ereryule 20 | true |
| 1927 | 1926-12-22T14:33:40.703Z | 1926-12-22T02:12:45.468Z | 1926-12-23T02:13:15.395Z | 1926-12-23T02:13:15.395Z | Ereryule 18 | false |
| 1930 | 1929-12-22T07:53:08.346Z | 1929-12-22T02:12:52.860Z | 1929-12-23T02:13:23.125Z | 1929-12-22T02:12:52.860Z | Ereryule 20 | true |
| 1938 | 1937-12-22T06:22:07.539Z | 1937-12-22T02:12:54.462Z | 1937-12-23T02:13:24.792Z | 1937-12-22T02:12:54.462Z | Ereryule 19 | true |
| 1939 | 1938-12-22T12:13:30.040Z | 1938-12-22T02:12:47.244Z | 1938-12-23T02:13:17.273Z | 1938-12-22T02:12:47.244Z | Blotemonth 29 | false |
| 1949 | 1948-12-21T22:33:35.513Z | 1948-12-21T02:12:32.840Z | 1948-12-22T02:13:02.331Z | 1948-12-22T02:13:02.331Z | Ereryule 20 | true |
| 1957 | 1956-12-21T21:00:06.581Z | 1956-12-21T02:12:34.454Z | 1956-12-22T02:13:04.010Z | 1956-12-22T02:13:04.010Z | Ereryule 19 | true |
| 1958 | 1957-12-22T02:49:18.169Z | 1957-12-22T02:12:56.663Z | 1957-12-23T02:13:27.146Z | 1957-12-22T02:12:56.663Z | Blotemonth 30 | false |
| 1968 | 1967-12-22T13:16:44.689Z | 1967-12-22T02:12:42.047Z | 1967-12-23T02:13:12.000Z | 1967-12-22T02:12:42.047Z | Ereryule 20 | true |
| 1976 | 1975-12-22T11:45:43.913Z | 1975-12-22T02:12:43.731Z | 1975-12-23T02:13:13.745Z | 1975-12-22T02:12:43.731Z | Ereryule 18 | false |
| 1995 | 1994-12-22T02:22:49.338Z | 1994-12-22T02:12:53.177Z | 1994-12-23T02:13:23.644Z | 1994-12-22T02:12:53.177Z | Ereryule 19 | true |
| 1996 | 1995-12-22T08:17:10.828Z | 1995-12-22T02:12:45.873Z | 1995-12-23T02:13:16.040Z | 1995-12-22T02:12:45.873Z | Blotemonth 30 | false |
| 2014 | 2013-12-21T17:11:11.672Z | 2013-12-21T02:12:33.074Z | 2013-12-22T02:13:02.770Z | 2013-12-22T02:13:02.770Z | Ereryule 19 | true |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | 2021-12-22T02:13:02.854Z | Ereryule 18 | false |
| 2025 | 2024-12-21T09:20:20.129Z | 2024-12-21T02:12:40.703Z | 2024-12-22T02:13:10.799Z | 2024-12-21T02:12:40.703Z | Ereryule 20 | true |
| 2033 | 2032-12-21T07:56:02.560Z | 2032-12-21T02:12:42.386Z | 2032-12-22T02:13:12.538Z | 2032-12-21T02:12:42.386Z | Ereryule 19 | true |
| 2034 | 2033-12-21T13:45:32.404Z | 2033-12-21T02:12:35.123Z | 2033-12-22T02:13:04.973Z | 2033-12-21T02:12:35.123Z | Blotemonth 29 | false |
| 2044 | 2043-12-22T00:01:19.904Z | 2043-12-21T02:12:20.879Z | 2043-12-22T02:12:50.198Z | 2043-12-22T02:12:50.198Z | Ereryule 20 | true |
| 2052 | 2051-12-21T22:33:46.166Z | 2051-12-21T02:12:22.512Z | 2051-12-22T02:12:51.886Z | 2051-12-22T02:12:51.886Z | Ereryule 19 | true |
| 2053 | 2052-12-21T04:17:12.514Z | 2052-12-21T02:12:44.495Z | 2052-12-22T02:13:14.800Z | 2052-12-21T02:12:44.495Z | Blotemonth 29 | false |
| 2060 | 2059-12-21T21:17:55.364Z | 2059-12-21T02:12:22.508Z | 2059-12-22T02:12:51.947Z | 2059-12-22T02:12:51.947Z | Ereryule 18 | false |
| 2063 | 2062-12-21T14:42:20.190Z | 2062-12-21T02:12:30.151Z | 2062-12-22T02:12:59.932Z | 2062-12-22T02:12:59.932Z | Ereryule 20 | true |
| 2071 | 2070-12-21T13:19:10.319Z | 2070-12-21T02:12:31.788Z | 2070-12-22T02:13:01.621Z | 2070-12-21T02:12:31.788Z | Ereryule 18 | false |
| 2082 | 2081-12-21T05:22:03.926Z | 2081-12-21T02:12:39.637Z | 2081-12-22T02:13:09.874Z | 2081-12-21T02:12:39.637Z | Ereryule 20 | true |
| 2090 | 2089-12-21T03:51:51.060Z | 2089-12-21T02:12:41.241Z | 2089-12-22T02:13:11.529Z | 2089-12-21T02:12:41.241Z | Ereryule 18 | false |
| 2101 | 2100-12-21T19:50:33.308Z | 2100-12-21T02:12:19.849Z | 2100-12-22T02:12:49.311Z | 2100-12-22T02:12:49.311Z | Ereryule 20 | true |
| 2109 | 2108-12-21T18:34:15.413Z | 2108-12-21T02:12:21.358Z | 2108-12-22T02:12:50.870Z | 2108-12-22T02:12:50.870Z | Ereryule 19 | true |
| 2110 | 2109-12-22T00:26:54.340Z | 2109-12-21T02:12:14.190Z | 2109-12-22T02:12:43.397Z | 2109-12-22T02:12:43.397Z | Blotemonth 29 | false |
| 2120 | 2119-12-22T10:36:03.428Z | 2119-12-22T02:12:29.249Z | 2119-12-23T02:12:59.171Z | 2119-12-22T02:12:29.249Z | Ereryule 20 | true |
| 2128 | 2127-12-22T09:19:55.919Z | 2127-12-22T02:12:30.702Z | 2127-12-23T02:13:00.672Z | 2127-12-22T02:12:30.702Z | Ereryule 18 | false |
| 2139 | 2138-12-22T01:16:02.951Z | 2138-12-21T02:12:09.697Z | 2138-12-22T02:12:38.837Z | 2138-12-22T02:12:38.837Z | Ereryule 20 | true |
| 2147 | 2146-12-21T23:55:44.833Z | 2146-12-21T02:12:11.036Z | 2146-12-22T02:12:40.225Z | 2146-12-22T02:12:40.225Z | Ereryule 19 | true |
| 2148 | 2147-12-22T05:45:03.912Z | 2147-12-22T02:12:32.805Z | 2147-12-23T02:13:02.930Z | 2147-12-22T02:12:32.805Z | Blotemonth 29 | false |
| 2158 | 2157-12-21T15:55:12.321Z | 2157-12-21T02:12:18.995Z | 2157-12-22T02:12:48.597Z | 2157-12-22T02:12:48.597Z | Ereryule 20 | true |
| 2166 | 2165-12-21T14:39:12.203Z | 2165-12-21T02:12:20.246Z | 2165-12-22T02:12:49.895Z | 2165-12-22T02:12:49.895Z | Ereryule 19 | true |
| 2167 | 2166-12-21T20:31:51.934Z | 2166-12-21T02:12:13.007Z | 2166-12-22T02:12:42.353Z | 2166-12-22T02:12:42.353Z | Blotemonth 29 | false |
| 2177 | 2176-12-21T06:39:27.514Z | 2176-12-21T02:12:28.460Z | 2176-12-22T02:12:58.520Z | 2176-12-21T02:12:28.460Z | Ereryule 19 | true |
| 2178 | 2177-12-21T12:23:58.290Z | 2177-12-21T02:12:21.396Z | 2177-12-22T02:12:51.155Z | 2177-12-21T02:12:21.396Z | Blotemonth 30 | false |
| 2185 | 2184-12-21T05:16:42.263Z | 2184-12-21T02:12:29.631Z | 2184-12-22T02:12:59.737Z | 2184-12-21T02:12:29.631Z | Ereryule 18 | false |
| 2196 | 2195-12-21T21:10:50.161Z | 2195-12-21T02:12:08.831Z | 2195-12-22T02:12:38.110Z | 2195-12-22T02:12:38.110Z | Ereryule 19 | true |

## Independent paths

Independent reconstruction enumerates all three initial full-moon placements (14/15/16) in a bounded nearby window and applies the same forward rule to every branch. It never reads the continuous target opening to select a candidate. All six global traversal comparisons agreed; the additional five historical/modern/future comparisons traverse twelve lunations from an earlier accepted boundary and test every opening, each closing minus one millisecond, and full-moon ownership.

- k=-4920: 59 event/date checks; match=true; divergence=none.
- k=-2760: 59 event/date checks; match=true; divergence=none.
- k=309: 61 event/date checks; match=true; divergence=none.
- k=419: 59 event/date checks; match=true; divergence=none.
- k=2460: 59 event/date checks; match=true; divergence=none.

## Synchronization limits and integration

An isolated one-night discrepancy is corrected by rebuilding the whole month from the effective opening. If that opening conflicts with the preceding established end, the API returns `ADJACENT_MONTH_RECONSTRUCTION_REQUIRED`; a larger shift returns `RECONSTRUCTION_REQUIRED`. The bounded reconstruction API exposes all valid candidates and reports ambiguity rather than silently choosing. This protects continuity, but an arbitrary contradictory sequence of real observations is not automatically resolved by a global constraint solver.

`reckonObserved` can use established month observations or reconstruct locally with the same policy. Named dates require an established named-year context (`namedMonths`), because astronomical month reconstruction alone cannot prove a unique historical year naming. Without that context it returns k/night with `ESTABLISHED_YEAR_NAMING_REQUIRED`, not a fabricated name. The 300-year audit supplies the calibrated forward naming sequence and leap rule.

Production `Calendar.js` extends the authoritative observational policy. The calibrated openings and named-year sequence cover Germanic years 1900-2199 at the project location. Each requested established month is rebuilt and checked against its calibrated endpoints. Outside that naming context, reconstruction diagnostics remain available and the UI withholds unsupported names and leap status. Current and historical dates share this path. See `Observational_Production_Integration.md` for compatibility changes and verification.

## Reproduction

1. `node scripts/audit-observational-calendar.mjs`
2. `node scripts/reconcile-observational-calendar.mjs`
3. `node scripts/report-observational-calendar.mjs`
4. `node scripts/export-established-year-sequence.mjs`
5. `node scripts/reconcile-production-calendar.mjs`
6. `npm run test:run`

These are internal engine and consistency tests, not independent ephemeris validation.
