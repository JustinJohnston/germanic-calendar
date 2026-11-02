# Nordberg Germanic-night intercalation audit

Diagnostic only: production leap behavior, anchors, lunar months, names, reckon(), Yallop, and night boundaries are unchanged. The previous elapsed-time audit is preserved. True in JSON means intercalary; false means normal.

## Definitions and method

At the project default location (34.2257, -117.189; America/Los_Angeles), year Y is regulated by the winter solstice in Y-1. Existing astronomy APIs independently select the first conjunction N >= S. Calendar.getGermanicNightStart assigns each event to [opening, next opening). Actual getAdjacentLunarNightBoundary events are enumerated from the solstice-containing opening B0 through the conjunction-containing opening. nightOffset is the number of transitions, not a duration rounded to days.

SAME_PLUS_11_RULE accepts offsets 0-11. INCLUSIVE_11_RULE accepts offsets 0-10. Neither uses crescent visibility. The existing boundary system uses descending unrefracted topocentric solar-center -18 degrees, otherwise reconstructed nattmal at azimuth 225 degrees, without a sunset prerequisite or civil-midnight fallback. All timestamps below are UTC engine timestamps; millisecond representation does not imply independent observational accuracy.

Anchor counts are retained from the unchanged public API results in the previous audit and are not ground truth. Its anchor corrections themselves depend on the old predicate. The independently expected intercalary classifications for 1756 and 2015 are user-supplied conclusions, explicitly retained rather than overridden by anchor counts.

## 1965 solstice / Germanic year 1966

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1966 | 1965-12-22T01:40:39.439Z | 1965-12-22T21:02:51.032Z | 0.807078623 | 1965-12-21T02:12:27.426Z | 1965-12-22T02:12:56.737Z | 1 | intercalary | intercalary | intercalary | 350.824957217 / normal | 13 |

The solstice is Ereryule Night 28; conjunction is Ereryule Night 29. The intervening boundary is 1965-12-22T02:12:56.737Z. Both night interpretations predict intercalary.

## Independent expected classification: 1756

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 10.917240544 | 1755-12-21T02:12:50.849Z | 1756-01-01T02:19:16.701Z | 11 | intercalary | intercalary | normal | 218.296755592 / normal | 12 |

Independent expectation: intercalary. Timeline (offset, opening UTC, method):

- 0: 1755-12-21T02:12:50.849Z (astronomical_darkness)
- 1: 1755-12-22T02:13:20.336Z (astronomical_darkness)
- 2: 1755-12-23T02:13:51.049Z (astronomical_darkness)
- 3: 1755-12-24T02:14:22.952Z (astronomical_darkness)
- 4: 1755-12-25T02:14:56.011Z (astronomical_darkness)
- 5: 1755-12-26T02:15:30.189Z (astronomical_darkness)
- 6: 1755-12-27T02:16:05.451Z (astronomical_darkness)
- 7: 1755-12-28T02:16:41.758Z (astronomical_darkness)
- 8: 1755-12-29T02:17:19.075Z (astronomical_darkness)
- 9: 1755-12-30T02:17:57.363Z (astronomical_darkness)
- 10: 1755-12-31T02:18:36.584Z (astronomical_darkness)
- 11: 1756-01-01T02:19:16.701Z (astronomical_darkness)

Solstice 1755-12-22T02:05:39.240Z follows opening 0; conjunction 1756-01-02T00:06:28.823Z is in offset 11. Next opening: 1756-01-02T02:19:57.675Z. Same +11: intercalary; inclusive 11: normal.

## Independent expected classification: 2015

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 2015 | 2014-12-21T23:03:05.916Z | 2014-12-22T01:35:49.181Z | 0.106056308 | 2014-12-21T02:12:25.943Z | 2014-12-21T02:12:25.943Z | 0 | intercalary | intercalary | intercalary | 358.569595065 / normal | 12 |

Independent expectation: intercalary. Timeline (offset, opening UTC, method):

- 0: 2014-12-21T02:12:25.943Z (astronomical_darkness)

Solstice 2014-12-21T23:03:05.916Z follows opening 0; conjunction 2014-12-22T01:35:49.181Z is in offset 0. Next opening: 2014-12-22T02:12:55.334Z. Same +11: intercalary; inclusive 11: intercalary.

## Original twelve angle conflicts

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 10.367376134 | 1622-12-21T02:13:14.658Z | 1623-01-01T02:19:44.900Z | 11 | intercalary | intercalary | normal | 224.470936632 / normal | 13 |
| 1643 | 1642-12-21T15:38:41.786Z | 1642-12-21T18:37:08.247Z | 0.123917373 | 1642-12-21T02:13:16.527Z | 1642-12-21T02:13:16.527Z | 0 | intercalary | intercalary | intercalary | 358.277899300 / normal | 13 |
| 1737 | 1736-12-21T11:28:31.851Z | 1737-01-01T04:35:24.904Z | 10.713114039 | 1736-12-21T02:13:10.944Z | 1737-01-01T02:19:44.029Z | 11 | intercalary | intercalary | normal | 221.855907155 / normal | 13 |
| 1757 | 1756-12-21T07:51:08.170Z | 1756-12-21T15:22:59.448Z | 0.313787940 | 1756-12-21T02:13:12.836Z | 1756-12-21T02:13:12.836Z | 0 | intercalary | intercalary | intercalary | 355.508740143 / normal | 13 |
| 1776 | 1775-12-21T22:39:21.436Z | 1775-12-22T15:01:10.083Z | 0.681813044 | 1775-12-21T02:12:52.628Z | 1775-12-22T02:13:22.275Z | 1 | intercalary | intercalary | intercalary | 350.903358722 / normal | 13 |
| 1795 | 1794-12-21T13:24:07.449Z | 1794-12-22T09:04:29.648Z | 0.819701377 | 1794-12-21T02:13:01.767Z | 1794-12-22T02:13:31.874Z | 1 | intercalary | intercalary | intercalary | 350.359898000 / normal | 13 |
| 1852 | 1851-12-22T09:28:30.641Z | 1851-12-22T15:34:12.812Z | 0.253960313 | 1851-12-22T02:12:59.968Z | 1851-12-22T02:12:59.968Z | 0 | intercalary | intercalary | intercalary | 356.843228026 / normal | 13 |
| 1871 | 1870-12-22T00:13:11.115Z | 1870-12-22T12:18:46.265Z | 0.503879051 | 1870-12-21T02:12:39.852Z | 1870-12-22T02:13:09.333Z | 1 | intercalary | intercalary | intercalary | 353.004885418 / normal | 13 |
| 1966 | 1965-12-22T01:40:39.439Z | 1965-12-22T21:02:51.032Z | 0.807078623 | 1965-12-21T02:12:27.426Z | 1965-12-22T02:12:56.737Z | 1 | intercalary | intercalary | intercalary | 350.824957217 / normal | 13 |
| 2109 | 2108-12-21T18:34:15.413Z | 2109-01-01T10:01:45.295Z | 10.644095856 | 2108-12-21T02:12:21.358Z | 2109-01-01T02:18:47.545Z | 11 | intercalary | intercalary | normal | 221.426786515 / normal | 13 |
| 2129 | 2128-12-21T15:12:05.356Z | 2128-12-21T23:08:08.593Z | 0.330593021 | 2128-12-21T02:12:23.407Z | 2128-12-21T02:12:23.407Z | 0 | intercalary | intercalary | intercalary | 355.259861340 / normal | 13 |
| 2148 | 2147-12-22T05:45:03.912Z | 2147-12-22T21:31:41.724Z | 0.657382083 | 2147-12-22T02:12:32.805Z | 2147-12-22T02:12:32.805Z | 0 | intercalary | intercalary | intercalary | 351.493434162 / normal | 13 |

Lower-angle group: 1623: offset 11; 1737: offset 11; 2109: offset 11. Upper-angle group: 1643: offset 0; 1757: offset 0; 1776: offset 1; 1795: offset 1; 1852: offset 0; 1871: offset 1; 1966: offset 1; 2129: offset 0; 2148: offset 0. Same +11 intercalary: 12/12; inclusive 11 intercalary: 9/12.

## All twenty previous elapsed-rule / anchor disagreements

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 10.733909201 | 1641-12-21T02:13:23.863Z | 1642-01-01T02:19:58.393Z | 11 | intercalary | intercalary | normal | 224.747643692 / normal | 12 |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 11.124947106 | 1660-12-20T02:13:03.589Z | 1661-01-01T02:20:12.004Z | 12 | normal | normal | normal | 228.848577376 / intercalary | 13 |
| 1662 | 1661-12-21T06:14:26.671Z | 1661-12-21T14:08:42.003Z | 0.329344120 | 1661-12-21T02:13:25.775Z | 1661-12-21T02:13:25.775Z | 0 | intercalary | intercalary | intercalary | 355.980308750 / normal | 12 |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 11.307341424 | 1679-12-21T02:13:12.697Z | 1680-01-01T02:19:44.366Z | 11 | normal | intercalary | normal | 233.210774249 / intercalary | 13 |
| 1681 | 1680-12-20T21:05:18.908Z | 1680-12-21T01:45:19.427Z | 0.194450451 | 1680-12-20T02:13:05.403Z | 1680-12-20T02:13:05.403Z | 0 | intercalary | intercalary | intercalary | 357.853249182 / normal | 12 |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 11.165347604 | 1698-12-21T02:13:22.015Z | 1699-01-01T02:19:57.955Z | 11 | normal | intercalary | normal | 233.800652331 / intercalary | 13 |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 10.917240544 | 1755-12-21T02:12:50.849Z | 1756-01-01T02:19:16.701Z | 11 | intercalary | intercalary | normal | 218.296755592 / normal | 12 |
| 1813 | 1812-12-21T22:16:15.243Z | 1813-01-02T17:26:16.435Z | 11.798624907 | 1812-12-21T02:12:49.004Z | 1813-01-02T02:19:57.359Z | 12 | normal | normal | normal | 227.682289005 / intercalary | 13 |
| 1814 | 1813-12-22T04:06:50.114Z | 1813-12-22T19:14:14.224Z | 0.630140162 | 1813-12-22T02:13:11.077Z | 1813-12-22T02:13:11.077Z | 0 | intercalary | intercalary | intercalary | 353.170580655 / normal | 12 |
| 1832 | 1831-12-22T13:01:16.318Z | 1832-01-03T03:17:03.078Z | 11.594291204 | 1831-12-22T02:12:58.135Z | 1832-01-03T02:20:11.126Z | 12 | normal | normal | normal | 226.450739535 / intercalary | 13 |
| 1833 | 1832-12-21T18:51:38.153Z | 1832-12-22T02:35:19.533Z | 0.322006713 | 1832-12-21T02:12:50.756Z | 1832-12-22T02:13:20.551Z | 1 | intercalary | intercalary | intercalary | 356.419329195 / normal | 12 |
| 2015 | 2014-12-21T23:03:05.916Z | 2014-12-22T01:35:49.181Z | 0.106056308 | 2014-12-21T02:12:25.943Z | 2014-12-21T02:12:25.943Z | 0 | intercalary | intercalary | intercalary | 358.569595065 / normal | 12 |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 11.097858391 | 2032-12-21T02:12:42.386Z | 2033-01-01T02:19:14.581Z | 11 | normal | intercalary | normal | 231.651193789 / intercalary | 13 |
| 2034 | 2033-12-21T13:45:32.404Z | 2033-12-21T18:46:31.760Z | 0.209020324 | 2033-12-21T02:12:35.123Z | 2033-12-21T02:12:35.123Z | 0 | intercalary | intercalary | intercalary | 357.529043970 / normal | 12 |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 11.188554456 | 2051-12-21T02:12:22.512Z | 2052-01-02T02:19:28.314Z | 12 | normal | normal | normal | 235.264346973 / intercalary | 13 |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 10.923000174 | 2127-12-22T02:12:30.702Z | 2128-01-02T02:19:01.198Z | 11 | intercalary | intercalary | normal | 219.512598198 / normal | 12 |
| 2166 | 2165-12-21T14:39:12.203Z | 2166-01-02T06:07:14.582Z | 11.644471979 | 2165-12-21T02:12:20.246Z | 2166-01-02T02:19:28.841Z | 12 | normal | normal | normal | 226.846888788 / intercalary | 13 |
| 2167 | 2166-12-21T20:31:51.934Z | 2166-12-22T13:03:26.035Z | 0.688589132 | 2166-12-21T02:12:13.007Z | 2166-12-22T02:12:42.353Z | 1 | intercalary | intercalary | intercalary | 352.113081089 / normal | 12 |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 11.666473275 | 2184-12-21T02:12:29.631Z | 2185-01-01T02:19:01.401Z | 11 | normal | intercalary | normal | 229.092120011 / intercalary | 13 |
| 2186 | 2185-12-21T11:10:14.061Z | 2185-12-21T21:25:28.957Z | 0.427255741 | 2185-12-21T02:12:22.271Z | 2185-12-21T02:12:22.271Z | 0 | intercalary | intercalary | intercalary | 355.335515157 / normal | 12 |

| Year | Same +11 preserves elapsed result? | Same +11 agrees with anchors? | Inclusive 11 agrees with anchors? | Independent expectation |
| ---: | --- | --- | --- | --- |
| 1642 | true | false | true | not supplied |
| 1661 | true | false | false | not supplied |
| 1662 | true | false | false | not supplied |
| 1680 | false | true | false | not supplied |
| 1681 | true | false | false | not supplied |
| 1699 | false | true | false | not supplied |
| 1756 | true | false | true | intercalary (user-supplied independent conclusion) |
| 1813 | true | false | false | not supplied |
| 1814 | true | false | false | not supplied |
| 1832 | true | false | false | not supplied |
| 1833 | true | false | false | not supplied |
| 2015 | true | false | false | intercalary (user-supplied independent conclusion) |
| 2033 | false | true | false | not supplied |
| 2034 | true | false | false | not supplied |
| 2052 | true | false | false | not supplied |
| 2128 | true | false | true | not supplied |
| 2166 | true | false | false | not supplied |
| 2167 | true | false | false | not supplied |
| 2185 | false | true | false | not supplied |
| 2186 | true | false | false | not supplied |

## Full-range matrices

All 599 years 1601-2199 have astronomical and Germanic-night predictions. Matrices use only 592 valid binary anchor intervals. Agreement is a comparison, not evidence that the anchors are correct. Cell percentages use 592 as denominator.

| Rule | Intercalary / 13 | Intercalary / 12 | Normal / 12 | Normal / 13 | Disagreements | Agreement % |
| --- | --- | --- | --- | --- | ---: | ---: |
| samePlus11Prediction | 213 (35.979729730%) | 17 (2.871621622%) | 357 (60.304054054%) | 5 (0.844594595%) | 22 | 96.283783784 |
| inclusive11Prediction | 201 (33.952702703%) | 8 (1.351351351%) | 366 (61.824324324%) | 17 (2.871621622%) | 25 | 95.777027027 |
| elapsed11DayPrediction | 209 (35.304054054%) | 11 (1.858108108%) | 363 (61.317567568%) | 9 (1.520270270%) | 20 | 96.621621622 |
| existingAnglePrediction | 206 (34.797297297%) | 0 (0.000000000%) | 374 (63.175675676%) | 12 (2.027027027%) | 12 | 97.972972973 |

samePlus11Prediction disagreement years: 1612, 1642, 1661, 1662, 1681, 1756, 1775, 1794, 1813, 1814, 1832, 1833, 1851, 1870, 1889, 2015, 2034, 2052, 2128, 2166, 2167, 2186.
inclusive11Prediction disagreement years: 1623, 1661, 1662, 1680, 1681, 1699, 1718, 1737, 1813, 1814, 1832, 1833, 1900, 1919, 2014, 2015, 2033, 2034, 2052, 2071, 2109, 2166, 2167, 2185, 2186.
elapsed11DayPrediction disagreement years: 1642, 1661, 1662, 1680, 1681, 1699, 1756, 1813, 1814, 1832, 1833, 2015, 2033, 2034, 2052, 2128, 2166, 2167, 2185, 2186.
existingAnglePrediction disagreement years: 1623, 1643, 1737, 1757, 1776, 1795, 1852, 1871, 1966, 2109, 2129, 2148.

## Every primary-night / elapsed-rule classification change

10 changes among all 599 years.

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 11.961229653 | 1611-12-22T02:13:35.170Z | 1612-01-02T02:20:13.102Z | 11 | normal | intercalary | normal | 212.241776955 / normal | 12 |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 11.307341424 | 1679-12-21T02:13:12.697Z | 1680-01-01T02:19:44.366Z | 11 | normal | intercalary | normal | 233.210774249 / intercalary | 13 |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 11.165347604 | 1698-12-21T02:13:22.015Z | 1699-01-01T02:19:57.955Z | 11 | normal | intercalary | normal | 233.800652331 / intercalary | 13 |
| 1775 | 1774-12-21T16:49:05.333Z | 1775-01-02T00:15:14.410Z | 11.309827280 | 1774-12-21T02:12:59.950Z | 1775-01-01T02:19:30.146Z | 11 | normal | intercalary | normal | 219.992899048 / normal | 12 |
| 1794 | 1793-12-21T07:27:24.432Z | 1794-01-01T23:45:15.629Z | 11.679064780 | 1793-12-21T02:13:09.212Z | 1794-01-01T02:19:43.698Z | 11 | normal | intercalary | normal | 224.355285369 / normal | 12 |
| 1851 | 1850-12-22T03:37:23.642Z | 1851-01-02T10:44:23.930Z | 11.296531111 | 1850-12-22T02:13:07.459Z | 1851-01-02T02:19:43.329Z | 11 | normal | intercalary | normal | 220.286295344 / normal | 12 |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 11.237375810 | 1869-12-21T02:12:47.156Z | 1870-01-01T02:19:15.834Z | 11 | normal | intercalary | normal | 214.085453980 / normal | 12 |
| 1889 | 1888-12-21T09:03:19.186Z | 1889-01-01T21:08:10.766Z | 11.503374769 | 1888-12-21T02:12:56.346Z | 1889-01-01T02:19:29.332Z | 11 | normal | intercalary | normal | 212.391842963 / normal | 12 |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 11.097858391 | 2032-12-21T02:12:42.386Z | 2033-01-01T02:19:14.581Z | 11 | normal | intercalary | normal | 231.651193789 / intercalary | 13 |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 11.666473275 | 2184-12-21T02:12:29.631Z | 2185-01-01T02:19:01.401Z | 11 | normal | intercalary | normal | 229.092120011 / intercalary | 13 |

## Counting-semantics differences: same +11 versus inclusive 11

21 differences, precisely the offset-11 bucket.

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 11.961229653 | 1611-12-22T02:13:35.170Z | 1612-01-02T02:20:13.102Z | 11 | normal | intercalary | normal | 212.241776955 / normal | 12 |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 10.367376134 | 1622-12-21T02:13:14.658Z | 1623-01-01T02:19:44.900Z | 11 | intercalary | intercalary | normal | 224.470936632 / normal | 13 |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 10.733909201 | 1641-12-21T02:13:23.863Z | 1642-01-01T02:19:58.393Z | 11 | intercalary | intercalary | normal | 224.747643692 / normal | 12 |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 11.307341424 | 1679-12-21T02:13:12.697Z | 1680-01-01T02:19:44.366Z | 11 | normal | intercalary | normal | 233.210774249 / intercalary | 13 |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 11.165347604 | 1698-12-21T02:13:22.015Z | 1699-01-01T02:19:57.955Z | 11 | normal | intercalary | normal | 233.800652331 / intercalary | 13 |
| 1718 | 1717-12-21T20:41:22.869Z | 1718-01-01T16:59:38.449Z | 10.846013657 | 1717-12-21T02:13:01.725Z | 1718-01-01T02:19:30.502Z | 11 | intercalary | intercalary | normal | 228.923230179 / intercalary | 13 |
| 1737 | 1736-12-21T11:28:31.851Z | 1737-01-01T04:35:24.904Z | 10.713114039 | 1736-12-21T02:13:10.944Z | 1737-01-01T02:19:44.029Z | 11 | intercalary | intercalary | normal | 221.855907155 / normal | 13 |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 10.917240544 | 1755-12-21T02:12:50.849Z | 1756-01-01T02:19:16.701Z | 11 | intercalary | intercalary | normal | 218.296755592 / normal | 12 |
| 1775 | 1774-12-21T16:49:05.333Z | 1775-01-02T00:15:14.410Z | 11.309827280 | 1774-12-21T02:12:59.950Z | 1775-01-01T02:19:30.146Z | 11 | normal | intercalary | normal | 219.992899048 / normal | 12 |
| 1794 | 1793-12-21T07:27:24.432Z | 1794-01-01T23:45:15.629Z | 11.679064780 | 1793-12-21T02:13:09.212Z | 1794-01-01T02:19:43.698Z | 11 | normal | intercalary | normal | 224.355285369 / normal | 12 |
| 1851 | 1850-12-22T03:37:23.642Z | 1851-01-02T10:44:23.930Z | 11.296531111 | 1850-12-22T02:13:07.459Z | 1851-01-02T02:19:43.329Z | 11 | normal | intercalary | normal | 220.286295344 / normal | 12 |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 11.237375810 | 1869-12-21T02:12:47.156Z | 1870-01-01T02:19:15.834Z | 11 | normal | intercalary | normal | 214.085453980 / normal | 12 |
| 1889 | 1888-12-21T09:03:19.186Z | 1889-01-01T21:08:10.766Z | 11.503374769 | 1888-12-21T02:12:56.346Z | 1889-01-01T02:19:29.332Z | 11 | normal | intercalary | normal | 212.391842963 / normal | 12 |
| 1900 | 1899-12-22T00:56:28.720Z | 1900-01-01T13:51:53.481Z | 10.538481030 | 1899-12-21T02:12:35.843Z | 1900-01-01T02:19:01.080Z | 11 | intercalary | intercalary | normal | 235.992718124 / intercalary | 13 |
| 1919 | 1918-12-22T15:41:29.258Z | 1919-01-02T08:23:48.369Z | 10.696054525 | 1918-12-22T02:12:45.098Z | 1919-01-02T02:19:14.673Z | 11 | intercalary | intercalary | normal | 240.588593624 / intercalary | 13 |
| 2014 | 2013-12-21T17:11:11.672Z | 2014-01-01T11:14:08.721Z | 10.752049178 | 2013-12-21T02:12:33.074Z | 2014-01-01T02:19:00.980Z | 11 | intercalary | intercalary | normal | 226.990198463 / intercalary | 13 |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 11.097858391 | 2032-12-21T02:12:42.386Z | 2033-01-01T02:19:14.581Z | 11 | normal | intercalary | normal | 231.651193789 / intercalary | 13 |
| 2071 | 2070-12-21T13:19:10.319Z | 2071-01-01T12:15:07.368Z | 10.955521400 | 2070-12-21T02:12:31.788Z | 2071-01-01T02:19:00.994Z | 11 | intercalary | intercalary | normal | 234.305108491 / intercalary | 13 |
| 2109 | 2108-12-21T18:34:15.413Z | 2109-01-01T10:01:45.295Z | 10.644095856 | 2108-12-21T02:12:21.358Z | 2109-01-01T02:18:47.545Z | 11 | intercalary | intercalary | normal | 221.426786515 / normal | 13 |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 10.923000174 | 2127-12-22T02:12:30.702Z | 2128-01-02T02:19:01.198Z | 11 | intercalary | intercalary | normal | 219.512598198 / normal | 12 |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 11.666473275 | 2184-12-21T02:12:29.631Z | 2185-01-01T02:19:01.401Z | 11 | normal | intercalary | normal | 229.092120011 / intercalary | 13 |

## Night-offset distribution

| Offset | Years |
| ---: | ---: |
| 0 | 11 |
| 1 | 17 |
| 2 | 24 |
| 3 | 19 |
| 4 | 21 |
| 5 | 19 |
| 6 | 21 |
| 7 | 19 |
| 8 | 20 |
| 9 | 21 |
| 10 | 20 |
| 11 | 21 |
| 12 | 20 |
| 13 | 18 |
| 14 | 24 |
| 15 | 19 |
| 16 | 19 |
| 17 | 20 |
| 18 | 22 |
| 19 | 20 |
| 20 | 21 |
| 21 | 20 |
| 22 | 19 |
| 23 | 20 |
| 24 | 19 |
| 25 | 24 |
| 26 | 19 |
| 27 | 17 |
| 28 | 23 |
| 29 | 16 |
| 30 | 6 |

### All offset-9 cases (21)

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1615 | 1614-12-21T20:22:31.707Z | 1614-12-30T19:22:15.502Z | 8.958145775 | 1614-12-21T02:13:13.053Z | 1614-12-30T02:18:22.845Z | 9 | intercalary | intercalary | intercalary | 242.762426093 / intercalary | 13 |
| 1634 | 1633-12-21T11:11:11.136Z | 1633-12-30T19:48:43.447Z | 9.359401748 | 1633-12-21T02:13:22.248Z | 1633-12-30T02:18:35.697Z | 9 | intercalary | intercalary | intercalary | 245.086899253 / intercalary | 13 |
| 1691 | 1690-12-21T07:20:50.078Z | 1690-12-30T14:30:59.848Z | 9.298724190 | 1690-12-21T02:13:20.473Z | 1690-12-30T02:18:35.150Z | 9 | intercalary | intercalary | intercalary | 252.644472488 / intercalary | 13 |
| 1710 | 1709-12-21T21:55:31.877Z | 1709-12-30T23:55:02.932Z | 9.082998322 | 1709-12-21T02:13:00.275Z | 1709-12-30T02:18:08.878Z | 9 | intercalary | intercalary | intercalary | 245.618982644 / intercalary | 13 |
| 1729 | 1728-12-21T12:44:16.880Z | 1728-12-30T17:01:34.968Z | 9.178681574 | 1728-12-21T02:13:09.549Z | 1728-12-30T02:18:21.815Z | 9 | intercalary | intercalary | intercalary | 238.705215250 / intercalary | 13 |
| 1748 | 1747-12-22T03:28:44.984Z | 1747-12-31T16:17:06.676Z | 9.533584398 | 1747-12-22T02:13:19.007Z | 1747-12-31T02:18:34.888Z | 9 | intercalary | intercalary | intercalary | 237.051152259 / intercalary | 13 |
| 1759 | 1758-12-21T19:37:48.254Z | 1758-12-30T07:12:14.755Z | 8.482251169 | 1758-12-21T02:12:57.999Z | 1758-12-30T02:18:07.171Z | 9 | intercalary | intercalary | intercalary | 261.949700640 / intercalary | 13 |
| 1797 | 1796-12-21T01:09:19.745Z | 1796-12-29T06:02:48.252Z | 8.203802164 | 1796-12-20T02:12:47.078Z | 1796-12-29T02:17:53.780Z | 9 | intercalary | intercalary | intercalary | 267.365993380 / intercalary | 13 |
| 1843 | 1842-12-22T04:55:18.066Z | 1842-12-31T19:02:25.104Z | 9.588275903 | 1842-12-22T02:13:06.653Z | 1842-12-31T02:18:21.269Z | 9 | intercalary | intercalary | intercalary | 237.096876925 / intercalary | 13 |
| 1854 | 1853-12-21T21:10:55.111Z | 1853-12-30T06:05:57.986Z | 8.371561053 | 1853-12-21T02:12:45.242Z | 1853-12-30T02:17:53.157Z | 9 | intercalary | intercalary | intercalary | 250.020533972 / intercalary | 13 |
| 1873 | 1872-12-21T11:53:41.690Z | 1872-12-30T06:36:10.635Z | 8.779501678 | 1872-12-21T02:12:54.398Z | 1872-12-30T02:18:05.978Z | 9 | intercalary | intercalary | intercalary | 252.372624535 / intercalary | 13 |
| 1892 | 1891-12-22T02:40:49.058Z | 1891-12-31T03:19:54.411Z | 9.027145289 | 1891-12-22T02:13:03.750Z | 1891-12-31T02:18:18.952Z | 9 | intercalary | intercalary | intercalary | 257.772464054 / intercalary | 13 |
| 1911 | 1910-12-22T17:12:12.117Z | 1910-12-31T16:20:59.184Z | 8.964433646 | 1910-12-22T02:12:43.549Z | 1910-12-31T02:17:52.660Z | 9 | intercalary | intercalary | intercalary | 261.638796210 / intercalary | 13 |
| 1949 | 1948-12-21T22:33:35.513Z | 1948-12-30T09:44:35.475Z | 8.465971782 | 1948-12-21T02:12:32.840Z | 1948-12-30T02:17:39.450Z | 9 | intercalary | intercalary | intercalary | 253.224584149 / intercalary | 13 |
| 1968 | 1967-12-22T13:16:44.689Z | 1967-12-31T03:38:20.305Z | 8.598328889 | 1967-12-22T02:12:42.047Z | 1967-12-31T02:17:52.334Z | 9 | intercalary | intercalary | intercalary | 246.080852319 / intercalary | 14 |
| 1987 | 1986-12-22T04:01:50.506Z | 1986-12-31T03:09:47.660Z | 8.963855949 | 1986-12-22T02:12:51.464Z | 1986-12-31T02:18:05.381Z | 9 | intercalary | intercalary | intercalary | 244.338407631 / intercalary | 13 |
| 2025 | 2024-12-21T09:20:20.129Z | 2024-12-30T22:26:44.681Z | 9.546117500 | 2024-12-21T02:12:40.703Z | 2024-12-30T02:17:52.140Z | 9 | intercalary | intercalary | intercalary | 253.132784085 / intercalary | 13 |
| 2063 | 2062-12-21T14:42:20.190Z | 2062-12-30T16:56:39.515Z | 9.093279225 | 2062-12-21T02:12:30.151Z | 2062-12-30T02:17:39.079Z | 9 | intercalary | intercalary | intercalary | 252.374353821 / intercalary | 13 |
| 2082 | 2081-12-21T05:22:03.926Z | 2081-12-30T04:28:05.692Z | 8.962520440 | 2081-12-21T02:12:39.637Z | 2081-12-30T02:17:52.201Z | 9 | intercalary | intercalary | intercalary | 244.621830491 / intercalary | 13 |
| 2101 | 2100-12-21T19:50:33.308Z | 2100-12-30T23:56:12.963Z | 9.170597859 | 2100-12-21T02:12:19.849Z | 2100-12-30T02:17:26.237Z | 9 | intercalary | intercalary | intercalary | 238.728469591 / intercalary | 13 |
| 2120 | 2119-12-22T10:36:03.428Z | 2120-01-01T00:04:39.409Z | 9.561527558 | 2119-12-22T02:12:29.249Z | 2119-12-31T02:17:39.299Z | 9 | intercalary | intercalary | intercalary | 238.825479469 / intercalary | 13 |

### All offset-10 cases (20)

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1604 | 1603-12-22T04:14:17.526Z | 1604-01-01T09:48:59.072Z | 10.232425301 | 1603-12-22T02:13:35.113Z | 1604-01-01T02:19:31.507Z | 10 | intercalary | intercalary | intercalary | 229.660610778 / intercalary | 13 |
| 1653 | 1652-12-21T01:54:53.966Z | 1652-12-30T17:05:34.852Z | 9.632417662 | 1652-12-20T02:13:02.030Z | 1652-12-30T02:18:48.683Z | 10 | intercalary | intercalary | intercalary | 250.306126416 / intercalary | 13 |
| 1672 | 1671-12-21T16:35:34.764Z | 1671-12-31T06:55:50.810Z | 9.597407940 | 1671-12-21T02:13:11.142Z | 1671-12-31T02:19:01.819Z | 10 | intercalary | intercalary | intercalary | 254.084206258 / intercalary | 13 |
| 1767 | 1766-12-21T18:04:17.160Z | 1766-12-31T16:38:59.088Z | 9.940763056 | 1766-12-21T02:12:58.745Z | 1766-12-31T02:18:48.093Z | 10 | intercalary | intercalary | intercalary | 240.471242460 / intercalary | 13 |
| 1786 | 1785-12-21T08:46:50.224Z | 1785-12-31T12:44:17.729Z | 10.164901678 | 1785-12-21T02:13:08.096Z | 1785-12-31T02:19:01.420Z | 10 | intercalary | intercalary | intercalary | 245.556822474 / intercalary | 13 |
| 1805 | 1804-12-21T23:23:55.293Z | 1805-01-01T00:57:00.061Z | 10.064638519 | 1804-12-21T02:12:48.020Z | 1804-12-31T02:18:34.657Z | 10 | intercalary | intercalary | intercalary | 247.915970162 / intercalary | 13 |
| 1824 | 1823-12-22T14:11:01.548Z | 1824-01-01T08:10:34.124Z | 9.749682593 | 1823-12-22T02:12:57.252Z | 1824-01-01T02:18:47.893Z | 10 | intercalary | intercalary | intercalary | 244.608541505 / intercalary | 13 |
| 1862 | 1861-12-21T19:33:49.436Z | 1861-12-31T13:54:19.894Z | 9.764241412 | 1861-12-21T02:12:46.516Z | 1861-12-31T02:18:34.434Z | 10 | intercalary | intercalary | intercalary | 231.559778184 / intercalary | 13 |
| 1881 | 1880-12-21T10:18:35.549Z | 1880-12-31T13:56:32.775Z | 10.151356782 | 1880-12-21T02:12:55.776Z | 1880-12-31T02:18:47.672Z | 10 | intercalary | intercalary | intercalary | 231.742670914 / intercalary | 13 |
| 1938 | 1937-12-22T06:22:07.539Z | 1938-01-01T18:58:14.719Z | 10.525083102 | 1937-12-22T02:12:54.462Z | 1938-01-01T02:18:47.587Z | 10 | intercalary | intercalary | intercalary | 241.385166029 / intercalary | 13 |
| 1957 | 1956-12-21T21:00:06.581Z | 1957-01-01T02:13:27.998Z | 10.217608993 | 1956-12-21T02:12:34.454Z | 1956-12-31T02:18:20.855Z | 10 | intercalary | intercalary | intercalary | 236.391802633 / intercalary | 13 |
| 1976 | 1975-12-22T11:45:43.913Z | 1976-01-01T14:39:57.968Z | 10.120996007 | 1975-12-22T02:12:43.731Z | 1976-01-01T02:18:34.121Z | 10 | intercalary | intercalary | intercalary | 229.045416951 / intercalary | 13 |
| 1995 | 1994-12-22T02:22:49.338Z | 1995-01-01T10:55:36.001Z | 10.356095637 | 1994-12-22T02:12:53.177Z | 1995-01-01T02:18:47.503Z | 10 | intercalary | intercalary | intercalary | 225.250032468 / intercalary | 13 |
| 2006 | 2005-12-21T18:35:24.305Z | 2005-12-31T03:11:41.124Z | 9.358527998 | 2005-12-21T02:12:31.404Z | 2005-12-31T02:18:18.540Z | 10 | intercalary | intercalary | intercalary | 247.830805783 / intercalary | 13 |
| 2044 | 2043-12-22T00:01:19.904Z | 2043-12-31T09:47:53.073Z | 9.407328345 | 2043-12-21T02:12:20.879Z | 2043-12-31T02:18:05.244Z | 10 | intercalary | intercalary | intercalary | 255.705335255 / intercalary | 13 |
| 2090 | 2089-12-21T03:51:51.060Z | 2089-12-31T19:56:34.419Z | 10.669946285 | 2089-12-21T02:12:41.241Z | 2089-12-31T02:18:34.015Z | 10 | intercalary | intercalary | intercalary | 228.027631689 / intercalary | 13 |
| 2139 | 2138-12-22T01:16:02.951Z | 2138-12-31T23:37:41.396Z | 9.931694965 | 2138-12-21T02:12:09.697Z | 2138-12-31T02:17:52.501Z | 10 | intercalary | intercalary | intercalary | 243.206795414 / intercalary | 13 |
| 2158 | 2157-12-21T15:55:12.321Z | 2157-12-31T17:25:11.672Z | 10.062492488 | 2157-12-21T02:12:18.995Z | 2157-12-31T02:18:05.827Z | 10 | intercalary | intercalary | intercalary | 247.945677141 / intercalary | 13 |
| 2177 | 2176-12-21T06:39:27.514Z | 2176-12-31T03:20:20.380Z | 9.861722986 | 2176-12-21T02:12:28.460Z | 2176-12-31T02:18:19.267Z | 10 | intercalary | intercalary | intercalary | 248.879282797 / intercalary | 13 |
| 2196 | 2195-12-21T21:10:50.161Z | 2195-12-31T10:46:18.151Z | 9.566296181 | 2195-12-21T02:12:08.831Z | 2195-12-31T02:17:52.840Z | 10 | intercalary | intercalary | intercalary | 243.737957418 / intercalary | 13 |

### All offset-11 cases (21)

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 11.961229653 | 1611-12-22T02:13:35.170Z | 1612-01-02T02:20:13.102Z | 11 | normal | intercalary | normal | 212.241776955 / normal | 12 |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 10.367376134 | 1622-12-21T02:13:14.658Z | 1623-01-01T02:19:44.900Z | 11 | intercalary | intercalary | normal | 224.470936632 / normal | 13 |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 10.733909201 | 1641-12-21T02:13:23.863Z | 1642-01-01T02:19:58.393Z | 11 | intercalary | intercalary | normal | 224.747643692 / normal | 12 |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 11.307341424 | 1679-12-21T02:13:12.697Z | 1680-01-01T02:19:44.366Z | 11 | normal | intercalary | normal | 233.210774249 / intercalary | 13 |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 11.165347604 | 1698-12-21T02:13:22.015Z | 1699-01-01T02:19:57.955Z | 11 | normal | intercalary | normal | 233.800652331 / intercalary | 13 |
| 1718 | 1717-12-21T20:41:22.869Z | 1718-01-01T16:59:38.449Z | 10.846013657 | 1717-12-21T02:13:01.725Z | 1718-01-01T02:19:30.502Z | 11 | intercalary | intercalary | normal | 228.923230179 / intercalary | 13 |
| 1737 | 1736-12-21T11:28:31.851Z | 1737-01-01T04:35:24.904Z | 10.713114039 | 1736-12-21T02:13:10.944Z | 1737-01-01T02:19:44.029Z | 11 | intercalary | intercalary | normal | 221.855907155 / normal | 13 |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 10.917240544 | 1755-12-21T02:12:50.849Z | 1756-01-01T02:19:16.701Z | 11 | intercalary | intercalary | normal | 218.296755592 / normal | 12 |
| 1775 | 1774-12-21T16:49:05.333Z | 1775-01-02T00:15:14.410Z | 11.309827280 | 1774-12-21T02:12:59.950Z | 1775-01-01T02:19:30.146Z | 11 | normal | intercalary | normal | 219.992899048 / normal | 12 |
| 1794 | 1793-12-21T07:27:24.432Z | 1794-01-01T23:45:15.629Z | 11.679064780 | 1793-12-21T02:13:09.212Z | 1794-01-01T02:19:43.698Z | 11 | normal | intercalary | normal | 224.355285369 / normal | 12 |
| 1851 | 1850-12-22T03:37:23.642Z | 1851-01-02T10:44:23.930Z | 11.296531111 | 1850-12-22T02:13:07.459Z | 1851-01-02T02:19:43.329Z | 11 | normal | intercalary | normal | 220.286295344 / normal | 12 |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 11.237375810 | 1869-12-21T02:12:47.156Z | 1870-01-01T02:19:15.834Z | 11 | normal | intercalary | normal | 214.085453980 / normal | 12 |
| 1889 | 1888-12-21T09:03:19.186Z | 1889-01-01T21:08:10.766Z | 11.503374769 | 1888-12-21T02:12:56.346Z | 1889-01-01T02:19:29.332Z | 11 | normal | intercalary | normal | 212.391842963 / normal | 12 |
| 1900 | 1899-12-22T00:56:28.720Z | 1900-01-01T13:51:53.481Z | 10.538481030 | 1899-12-21T02:12:35.843Z | 1900-01-01T02:19:01.080Z | 11 | intercalary | intercalary | normal | 235.992718124 / intercalary | 13 |
| 1919 | 1918-12-22T15:41:29.258Z | 1919-01-02T08:23:48.369Z | 10.696054525 | 1918-12-22T02:12:45.098Z | 1919-01-02T02:19:14.673Z | 11 | intercalary | intercalary | normal | 240.588593624 / intercalary | 13 |
| 2014 | 2013-12-21T17:11:11.672Z | 2014-01-01T11:14:08.721Z | 10.752049178 | 2013-12-21T02:12:33.074Z | 2014-01-01T02:19:00.980Z | 11 | intercalary | intercalary | normal | 226.990198463 / intercalary | 13 |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 11.097858391 | 2032-12-21T02:12:42.386Z | 2033-01-01T02:19:14.581Z | 11 | normal | intercalary | normal | 231.651193789 / intercalary | 13 |
| 2071 | 2070-12-21T13:19:10.319Z | 2071-01-01T12:15:07.368Z | 10.955521400 | 2070-12-21T02:12:31.788Z | 2071-01-01T02:19:00.994Z | 11 | intercalary | intercalary | normal | 234.305108491 / intercalary | 13 |
| 2109 | 2108-12-21T18:34:15.413Z | 2109-01-01T10:01:45.295Z | 10.644095856 | 2108-12-21T02:12:21.358Z | 2109-01-01T02:18:47.545Z | 11 | intercalary | intercalary | normal | 221.426786515 / normal | 13 |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 10.923000174 | 2127-12-22T02:12:30.702Z | 2128-01-02T02:19:01.198Z | 11 | intercalary | intercalary | normal | 219.512598198 / normal | 12 |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 11.666473275 | 2184-12-21T02:12:29.631Z | 2185-01-01T02:19:01.401Z | 11 | normal | intercalary | normal | 229.092120011 / intercalary | 13 |

### All offset-12 cases (20)

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1631 | 1630-12-21T17:47:49.001Z | 1631-01-02T14:42:36.406Z | 11.871382002 | 1630-12-21T02:13:14.620Z | 1631-01-02T02:20:26.790Z | 12 | normal | normal | normal | 206.478186065 / normal | 12 |
| 1650 | 1649-12-21T08:23:54.489Z | 1650-01-02T11:04:02.155Z | 12.111199838 | 1649-12-21T02:13:23.813Z | 1650-01-02T02:20:40.596Z | 12 | normal | normal | normal | 205.129733604 / normal | 12 |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 11.124947106 | 1660-12-20T02:13:03.589Z | 1661-01-01T02:20:12.004Z | 12 | normal | normal | normal | 228.848577376 / intercalary | 13 |
| 1745 | 1744-12-21T09:57:43.606Z | 1745-01-02T20:01:37.813Z | 12.419377396 | 1744-12-21T02:13:10.962Z | 1745-01-02T02:20:26.313Z | 12 | normal | normal | normal | 203.976658947 / normal | 12 |
| 1813 | 1812-12-21T22:16:15.243Z | 1813-01-02T17:26:16.435Z | 11.798624907 | 1812-12-21T02:12:49.004Z | 1813-01-02T02:19:57.359Z | 12 | normal | normal | normal | 227.682289005 / intercalary | 13 |
| 1832 | 1831-12-22T13:01:16.318Z | 1832-01-03T03:17:03.078Z | 11.594291204 | 1831-12-22T02:12:58.135Z | 1832-01-03T02:20:11.126Z | 12 | normal | normal | normal | 226.450739535 / intercalary | 13 |
| 1908 | 1907-12-22T23:51:29.543Z | 1908-01-03T21:43:17.112Z | 11.910967234 | 1907-12-22T02:12:36.312Z | 1908-01-03T02:19:43.019Z | 12 | normal | normal | normal | 215.253962048 / normal | 12 |
| 1927 | 1926-12-22T14:33:40.703Z | 1927-01-03T20:27:46.778Z | 12.245903646 | 1926-12-22T02:12:45.468Z | 1927-01-03T02:19:56.834Z | 12 | normal | normal | normal | 219.474061933 / normal | 12 |
| 1946 | 1945-12-22T05:03:51.262Z | 1946-01-03T12:29:37.505Z | 12.309562998 | 1945-12-22T02:12:54.763Z | 1946-01-03T02:20:10.727Z | 12 | normal | normal | normal | 221.271474205 / normal | 12 |
| 1965 | 1964-12-21T19:49:50.259Z | 1965-01-02T21:06:51.680Z | 12.053488669 | 1964-12-21T02:12:34.642Z | 1965-01-02T02:19:42.852Z | 12 | normal | normal | normal | 218.272232036 / normal | 12 |
| 1984 | 1983-12-22T10:30:14.679Z | 1984-01-03T05:15:34.842Z | 11.781483368 | 1983-12-22T02:12:43.881Z | 1984-01-03T02:19:56.729Z | 12 | normal | normal | normal | 211.687067242 / normal | 12 |
| 2003 | 2002-12-22T01:14:46.020Z | 2003-01-02T20:22:49.466Z | 11.797262106 | 2002-12-21T02:12:23.986Z | 2003-01-02T02:19:29.004Z | 12 | normal | normal | normal | 206.919613051 / normal | 12 |
| 2022 | 2021-12-21T15:59:17.980Z | 2022-01-02T18:33:26.744Z | 12.107045880 | 2021-12-21T02:12:33.097Z | 2022-01-02T02:19:42.790Z | 12 | normal | normal | normal | 207.015665353 / normal | 12 |
| 2041 | 2040-12-21T06:32:59.166Z | 2041-01-02T19:07:33.317Z | 12.524006377 | 2040-12-21T02:12:42.407Z | 2041-01-02T02:19:56.713Z | 12 | normal | normal | normal | 210.496578759 / normal | 12 |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 11.188554456 | 2051-12-21T02:12:22.512Z | 2052-01-02T02:19:28.314Z | 12 | normal | normal | normal | 235.264346973 / intercalary | 13 |
| 2098 | 2097-12-21T02:36:40.931Z | 2098-01-02T14:32:04.200Z | 12.496797095 | 2097-12-21T02:12:41.304Z | 2098-01-02T02:19:57.051Z | 12 | normal | normal | normal | 209.935496842 / normal | 12 |
| 2117 | 2116-12-21T17:14:04.498Z | 2117-01-02T23:40:23.356Z | 12.268273819 | 2116-12-21T02:12:21.405Z | 2117-01-02T02:19:29.369Z | 12 | normal | normal | normal | 203.577886988 / normal | 12 |
| 2136 | 2135-12-22T07:47:11.673Z | 2136-01-03T16:25:13.509Z | 12.359743472 | 2135-12-22T02:12:30.821Z | 2136-01-03T02:19:43.413Z | 12 | normal | normal | normal | 200.431238572 / normal | 12 |
| 2147 | 2146-12-21T23:55:44.833Z | 2147-01-02T07:58:26.347Z | 11.335202708 | 2146-12-21T02:12:11.036Z | 2147-01-02T02:19:14.974Z | 12 | normal | normal | normal | 222.314920027 / normal | 12 |
| 2166 | 2165-12-21T14:39:12.203Z | 2166-01-02T06:07:14.582Z | 11.644471979 | 2165-12-21T02:12:20.246Z | 2166-01-02T02:19:28.841Z | 12 | normal | normal | normal | 226.846888788 / intercalary | 13 |

### All offset-13 cases (18)

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1658 | 1657-12-21T06:53:18.315Z | 1658-01-03T20:25:15.426Z | 13.563855451 | 1657-12-21T02:13:25.242Z | 1658-01-03T02:21:25.182Z | 13 | normal | normal | normal | 185.733547842 / normal | 12 |
| 1669 | 1668-12-20T23:12:43.140Z | 1669-01-02T11:25:40.707Z | 12.508999618 | 1668-12-20T02:13:03.483Z | 1669-01-02T02:20:54.536Z | 13 | normal | normal | normal | 208.028702289 / normal | 12 |
| 1688 | 1687-12-21T13:54:33.375Z | 1688-01-03T10:27:56.906Z | 12.856522350 | 1687-12-21T02:13:12.623Z | 1688-01-03T02:21:08.627Z | 13 | normal | normal | normal | 211.981341338 / normal | 12 |
| 1707 | 1706-12-22T04:36:55.212Z | 1707-01-04T03:11:12.620Z | 12.940479259 | 1706-12-22T02:13:21.992Z | 1707-01-04T02:21:22.880Z | 13 | normal | normal | normal | 213.514246236 / normal | 12 |
| 1726 | 1725-12-21T19:21:31.621Z | 1726-01-03T12:17:52.832Z | 12.705801053 | 1725-12-21T02:13:01.678Z | 1726-01-03T02:20:54.444Z | 13 | normal | normal | normal | 210.337054707 / normal | 12 |
| 1764 | 1763-12-22T00:45:38.297Z | 1764-01-03T10:12:26.227Z | 12.393610301 | 1763-12-21T02:12:50.870Z | 1764-01-03T02:20:40.348Z | 13 | normal | normal | normal | 199.713872196 / normal | 12 |
| 1783 | 1782-12-21T15:22:38.326Z | 1783-01-03T07:44:23.588Z | 12.681773866 | 1782-12-21T02:13:00.059Z | 1783-01-03T02:20:54.499Z | 13 | normal | normal | normal | 200.017334596 / normal | 12 |
| 1802 | 1801-12-22T06:01:49.393Z | 1802-01-04T08:13:22.572Z | 13.091356238 | 1801-12-22T02:13:09.415Z | 1802-01-04T02:21:08.747Z | 13 | normal | normal | normal | 203.465810419 / normal | 12 |
| 1840 | 1839-12-22T11:22:02.728Z | 1840-01-04T21:20:32.653Z | 13.415624132 | 1839-12-22T02:12:58.500Z | 1840-01-04T02:20:54.568Z | 13 | normal | normal | normal | 206.597878175 / normal | 12 |
| 1878 | 1877-12-21T16:50:37.374Z | 1878-01-03T14:03:32.708Z | 12.883973773 | 1877-12-21T02:12:47.697Z | 1878-01-03T02:20:40.447Z | 13 | normal | normal | normal | 195.987100188 / normal | 12 |
| 1897 | 1896-12-21T07:29:32.509Z | 1897-01-03T06:03:20.174Z | 12.940135012 | 1896-12-21T02:12:57.047Z | 1897-01-03T02:20:54.694Z | 13 | normal | normal | normal | 193.323235490 / normal | 12 |
| 1954 | 1953-12-22T03:31:51.701Z | 1954-01-05T02:21:16.631Z | 13.950982986 | 1953-12-22T02:12:55.820Z | 1954-01-04T02:20:55.005Z | 13 | normal | normal | normal | 200.768206362 / normal | 12 |
| 1992 | 1991-12-22T08:53:55.389Z | 1992-01-04T23:09:29.445Z | 13.594144167 | 1991-12-22T02:12:45.134Z | 1992-01-04T02:20:40.976Z | 13 | normal | normal | normal | 193.183926322 / normal | 12 |
| 2060 | 2059-12-21T21:17:55.364Z | 2060-01-03T16:39:57.547Z | 12.806969711 | 2059-12-21T02:12:22.508Z | 2060-01-03T02:20:10.807Z | 13 | normal | normal | normal | 214.165183116 / normal | 12 |
| 2079 | 2078-12-21T11:57:49.963Z | 2079-01-03T06:49:51.689Z | 12.786131088 | 2078-12-21T02:12:31.809Z | 2079-01-03T02:20:25.062Z | 13 | normal | normal | normal | 214.467932360 / normal | 12 |
| 2155 | 2154-12-21T22:31:37.890Z | 2155-01-03T15:24:21.041Z | 12.703277211 | 2154-12-21T02:12:11.155Z | 2155-01-03T02:19:57.575Z | 13 | normal | normal | normal | 201.978522198 / normal | 12 |
| 2174 | 2173-12-21T13:10:01.963Z | 2174-01-03T15:41:16.608Z | 13.105030613 | 2173-12-21T02:12:20.458Z | 2174-01-03T02:20:11.839Z | 13 | normal | normal | normal | 205.764100596 / normal | 12 |
| 2193 | 2192-12-21T03:52:00.506Z | 2193-01-03T11:55:41.941Z | 13.335896238 | 2192-12-21T02:12:29.953Z | 2193-01-03T02:20:26.225Z | 13 | normal | normal | normal | 208.412493665 / normal | 12 |

## Boundary-sensitive conjunctions

A containing-night opening cannot follow its event, so proximity to that opening has a nonnegative time difference. The first table includes all events within two hours after their containing opening. The second additionally catches events within two hours before the next opening, providing both sides of the boundary sensitivity check.

Within two hours after containing opening: 57 cases.

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1611 | 1610-12-21T21:13:53.595Z | 1611-01-14T02:56:05.272Z | 23.237635150 | 1610-12-21T02:13:12.906Z | 1611-01-14T02:29:29.929Z | 24 | normal | normal | normal | 72.163727831 / normal | 12 |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 10.367376134 | 1622-12-21T02:13:14.658Z | 1623-01-01T02:19:44.900Z | 11 | intercalary | intercalary | normal | 224.470936632 / normal | 13 |
| 1632 | 1631-12-21T23:36:48.797Z | 1631-12-23T02:14:57.484Z | 1.109822766 | 1631-12-21T02:13:07.331Z | 1631-12-23T02:14:08.008Z | 2 | intercalary | intercalary | intercalary | 344.602103479 / intercalary | 13 |
| 1633 | 1632-12-21T05:23:30.118Z | 1633-01-10T04:12:40.651Z | 19.950816354 | 1632-12-21T02:13:29.594Z | 1633-01-10T02:26:46.961Z | 20 | normal | normal | normal | 122.061245893 / normal | 12 |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 10.733909201 | 1641-12-21T02:13:23.863Z | 1642-01-01T02:19:58.393Z | 11 | intercalary | intercalary | normal | 224.747643692 / normal | 12 |
| 1645 | 1644-12-21T03:20:21.664Z | 1644-12-29T03:20:25.318Z | 8.000042292 | 1644-12-21T02:13:31.462Z | 1644-12-29T02:18:08.657Z | 8 | intercalary | intercalary | intercalary | 271.616601659 / intercalary | 13 |
| 1651 | 1650-12-21T14:14:01.018Z | 1650-12-23T02:33:18.199Z | 1.513393299 | 1650-12-21T02:13:16.430Z | 1650-12-23T02:14:18.017Z | 2 | intercalary | intercalary | intercalary | 338.566233561 / intercalary | 13 |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 11.124947106 | 1660-12-20T02:13:03.589Z | 1661-01-01T02:20:12.004Z | 12 | normal | normal | normal | 228.848577376 / intercalary | 13 |
| 1685 | 1684-12-20T20:22:28.591Z | 1685-01-05T02:50:03.657Z | 15.269155856 | 1684-12-20T02:13:05.271Z | 1685-01-05T02:23:08.138Z | 16 | normal | normal | normal | 167.775213937 / normal | 12 |
| 1695 | 1694-12-21T06:24:57.432Z | 1695-01-15T03:31:16.974Z | 24.879392847 | 1694-12-21T02:13:21.425Z | 1695-01-15T02:30:38.605Z | 25 | normal | normal | normal | 63.082482107 / normal | 12 |
| 1700 | 1699-12-21T11:47:48.015Z | 1700-01-20T04:20:25.097Z | 29.689318079 | 1699-12-21T02:13:14.593Z | 1700-01-20T02:34:36.468Z | 30 | normal | normal | normal | 1.321201385 / normal | 12 |
| 1701 | 1700-12-21T17:38:06.475Z | 1701-01-09T04:22:15.361Z | 18.447325069 | 1700-12-21T02:13:07.207Z | 1701-01-09T02:25:28.258Z | 19 | normal | normal | normal | 125.882621708 / normal | 12 |
| 1704 | 1703-12-22T11:09:56.131Z | 1704-01-07T02:27:46.856Z | 15.637392650 | 1703-12-22T02:13:14.463Z | 1704-01-07T02:23:23.065Z | 16 | normal | normal | normal | 171.301308886 / normal | 12 |
| 1707 | 1706-12-22T04:36:55.212Z | 1707-01-04T03:11:12.620Z | 12.940479259 | 1706-12-22T02:13:21.992Z | 1707-01-04T02:21:22.880Z | 13 | normal | normal | normal | 213.514246236 / normal | 12 |
| 1714 | 1713-12-21T21:11:13.273Z | 1714-01-16T04:05:19.908Z | 25.287576794 | 1713-12-21T02:13:01.216Z | 1714-01-16T02:30:55.401Z | 26 | normal | normal | normal | 57.144345518 / normal | 12 |
| 1723 | 1722-12-22T01:49:47.058Z | 1723-01-07T02:42:34.232Z | 16.036657106 | 1722-12-21T02:12:54.315Z | 1723-01-07T02:23:38.104Z | 17 | normal | normal | normal | 173.321837754 / normal | 12 |
| 1738 | 1737-12-21T17:13:23.303Z | 1738-01-20T03:51:03.881Z | 29.442830764 | 1737-12-21T02:13:03.569Z | 1738-01-20T02:34:20.471Z | 30 | normal | normal | normal | 1.075745815 / normal | 12 |
| 1763 | 1762-12-21T18:52:42.830Z | 1763-01-14T04:12:16.594Z | 23.388585231 | 1762-12-21T02:12:58.028Z | 1763-01-14T02:29:15.820Z | 24 | normal | normal | normal | 71.243947385 / normal | 12 |
| 1769 | 1768-12-21T05:37:21.017Z | 1769-01-08T02:42:28.751Z | 17.878561736 | 1768-12-21T02:13:14.038Z | 1769-01-08T02:24:56.589Z | 18 | normal | normal | normal | 147.057263054 / normal | 12 |
| 1770 | 1769-12-21T11:27:03.148Z | 1769-12-28T04:01:41.509Z | 6.690721771 | 1769-12-21T02:13:06.823Z | 1769-12-28T02:17:02.468Z | 7 | intercalary | intercalary | intercalary | 286.949401926 / intercalary | 13 |
| 1799 | 1798-12-21T12:41:04.062Z | 1799-01-06T04:21:13.197Z | 15.652883507 | 1798-12-21T02:13:01.668Z | 1799-01-06T02:23:08.503Z | 16 | normal | normal | normal | 159.959437362 / normal | 12 |
| 1825 | 1824-12-21T19:59:18.226Z | 1825-01-19T03:53:20.705Z | 28.329195359 | 1824-12-21T02:12:50.173Z | 1825-01-19T02:33:13.799Z | 29 | normal | normal | normal | 16.271941116 / normal | 12 |
| 1830 | 1829-12-22T01:15:04.763Z | 1829-12-26T03:37:47.296Z | 4.099103391 | 1829-12-21T02:12:43.589Z | 1829-12-26T02:15:22.821Z | 5 | intercalary | intercalary | intercalary | 311.448909303 / intercalary | 13 |
| 1832 | 1831-12-22T13:01:16.318Z | 1832-01-03T03:17:03.078Z | 11.594291204 | 1831-12-22T02:12:58.135Z | 1832-01-03T02:20:11.126Z | 12 | normal | normal | normal | 226.450739535 / intercalary | 13 |
| 1833 | 1832-12-21T18:51:38.153Z | 1832-12-22T02:35:19.533Z | 0.322006713 | 1832-12-21T02:12:50.756Z | 1832-12-22T02:13:20.551Z | 1 | intercalary | intercalary | intercalary | 356.419329195 / normal | 12 |
| 1861 | 1860-12-21T13:40:35.075Z | 1861-01-11T03:27:23.296Z | 20.574169225 | 1860-12-21T02:12:53.587Z | 1861-01-11T02:26:49.940Z | 21 | normal | normal | normal | 104.239234407 / normal | 12 |
| 1892 | 1891-12-22T02:40:49.058Z | 1891-12-31T03:19:54.411Z | 9.027145289 | 1891-12-22T02:13:03.750Z | 1891-12-31T02:18:18.952Z | 9 | intercalary | intercalary | intercalary | 257.772464054 / intercalary | 13 |
| 1894 | 1893-12-21T14:07:34.523Z | 1894-01-07T03:07:22.314Z | 16.541525359 | 1893-12-21T02:12:49.081Z | 1894-01-07T02:23:39.016Z | 17 | normal | normal | normal | 157.092531049 / normal | 12 |
| 1895 | 1894-12-21T19:58:28.609Z | 1894-12-27T02:20:03.076Z | 5.264982257 | 1894-12-21T02:12:41.929Z | 1894-12-27T02:15:57.655Z | 6 | intercalary | intercalary | intercalary | 299.177438551 / intercalary | 13 |
| 1906 | 1905-12-22T12:03:52.716Z | 1905-12-26T04:03:31.833Z | 3.666424965 | 1905-12-22T02:12:50.966Z | 1905-12-26T02:14:58.354Z | 4 | intercalary | intercalary | intercalary | 309.756935209 / intercalary | 13 |
| 1923 | 1922-12-22T14:57:03.871Z | 1923-01-17T02:40:52.252Z | 25.488754410 | 1922-12-22T02:12:45.577Z | 1923-01-17T02:30:42.574Z | 26 | normal | normal | normal | 50.082659157 / normal | 12 |
| 1925 | 1924-12-22T02:45:22.967Z | 1924-12-26T03:45:37.058Z | 4.041829757 | 1924-12-22T02:13:00.356Z | 1924-12-26T02:15:09.485Z | 4 | intercalary | intercalary | intercalary | 303.726886955 / intercalary | 13 |
| 1928 | 1927-12-22T20:18:36.416Z | 1927-12-24T04:13:09.688Z | 1.329551759 | 1927-12-22T02:12:38.149Z | 1927-12-24T02:13:38.628Z | 2 | intercalary | intercalary | intercalary | 344.855070238 / intercalary | 13 |
| 1944 | 1943-12-22T17:29:11.775Z | 1943-12-27T03:50:01.895Z | 4.431135648 | 1943-12-22T02:12:40.118Z | 1943-12-27T02:15:20.718Z | 5 | intercalary | intercalary | intercalary | 303.078499607 / intercalary | 13 |
| 1956 | 1955-12-22T15:11:29.722Z | 1956-01-13T03:01:01.616Z | 21.492730255 | 1955-12-22T02:12:41.528Z | 1956-01-13T02:27:23.175Z | 22 | normal | normal | normal | 92.763074148 / normal | 12 |
| 1968 | 1967-12-22T13:16:44.689Z | 1967-12-31T03:38:20.305Z | 8.598328889 | 1967-12-22T02:12:42.047Z | 1967-12-31T02:17:52.334Z | 9 | intercalary | intercalary | intercalary | 246.080852319 / intercalary | 14 |
| 1978 | 1977-12-21T23:22:59.679Z | 1978-01-09T03:59:39.738Z | 18.192130313 | 1977-12-21T02:12:29.415Z | 1978-01-09T02:24:43.123Z | 19 | normal | normal | normal | 141.316738778 / normal | 12 |
| 1987 | 1986-12-22T04:01:50.506Z | 1986-12-31T03:09:47.660Z | 8.963855949 | 1986-12-22T02:12:51.464Z | 1986-12-31T02:18:05.381Z | 9 | intercalary | intercalary | intercalary | 244.338407631 / intercalary | 13 |
| 1990 | 1989-12-21T21:22:01.475Z | 1989-12-28T03:19:35.061Z | 6.248305394 | 1989-12-21T02:12:30.031Z | 1989-12-28T02:16:21.148Z | 7 | intercalary | intercalary | intercalary | 290.641274389 / intercalary | 13 |
| 2006 | 2005-12-21T18:35:24.305Z | 2005-12-31T03:11:41.124Z | 9.358527998 | 2005-12-21T02:12:31.404Z | 2005-12-31T02:18:18.540Z | 10 | intercalary | intercalary | intercalary | 247.830805783 / intercalary | 13 |
| 2007 | 2006-12-22T00:22:00.525Z | 2007-01-19T04:00:39.508Z | 28.151840081 | 2006-12-21T02:12:24.354Z | 2007-01-19T02:32:41.967Z | 29 | normal | normal | normal | 17.769468904 / normal | 12 |
| 2030 | 2029-12-21T14:14:16.296Z | 2030-01-04T02:49:23.561Z | 13.524389641 | 2029-12-21T02:12:34.516Z | 2030-01-04T02:21:09.785Z | 14 | normal | normal | normal | 187.283238695 / normal | 12 |
| 2040 | 2039-12-22T00:40:43.592Z | 2040-01-14T03:24:59.318Z | 23.114070903 | 2039-12-21T02:12:20.545Z | 2040-01-14T02:28:29.849Z | 24 | normal | normal | normal | 85.284679205 / normal | 12 |
| 2045 | 2044-12-21T05:43:35.925Z | 2045-01-18T04:25:16.590Z | 27.945609549 | 2044-12-21T02:12:42.957Z | 2045-01-18T02:32:26.136Z | 28 | normal | normal | normal | 20.336025521 / normal | 12 |
| 2049 | 2048-12-21T05:01:55.665Z | 2049-01-04T02:24:10.357Z | 13.890447824 | 2048-12-21T02:12:43.935Z | 2049-01-04T02:21:24.355Z | 14 | normal | normal | normal | 190.036232440 / normal | 12 |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 11.188554456 | 2051-12-21T02:12:22.512Z | 2052-01-02T02:19:28.314Z | 12 | normal | normal | normal | 235.264346973 / intercalary | 13 |
| 2059 | 2058-12-21T15:25:05.502Z | 2059-01-14T03:56:49.598Z | 23.522038148 | 2058-12-21T02:12:29.713Z | 2059-01-14T02:28:46.424Z | 24 | normal | normal | normal | 80.747827851 / normal | 12 |
| 2068 | 2067-12-21T19:43:13.020Z | 2068-01-05T02:37:49.822Z | 14.287925949 | 2067-12-21T02:12:24.091Z | 2068-01-05T02:21:39.100Z | 15 | normal | normal | normal | 193.355211098 / normal | 12 |
| 2083 | 2082-12-21T11:04:28.177Z | 2083-01-18T03:49:42.869Z | 27.698086713 | 2082-12-21T02:12:32.503Z | 2083-01-18T02:32:10.482Z | 28 | normal | normal | normal | 24.393411790 / normal | 12 |
| 2108 | 2107-12-22T12:41:52.115Z | 2108-01-13T04:07:11.437Z | 21.642584745 | 2107-12-22T02:12:28.557Z | 2108-01-13T02:27:09.736Z | 22 | normal | normal | normal | 89.991936697 / normal | 12 |
| 2114 | 2113-12-21T23:46:14.785Z | 2114-01-07T02:43:13.735Z | 16.122904514 | 2113-12-21T02:12:14.069Z | 2114-01-07T02:22:54.473Z | 17 | normal | normal | normal | 171.281482566 / normal | 12 |
| 2115 | 2114-12-22T05:39:18.365Z | 2114-12-27T04:05:47.528Z | 4.935059757 | 2114-12-22T02:12:35.892Z | 2114-12-27T02:15:18.511Z | 5 | intercalary | intercalary | intercalary | 306.599033367 / intercalary | 13 |
| 2121 | 2120-12-21T16:23:13.226Z | 2121-01-19T02:45:35.683Z | 28.432204363 | 2120-12-21T02:12:22.212Z | 2121-01-19T02:32:45.067Z | 29 | normal | normal | normal | 14.294651320 / normal | 12 |
| 2144 | 2143-12-22T06:21:22.452Z | 2144-01-05T04:14:48.827Z | 13.912110822 | 2143-12-22T02:12:32.581Z | 2144-01-05T02:21:10.946Z | 14 | normal | normal | normal | 181.058201288 / normal | 12 |
| 2170 | 2169-12-21T13:57:53.614Z | 2170-01-17T03:53:20.753Z | 26.580175220 | 2169-12-21T02:12:20.137Z | 2170-01-17T02:31:04.007Z | 27 | normal | normal | normal | 36.057026970 / normal | 12 |
| 2175 | 2174-12-21T19:04:23.308Z | 2174-12-24T03:26:40.470Z | 2.348809745 | 2174-12-21T02:12:13.416Z | 2174-12-24T02:13:45.339Z | 3 | intercalary | intercalary | intercalary | 331.448628212 / intercalary | 13 |
| 2177 | 2176-12-21T06:39:27.514Z | 2176-12-31T03:20:20.380Z | 9.861722986 | 2176-12-21T02:12:28.460Z | 2176-12-31T02:18:19.267Z | 10 | intercalary | intercalary | intercalary | 248.879282797 / intercalary | 13 |

Within two hours before next opening: 50 cases.

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1609 | 1608-12-21T09:39:01.735Z | 1609-01-06T02:18:49.572Z | 15.694303669 | 1608-12-21T02:13:27.776Z | 1609-01-05T02:22:53.562Z | 15 | normal | normal | normal | 178.858040377 / normal | 12 |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 11.961229653 | 1611-12-22T02:13:35.170Z | 1612-01-02T02:20:13.102Z | 11 | normal | intercalary | normal | 212.241776955 / normal | 12 |
| 1648 | 1647-12-21T20:51:55.842Z | 1647-12-26T00:38:08.545Z | 4.157091470 | 1647-12-21T02:13:09.061Z | 1647-12-25T02:15:15.617Z | 4 | intercalary | intercalary | intercalary | 309.402053403 / intercalary | 13 |
| 1670 | 1669-12-21T05:01:44.970Z | 1669-12-23T01:46:02.633Z | 1.864093322 | 1669-12-21T02:13:25.728Z | 1669-12-22T02:13:56.375Z | 1 | intercalary | intercalary | intercalary | 335.787413708 / intercalary | 13 |
| 1671 | 1670-12-21T10:43:19.156Z | 1671-01-11T01:38:47.796Z | 20.621859259 | 1670-12-21T02:13:18.376Z | 1671-01-10T02:26:31.570Z | 20 | normal | normal | normal | 113.701273786 / normal | 12 |
| 1673 | 1672-12-20T22:21:02.484Z | 1673-01-18T02:10:57.551Z | 28.159665127 | 1672-12-20T02:13:04.022Z | 1673-01-17T02:32:36.941Z | 28 | normal | normal | normal | 17.962058799 / normal | 12 |
| 1674 | 1673-12-21T04:01:50.287Z | 1674-01-07T01:23:42.204Z | 16.890184225 | 1673-12-21T02:13:26.462Z | 1674-01-06T02:23:39.765Z | 16 | normal | normal | normal | 145.596430082 / normal | 12 |
| 1681 | 1680-12-20T21:05:18.908Z | 1680-12-21T01:45:19.427Z | 0.194450451 | 1680-12-20T02:13:05.403Z | 1680-12-20T02:13:05.403Z | 0 | intercalary | intercalary | intercalary | 357.853249182 / normal | 12 |
| 1694 | 1693-12-21T00:43:16.172Z | 1693-12-27T01:03:52.550Z | 6.014309931 | 1693-12-20T02:12:59.087Z | 1693-12-26T02:16:14.425Z | 6 | intercalary | intercalary | intercalary | 278.030720417 / intercalary | 13 |
| 1713 | 1712-12-21T15:30:17.953Z | 1712-12-28T01:24:52.446Z | 6.412899225 | 1712-12-21T02:13:08.317Z | 1712-12-27T02:16:26.222Z | 6 | intercalary | intercalary | intercalary | 275.107958393 / intercalary | 13 |
| 1732 | 1731-12-22T06:08:25.070Z | 1731-12-29T00:54:02.916Z | 6.781688032 | 1731-12-22T02:13:17.721Z | 1731-12-28T02:16:38.162Z | 6 | intercalary | intercalary | intercalary | 278.021661664 / intercalary | 13 |
| 1733 | 1732-12-21T11:49:32.388Z | 1733-01-16T01:21:01.988Z | 25.563537037 | 1732-12-21T02:13:10.497Z | 1733-01-15T02:30:22.946Z | 25 | normal | normal | normal | 49.958411959 / normal | 12 |
| 1736 | 1735-12-22T05:27:34.743Z | 1736-01-13T01:05:20.454Z | 21.817890174 | 1735-12-22T02:13:18.353Z | 1736-01-12T02:27:21.961Z | 21 | normal | normal | normal | 87.341695739 / normal | 12 |
| 1743 | 1742-12-21T22:22:56.698Z | 1742-12-27T01:40:05.792Z | 5.136910810 | 1742-12-21T02:12:56.116Z | 1742-12-26T02:15:36.448Z | 5 | intercalary | intercalary | intercalary | 304.442524037 / intercalary | 13 |
| 1746 | 1745-12-21T15:40:34.681Z | 1745-12-23T01:38:59.588Z | 1.415566053 | 1745-12-21T02:13:03.717Z | 1745-12-22T02:13:33.754Z | 1 | intercalary | intercalary | intercalary | 341.800787529 / intercalary | 14 |
| 1747 | 1746-12-21T21:30:20.750Z | 1747-01-11T01:43:53.820Z | 20.176077199 | 1746-12-21T02:12:56.590Z | 1747-01-10T02:26:01.210Z | 20 | normal | normal | normal | 113.853976629 / normal | 11 |
| 1766 | 1765-12-21T12:14:46.012Z | 1766-01-11T01:09:41.573Z | 20.538143067 | 1765-12-21T02:13:05.869Z | 1766-01-10T02:26:17.120Z | 20 | normal | normal | normal | 116.337688622 / normal | 12 |
| 1785 | 1784-12-21T03:00:16.583Z | 1785-01-11T01:25:59.763Z | 20.934527546 | 1784-12-21T02:13:15.326Z | 1785-01-10T02:26:33.100Z | 20 | normal | normal | normal | 113.018482879 / normal | 12 |
| 1798 | 1797-12-21T06:54:05.953Z | 1798-01-17T01:00:06.456Z | 26.754172488 | 1797-12-21T02:13:09.074Z | 1798-01-16T02:31:14.492Z | 26 | normal | normal | normal | 33.702157951 / normal | 12 |
| 1805 | 1804-12-21T23:23:55.293Z | 1805-01-01T00:57:00.061Z | 10.064638519 | 1804-12-21T02:12:48.020Z | 1804-12-31T02:18:34.657Z | 10 | intercalary | intercalary | intercalary | 247.915970162 / intercalary | 13 |
| 1808 | 1807-12-22T17:00:45.799Z | 1807-12-29T01:11:16.293Z | 6.340630718 | 1807-12-22T02:12:55.974Z | 1807-12-28T02:16:12.962Z | 6 | intercalary | intercalary | intercalary | 277.507734203 / intercalary | 13 |
| 1809 | 1808-12-21T22:49:45.635Z | 1809-01-16T01:19:21.437Z | 25.103886597 | 1808-12-21T02:12:48.845Z | 1809-01-15T02:29:51.547Z | 25 | normal | normal | normal | 57.916074955 / normal | 12 |
| 1828 | 1827-12-22T13:27:54.038Z | 1828-01-17T00:34:00.367Z | 25.462573252 | 1827-12-22T02:12:58.034Z | 1828-01-16T02:30:08.191Z | 25 | normal | normal | normal | 55.730573998 / normal | 12 |
| 1831 | 1830-12-22T07:05:08.759Z | 1831-01-14T01:46:23.337Z | 22.778640949 | 1830-12-22T02:13:05.572Z | 1831-01-13T02:27:54.902Z | 22 | normal | normal | normal | 81.769710360 / normal | 12 |
| 1847 | 1846-12-22T04:12:04.564Z | 1847-01-17T00:45:20.108Z | 25.856429907 | 1846-12-22T02:13:07.398Z | 1847-01-16T02:30:24.886Z | 25 | normal | normal | normal | 48.897171221 / normal | 12 |
| 1867 | 1866-12-22T00:49:17.013Z | 1867-01-06T00:30:01.624Z | 14.986627442 | 1866-12-21T02:12:39.980Z | 1867-01-05T02:21:54.161Z | 15 | normal | normal | normal | 182.522487699 / normal | 12 |
| 1893 | 1892-12-21T08:19:19.105Z | 1893-01-18T01:28:14.127Z | 27.714525718 | 1892-12-21T02:12:56.355Z | 1893-01-17T02:31:49.325Z | 27 | normal | normal | normal | 22.786836268 / normal | 12 |
| 1929 | 1928-12-22T02:03:52.035Z | 1929-01-11T00:28:12.474Z | 19.933569896 | 1928-12-21T02:12:30.934Z | 1929-01-10T02:25:30.002Z | 20 | normal | normal | normal | 114.480851363 / normal | 12 |
| 1954 | 1953-12-22T03:31:51.701Z | 1954-01-05T02:21:16.631Z | 13.950982986 | 1953-12-22T02:12:55.820Z | 1954-01-04T02:20:55.005Z | 13 | normal | normal | normal | 200.768206362 / normal | 12 |
| 1957 | 1956-12-21T21:00:06.581Z | 1957-01-01T02:13:27.998Z | 10.217608993 | 1956-12-21T02:12:34.454Z | 1956-12-31T02:18:20.855Z | 10 | intercalary | intercalary | intercalary | 236.391802633 / intercalary | 13 |
| 1993 | 1992-12-21T14:43:15.888Z | 1992-12-24T00:42:49.281Z | 2.416358715 | 1992-12-21T02:12:38.027Z | 1992-12-23T02:13:38.933Z | 2 | intercalary | intercalary | intercalary | 331.098047902 / intercalary | 13 |
| 2015 | 2014-12-21T23:03:05.916Z | 2014-12-22T01:35:49.181Z | 0.106056308 | 2014-12-21T02:12:25.943Z | 2014-12-21T02:12:25.943Z | 0 | intercalary | intercalary | intercalary | 358.569595065 / normal | 12 |
| 2016 | 2015-12-22T04:48:10.833Z | 2016-01-10T01:30:27.714Z | 18.862695382 | 2015-12-22T02:12:47.923Z | 2016-01-09T02:24:28.059Z | 18 | normal | normal | normal | 137.039579226 / normal | 12 |
| 2018 | 2017-12-21T16:28:10.248Z | 2018-01-17T02:17:16.849Z | 26.409104178 | 2017-12-21T02:12:33.209Z | 2018-01-16T02:30:27.638Z | 26 | normal | normal | normal | 36.902890860 / normal | 12 |
| 2019 | 2018-12-21T22:22:11.945Z | 2019-01-06T01:28:18.296Z | 15.129240174 | 2018-12-21T02:12:25.930Z | 2019-01-05T02:21:39.842Z | 15 | normal | normal | normal | 168.956104784 / normal | 12 |
| 2039 | 2038-12-21T19:02:00.671Z | 2038-12-26T01:01:48.775Z | 4.249862315 | 2038-12-21T02:12:27.765Z | 2038-12-25T02:14:33.283Z | 4 | intercalary | intercalary | intercalary | 301.498630133 / intercalary | 13 |
| 2058 | 2057-12-21T09:42:25.978Z | 2057-12-26T01:22:12.106Z | 4.652617222 | 2057-12-21T02:12:37.030Z | 2057-12-25T02:14:44.307Z | 4 | intercalary | intercalary | intercalary | 296.732176552 / intercalary | 13 |
| 2077 | 2076-12-21T00:13:04.906Z | 2076-12-26T00:52:55.550Z | 5.027669491 | 2076-12-20T02:12:17.264Z | 2076-12-25T02:14:55.541Z | 5 | intercalary | intercalary | intercalary | 297.708023804 / intercalary | 13 |
| 2078 | 2077-12-21T06:00:33.767Z | 2078-01-14T01:13:55.225Z | 23.800942801 | 2077-12-21T02:12:39.108Z | 2078-01-13T02:28:14.404Z | 23 | normal | normal | normal | 72.645823168 / normal | 12 |
| 2081 | 2080-12-20T23:32:07.466Z | 2081-01-10T01:01:53.841Z | 20.062342303 | 2080-12-20T02:12:17.576Z | 2081-01-09T02:25:16.467Z | 20 | normal | normal | normal | 106.934405889 / normal | 12 |
| 2088 | 2087-12-21T16:08:32.628Z | 2087-12-25T01:42:19.696Z | 3.398461435 | 2087-12-21T02:12:26.352Z | 2087-12-24T02:13:58.969Z | 3 | intercalary | intercalary | intercalary | 323.089435068 / intercalary | 13 |
| 2092 | 2091-12-21T15:38:04.023Z | 2092-01-09T01:36:32.071Z | 18.415602407 | 2091-12-21T02:12:26.588Z | 2092-01-08T02:23:58.236Z | 18 | normal | normal | normal | 132.815231273 / normal | 12 |
| 2102 | 2101-12-22T01:38:34.739Z | 2102-01-19T02:07:10.147Z | 28.019854259 | 2101-12-21T02:12:12.917Z | 2102-01-18T02:31:37.669Z | 28 | normal | normal | normal | 20.355171835 / normal | 12 |
| 2111 | 2110-12-22T06:18:29.880Z | 2111-01-10T01:01:37.870Z | 18.779953588 | 2110-12-22T02:12:35.966Z | 2111-01-09T02:24:13.784Z | 18 | normal | normal | normal | 136.245392385 / normal | 12 |
| 2130 | 2129-12-21T21:00:20.507Z | 2130-01-10T01:20:09.376Z | 19.180426725 | 2129-12-21T02:12:16.159Z | 2130-01-09T02:24:29.423Z | 19 | normal | normal | normal | 135.093390789 / normal | 12 |
| 2143 | 2142-12-22T00:32:49.892Z | 2143-01-16T01:00:20.633Z | 25.019105799 | 2142-12-21T02:12:10.651Z | 2143-01-15T02:29:07.073Z | 25 | normal | normal | normal | 52.535554968 / normal | 12 |
| 2150 | 2149-12-21T17:29:05.132Z | 2149-12-30T01:01:14.885Z | 8.314001771 | 2149-12-21T02:12:18.138Z | 2149-12-29T02:16:46.674Z | 8 | intercalary | intercalary | intercalary | 268.759095179 / intercalary | 13 |
| 2153 | 2152-12-21T11:01:23.296Z | 2152-12-26T01:05:16.106Z | 4.586027894 | 2152-12-21T02:12:25.413Z | 2152-12-25T02:14:32.025Z | 4 | intercalary | intercalary | intercalary | 300.607424280 / intercalary | 13 |
| 2154 | 2153-12-21T16:43:27.216Z | 2154-01-14T01:04:37.889Z | 23.348040197 | 2153-12-21T02:12:18.223Z | 2154-01-13T02:27:43.814Z | 23 | normal | normal | normal | 78.600558082 / normal | 12 |
| 2176 | 2175-12-22T00:44:55.447Z | 2176-01-12T01:44:43.077Z | 21.041523495 | 2175-12-21T02:12:06.482Z | 2176-01-11T02:25:49.754Z | 21 | normal | normal | normal | 104.125685973 / normal | 12 |

Exact distances and the next opening are in JSON. The prediction is evaluated at the engine conjunction timestamp without perturbing the event or choosing a preferred interpretation.

## Existing anchor API limitations

| Year | Solstice UTC | Conjunction UTC | Elapsed days | Solstice night opens UTC | Conjunction night opens UTC | Offset | Elapsed rule | Same +11 | Inclusive 11 | Angle / old result | Anchor months |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1601 | 1600-12-21T10:47:25.427Z | 1601-01-04T12:24:57.245Z | 14.067729375 | 1600-12-21T02:13:27.017Z | 1601-01-04T02:22:08.422Z | 14 | normal | normal | normal | 198.356126569 / normal | unavailable |
| 1746 | 1745-12-21T15:40:34.681Z | 1745-12-23T01:38:59.588Z | 1.415566053 | 1745-12-21T02:13:03.717Z | 1745-12-22T02:13:33.754Z | 1 | intercalary | intercalary | intercalary | 341.800787529 / intercalary | 14 |
| 1747 | 1746-12-21T21:30:20.750Z | 1747-01-11T01:43:53.820Z | 20.176077199 | 1746-12-21T02:12:56.590Z | 1747-01-10T02:26:01.210Z | 20 | normal | normal | normal | 113.853976629 / normal | 11 |
| 1887 | 1886-12-21T21:19:59.118Z | 1886-12-25T09:54:43.837Z | 3.524128692 | 1886-12-21T02:12:41.773Z | 1886-12-25T02:14:47.402Z | 4 | intercalary | intercalary | intercalary | 316.536527585 / intercalary | 14 |
| 1888 | 1887-12-22T03:04:58.725Z | 1888-01-13T08:38:40.994Z | 22.231739225 | 1887-12-22T02:13:03.833Z | 1888-01-13T02:27:55.482Z | 22 | normal | normal | normal | 88.215638474 / normal | 11 |
| 1968 | 1967-12-22T13:16:44.689Z | 1967-12-31T03:38:20.305Z | 8.598328889 | 1967-12-22T02:12:42.047Z | 1967-12-31T02:17:52.334Z | 9 | intercalary | intercalary | intercalary | 246.080852319 / intercalary | 14 |
| 1969 | 1968-12-21T19:00:17.400Z | 1969-01-18T04:58:33.352Z | 27.415462407 | 1968-12-21T02:12:34.885Z | 1969-01-18T02:32:07.662Z | 28 | normal | normal | normal | 28.761054818 / normal | 11 |

- 1601: Cannot assign Germanic night: OUTSIDE_RELIABLE_RANGE; anchor count unavailable. Both night predictions remain available.
- 1746: INVALID_ANCHOR_SPAN; anchor count 14. Both night predictions remain available.
- 1747: INVALID_ANCHOR_SPAN; anchor count 11. Both night predictions remain available.
- 1887: INVALID_ANCHOR_SPAN; anchor count 14. Both night predictions remain available.
- 1888: INVALID_ANCHOR_SPAN; anchor count 11. Both night predictions remain available.
- 1968: INVALID_ANCHOR_SPAN; anchor count 14. Both night predictions remain available.
- 1969: INVALID_ANCHOR_SPAN; anchor count 11. Both night predictions remain available.

## Complete per-year record

The JSON years array contains all 599 records, including every exact event instant, elapsed interval, both containing openings, actual traversed boundary sequence, offset, four predictions, angle, anchor count/status, and proximity to neighboring boundaries. Tables above show every changed, formerly disputed, cutoff, and boundary-sensitive case.

## Validation

Run `node scripts/audit-nordberg-night-intercalation.mjs`. Assertions verify N >= S and its predecessor < S; event containment; exact traversal to the independently calculated conjunction-night opening; nonnegative integer offsets; complete unique 599-year coverage; all twelve original conflicts; all twenty previous disagreements; both independent cases; exact reproduction of prior solstice/conjunction timestamps; 1966 offset against independently audited lunar-night numbers; prior elapsed/angle matrix disagreement counts; and unchanged SHA-256 hashes of Calendar.js and Astronomy.js during execution. No agreement-with-anchors assertion is made.
