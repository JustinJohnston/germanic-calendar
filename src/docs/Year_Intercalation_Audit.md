# Twelve-year intercalation audit

Production integration remains paused. This report uses the unchanged public production year APIs and the accepted continuous experimental month CSV at the project default location (34.2257, -117.189; America/Los_Angeles). All instants are UTC. These are internal engine results, not an independent ephemeris validation.

An Afteryule anchor below is an identifying Full Moon. Months are selected by k in [start k, end k); their experimental Night 1 openings precede their identifying Full Moons. Production month openings still use the boundary nearest the Full Moon. The experimental openings listed here have not been integrated.

The leap predicate uses the winter solstice BEFORE the starting Afteryule, not the December solstice inside the year. Both solstices are shown to remove that ambiguity. Month intervals are half-open. Conflicting months have ordinal numbers, without inventing a thirteenth normal-year name.

## Existing calculation and failure mechanism

`Astronomy.observe(solstice.date, location)` evaluates positions using Julian centuries from UTC JD. Its cycle angle is `normalizeAngle(moon.eclipticLongitude - sun.apparentLongitude)`. The exact leap test is `(angle > 225) && (angle < 350)`. No illumination, age, phase label, or month count participates in that test. The TT-based horizontal-coordinate angle is a different diagnostic and is not substituted here.

Three conflicts fail the lower bound; nine fail the upper bound. All are waning. The coarse eight-bin label "New Moon" covers angles >=337.5 deg as well as <22.5 deg, so its use below does not imply waxing or exact conjunction. Age is elapsed days since the engine's previous astronomical New Moon; illumination is the engine's illuminated fraction converted to percent.

The anchor correction extends a candidate end by one lunation when the predicate says leap and the candidate spans 12. It has no inverse correction for normal with 13. Thus a false predicate selects 12 month names while the corrected anchors enclose 13 identifying Full Moons; the existing month-mapping API throws. This is a year-rule inconsistency, independent of experimental 29/30-night starts.

| Year | Start k | End k | Months | Governing angle (deg) | Why normal |
| --- | ---: | ---: | ---: | ---: | --- |
| 1623 | -4663 | -4650 | 13 | 224.470937 | angle <=225; lower test false |
| 1643 | -4416 | -4403 | 13 | 358.277899 | angle >=350; upper test false |
| 1737 | -3253 | -3240 | 13 | 221.855907 | angle <=225; lower test false |
| 1757 | -3006 | -2993 | 13 | 355.508740 | angle >=350; upper test false |
| 1776 | -2771 | -2758 | 13 | 350.903359 | angle >=350; upper test false |
| 1795 | -2536 | -2523 | 13 | 350.359898 | angle >=350; upper test false |
| 1852 | -1831 | -1818 | 13 | 356.843228 | angle >=350; upper test false |
| 1871 | -1596 | -1583 | 13 | 353.004885 | angle >=350; upper test false |
| 1966 | -421 | -408 | 13 | 350.824957 | angle >=350; upper test false |
| 2109 | 1348 | 1361 | 13 | 221.426787 | angle <=225; lower test false |
| 2129 | 1595 | 1608 | 13 | 355.259861 | angle >=350; upper test false |
| 2148 | 1830 | 1843 | 13 | 351.493434 | angle >=350; upper test false |

## 1623

Afteryule Full Moon anchors: **1623-01-16T16:18:40.769Z** (k=-4663) to **1624-02-04T12:52:22.468Z** (k=-4650, exclusive).

Governing solstice: 1622-12-21T18:59:39.557Z; Waning Gibbous; age 19.117490 d; illuminated 85.604747%; waning; angle 224.470937 deg. Contains: k=-4664, [1622-12-03T02:08:16.686Z, 1623-01-02T02:20:26.174Z), outside this anchor year.

Calculation: normalize(134.470439 - 269.999502) = 224.470937 deg. Lower test: **false**; upper test: **true**; leap: **false**, hence normal. Failed-bound distance: 0.529063 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1623-12-22T00:52:02.864Z; New Moon; age 0.264895 d; illuminated 0.289142%; waxing; angle 3.776789 deg. Contains: k=-4652, [1623-11-23T02:09:21.068Z, 1623-12-22T02:13:37.117Z), month 12 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -4663 | 1623-01-02T02:20:26.174Z | 1623-01-31T02:43:50.707Z | 29 | 1623-01-16T16:18:40.769Z | 15 | CRESCENT_OVERRIDE |
| 2 | -4662 | 1623-01-31T02:43:50.707Z | 1623-03-02T03:08:44.866Z | 30 | 1623-02-15T06:41:48.572Z | 16 | FULL_MOON_LATE |
| 3 | -4661 | 1623-03-02T03:08:44.866Z | 1623-04-01T03:33:59.035Z | 30 | 1623-03-16T18:33:36.661Z | 15 | FULL_MOON_LATE |
| 4 | -4660 | 1623-04-01T03:33:59.035Z | 1623-04-30T04:02:59.544Z | 29 | 1623-04-15T04:16:09.417Z | 15 | CRESCENT_OVERRIDE |
| 5 | -4659 | 1623-04-30T04:02:59.544Z | 1623-05-30T04:34:42.889Z | 30 | 1623-05-14T12:19:23.542Z | 15 | FULL_MOON_LATE |
| 6 | -4658 | 1623-05-30T04:34:42.889Z | 1623-06-28T04:48:54.289Z | 29 | 1623-06-12T19:24:28.934Z | 14 | FULL_MOON_EARLY |
| 7 | -4657 | 1623-06-28T04:48:54.289Z | 1623-07-27T04:32:18.638Z | 29 | 1623-07-12T02:29:00.338Z | 14 | FULL_MOON_EARLY |
| 8 | -4656 | 1623-07-27T04:32:18.638Z | 1623-08-26T03:52:20.403Z | 30 | 1623-08-10T10:44:13.067Z | 15 | FULL_MOON_LATE |
| 9 | -4655 | 1623-08-26T03:52:20.403Z | 1623-09-24T03:07:50.510Z | 29 | 1623-09-08T21:21:35.800Z | 14 | FULL_MOON_EARLY |
| 10 | -4654 | 1623-09-24T03:07:50.510Z | 1623-10-24T02:29:11.378Z | 30 | 1623-10-08T11:09:03.507Z | 15 | FULL_MOON_LATE |
| 11 | -4653 | 1623-10-24T02:29:11.378Z | 1623-11-23T02:09:21.068Z | 30 | 1623-11-07T04:03:54.186Z | 15 | FULL_MOON_LATE |
| 12 | -4652 | 1623-11-23T02:09:21.068Z | 1623-12-22T02:13:37.117Z | 29 | 1623-12-06T23:03:51.265Z | 14 | FULL_MOON_EARLY |
| 13 | -4651 | 1623-12-22T02:13:37.117Z | 1624-01-21T02:35:08.660Z | 30 | 1624-01-05T18:31:25.927Z | 15 | FULL_MOON_LATE |

## 1643

Afteryule Full Moon anchors: **1643-01-05T01:45:02.577Z** (k=-4416) to **1644-01-23T21:31:43.300Z** (k=-4403, exclusive).

Governing solstice: 1642-12-21T15:38:41.786Z; New Moon; age 29.380120 d; illuminated 0.205486%; waning; angle 358.277899 deg. Contains: k=-4417, [1642-11-22T02:09:29.036Z, 1642-12-22T02:13:46.649Z), outside this anchor year.

Calculation: normalize(268.280249 - 270.002350) = 358.277899 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 8.277899 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1643-12-21T21:27:35.040Z; Waxing Gibbous; age 10.657262 d; illuminated 86.887262%; waxing; angle 137.610468 deg. Contains: k=-4404, [1643-12-11T02:09:24.907Z, 1644-01-10T02:26:14.613Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -4416 | 1642-12-22T02:13:46.649Z | 1643-01-20T02:34:35.397Z | 29 | 1643-01-05T01:45:02.577Z | 14 | FULL_MOON_EARLY |
| 2 | -4415 | 1643-01-20T02:34:35.397Z | 1643-02-19T02:59:52.148Z | 30 | 1643-02-03T20:45:22.683Z | 15 | FULL_MOON_LATE |
| 3 | -4414 | 1643-02-19T02:59:52.148Z | 1643-03-21T03:24:29.578Z | 30 | 1643-03-05T15:37:01.773Z | 15 | FULL_MOON_LATE |
| 4 | -4413 | 1643-03-21T03:24:29.578Z | 1643-04-19T03:51:30.329Z | 29 | 1643-04-04T08:42:54.285Z | 15 | CRESCENT_OVERRIDE |
| 5 | -4412 | 1643-04-19T03:51:30.329Z | 1643-05-18T04:22:54.736Z | 29 | 1643-05-03T22:55:17.766Z | 15 | CRESCENT_OVERRIDE |
| 6 | -4411 | 1643-05-18T04:22:54.736Z | 1643-06-17T04:46:57.613Z | 30 | 1643-06-02T10:04:58.755Z | 16 | FULL_MOON_LATE |
| 7 | -4410 | 1643-06-17T04:46:57.613Z | 1643-07-17T04:41:13.817Z | 30 | 1643-07-01T18:55:04.141Z | 15 | FULL_MOON_LATE |
| 8 | -4409 | 1643-07-17T04:41:13.817Z | 1643-08-15T04:08:20.148Z | 29 | 1643-07-31T02:33:56.340Z | 14 | FULL_MOON_EARLY |
| 9 | -4408 | 1643-08-15T04:08:20.148Z | 1643-09-14T03:22:45.168Z | 30 | 1643-08-29T10:09:38.078Z | 15 | FULL_MOON_LATE |
| 10 | -4407 | 1643-09-14T03:22:45.168Z | 1643-10-13T02:41:32.560Z | 29 | 1643-09-27T18:34:23.755Z | 14 | FULL_MOON_EARLY |
| 11 | -4406 | 1643-10-13T02:41:32.560Z | 1643-11-12T02:13:44.753Z | 30 | 1643-10-27T04:22:00.402Z | 15 | FULL_MOON_LATE |
| 12 | -4405 | 1643-11-12T02:13:44.753Z | 1643-12-11T02:09:24.907Z | 29 | 1643-11-25T15:55:56.490Z | 14 | FULL_MOON_EARLY |
| 13 | -4404 | 1643-12-11T02:09:24.907Z | 1644-01-10T02:26:14.613Z | 30 | 1643-12-25T05:36:30.475Z | 15 | FULL_MOON_LATE |

## 1737

Afteryule Full Moon anchors: **1737-01-16T18:16:47.236Z** (k=-3253) to **1738-02-04T18:14:34.288Z** (k=-3240, exclusive).

Governing solstice: 1736-12-21T11:28:31.851Z; Waning Gibbous; age 18.866291 d; illuminated 87.238802%; waning; angle 221.855907 deg. Contains: k=-3254, [1736-12-03T02:08:06.588Z, 1737-01-02T02:20:25.518Z), outside this anchor year.

Calculation: normalize(131.862119 - 270.006211) = 221.855907 deg. Lower test: **false**; upper test: **true**; leap: **false**, hence normal. Failed-bound distance: 3.144093 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1737-12-21T17:13:23.303Z; New Moon; age 0.078934 d; illuminated 0.157571%; waxing; angle 1.075746 deg. Contains: k=-3242, [1737-11-23T02:09:06.643Z, 1737-12-22T02:13:33.528Z), month 12 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -3253 | 1737-01-02T02:20:25.518Z | 1737-02-01T02:44:45.487Z | 30 | 1737-01-16T18:16:47.236Z | 15 | FULL_MOON_LATE |
| 2 | -3252 | 1737-02-01T02:44:45.487Z | 1737-03-02T03:08:53.781Z | 29 | 1737-02-15T06:12:19.555Z | 15 | CRESCENT_OVERRIDE |
| 3 | -3251 | 1737-03-02T03:08:53.781Z | 1737-04-01T03:34:18.937Z | 30 | 1737-03-16T16:29:01.607Z | 15 | FULL_MOON_LATE |
| 4 | -3250 | 1737-04-01T03:34:18.937Z | 1737-04-30T04:03:32.207Z | 29 | 1737-04-15T01:18:43.722Z | 14 | FULL_MOON_EARLY |
| 5 | -3249 | 1737-04-30T04:03:32.207Z | 1737-05-30T04:35:16.123Z | 30 | 1737-05-14T09:12:46.108Z | 15 | FULL_MOON_LATE |
| 6 | -3248 | 1737-05-30T04:35:16.123Z | 1737-06-28T04:49:03.902Z | 29 | 1737-06-12T17:06:51.577Z | 14 | FULL_MOON_EARLY |
| 7 | -3247 | 1737-06-28T04:49:03.902Z | 1737-07-27T04:32:01.024Z | 29 | 1737-07-12T02:10:54.820Z | 14 | FULL_MOON_EARLY |
| 8 | -3246 | 1737-07-27T04:32:01.024Z | 1737-08-26T03:51:49.384Z | 30 | 1737-08-10T13:28:18.206Z | 15 | FULL_MOON_LATE |
| 9 | -3245 | 1737-08-26T03:51:49.384Z | 1737-09-25T03:05:49.682Z | 30 | 1737-09-09T03:32:18.521Z | 15 | FULL_MOON_LATE |
| 10 | -3244 | 1737-09-25T03:05:49.682Z | 1737-10-24T02:28:45.434Z | 29 | 1737-10-08T20:09:20.672Z | 14 | FULL_MOON_EARLY |
| 11 | -3243 | 1737-10-24T02:28:45.434Z | 1737-11-23T02:09:06.643Z | 30 | 1737-11-07T14:22:21.597Z | 15 | FULL_MOON_LATE |
| 12 | -3242 | 1737-11-23T02:09:06.643Z | 1737-12-22T02:13:33.528Z | 29 | 1737-12-07T08:54:32.478Z | 15 | CRESCENT_OVERRIDE |
| 13 | -3241 | 1737-12-22T02:13:33.528Z | 1738-01-21T02:35:10.960Z | 30 | 1738-01-06T02:32:12.124Z | 16 | FULL_MOON_LATE |

## 1757

Afteryule Full Moon anchors: **1757-01-05T11:49:05.523Z** (k=-3006) to **1758-01-24T06:33:47.741Z** (k=-2993, exclusive).

Governing solstice: 1756-12-21T07:51:08.170Z; New Moon; age 29.123903 d; illuminated 0.298320%; waning; angle 355.508740 deg. Contains: k=-3007, [1756-11-22T02:09:14.430Z, 1756-12-22T02:13:43.252Z), outside this anchor year.

Calculation: normalize(265.506384 - 269.997643) = 355.508740 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 5.508740 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1757-12-21T13:41:58.333Z; Waxing Gibbous; age 10.308037 d; illuminated 85.165661%; waxing; angle 134.812350 deg. Contains: k=-2994, [1757-12-11T02:09:17.719Z, 1758-01-10T02:26:15.405Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -3006 | 1756-12-22T02:13:43.252Z | 1757-01-21T02:35:28.253Z | 30 | 1757-01-05T11:49:05.523Z | 15 | FULL_MOON_LATE |
| 2 | -3005 | 1757-01-21T02:35:28.253Z | 1757-02-19T02:59:58.605Z | 29 | 1757-02-04T07:08:24.093Z | 15 | CRESCENT_OVERRIDE |
| 3 | -3004 | 1757-02-19T02:59:58.605Z | 1757-03-21T03:24:44.877Z | 30 | 1757-03-06T00:19:49.092Z | 15 | FULL_MOON_LATE |
| 4 | -3003 | 1757-03-21T03:24:44.877Z | 1757-04-19T03:51:58.692Z | 29 | 1757-04-04T14:16:33.398Z | 15 | CRESCENT_OVERRIDE |
| 5 | -3002 | 1757-04-19T03:51:58.692Z | 1757-05-19T04:24:34.608Z | 30 | 1757-05-04T01:00:29.428Z | 15 | FULL_MOON_LATE |
| 6 | -3001 | 1757-05-19T04:24:34.608Z | 1757-06-17T04:47:18.551Z | 29 | 1757-06-02T09:23:13.321Z | 15 | CRESCENT_OVERRIDE |
| 7 | -3000 | 1757-06-17T04:47:18.551Z | 1757-07-17T04:41:04.461Z | 30 | 1757-07-01T16:33:09.593Z | 15 | FULL_MOON_LATE |
| 8 | -2999 | 1757-07-17T04:41:04.461Z | 1757-08-15T04:07:52.476Z | 29 | 1757-07-30T23:34:09.447Z | 14 | FULL_MOON_EARLY |
| 9 | -2998 | 1757-08-15T04:07:52.476Z | 1757-09-14T03:22:12.367Z | 30 | 1757-08-29T07:18:57.616Z | 15 | FULL_MOON_LATE |
| 10 | -2997 | 1757-09-14T03:22:12.367Z | 1757-10-13T02:41:03.540Z | 29 | 1757-09-27T16:32:29.105Z | 14 | FULL_MOON_EARLY |
| 11 | -2996 | 1757-10-13T02:41:03.540Z | 1757-11-12T02:13:25.804Z | 30 | 1757-10-27T03:57:35.331Z | 15 | FULL_MOON_LATE |
| 12 | -2995 | 1757-11-12T02:13:25.804Z | 1757-12-11T02:09:17.719Z | 29 | 1757-11-25T18:11:19.115Z | 14 | FULL_MOON_EARLY |
| 13 | -2994 | 1757-12-11T02:09:17.719Z | 1758-01-10T02:26:15.405Z | 30 | 1757-12-25T11:21:06.760Z | 15 | FULL_MOON_LATE |

## 1776

Afteryule Full Moon anchors: **1776-01-05T19:31:36.986Z** (k=-2771) to **1777-01-23T16:31:33.386Z** (k=-2758, exclusive).

Governing solstice: 1775-12-21T22:39:21.436Z; New Moon; age 28.851919 d; illuminated 0.767911%; waning; angle 350.903359 deg. Contains: k=-2772, [1775-11-23T02:09:06.892Z, 1775-12-23T02:13:53.143Z), outside this anchor year.

Calculation: normalize(260.904816 - 270.001457) = 350.903359 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 0.903359 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1776-12-21T04:31:01.612Z; Waxing Gibbous; age 10.158316 d; illuminated 81.956739%; waxing; angle 129.805352 deg. Contains: k=-2759, [1776-12-11T02:09:21.852Z, 1777-01-09T02:25:44.326Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -2771 | 1775-12-23T02:13:53.143Z | 1776-01-21T02:34:54.928Z | 29 | 1776-01-05T19:31:36.986Z | 14 | FULL_MOON_EARLY |
| 2 | -2770 | 1776-01-21T02:34:54.928Z | 1776-02-20T03:00:16.208Z | 30 | 1776-02-04T14:29:13.758Z | 15 | FULL_MOON_LATE |
| 3 | -2769 | 1776-02-20T03:00:16.208Z | 1776-03-20T03:24:13.231Z | 29 | 1776-03-05T09:34:22.361Z | 15 | CRESCENT_OVERRIDE |
| 4 | -2768 | 1776-03-20T03:24:13.231Z | 1776-04-19T03:52:24.196Z | 30 | 1776-04-04T02:57:03.817Z | 15 | FULL_MOON_LATE |
| 5 | -2767 | 1776-04-19T03:52:24.196Z | 1776-05-18T04:23:58.182Z | 29 | 1776-05-03T17:37:46.733Z | 15 | CRESCENT_OVERRIDE |
| 6 | -2766 | 1776-05-18T04:23:58.182Z | 1776-06-17T04:47:29.322Z | 30 | 1776-06-02T05:37:14.157Z | 16 | FULL_MOON_LATE |
| 7 | -2765 | 1776-06-17T04:47:29.322Z | 1776-07-16T04:41:33.243Z | 29 | 1776-07-01T15:30:42.024Z | 15 | CRESCENT_OVERRIDE |
| 8 | -2764 | 1776-07-16T04:41:33.243Z | 1776-08-15T04:07:19.364Z | 30 | 1776-07-31T00:03:12.600Z | 15 | FULL_MOON_LATE |
| 9 | -2763 | 1776-08-15T04:07:19.364Z | 1776-09-14T03:21:36.140Z | 30 | 1776-08-29T07:59:49.545Z | 15 | FULL_MOON_LATE |
| 10 | -2762 | 1776-09-14T03:21:36.140Z | 1776-10-13T02:40:34.104Z | 29 | 1776-09-27T16:05:43.946Z | 14 | FULL_MOON_EARLY |
| 11 | -2761 | 1776-10-13T02:40:34.104Z | 1776-11-11T02:13:45.133Z | 29 | 1776-10-27T01:08:59.554Z | 14 | FULL_MOON_EARLY |
| 12 | -2760 | 1776-11-11T02:13:45.133Z | 1776-12-11T02:09:21.852Z | 30 | 1776-11-25T11:57:41.944Z | 15 | FULL_MOON_LATE |
| 13 | -2759 | 1776-12-11T02:09:21.852Z | 1777-01-09T02:25:44.326Z | 29 | 1776-12-25T01:05:32.839Z | 14 | FULL_MOON_EARLY |

## 1795

Afteryule Full Moon anchors: **1795-01-05T09:39:59.007Z** (k=-2536) to **1796-01-24T10:22:24.026Z** (k=-2523, exclusive).

Governing solstice: 1794-12-21T13:24:07.449Z; New Moon; age 28.886771 d; illuminated 0.823144%; waning; angle 350.359898 deg. Contains: k=-2537, [1794-11-23T02:08:59.587Z, 1794-12-22T02:13:31.874Z), outside this anchor year.

Calculation: normalize(260.362820 - 270.002922) = 350.359898 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 0.359898 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1795-12-21T19:17:57.909Z; Waxing Gibbous; age 10.337517 d; illuminated 76.839994%; waxing; angle 122.492188 deg. Contains: k=-2524, [1795-12-12T02:09:26.188Z, 1796-01-10T02:26:00.063Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -2536 | 1794-12-22T02:13:31.874Z | 1795-01-21T02:35:12.191Z | 30 | 1795-01-05T09:39:59.007Z | 15 | FULL_MOON_LATE |
| 2 | -2535 | 1795-01-21T02:35:12.191Z | 1795-02-19T02:59:44.211Z | 29 | 1795-02-04T00:46:56.705Z | 14 | FULL_MOON_EARLY |
| 3 | -2534 | 1795-02-19T02:59:44.211Z | 1795-03-21T03:24:32.830Z | 30 | 1795-03-05T17:18:09.129Z | 15 | FULL_MOON_LATE |
| 4 | -2533 | 1795-03-21T03:24:32.830Z | 1795-04-20T03:52:49.777Z | 30 | 1795-04-04T10:14:06.205Z | 15 | FULL_MOON_LATE |
| 5 | -2532 | 1795-04-20T03:52:49.777Z | 1795-05-19T04:24:25.458Z | 29 | 1795-05-04T02:40:22.606Z | 14 | FULL_MOON_EARLY |
| 6 | -2531 | 1795-05-19T04:24:25.458Z | 1795-06-18T04:47:39.725Z | 30 | 1795-06-02T17:59:40.115Z | 15 | FULL_MOON_LATE |
| 7 | -2530 | 1795-06-18T04:47:39.725Z | 1795-07-17T04:41:16.683Z | 29 | 1795-07-02T07:49:21.849Z | 15 | CRESCENT_OVERRIDE |
| 8 | -2529 | 1795-07-17T04:41:16.683Z | 1795-08-15T04:08:11.745Z | 29 | 1795-07-31T19:59:44.030Z | 15 | CRESCENT_OVERRIDE |
| 9 | -2528 | 1795-08-15T04:08:11.745Z | 1795-09-14T03:22:32.285Z | 30 | 1795-08-30T06:38:36.121Z | 16 | FULL_MOON_LATE |
| 10 | -2527 | 1795-09-14T03:22:32.285Z | 1795-10-14T02:40:04.806Z | 30 | 1795-09-28T16:15:26.925Z | 15 | FULL_MOON_LATE |
| 11 | -2526 | 1795-10-14T02:40:04.806Z | 1795-11-12T02:13:30.672Z | 29 | 1795-10-28T01:36:36.774Z | 14 | FULL_MOON_EARLY |
| 12 | -2525 | 1795-11-12T02:13:30.672Z | 1795-12-12T02:09:26.188Z | 30 | 1795-11-26T11:29:23.953Z | 15 | FULL_MOON_LATE |
| 13 | -2524 | 1795-12-12T02:09:26.188Z | 1796-01-10T02:26:00.063Z | 29 | 1795-12-25T22:23:15.510Z | 14 | FULL_MOON_EARLY |

## 1852

Afteryule Full Moon anchors: **1852-01-07T06:09:29.288Z** (k=-1831) to **1853-01-25T05:42:39.825Z** (k=-1818, exclusive).

Governing solstice: 1851-12-22T09:28:30.641Z; New Moon; age 29.306762 d; illuminated 0.101953%; waning; angle 356.843228 deg. Contains: k=-1832, [1851-11-24T02:08:52.549Z, 1851-12-23T02:13:30.221Z), outside this anchor year.

Calculation: normalize(266.844179 - 270.000951) = 356.843228 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 6.843228 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1852-12-21T15:12:23.450Z; Waxing Gibbous; age 10.486465 d; illuminated 79.242221%; waxing; angle 125.776386 deg. Contains: k=-1819, [1852-12-12T02:09:22.872Z, 1853-01-10T02:26:00.508Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -1831 | 1851-12-23T02:13:30.221Z | 1852-01-22T02:35:13.374Z | 30 | 1852-01-07T06:09:29.288Z | 16 | FULL_MOON_LATE |
| 2 | -1830 | 1852-01-22T02:35:13.374Z | 1852-02-21T03:00:37.015Z | 30 | 1852-02-05T18:53:18.682Z | 15 | FULL_MOON_LATE |
| 3 | -1829 | 1852-02-21T03:00:37.015Z | 1852-03-22T03:25:32.014Z | 30 | 1852-03-06T05:30:22.526Z | 15 | FULL_MOON_LATE |
| 4 | -1828 | 1852-03-22T03:25:32.014Z | 1852-04-20T03:53:04.067Z | 29 | 1852-04-04T14:24:00.196Z | 14 | FULL_MOON_EARLY |
| 5 | -1827 | 1852-04-20T03:53:04.067Z | 1852-05-19T04:24:43.476Z | 29 | 1852-05-03T22:22:59.576Z | 14 | FULL_MOON_EARLY |
| 6 | -1826 | 1852-05-19T04:24:43.476Z | 1852-06-18T04:47:49.808Z | 30 | 1852-06-02T06:26:03.665Z | 15 | FULL_MOON_LATE |
| 7 | -1825 | 1852-06-18T04:47:49.808Z | 1852-07-17T04:41:12.104Z | 29 | 1852-07-01T15:27:55.582Z | 14 | FULL_MOON_EARLY |
| 8 | -1824 | 1852-07-17T04:41:12.104Z | 1852-08-15T04:07:57.977Z | 29 | 1852-07-31T02:11:46.159Z | 14 | FULL_MOON_EARLY |
| 9 | -1823 | 1852-08-15T04:07:57.977Z | 1852-09-14T03:22:15.925Z | 30 | 1852-08-29T15:06:40.708Z | 15 | FULL_MOON_LATE |
| 10 | -1822 | 1852-09-14T03:22:15.925Z | 1852-10-14T02:39:50.464Z | 30 | 1852-09-28T06:25:23.052Z | 15 | FULL_MOON_LATE |
| 11 | -1821 | 1852-10-14T02:39:50.464Z | 1852-11-12T02:13:21.273Z | 29 | 1852-10-27T23:54:58.281Z | 14 | FULL_MOON_EARLY |
| 12 | -1820 | 1852-11-12T02:13:21.273Z | 1852-12-12T02:09:22.872Z | 30 | 1852-11-26T18:41:20.679Z | 15 | FULL_MOON_LATE |
| 13 | -1819 | 1852-12-12T02:09:22.872Z | 1853-01-10T02:26:00.508Z | 29 | 1852-12-26T13:10:03.322Z | 15 | CRESCENT_OVERRIDE |

## 1871

Afteryule Full Moon anchors: **1871-01-06T21:23:49.271Z** (k=-1596) to **1872-01-25T17:14:36.375Z** (k=-1583, exclusive).

Governing solstice: 1870-12-22T00:13:11.115Z; New Moon; age 28.952954 d; illuminated 0.392140%; waning; angle 353.004885 deg. Contains: k=-1597, [1870-11-24T02:08:45.565Z, 1870-12-23T02:13:40.039Z), outside this anchor year.

Calculation: normalize(263.007686 - 270.002801) = 353.004885 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 3.004885 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1871-12-22T05:59:06.048Z; Waxing Gibbous; age 10.081513 d; illuminated 81.720913%; waxing; angle 129.348373 deg. Contains: k=-1584, [1871-12-12T02:09:10.827Z, 1872-01-11T02:26:16.343Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -1596 | 1870-12-23T02:13:40.039Z | 1871-01-22T02:35:30.670Z | 30 | 1871-01-06T21:23:49.271Z | 15 | FULL_MOON_LATE |
| 2 | -1595 | 1871-01-22T02:35:30.670Z | 1871-02-20T03:00:04.925Z | 29 | 1871-02-05T14:02:08.046Z | 15 | CRESCENT_OVERRIDE |
| 3 | -1594 | 1871-02-20T03:00:04.925Z | 1871-03-22T03:25:00.016Z | 30 | 1871-03-07T03:39:11.256Z | 16 | FULL_MOON_LATE |
| 4 | -1593 | 1871-03-22T03:25:00.016Z | 1871-04-21T03:53:29.780Z | 30 | 1871-04-05T14:22:50.439Z | 15 | FULL_MOON_LATE |
| 5 | -1592 | 1871-04-21T03:53:29.780Z | 1871-05-20T04:25:10.637Z | 29 | 1871-05-04T23:00:02.883Z | 14 | FULL_MOON_EARLY |
| 6 | -1591 | 1871-05-20T04:25:10.637Z | 1871-06-19T04:47:59.642Z | 30 | 1871-06-03T06:27:05.506Z | 15 | FULL_MOON_LATE |
| 7 | -1590 | 1871-06-19T04:47:59.642Z | 1871-07-18T04:40:55.023Z | 29 | 1871-07-02T13:36:08.345Z | 14 | FULL_MOON_EARLY |
| 8 | -1589 | 1871-07-18T04:40:55.023Z | 1871-08-16T04:07:24.823Z | 29 | 1871-07-31T21:16:34.508Z | 14 | FULL_MOON_EARLY |
| 9 | -1588 | 1871-08-16T04:07:24.823Z | 1871-09-15T03:21:39.650Z | 30 | 1871-08-30T06:20:42.854Z | 15 | FULL_MOON_LATE |
| 10 | -1587 | 1871-09-15T03:21:39.650Z | 1871-10-14T02:40:34.683Z | 29 | 1871-09-28T17:44:31.674Z | 14 | FULL_MOON_EARLY |
| 11 | -1586 | 1871-10-14T02:40:34.683Z | 1871-11-13T02:13:07.126Z | 30 | 1871-10-28T08:14:11.698Z | 15 | FULL_MOON_LATE |
| 12 | -1585 | 1871-11-13T02:13:07.126Z | 1871-12-12T02:09:10.827Z | 29 | 1871-11-27T01:53:38.569Z | 14 | FULL_MOON_EARLY |
| 13 | -1584 | 1871-12-12T02:09:10.827Z | 1872-01-11T02:26:16.343Z | 30 | 1871-12-26T21:34:59.022Z | 15 | FULL_MOON_LATE |

## 1966

Afteryule Full Moon anchors: **1966-01-07T05:16:01.335Z** (k=-421) to **1967-01-26T06:40:23.799Z** (k=-408, exclusive).

Governing solstice: 1965-12-22T01:40:39.439Z; New Moon; age 28.896355 d; illuminated 0.659284%; waning; angle 350.824957 deg. Contains: k=-422, [1965-11-24T02:08:38.845Z, 1965-12-24T02:13:59.019Z), outside this anchor year.

Calculation: normalize(260.827619 - 270.002662) = 350.824957 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 0.824957 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 1966-12-22T07:28:08.444Z; Waxing Gibbous; age 10.176992 d; illuminated 72.140236%; waxing; angle 116.155441 deg. Contains: k=-409, [1966-12-13T02:09:16.694Z, 1967-01-12T02:26:49.087Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | -421 | 1965-12-24T02:13:59.019Z | 1966-01-23T02:36:06.833Z | 30 | 1966-01-07T05:16:01.335Z | 15 | FULL_MOON_LATE |
| 2 | -420 | 1966-01-23T02:36:06.833Z | 1966-02-21T03:00:43.491Z | 29 | 1966-02-05T15:57:47.954Z | 14 | FULL_MOON_EARLY |
| 3 | -419 | 1966-02-21T03:00:43.491Z | 1966-03-22T03:24:55.318Z | 29 | 1966-03-07T01:45:08.031Z | 14 | FULL_MOON_EARLY |
| 4 | -418 | 1966-03-22T03:24:55.318Z | 1966-04-21T03:53:32.698Z | 30 | 1966-04-05T11:12:59.463Z | 15 | FULL_MOON_LATE |
| 5 | -417 | 1966-04-21T03:53:32.698Z | 1966-05-20T04:25:19.498Z | 29 | 1966-05-04T21:00:20.420Z | 14 | FULL_MOON_EARLY |
| 6 | -416 | 1966-05-20T04:25:19.498Z | 1966-06-19T04:48:09.717Z | 30 | 1966-06-03T07:40:05.353Z | 15 | FULL_MOON_LATE |
| 7 | -415 | 1966-06-19T04:48:09.717Z | 1966-07-18T04:41:02.665Z | 29 | 1966-07-02T19:36:15.738Z | 14 | FULL_MOON_EARLY |
| 8 | -414 | 1966-07-18T04:41:02.665Z | 1966-08-17T04:06:04.128Z | 30 | 1966-08-01T09:05:13.838Z | 15 | FULL_MOON_LATE |
| 9 | -413 | 1966-08-17T04:06:04.128Z | 1966-09-15T03:21:43.230Z | 29 | 1966-08-31T00:13:32.398Z | 14 | FULL_MOON_EARLY |
| 10 | -412 | 1966-09-15T03:21:43.230Z | 1966-10-15T02:39:21.994Z | 30 | 1966-09-29T16:47:14.212Z | 15 | FULL_MOON_LATE |
| 11 | -411 | 1966-10-15T02:39:21.994Z | 1966-11-13T02:13:02.867Z | 29 | 1966-10-29T10:00:01.612Z | 15 | CRESCENT_OVERRIDE |
| 12 | -410 | 1966-11-13T02:13:02.867Z | 1966-12-13T02:09:16.694Z | 30 | 1966-11-28T02:40:18.760Z | 16 | FULL_MOON_LATE |
| 13 | -409 | 1966-12-13T02:09:16.694Z | 1967-01-12T02:26:49.087Z | 30 | 1966-12-27T17:43:04.971Z | 15 | FULL_MOON_LATE |

## 2109

Afteryule Full Moon anchors: **2109-01-17T00:23:57.567Z** (k=1348) to **2110-02-04T23:13:21.387Z** (k=1361, exclusive).

Governing solstice: 2108-12-21T18:34:15.413Z; Waning Gibbous; age 18.883460 d; illuminated 87.472729%; waning; angle 221.426787 deg. Contains: k=1347, [2108-12-03T02:07:33.163Z, 2109-01-02T02:19:28.564Z), outside this anchor year.

Calculation: normalize(131.426020 - 269.999234) = 221.426787 deg. Lower test: **false**; upper test: **true**; leap: **false**, hence normal. Failed-bound distance: 3.573213 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 2109-12-22T00:26:54.340Z; New Moon; age 0.073957 d; illuminated 0.169861%; waxing; angle 1.000485 deg. Contains: k=1359, [2109-11-23T02:08:43.408Z, 2109-12-23T02:13:13.838Z), month 12 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | 1348 | 2109-01-02T02:19:28.564Z | 2109-02-01T02:43:47.889Z | 30 | 2109-01-17T00:23:57.567Z | 15 | FULL_MOON_LATE |
| 2 | 1349 | 2109-02-01T02:43:47.889Z | 2109-03-03T03:09:04.398Z | 30 | 2109-02-15T13:20:45.692Z | 15 | FULL_MOON_LATE |
| 3 | 1350 | 2109-03-03T03:09:04.398Z | 2109-04-01T03:34:07.198Z | 29 | 2109-03-17T00:21:37.302Z | 14 | FULL_MOON_EARLY |
| 4 | 1351 | 2109-04-01T03:34:07.198Z | 2109-05-01T04:04:54.132Z | 30 | 2109-04-15T09:34:58.973Z | 15 | FULL_MOON_LATE |
| 5 | 1352 | 2109-05-01T04:04:54.132Z | 2109-05-30T04:35:50.059Z | 29 | 2109-05-14T17:28:29.097Z | 14 | FULL_MOON_EARLY |
| 6 | 1353 | 2109-05-30T04:35:50.059Z | 2109-06-28T04:49:38.977Z | 29 | 2109-06-13T00:54:27.713Z | 14 | FULL_MOON_EARLY |
| 7 | 1354 | 2109-06-28T04:49:38.977Z | 2109-07-28T04:31:26.050Z | 30 | 2109-07-12T09:02:38.030Z | 15 | FULL_MOON_LATE |
| 8 | 1355 | 2109-07-28T04:31:26.050Z | 2109-08-26T03:52:13.736Z | 29 | 2109-08-10T19:02:31.420Z | 14 | FULL_MOON_EARLY |
| 9 | 1356 | 2109-08-26T03:52:13.736Z | 2109-09-25T03:06:06.506Z | 30 | 2109-09-09T07:42:14.767Z | 15 | FULL_MOON_LATE |
| 10 | 1357 | 2109-09-25T03:06:06.506Z | 2109-10-24T02:28:47.681Z | 29 | 2109-10-08T23:10:24.865Z | 14 | FULL_MOON_EARLY |
| 11 | 1358 | 2109-10-24T02:28:47.681Z | 2109-11-23T02:08:43.408Z | 30 | 2109-11-07T16:51:14.450Z | 15 | FULL_MOON_LATE |
| 12 | 1359 | 2109-11-23T02:08:43.408Z | 2109-12-23T02:13:13.838Z | 30 | 2109-12-07T11:37:44.330Z | 15 | FULL_MOON_LATE |
| 13 | 1360 | 2109-12-23T02:13:13.838Z | 2110-01-21T02:34:10.644Z | 29 | 2110-01-06T06:10:52.826Z | 15 | CRESCENT_OVERRIDE |

## 2129

Afteryule Full Moon anchors: **2129-01-05T13:58:40.395Z** (k=1595) to **2130-01-24T08:59:37.767Z** (k=1608, exclusive).

Governing solstice: 2128-12-21T15:12:05.356Z; New Moon; age 29.118174 d; illuminated 0.330599%; waning; angle 355.259861 deg. Contains: k=1594, [2128-11-22T02:08:52.091Z, 2128-12-22T02:12:53.075Z), outside this anchor year.

Calculation: normalize(265.262152 - 270.002291) = 355.259861 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 5.259861 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 2129-12-21T21:00:20.507Z; Waxing Gibbous; age 10.335858 d; illuminated 85.335111%; waxing; angle 135.093391 deg. Contains: k=1607, [2129-12-11T02:08:37.030Z, 2130-01-10T02:25:15.927Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | 1595 | 2128-12-22T02:12:53.075Z | 2129-01-21T02:34:28.050Z | 30 | 2129-01-05T13:58:40.395Z | 15 | FULL_MOON_LATE |
| 2 | 1596 | 2129-01-21T02:34:28.050Z | 2129-02-19T02:59:11.013Z | 29 | 2129-02-04T09:43:41.249Z | 15 | CRESCENT_OVERRIDE |
| 3 | 1597 | 2129-02-19T02:59:11.013Z | 2129-03-21T03:24:22.561Z | 30 | 2129-03-06T04:08:15.736Z | 16 | FULL_MOON_LATE |
| 4 | 1598 | 2129-03-21T03:24:22.561Z | 2129-04-19T03:52:04.076Z | 29 | 2129-04-04T19:38:42.384Z | 15 | CRESCENT_OVERRIDE |
| 5 | 1599 | 2129-04-19T03:52:04.076Z | 2129-05-19T04:25:03.559Z | 30 | 2129-05-04T07:49:20.656Z | 16 | FULL_MOON_LATE |
| 6 | 1600 | 2129-05-19T04:25:03.559Z | 2129-06-18T04:48:15.954Z | 30 | 2129-06-02T17:15:57.691Z | 15 | FULL_MOON_LATE |
| 7 | 1601 | 2129-06-18T04:48:15.954Z | 2129-07-17T04:41:35.783Z | 29 | 2129-07-02T01:01:50.132Z | 14 | FULL_MOON_EARLY |
| 8 | 1602 | 2129-07-17T04:41:35.783Z | 2129-08-16T04:06:52.865Z | 30 | 2129-07-31T08:10:44.254Z | 15 | FULL_MOON_LATE |
| 9 | 1603 | 2129-08-16T04:06:52.865Z | 2129-09-14T03:22:32.717Z | 29 | 2129-08-29T15:36:30.963Z | 14 | FULL_MOON_EARLY |
| 10 | 1604 | 2129-09-14T03:22:32.717Z | 2129-10-13T02:41:12.614Z | 29 | 2129-09-28T00:04:47.961Z | 14 | FULL_MOON_EARLY |
| 11 | 1605 | 2129-10-13T02:41:12.614Z | 2129-11-12T02:13:13.181Z | 30 | 2129-10-27T10:19:50.507Z | 15 | FULL_MOON_LATE |
| 12 | 1606 | 2129-11-12T02:13:13.181Z | 2129-12-11T02:08:37.030Z | 29 | 2129-11-25T23:05:19.312Z | 14 | FULL_MOON_EARLY |
| 13 | 1607 | 2129-12-11T02:08:37.030Z | 2130-01-10T02:25:15.927Z | 30 | 2129-12-25T14:46:46.786Z | 15 | FULL_MOON_LATE |

## 2148

Afteryule Full Moon anchors: **2148-01-05T23:03:50.785Z** (k=1830) to **2149-01-23T21:13:56.383Z** (k=1843, exclusive).

Governing solstice: 2147-12-22T05:45:03.912Z; New Moon; age 28.918565 d; illuminated 0.701820%; waning; angle 351.493434 deg. Contains: k=1829, [2147-11-23T02:08:44.472Z, 2147-12-23T02:13:02.930Z), outside this anchor year.

Calculation: normalize(261.489602 - 269.996168) = 351.493434 deg. Lower test: **true**; upper test: **false**; leap: **false**, hence normal. Failed-bound distance: 1.493434 deg. Tests use full precision (JSON), without rounding.

December solstice inside the year: 2148-12-21T11:29:41.547Z; Waxing Gibbous; age 10.275383 d; illuminated 81.211789%; waxing; angle 128.701035 deg. Contains: k=1842, [2148-12-11T02:08:41.086Z, 2149-01-10T02:25:31.860Z), month 13 of this year. This solstice does not decide this year's leap status.

| Month | k | Night 1 | End (exclusive) | Nights | Identifying Full Moon | FM night | Decision |
| ---: | ---: | --- | --- | ---: | --- | ---: | --- |
| 1 | 1830 | 2147-12-23T02:13:02.930Z | 2148-01-21T02:33:54.758Z | 29 | 2148-01-05T23:03:50.785Z | 14 | FULL_MOON_EARLY |
| 2 | 1831 | 2148-01-21T02:33:54.758Z | 2148-02-20T02:59:28.801Z | 30 | 2148-02-04T17:01:56.264Z | 15 | FULL_MOON_LATE |
| 3 | 1832 | 2148-02-20T02:59:28.801Z | 2148-03-21T03:24:42.428Z | 30 | 2148-03-05T11:56:50.728Z | 15 | FULL_MOON_LATE |
| 4 | 1833 | 2148-03-21T03:24:42.428Z | 2148-04-19T03:52:29.729Z | 29 | 2148-04-04T06:00:17.431Z | 15 | CRESCENT_OVERRIDE |
| 5 | 1834 | 2148-04-19T03:52:29.729Z | 2148-05-19T04:25:30.800Z | 30 | 2148-05-03T21:54:08.008Z | 15 | FULL_MOON_LATE |
| 6 | 1835 | 2148-05-19T04:25:30.800Z | 2148-06-17T04:48:05.510Z | 29 | 2148-06-02T11:15:27.232Z | 15 | CRESCENT_OVERRIDE |
| 7 | 1836 | 2148-06-17T04:48:05.510Z | 2148-07-17T04:41:18.737Z | 30 | 2148-07-01T22:21:57.804Z | 15 | FULL_MOON_LATE |
| 8 | 1837 | 2148-07-17T04:41:18.737Z | 2148-08-15T04:07:45.717Z | 29 | 2148-07-31T07:48:25.311Z | 15 | CRESCENT_OVERRIDE |
| 9 | 1838 | 2148-08-15T04:07:45.717Z | 2148-09-14T03:21:56.557Z | 30 | 2148-08-29T16:14:49.572Z | 15 | FULL_MOON_LATE |
| 10 | 1839 | 2148-09-14T03:21:56.557Z | 2148-10-13T02:40:43.203Z | 29 | 2148-09-28T00:24:35.118Z | 14 | FULL_MOON_EARLY |
| 11 | 1840 | 2148-10-13T02:40:43.203Z | 2148-11-12T02:12:59.054Z | 30 | 2148-10-27T09:05:25.681Z | 15 | FULL_MOON_LATE |
| 12 | 1841 | 2148-11-12T02:12:59.054Z | 2148-12-11T02:08:41.086Z | 29 | 2148-11-25T19:06:18.674Z | 14 | FULL_MOON_EARLY |
| 13 | 1842 | 2148-12-11T02:08:41.086Z | 2149-01-10T02:25:31.860Z | 30 | 2148-12-25T07:05:32.433Z | 15 | FULL_MOON_LATE |

## Nearby agreeing years

Both immediate neighboring years of every conflict agree: the anchor span equals the predicate-selected 12 or 13 months, and the production month-mapping API succeeds. This is the comparison criterion; agreement does not constitute independent validation of either rule. Full month lists, both solstice states, and anchor instants for these 24 controls are included in the JSON.

| Conflict | Control | Afteryule Full Moon anchors (UTC) | Start/end k | Count | Governing angle (deg) | Phase; age d; illuminated %; state | Predicate |
| ---: | ---: | --- | --- | ---: | ---: | --- | --- |
| 1623 | 1622 | 1622-01-27T06:50:25.088Z / 1623-01-16T16:18:40.769Z | -4675 / -4663 | 12 | 96.984017 | First Quarter; 8.413354; 56.199779; waxing | normal (12) |
| 1623 | 1624 | 1624-02-04T12:52:22.468Z / 1625-01-23T12:51:22.556Z | -4650 / -4638 | 12 | 3.776789 | New Moon; 0.264895; 0.289142; waxing | normal (12) |
| 1643 | 1642 | 1642-01-16T02:34:18.353Z / 1643-01-05T01:45:02.577Z | -4428 / -4416 | 12 | 224.747644 | Waning Gibbous; 18.708944; 85.447961; waning | normal (12) |
| 1643 | 1644 | 1644-01-23T21:31:43.300Z / 1645-01-12T05:00:15.176Z | -4403 / -4391 | 12 | 137.610468 | Waxing Gibbous; 10.657262; 86.887262; waxing | normal (12) |
| 1737 | 1736 | 1736-01-28T04:10:48.958Z / 1737-01-16T18:16:47.236Z | -3265 / -3253 | 12 | 87.341696 | First Quarter; 7.927247; 47.817443; waxing | normal (12) |
| 1737 | 1738 | 1738-02-04T18:14:34.288Z / 1739-01-24T23:06:05.815Z | -3240 / -3228 | 12 | 1.075746 | New Moon; 0.078934; 0.157571; waxing | normal (12) |
| 1757 | 1756 | 1756-01-17T10:49:33.824Z / 1757-01-05T11:49:05.523Z | -3018 / -3006 | 12 | 218.296756 | Waning Gibbous; 18.539054; 89.240826; waning | normal (12) |
| 1757 | 1758 | 1758-01-24T06:33:47.741Z / 1759-01-13T08:13:59.145Z | -2993 / -2981 | 12 | 134.812350 | Waxing Gibbous; 10.308037; 85.165661; waxing | normal (12) |
| 1776 | 1775 | 1775-01-16T19:49:34.086Z / 1776-01-05T19:31:36.986Z | -2783 / -2771 | 12 | 219.992899 | Waning Gibbous; 18.134516; 88.334444; waning | normal (12) |
| 1776 | 1777 | 1777-01-23T16:31:33.386Z / 1778-01-13T01:42:33.914Z | -2758 / -2746 | 12 | 129.805352 | Waxing Gibbous; 10.158316; 81.956739; waxing | normal (12) |
| 1795 | 1794 | 1794-01-16T03:42:53.015Z / 1795-01-05T09:39:59.007Z | -2548 / -2536 | 12 | 224.355285 | Waning Gibbous; 17.867202; 85.809060; waning | normal (12) |
| 1795 | 1796 | 1796-01-24T10:22:24.026Z / 1797-01-13T01:09:10.747Z | -2523 / -2511 | 12 | 122.492188 | Waxing Gibbous; 10.337517; 76.839994; waxing | normal (12) |
| 1852 | 1851 | 1851-01-17T16:42:47.851Z / 1852-01-07T06:09:29.288Z | -1843 / -1831 | 12 | 220.286295 | Waning Gibbous; 18.431179; 88.191703; waning | normal (12) |
| 1852 | 1853 | 1853-01-25T05:42:39.825Z / 1854-01-14T09:11:20.311Z | -1818 / -1806 | 12 | 125.776386 | Waxing Gibbous; 10.486465; 79.242221; waxing | normal (12) |
| 1871 | 1870 | 1870-01-17T14:45:18.389Z / 1871-01-06T21:23:49.271Z | -1608 / -1596 | 12 | 214.085454 | Waning Gibbous; 18.321146; 91.448777; waning | normal (12) |
| 1871 | 1872 | 1872-01-25T17:14:36.375Z / 1873-01-13T16:23:13.424Z | -1583 / -1571 | 12 | 129.348373 | Waxing Gibbous; 10.081513; 81.720913; waxing | normal (12) |
| 1966 | 1965 | 1965-01-17T13:37:12.036Z / 1966-01-07T05:16:01.335Z | -433 / -421 | 12 | 218.272232 | Waning Gibbous; 17.771935; 89.216417; waning | normal (12) |
| 1966 | 1967 | 1967-01-26T06:40:23.799Z / 1968-01-15T16:11:11.190Z | -408 / -396 | 12 | 116.155441 | Waxing Gibbous; 10.176992; 72.140236; waxing | normal (12) |
| 2109 | 2108 | 2108-01-28T11:49:28.298Z / 2109-01-17T00:23:57.567Z | 1336 / 1348 | 12 | 89.991937 | First Quarter; 8.051117; 50.129732; waxing | normal (12) |
| 2109 | 2110 | 2110-02-04T23:13:21.387Z / 2111-01-25T01:45:20.298Z | 1361 / 1373 | 12 | 1.000485 | New Moon; 0.073957; 0.169861; waxing | normal (12) |
| 2129 | 2128 | 2128-01-17T14:21:18.828Z / 2129-01-05T13:58:40.395Z | 1583 / 1595 | 12 | 219.512598 | Waning Gibbous; 18.513349; 88.568708; waning | normal (12) |
| 2129 | 2130 | 2130-01-24T08:59:37.767Z / 2131-01-13T12:47:22.219Z | 1608 / 1620 | 12 | 135.093391 | Waxing Gibbous; 10.335858; 85.335111; waxing | normal (12) |
| 2148 | 2147 | 2147-01-16T22:00:22.924Z / 2148-01-05T23:03:50.785Z | 1818 / 1830 | 12 | 222.314920 | Waning Gibbous; 18.123829; 87.001477; waning | normal (12) |
| 2148 | 2149 | 2149-01-23T21:13:56.383Z / 2150-01-13T08:34:49.534Z | 1843 / 1855 | 12 | 128.701035 | Waxing Gibbous; 10.275383; 81.211789; waxing | normal (12) |

Reproduce: `node scripts/audit-year-intercalation.mjs`. Assertions check all 12 conflicts through public APIs, all 24 neighboring controls, exact identifying Full Moon timestamps against the accepted CSV, contiguous month intervals, and predicate reproduction. No production source is changed.
