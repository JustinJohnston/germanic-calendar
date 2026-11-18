# Ereryule-20 independent year-boundary diagnostic

Run against the promoted −12° production boundary. Production calendar, astronomy and UI files were read only; SHA-256 hashes were unchanged. The proposed Night-20 rule exists only in the diagnostic.

**The complete historical test cannot be validated with the current engine unchanged.** Night-boundary and Yallop calculations explicitly reject dates before 1600. All requested years were attempted, with unsupported dates retained as failures rather than replaced by another model.

## Method and scope

- **location:** {"latitude":34.2257,"longitude":-117.189,"timeZone":"America/Los_Angeles"}
- **boundary:** -12
- **leapThreshold:** 20
- **yearConvention:** Following Germanic year Y uses December solstice Y-1. Dates are proleptic Gregorian; primary window uses project local civil date, UTC sensitivity also recorded.
- **lunarReconstruction:** Existing reconstructObservedMonth, default four-lunation lookback; all three nearby k checked. No established month/year tables used to select or name a candidate.
- **ownership:** Astronomical events use nearest opening, earlier ties, exactly as production; containing-instant night is recorded separately.
- **tieBreaker:** Enumerate preceding 12- and 13-lunation cycles; enforce proposed leap rule and region. Both Afteryule<=2 and uncapped Afteryule variants retained.
- **falsification:** Century forward probes start from first locally selected candidate, never from modern epoch. No window or region enforcement after seed. A lunar failure ends a segment; next uniquely selected year starts a new segment, explicitly recorded in segmentSeeds. These are conditional probes, not independent ground truth.
- **uncertainty:** Project Delta-T model retained; no independent ephemeris or ancient uncertainty model. A date-window rejection alone cannot establish astronomical drift.

Each solstice lunar position is independently reconstructed with the existing four-lunation local lookback and all three nearby lunation identifiers. No established production month/year table chooses a candidate. Nearest-opening solstice night is used, with the physical containing-instant night retained separately. No Gregorian or Julian historical calendar conversion is applied: all dates are proleptic Gregorian.

Backward validation enumerates both possible preceding year lengths, assigns its solstice, and requires its leap status to agree with Ereryule-20/any-Afteryule. This avoids assuming the preceding year length in order to infer the preceding year length. The stricter Afteryule 1–2 region and uncapped Afteryule variant are both retained. Backward checks are recorded for every candidate; they determine selection only on initial ties.

Forward century probes use the first uniquely selected local year in each century. They apply only the leap rule thereafter, without enforcing the Yule window or expected solstice region. They are conditional falsification probes, not independent evidence that the seed is historically correct. A lunar ambiguity ends a segment; the next uniquely selected year starts a new local segment. Every seed and break is retained. No propagation crosses a missing lunar position.

Year Y refers to the following Germanic year, governed by December Y−1; e.g. 1900–2199 uses solstices 1899–2198. The full attempted range is 600–2200 inclusive (1,601 following years). Lunar/year naming consistency is checked locally and between consecutive independently selected years; this does not constitute an exhaustive every-night audit of all intervening lunar months.

## Requested-period statistics

Unresolved/unsupported years are excluded from normal/intercalary denominators. The intercalary percentage is among selected years, not among attempted years.

| Period | Attempted | Selected | Normal | Leap | Leap % | Ereryule | Afteryule | Blotemonth | Min position | Max position |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 700-799 | 100 | 0 | 0 | 0 | n/a | 0 | 0 | 0 | n/a | n/a |
| 1000-1099 | 100 | 0 | 0 | 0 | n/a | 0 | 0 | 0 | n/a | n/a |
| 1200-1299 | 100 | 0 | 0 | 0 | n/a | 0 | 0 | 0 | n/a | n/a |
| 1500-1599 | 100 | 0 | 0 | 0 | n/a | 0 | 0 | 0 | n/a | n/a |
| 1800-1899 | 100 | 97 | 58 | 39 | 40.206 | 93 | 4 | 0 | Ereryule 2 | Afteryule 1 |
| 1900-2199 | 300 | 292 | 182 | 110 | 37.671 | 287 | 5 | 0 | Ereryule 1 | Afteryule 1 |
| 600-2200 | 1601 | 581 | 362 | 219 | 37.694 | 569 | 12 | 0 | Ereryule 1 | Afteryule 1 |

| Period | Initial ties | Resolved backward | Unresolved total | Neither window-valid | Both survive | Both rejected backward | Lunar failures | Selected Yule outside |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 700-799 | 0 | 0 | 100 | 0 | 0 | 0 | 100 | 0 |
| 1000-1099 | 0 | 0 | 100 | 0 | 0 | 0 | 100 | 0 |
| 1200-1299 | 0 | 0 | 100 | 0 | 0 | 0 | 100 | 0 |
| 1500-1599 | 0 | 0 | 100 | 0 | 0 | 0 | 100 | 0 |
| 1800-1899 | 4 | 4 | 3 | 0 | 0 | 0 | 3 | 0 |
| 1900-2199 | 15 | 15 | 8 | 0 | 0 | 0 | 8 | 0 |
| 600-2200 | 25 | 25 | 1020 | 0 | 0 | 0 | 1020 | 0 |

## Festival extrema by requested period

These are earliest/latest month-and-day across years, retaining a representative full timestamp for each extreme; they are not simply the first and last chronological event in the period. Dates use the project location’s civil time zone.

| Period | Earliest Yule | Latest Yule | Earliest Midsummer | Latest Midsummer |
| --- | --- | --- | --- | --- |
| 700-799 | unavailable | unavailable | unavailable | unavailable |
| 1000-1099 | unavailable | unavailable | unavailable | unavailable |
| 1200-1299 | unavailable | unavailable | unavailable | unavailable |
| 1500-1599 | unavailable | unavailable | unavailable | unavailable |
| 1800-1899 | 1806-01-04 (1806-01-05T00:07:48.482Z) | 1836-02-02 (1836-02-02T18:49:44.840Z) | 1843-07-11 (1843-07-11T17:05:59.271Z) | 1805-08-10 (1805-08-10T11:56:54.821Z) |
| 1900-2199 | 2178-01-03 (2178-01-04T07:45:09.367Z) | 2159-02-02 (2159-02-02T18:59:16.606Z) | 2177-07-10 (2177-07-11T00:15:58.811Z) | 1919-08-11 (1919-08-11T17:39:04.191Z) |
| 600-2200 | 1692-01-03 (1692-01-04T02:39:18.513Z) | 2159-02-02 (2159-02-02T18:59:16.606Z) | 1604-07-10 (1604-07-11T06:44:36.394Z) | 1919-08-11 (1919-08-11T17:39:04.191Z) |

Extrema above apply to selected candidates, which have already passed the Yule-window filter. They cannot by themselves falsify that window. The ungated forward results below provide the separate test.

## Ungated locally seeded propagation

| Period | Valid forward years | Normal | Leap | Ereryule | Afteryule | Blotemonth | Latest Yule | Outside window | Lunar breaks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 700-799 | 0 | 0 | 0 | 0 | 0 | 0 | unavailable | 0 | 0 |
| 1000-1099 | 0 | 0 | 0 | 0 | 0 | 0 | unavailable | 0 | 0 |
| 1200-1299 | 0 | 0 | 0 | 0 | 0 | 0 | unavailable | 0 | 0 |
| 1500-1599 | 0 | 0 | 0 | 0 | 0 | 0 | unavailable | 0 | 0 |
| 1800-1899 | 97 | 61 | 36 | 96 | 1 | 0 | 1863-02-03 (1863-02-03T22:25:15.711Z) | 3 | 2 |
| 1900-2199 | 292 | 184 | 108 | 289 | 3 | 0 | 1920-02-04 (1920-02-04T08:42:04.483Z) | 2 | 8 |
| 600-2200 | 581 | 368 | 213 | 575 | 6 | 0 | 1920-02-04 (1920-02-04T08:42:04.483Z) | 6 | 18 |

## Answers to the ten questions

1. **Outside Ereryule or early Afteryule:** selected independent candidates exceed Afteryule 2 in 0 cases. Ungated century probes have 0 solstice-region violations. A selection restricted to E/A cannot demonstrate that Blotemonth is impossible; inspect the ungated probes and rejected backward positions as well. Ancient periods remain unsupported.

2. **Latest Afteryule night:** independent selected range 1–1; forward-probe maximum 1.

3. **Blotemonth:** independent selected count 0 (E/A hypothesis construction); ungated forward count 0. Rejected predecessor Blotemonth assignments are evidence against those candidates, not confirmed calendar placements.

4. **Earliest/latest Yule:** see the timestamp table for every requested period, and per-century statistics in summary.json. Unavailable historical extrema are explicitly unmeasured.

5. **Outside January 3–February 2:** selected count 0, necessarily constrained by selection. Ungated forward-probe count 6; every occurrence is listed below. 0 independently reconstructed years have neither E nor A Yule inside the window.

6. **Cause of outliers:** see the occurrence tables and surrounding years in results.json. A naming-sequence mismatch or impossible predecessor is a reconstruction/intercalation inconsistency. A one-day local/UTC window difference is a civil-date effect. No ancient result can be attributed to drift or Delta-T because the engine declines to calculate the required boundaries; no alternate ephemeris or uncertainty perturbation was introduced. Crescent corrections and assigned/containing nights are retained in each valid input row; correlation alone does not establish causation.

7. **Both initially valid:** 25.

8. **Previous-solstice tie-breaker:** 25/25 ties resolve under the early-Afteryule region; 0 retain both candidates and 0 reject both. Without the Afteryule 1–2 cap, 22 initially ambiguous cases retain both candidates. Those years are 1616, 1635, 1749, 1768, 1787, 1817, 1836, 1855, 1912, 1931, 1950, 1969, 1988, 2007, 2026, 2045, 2064, 2083, 2102, 2121, 2140, 2159. The apparent complete resolution therefore depends on an assumed limit this experiment was meant to test.

9. **Failure cases:** 0 neither-window-valid; 0 both remain under the early cap; 0 both rejected; 6 adjacent independently selected year-length contradictions. 1001 years are explicitly outside the supported engine range, and 19 additional tested years fail unique local lunar reconstruction. 6 selected candidates lack a rule-consistent predecessor in the early-Afteryule region despite having a unique previous lunar position. Another 20 lack a unique available preceding lunar position; these are unavailable checks, not proven contradictions.

10. **Stable without a modern epoch:** local reconstruction is computationally possible over supported dates, but selection must also be unique, satisfy the leap rule between years, and survive ungated propagation. The reported failures prevent claiming robustness across AD 600–2200. The current engine’s range also prevents the requested ancient falsification test.

## All neither-window-valid cases

| Year | Solstice position (unnamed night) | E Yule | A Yule | E predecessor support | A predecessor support |
| --- | --- | --- | --- | --- | --- |

These are failures of the proposed fixed-window selector with the current astronomical inputs, not demonstrated long-term astronomical drift. Both astronomical dates remain recorded without forcing either candidate into the window.

## Every ungated forward Yule-window violation

| Year | Solstice | Yule | Leap | Independent start k | Forward start k | Diagnosis |
| --- | --- | --- | --- | --- | --- | --- |
| 1711 | Ereryule 1 | 1711-02-03 (1711-02-03T12:32:20.309Z) | false | -3575 | -3574 | Intercalation/naming sequence disagrees with local reconstruction |
| 1806 | Ereryule 1 | 1806-02-03 (1806-02-03T10:57:58.403Z) | false | -2400 | -2399 | Intercalation/naming sequence disagrees with local reconstruction |
| 1825 | Ereryule 1 | 1825-02-03 (1825-02-03T11:29:49.097Z) | false | -2165 | -2164 | Intercalation/naming sequence disagrees with local reconstruction |
| 1863 | Ereryule 1 | 1863-02-03 (1863-02-03T22:25:15.711Z) | false | -1695 | -1694 | Intercalation/naming sequence disagrees with local reconstruction |
| 1901 | Ereryule 1 | 1901-02-03 (1901-02-03T15:29:42.631Z) | false | -1225 | -1224 | Intercalation/naming sequence disagrees with local reconstruction |
| 1920 | Ereryule 1 | 1920-02-04 (1920-02-04T08:42:04.483Z) | false | -990 | -989 | Intercalation/naming sequence disagrees with local reconstruction |

## Every ungated solstice-region violation

| Year | Solstice | Yule | Leap |
| --- | --- | --- | --- |

## All adjacent independently selected year contradictions

| Following year | Previous year | Expected next start k | Selected start k |
| --- | --- | --- | --- |
| 1711 | 1710 | -3574 | -3575 |
| 1806 | 1805 | -2399 | -2400 |
| 1825 | 1824 | -2164 | -2165 |
| 1863 | 1862 | -1694 | -1695 |
| 1901 | 1900 | -1224 | -1225 |
| 1920 | 1919 | -989 | -990 |

**Direct cause: intercalation versus window-selection conflict.** In every one of these six cases, the preceding selected solstice is Ereryule 20 and therefore predicts 13 lunations, while the next independently selected Yule is only 12 lunations later. Continuing the 13-lunation year gives February 3 (five cases) or February 4 (1920). The window selector switches to Afteryule 1 to keep Yule in January. These astronomical instants were not changed by the diagnostic. Both solstice months in each pair have no recorded crescent or synchronization correction; this is not evidence of an applied local crescent correction causing the conflict. Delta-T sensitivity was not tested. No inference of genuine ancient astronomical drift is justified.

The 1900–1901 example is sufficient to show the problem: 1900 selects Yule January 15 and Ereryule 20, hence intercalary. Thirteen lunations lead to February 3, 1901. The independently window-selected Yule is January 4 local time (January 5 UTC), only twelve lunations after the 1900 Yule. Consulting the predecessor only when both candidates pass the window misses this contradiction because only the January candidate passes in 1901.

## Surrounding years for every year-length contradiction

### 1711

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1709 | Ereryule 9 | -3599 | false | 1709-01-25 (1709-01-25T20:13:32.338Z) | 1709-01-25 (1709-01-25T20:13:32.338Z) |
| 1710 | Ereryule 20 | -3587 | true | 1710-01-15 (1710-01-15T11:25:41.318Z) | 1710-01-15 (1710-01-15T11:25:41.318Z) |
| 1711 | Afteryule 1 | -3575 | true | 1711-01-04 (1711-01-04T22:04:57.185Z) | 1711-02-03 (1711-02-03T12:32:20.309Z) |
| 1712 | Ereryule 12 | -3562 | false | 1712-01-23 (1712-01-23T19:56:30.992Z) | 1712-01-23 (1712-01-23T19:56:30.992Z) |
| 1713 | Ereryule 24 | -3550 | true | 1713-01-11 (1713-01-11T20:32:41.005Z) | 1713-01-11 (1713-01-11T20:32:41.005Z) |

### 1806

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1804 | Ereryule 9 | -2424 | false | 1804-01-26 (1804-01-26T21:12:25.771Z) | 1804-01-26 (1804-01-26T21:12:25.771Z) |
| 1805 | Ereryule 20 | -2412 | true | 1805-01-15 (1805-01-15T08:39:55.787Z) | 1805-01-15 (1805-01-15T08:39:55.787Z) |
| 1806 | Afteryule 1 | -2400 | true | 1806-01-04 (1806-01-05T00:07:48.482Z) | 1806-02-03 (1806-02-03T10:57:58.403Z) |
| 1807 | Ereryule 11 | -2387 | false | 1807-01-23 (1807-01-24T02:44:48.472Z) | 1807-01-23 (1807-01-24T02:44:48.472Z) |
| 1808 | Ereryule 23 | -2375 | true | 1808-01-13 (1808-01-13T15:41:21.762Z) | 1808-01-13 (1808-01-13T15:41:21.762Z) |

### 1825

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1823 | Ereryule 8 | -2189 | false | 1823-01-26 (1823-01-26T17:23:48.832Z) | 1823-01-26 (1823-01-26T17:23:48.832Z) |
| 1824 | Ereryule 20 | -2177 | true | 1824-01-16 (1824-01-16T08:59:49.909Z) | 1824-01-16 (1824-01-16T08:59:49.909Z) |
| 1825 | Afteryule 1 | -2165 | true | 1825-01-04 (1825-01-04T23:44:50.008Z) | 1825-02-03 (1825-02-03T11:29:49.097Z) |
| 1826 | LUNAR_RECONSTRUCTION_FAILURE | n/a | n/a | unavailable | unavailable |
| 1827 | Ereryule 22 | -2140 | true | 1827-01-12 (1827-01-13T06:10:51.822Z) | 1827-01-12 (1827-01-13T06:10:51.822Z) |

### 1863

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1861 | Ereryule 8 | -1719 | false | 1861-01-26 (1861-01-26T17:07:06.865Z) | 1861-01-26 (1861-01-26T17:07:06.865Z) |
| 1862 | Ereryule 20 | -1707 | true | 1862-01-15 (1862-01-16T01:55:22.035Z) | 1862-01-15 (1862-01-16T01:55:22.035Z) |
| 1863 | Afteryule 1 | -1695 | true | 1863-01-04 (1863-01-05T03:32:24.471Z) | 1863-02-03 (1863-02-03T22:25:15.711Z) |
| 1864 | Ereryule 12 | -1682 | false | 1864-01-23 (1864-01-23T22:02:25.657Z) | 1864-01-23 (1864-01-23T22:02:25.657Z) |
| 1865 | Ereryule 22 | -1670 | true | 1865-01-11 (1865-01-11T22:59:54.316Z) | 1865-01-11 (1865-01-11T22:59:54.316Z) |

### 1901

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1899 | Ereryule 9 | -1249 | false | 1899-01-26 (1899-01-26T19:34:00.213Z) | 1899-01-26 (1899-01-26T19:34:00.213Z) |
| 1900 | Ereryule 20 | -1237 | true | 1900-01-15 (1900-01-15T19:07:30.513Z) | 1900-01-15 (1900-01-15T19:07:30.513Z) |
| 1901 | Afteryule 1 | -1225 | true | 1901-01-04 (1901-01-05T00:13:21.637Z) | 1901-02-03 (1901-02-03T15:29:42.631Z) |
| 1902 | Ereryule 11 | -1212 | false | 1902-01-23 (1902-01-24T00:06:05.284Z) | 1902-01-23 (1902-01-24T00:06:05.284Z) |
| 1903 | Ereryule 22 | -1200 | true | 1903-01-13 (1903-01-13T14:17:12.187Z) | 1903-01-13 (1903-01-13T14:17:12.187Z) |

### 1920

| Year | Solstice | Start k | Leap | Selected Yule | E-hypothesis Yule |
| --- | --- | --- | --- | --- | --- |
| 1918 | Ereryule 8 | -1014 | false | 1918-01-26 (1918-01-27T03:13:47.486Z) | 1918-01-26 (1918-01-27T03:13:47.486Z) |
| 1919 | Ereryule 20 | -1002 | true | 1919-01-16 (1919-01-16T08:44:03.928Z) | 1919-01-16 (1919-01-16T08:44:03.928Z) |
| 1920 | Afteryule 1 | -990 | true | 1920-01-05 (1920-01-05T21:04:29.809Z) | 1920-02-04 (1920-02-04T08:42:04.483Z) |
| 1921 | Ereryule 11 | -977 | false | 1921-01-23 (1921-01-23T23:07:30.169Z) | 1921-01-23 (1921-01-23T23:07:30.169Z) |
| 1922 | Ereryule 22 | -965 | true | 1922-01-13 (1922-01-13T14:36:04.602Z) | 1922-01-13 (1922-01-13T14:36:04.602Z) |

## Additional local lunar failures

| Year | Reason | Candidates |
| --- | --- | --- |
| 1606 | Non-unique local lunar reconstruction | [{"k":-4874,"night":11,"start":"1605-12-12T01:39:16.454Z","end":"1606-01-10T01:56:10.358Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1605-12-25T10:26:35.231Z","fullMoonNight":14,"containingInstantNight":10},{"k":-4874,"night":12,"start":"1605-12-11T01:39:01.147Z","end":"1606-01-10T01:56:10.358Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1605-12-25T10:26:35.231Z","fullMoonNight":15,"containingInstantNight":11}] |
| 1640 | Non-unique local lunar reconstruction | [{"k":-4454,"night":26,"start":"1639-11-27T01:38:23.258Z","end":"1639-12-26T01:45:13.107Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1639-12-10T10:48:08.149Z","fullMoonNight":14,"containingInstantNight":25},{"k":-4454,"night":27,"start":"1639-11-26T01:38:34.174Z","end":"1639-12-26T01:45:13.107Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1639-12-10T10:48:08.149Z","fullMoonNight":15,"containingInstantNight":26}] |
| 1668 | Non-unique local lunar reconstruction | [{"k":-4107,"night":6,"start":"1667-12-17T01:40:47.456Z","end":"1668-01-15T02:00:08.838Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1667-12-30T10:17:55.602Z","fullMoonNight":14,"containingInstantNight":5},{"k":-4107,"night":7,"start":"1667-12-16T01:40:24.539Z","end":"1668-01-15T02:00:08.838Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1667-12-30T10:17:55.602Z","fullMoonNight":15,"containingInstantNight":6}] |
| 1702 | Non-unique local lunar reconstruction | [{"k":-3687,"night":21,"start":"1701-12-02T01:37:49.398Z","end":"1701-12-31T01:48:13.955Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1701-12-15T09:52:25.054Z","fullMoonNight":14,"containingInstantNight":20},{"k":-3687,"night":22,"start":"1701-12-01T01:37:51.682Z","end":"1701-12-31T01:48:13.955Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1701-12-15T09:52:25.054Z","fullMoonNight":15,"containingInstantNight":21}] |
| 1728 | Non-unique local lunar reconstruction | [{"k":-3365,"night":8,"start":"1727-12-15T01:39:45.206Z","end":"1728-01-13T01:57:52.171Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1727-12-28T07:22:51.817Z","fullMoonNight":14,"containingInstantNight":8},{"k":-3365,"night":9,"start":"1727-12-14T01:39:26.248Z","end":"1728-01-13T01:57:52.171Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1727-12-28T07:22:51.817Z","fullMoonNight":15,"containingInstantNight":9}] |
| 1730 | Non-unique local lunar reconstruction | [{"k":-3340,"night":1,"start":"1729-12-22T01:42:55.171Z","end":"1730-01-20T02:04:18.260Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1730-01-04T09:33:07.346Z","fullMoonNight":14,"containingInstantNight":null},{"k":-3340,"night":2,"start":"1729-12-21T01:42:25.306Z","end":"1730-01-20T02:04:18.260Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1730-01-04T09:33:07.346Z","fullMoonNight":15,"containingInstantNight":1}] |
| 1738 | Non-unique local lunar reconstruction | [{"k":-3242,"night":29,"start":"1737-11-24T01:38:50.189Z","end":"1737-12-23T01:43:27.660Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1737-12-07T08:54:32.478Z","fullMoonNight":14,"containingInstantNight":28},{"k":-3242,"night":30,"start":"1737-11-23T01:39:06.146Z","end":"1737-12-23T01:43:27.660Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1737-12-07T08:54:32.478Z","fullMoonNight":15,"containingInstantNight":29}] |
| 1764 | Non-unique local lunar reconstruction | [{"k":-2920,"night":16,"start":"1763-12-07T01:37:57.012Z","end":"1764-01-05T01:51:38.654Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1763-12-20T09:37:49.387Z","fullMoonNight":14,"containingInstantNight":15},{"k":-2920,"night":17,"start":"1763-12-06T01:37:50.787Z","end":"1764-01-05T01:51:38.654Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1763-12-20T09:37:49.387Z","fullMoonNight":15,"containingInstantNight":16}] |
| 1800 | Non-unique local lunar reconstruction | [{"k":-2475,"night":24,"start":"1799-11-29T01:37:50.962Z","end":"1799-12-28T01:46:12.434Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1799-12-12T08:50:43.701Z","fullMoonNight":14,"containingInstantNight":23},{"k":-2475,"night":25,"start":"1799-11-28T01:37:58.272Z","end":"1799-12-28T01:46:12.434Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1799-12-12T08:50:43.701Z","fullMoonNight":15,"containingInstantNight":24}] |
| 1826 | Non-unique local lunar reconstruction | [{"k":-2153,"night":11,"start":"1825-12-12T01:38:46.999Z","end":"1826-01-10T01:55:23.494Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1825-12-25T09:13:19.752Z","fullMoonNight":14,"containingInstantNight":11},{"k":-2153,"night":12,"start":"1825-12-11T01:38:32.588Z","end":"1826-01-10T01:55:23.494Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1825-12-25T09:13:19.752Z","fullMoonNight":15,"containingInstantNight":12}] |
| 1853 | Non-unique local lunar reconstruction | [{"k":-1819,"night":10,"start":"1852-12-13T01:39:07.483Z","end":"1853-01-11T01:56:30.101Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1852-12-26T13:10:03.322Z","fullMoonNight":14,"containingInstantNight":9},{"k":-1819,"night":11,"start":"1852-12-12T01:38:50.795Z","end":"1853-01-11T01:56:30.101Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1852-12-26T13:10:03.322Z","fullMoonNight":15,"containingInstantNight":10}] |
| 1915 | Non-unique local lunar reconstruction | [{"k":-1052,"night":5,"start":"1914-12-19T01:40:46.139Z","end":"1915-01-17T02:00:32.227Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1915-01-01T12:20:18.795Z","fullMoonNight":14,"containingInstantNight":4},{"k":-1052,"night":6,"start":"1914-12-18T01:40:21.935Z","end":"1915-01-17T02:00:32.227Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1915-01-01T12:20:18.795Z","fullMoonNight":15,"containingInstantNight":5}] |
| 1951 | Non-unique local lunar reconstruction | [{"k":-607,"night":12,"start":"1950-12-11T01:38:15.113Z","end":"1951-01-09T01:54:03.102Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"1950-12-24T10:23:01.972Z","fullMoonNight":14,"containingInstantNight":12},{"k":-607,"night":13,"start":"1950-12-10T01:38:03.056Z","end":"1951-01-09T01:54:03.102Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1950-12-24T10:23:01.972Z","fullMoonNight":15,"containingInstantNight":13}] |
| 1977 | Non-unique local lunar reconstruction | [{"k":-286,"night":30,"start":"1976-11-23T01:38:48.025Z","end":"1976-12-23T01:43:00.566Z","length":30,"corrections":[],"reconstructionUnique":true,"fullMoon":"1976-12-06T18:14:40.035Z","fullMoonNight":15,"containingInstantNight":29},{"k":-285,"night":1,"start":"1976-12-22T01:42:29.575Z","end":"1977-01-21T02:04:43.453Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"1977-01-05T12:10:28.601Z","fullMoonNight":15,"containingInstantNight":null}] |
| 2013 | Non-unique local lunar reconstruction | [{"k":160,"night":7,"start":"2012-12-15T01:39:33.140Z","end":"2013-01-13T01:57:58.811Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"2012-12-28T10:21:12.204Z","fullMoonNight":14,"containingInstantNight":7},{"k":160,"night":8,"start":"2012-12-14T01:39:13.246Z","end":"2013-01-13T01:57:58.811Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"2012-12-28T10:21:12.204Z","fullMoonNight":15,"containingInstantNight":8}] |
| 2047 | Non-unique local lunar reconstruction | [{"k":580,"night":23,"start":"2046-11-30T01:37:24.830Z","end":"2046-12-29T01:46:24.191Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"2046-12-13T09:55:12.582Z","fullMoonNight":14,"containingInstantNight":22},{"k":580,"night":24,"start":"2046-11-29T01:37:30.600Z","end":"2046-12-29T01:46:24.191Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"2046-12-13T09:55:12.582Z","fullMoonNight":15,"containingInstantNight":23}] |
| 2075 | Non-unique local lunar reconstruction | [{"k":927,"night":2,"start":"2074-12-20T01:41:26.784Z","end":"2075-01-18T02:02:04.697Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"2075-01-02T09:38:55.355Z","fullMoonNight":14,"containingInstantNight":2},{"k":927,"night":3,"start":"2074-12-19T01:40:59.682Z","end":"2075-01-18T02:02:04.697Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"2075-01-02T09:38:55.355Z","fullMoonNight":15,"containingInstantNight":3}] |
| 2145 | Non-unique local lunar reconstruction | [{"k":1792,"night":25,"start":"2144-11-27T01:37:39.039Z","end":"2144-12-26T01:44:30.726Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"2144-12-10T08:52:01.754Z","fullMoonNight":14,"containingInstantNight":25},{"k":1792,"night":26,"start":"2144-11-26T01:37:49.848Z","end":"2144-12-26T01:44:30.726Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"2144-12-10T08:52:01.754Z","fullMoonNight":15,"containingInstantNight":26}] |
| 2171 | Non-unique local lunar reconstruction | [{"k":2114,"night":13,"start":"2170-12-10T01:37:50.456Z","end":"2171-01-08T01:53:18.069Z","length":29,"corrections":[],"reconstructionUnique":false,"fullMoon":"2170-12-23T09:11:11.260Z","fullMoonNight":14,"containingInstantNight":12},{"k":2114,"night":14,"start":"2170-12-09T01:37:39.354Z","end":"2171-01-08T01:53:18.069Z","length":30,"corrections":[],"reconstructionUnique":false,"fullMoon":"2170-12-23T09:11:11.260Z","fullMoonNight":15,"containingInstantNight":13}] |

## Interpretation and limits

The fixed-window rule is not established as a robust general reconstruction method. 581 of 1601 attempted years have a unique local lunar position, and 581 have a uniquely selected named solution. The window and early-Afteryule cap are validation assumptions; using them as selection criteria cannot establish their universal truth. Century probes and adjacent-year checks are necessary independent consistency checks, and their anomalies are retained.

A historical claim for AD 700, 1000, 1200 or 1500 would require extending and independently validating the existing engine’s historical boundary/visibility support. This diagnostic did not remove its reliability checks, substitute a different astronomy library, or modify production policy.

## Artifacts and reproduction

- results.json: every attempted year, both hypotheses, predecessor alternatives, lunar diagnostics, century forward sequences, all anomaly neighborhoods (±2 years), and unchanged production hashes.
- years.csv: one row for every attempted year; missing astronomical naming inputs remain blank.
- summary.json: requested-period and per-century summary statistics.
- Run `node scripts/diagnose-ereryule20-reconstruction.mjs`, then `node scripts/report-ereryule20-reconstruction.mjs`.
