# Standalone Ereryule16+ leap experiment:2003-2035

Experimental policy only; production and the accepted lunar sequence are unchanged. Following yearY uses December solsticeY-1. The sole named calibration is k419=Blotemonth,k420=Ereryule. Therefore the2034 Afteryule cycle starts k421. The policy uses only named month===Ereryule and numbered night>=16. Prior expectations and comparison algorithms do not prune branches.

## Solver and completeness

Backward propagation explicitly tries both normal12 and leap13 lengths. For each predecessor cycle it assigns all month names and tests the already assigned following year against that preceding solstice. A memoized DAG retains all consistent branches. Forward propagation likewise tests both types. Complete guard-inclusive solutions:24; distinct requested2003-2035 sequences:18. The2002 guard cycle names the solstice preceding2003; its own leap rule is outside scope. Duplicate guard histories are not arbitrarily selected. The JSON DAG is the exhaustive representation even if more than10000 materialized paths would be needed.

Year ownership means consecutive Afteryule-through-Ereryule named cycles indexed by following Gregorian year, seeded from2034; no production year opening is consulted. A solstice is located in the actual adjacent assigned cycles; it is not automatically forced into the preceding year. Missing containment rejects a candidate with an explicit reason in the DAG. This assumption and rejected alternatives remain reviewable.

## Requested sequence 1

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Afteryule | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Afteryule | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Cakemonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Cakemonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Hrethemonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Hrethemonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Hrethemonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Eastermonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Eastermonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Eastermonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Threemilkmonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Threemilkmonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Threemilkmonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ererlitha | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ererlitha | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Afterlitha | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Afterlitha | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Afterlitha | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Weedmonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Weedmonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Weedmonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Holymonth | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Holymonth | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Winterfull | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Winterfull | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Winterfull | 24 | 345 | 30 | NORMAL |
| 2029 | 2028-12-21T08:19:59.176Z | Blotemonth | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Blotemonth | 16 | 370 | 30 | NORMAL |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Afteryule 17: NORMAL
- 2004 -> Afteryule 29: NORMAL
- 2005 -> Cakemonth 10: NORMAL
- 2006 -> Cakemonth 21: NORMAL
- 2007 -> Hrethemonth 2: NORMAL
- 2008 -> Hrethemonth 13: NORMAL
- 2009 -> Hrethemonth 23: NORMAL
- 2010 -> Eastermonth 5: NORMAL
- 2011 -> Eastermonth 15: NORMAL
- 2012 -> Eastermonth 27: NORMAL
- 2013 -> Threemilkmonth 8: NORMAL
- 2014 -> Threemilkmonth 19: NORMAL
- 2015 -> Threemilkmonth 30: NORMAL
- 2016 -> Ererlitha 12: NORMAL
- 2017 -> Ererlitha 22: NORMAL
- 2018 -> Afterlitha 3: NORMAL
- 2019 -> Afterlitha 14: NORMAL
- 2020 -> Afterlitha 26: NORMAL
- 2021 -> Weedmonth 7: NORMAL
- 2022 -> Weedmonth 17: NORMAL
- 2023 -> Weedmonth 28: NORMAL
- 2024 -> Holymonth 10: NORMAL
- 2025 -> Holymonth 21: NORMAL
- 2026 -> Winterfull 2: NORMAL
- 2027 -> Winterfull 12: NORMAL
- 2028 -> Winterfull 24: NORMAL
- 2029 -> Blotemonth 5: NORMAL
- 2030 -> Blotemonth 16: NORMAL
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 2

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Cakemonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Afteryule | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Cakemonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Cakemonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Hrethemonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Hrethemonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Hrethemonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Eastermonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Eastermonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Eastermonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Threemilkmonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Threemilkmonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Threemilkmonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ererlitha | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ererlitha | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Afterlitha | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Afterlitha | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Afterlitha | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Weedmonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Weedmonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Weedmonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Holymonth | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Holymonth | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Winterfull | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Winterfull | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Winterfull | 24 | 345 | 30 | NORMAL |
| 2029 | 2028-12-21T08:19:59.176Z | Blotemonth | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Blotemonth | 16 | 370 | 30 | NORMAL |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Cakemonth 17: NORMAL
- 2004 -> Afteryule 29: NORMAL
- 2005 -> Cakemonth 10: NORMAL
- 2006 -> Cakemonth 21: NORMAL
- 2007 -> Hrethemonth 2: NORMAL
- 2008 -> Hrethemonth 13: NORMAL
- 2009 -> Hrethemonth 23: NORMAL
- 2010 -> Eastermonth 5: NORMAL
- 2011 -> Eastermonth 15: NORMAL
- 2012 -> Eastermonth 27: NORMAL
- 2013 -> Threemilkmonth 8: NORMAL
- 2014 -> Threemilkmonth 19: NORMAL
- 2015 -> Threemilkmonth 30: NORMAL
- 2016 -> Ererlitha 12: NORMAL
- 2017 -> Ererlitha 22: NORMAL
- 2018 -> Afterlitha 3: NORMAL
- 2019 -> Afterlitha 14: NORMAL
- 2020 -> Afterlitha 26: NORMAL
- 2021 -> Weedmonth 7: NORMAL
- 2022 -> Weedmonth 17: NORMAL
- 2023 -> Weedmonth 28: NORMAL
- 2024 -> Holymonth 10: NORMAL
- 2025 -> Holymonth 21: NORMAL
- 2026 -> Winterfull 2: NORMAL
- 2027 -> Winterfull 12: NORMAL
- 2028 -> Winterfull 24: NORMAL
- 2029 -> Blotemonth 5: NORMAL
- 2030 -> Blotemonth 16: NORMAL
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 3

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Cakemonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Cakemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Hrethemonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Hrethemonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Eastermonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Eastermonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Eastermonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Threemilkmonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Threemilkmonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Threemilkmonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Ererlitha | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ererlitha | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Ererlitha | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Afterlitha | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Afterlitha | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Weedmonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Weedmonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Weedmonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Holymonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Holymonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Holymonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Winterfull | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Winterfull | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Blotemonth | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Blotemonth | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Blotemonth | 24 | 345 | 30 | NORMAL |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Cakemonth 17: NORMAL
- 2004 -> Cakemonth 29: NORMAL
- 2005 -> Hrethemonth 10: NORMAL
- 2006 -> Hrethemonth 21: NORMAL
- 2007 -> Eastermonth 2: NORMAL
- 2008 -> Eastermonth 13: NORMAL
- 2009 -> Eastermonth 23: NORMAL
- 2010 -> Threemilkmonth 5: NORMAL
- 2011 -> Threemilkmonth 15: NORMAL
- 2012 -> Threemilkmonth 27: NORMAL
- 2013 -> Ererlitha 8: NORMAL
- 2014 -> Ererlitha 19: NORMAL
- 2015 -> Ererlitha 30: NORMAL
- 2016 -> Afterlitha 12: NORMAL
- 2017 -> Afterlitha 22: NORMAL
- 2018 -> Weedmonth 3: NORMAL
- 2019 -> Weedmonth 14: NORMAL
- 2020 -> Weedmonth 26: NORMAL
- 2021 -> Holymonth 7: NORMAL
- 2022 -> Holymonth 17: NORMAL
- 2023 -> Holymonth 28: NORMAL
- 2024 -> Winterfull 10: NORMAL
- 2025 -> Winterfull 21: NORMAL
- 2026 -> Blotemonth 2: NORMAL
- 2027 -> Blotemonth 12: NORMAL
- 2028 -> Blotemonth 24: NORMAL
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 4

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Hrethemonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Cakemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Hrethemonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Hrethemonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Eastermonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Eastermonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Eastermonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Threemilkmonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Threemilkmonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Threemilkmonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Ererlitha | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ererlitha | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Ererlitha | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Afterlitha | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Afterlitha | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Weedmonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Weedmonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Weedmonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Holymonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Holymonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Holymonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Winterfull | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Winterfull | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Blotemonth | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Blotemonth | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Blotemonth | 24 | 345 | 30 | NORMAL |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Hrethemonth 17: NORMAL
- 2004 -> Cakemonth 29: NORMAL
- 2005 -> Hrethemonth 10: NORMAL
- 2006 -> Hrethemonth 21: NORMAL
- 2007 -> Eastermonth 2: NORMAL
- 2008 -> Eastermonth 13: NORMAL
- 2009 -> Eastermonth 23: NORMAL
- 2010 -> Threemilkmonth 5: NORMAL
- 2011 -> Threemilkmonth 15: NORMAL
- 2012 -> Threemilkmonth 27: NORMAL
- 2013 -> Ererlitha 8: NORMAL
- 2014 -> Ererlitha 19: NORMAL
- 2015 -> Ererlitha 30: NORMAL
- 2016 -> Afterlitha 12: NORMAL
- 2017 -> Afterlitha 22: NORMAL
- 2018 -> Weedmonth 3: NORMAL
- 2019 -> Weedmonth 14: NORMAL
- 2020 -> Weedmonth 26: NORMAL
- 2021 -> Holymonth 7: NORMAL
- 2022 -> Holymonth 17: NORMAL
- 2023 -> Holymonth 28: NORMAL
- 2024 -> Winterfull 10: NORMAL
- 2025 -> Winterfull 21: NORMAL
- 2026 -> Blotemonth 2: NORMAL
- 2027 -> Blotemonth 12: NORMAL
- 2028 -> Blotemonth 24: NORMAL
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 5

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Hrethemonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Hrethemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Eastermonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Eastermonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Threemilkmonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Threemilkmonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Threemilkmonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Ererlitha | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ererlitha | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ererlitha | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Afterlitha | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Afterlitha | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Afterlitha | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Weedmonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Weedmonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Holymonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Holymonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Holymonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Winterfull | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Winterfull | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Winterfull | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Blotemonth | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Blotemonth | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Hrethemonth 17: NORMAL
- 2004 -> Hrethemonth 29: NORMAL
- 2005 -> Eastermonth 10: NORMAL
- 2006 -> Eastermonth 21: NORMAL
- 2007 -> Threemilkmonth 2: NORMAL
- 2008 -> Threemilkmonth 13: NORMAL
- 2009 -> Threemilkmonth 23: NORMAL
- 2010 -> Ererlitha 5: NORMAL
- 2011 -> Ererlitha 15: NORMAL
- 2012 -> Ererlitha 27: NORMAL
- 2013 -> Afterlitha 8: NORMAL
- 2014 -> Afterlitha 19: NORMAL
- 2015 -> Afterlitha 30: NORMAL
- 2016 -> Weedmonth 12: NORMAL
- 2017 -> Weedmonth 22: NORMAL
- 2018 -> Holymonth 3: NORMAL
- 2019 -> Holymonth 14: NORMAL
- 2020 -> Holymonth 26: NORMAL
- 2021 -> Winterfull 7: NORMAL
- 2022 -> Winterfull 17: NORMAL
- 2023 -> Winterfull 28: NORMAL
- 2024 -> Blotemonth 10: NORMAL
- 2025 -> Blotemonth 21: NORMAL
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 6

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Eastermonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Hrethemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Eastermonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Eastermonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Threemilkmonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Threemilkmonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Threemilkmonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Ererlitha | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ererlitha | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ererlitha | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Afterlitha | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Afterlitha | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Afterlitha | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Weedmonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Weedmonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Holymonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Holymonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Holymonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Winterfull | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Winterfull | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Winterfull | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Blotemonth | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Blotemonth | 21 | 308 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Eastermonth 17: NORMAL
- 2004 -> Hrethemonth 29: NORMAL
- 2005 -> Eastermonth 10: NORMAL
- 2006 -> Eastermonth 21: NORMAL
- 2007 -> Threemilkmonth 2: NORMAL
- 2008 -> Threemilkmonth 13: NORMAL
- 2009 -> Threemilkmonth 23: NORMAL
- 2010 -> Ererlitha 5: NORMAL
- 2011 -> Ererlitha 15: NORMAL
- 2012 -> Ererlitha 27: NORMAL
- 2013 -> Afterlitha 8: NORMAL
- 2014 -> Afterlitha 19: NORMAL
- 2015 -> Afterlitha 30: NORMAL
- 2016 -> Weedmonth 12: NORMAL
- 2017 -> Weedmonth 22: NORMAL
- 2018 -> Holymonth 3: NORMAL
- 2019 -> Holymonth 14: NORMAL
- 2020 -> Holymonth 26: NORMAL
- 2021 -> Winterfull 7: NORMAL
- 2022 -> Winterfull 17: NORMAL
- 2023 -> Winterfull 28: NORMAL
- 2024 -> Blotemonth 10: NORMAL
- 2025 -> Blotemonth 21: NORMAL
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 7

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Eastermonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Eastermonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Threemilkmonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Threemilkmonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Ererlitha | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Ererlitha | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Ererlitha | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Afterlitha | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Afterlitha | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Afterlitha | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Weedmonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Weedmonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Weedmonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Holymonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Holymonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Winterfull | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Winterfull | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Winterfull | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Blotemonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Blotemonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Eastermonth 17: NORMAL
- 2004 -> Eastermonth 29: NORMAL
- 2005 -> Threemilkmonth 10: NORMAL
- 2006 -> Threemilkmonth 21: NORMAL
- 2007 -> Ererlitha 2: NORMAL
- 2008 -> Ererlitha 13: NORMAL
- 2009 -> Ererlitha 23: NORMAL
- 2010 -> Afterlitha 5: NORMAL
- 2011 -> Afterlitha 15: NORMAL
- 2012 -> Afterlitha 27: NORMAL
- 2013 -> Weedmonth 8: NORMAL
- 2014 -> Weedmonth 19: NORMAL
- 2015 -> Weedmonth 30: NORMAL
- 2016 -> Holymonth 12: NORMAL
- 2017 -> Holymonth 22: NORMAL
- 2018 -> Winterfull 3: NORMAL
- 2019 -> Winterfull 14: NORMAL
- 2020 -> Winterfull 26: NORMAL
- 2021 -> Blotemonth 7: NORMAL
- 2022 -> Blotemonth 17: NORMAL
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 8

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Threemilkmonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Eastermonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Threemilkmonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Threemilkmonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Ererlitha | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Ererlitha | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Ererlitha | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Afterlitha | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Afterlitha | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Afterlitha | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Weedmonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Weedmonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Weedmonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Holymonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Holymonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Winterfull | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Winterfull | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Winterfull | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Blotemonth | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Blotemonth | 17 | 271 | 29 | NORMAL |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Threemilkmonth 17: NORMAL
- 2004 -> Eastermonth 29: NORMAL
- 2005 -> Threemilkmonth 10: NORMAL
- 2006 -> Threemilkmonth 21: NORMAL
- 2007 -> Ererlitha 2: NORMAL
- 2008 -> Ererlitha 13: NORMAL
- 2009 -> Ererlitha 23: NORMAL
- 2010 -> Afterlitha 5: NORMAL
- 2011 -> Afterlitha 15: NORMAL
- 2012 -> Afterlitha 27: NORMAL
- 2013 -> Weedmonth 8: NORMAL
- 2014 -> Weedmonth 19: NORMAL
- 2015 -> Weedmonth 30: NORMAL
- 2016 -> Holymonth 12: NORMAL
- 2017 -> Holymonth 22: NORMAL
- 2018 -> Winterfull 3: NORMAL
- 2019 -> Winterfull 14: NORMAL
- 2020 -> Winterfull 26: NORMAL
- 2021 -> Blotemonth 7: NORMAL
- 2022 -> Blotemonth 17: NORMAL
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 9

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Threemilkmonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Threemilkmonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Ererlitha | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Ererlitha | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Afterlitha | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Afterlitha | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Afterlitha | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Weedmonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Weedmonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Weedmonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Holymonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Holymonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Holymonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Winterfull | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Winterfull | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Blotemonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Blotemonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Blotemonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Threemilkmonth 17: NORMAL
- 2004 -> Threemilkmonth 29: NORMAL
- 2005 -> Ererlitha 10: NORMAL
- 2006 -> Ererlitha 21: NORMAL
- 2007 -> Afterlitha 2: NORMAL
- 2008 -> Afterlitha 13: NORMAL
- 2009 -> Afterlitha 23: NORMAL
- 2010 -> Weedmonth 5: NORMAL
- 2011 -> Weedmonth 15: NORMAL
- 2012 -> Weedmonth 27: NORMAL
- 2013 -> Holymonth 8: NORMAL
- 2014 -> Holymonth 19: NORMAL
- 2015 -> Holymonth 30: NORMAL
- 2016 -> Winterfull 12: NORMAL
- 2017 -> Winterfull 22: NORMAL
- 2018 -> Blotemonth 3: NORMAL
- 2019 -> Blotemonth 14: NORMAL
- 2020 -> Blotemonth 26: NORMAL
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 10

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Ererlitha | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Threemilkmonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Ererlitha | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Ererlitha | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Afterlitha | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Afterlitha | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Afterlitha | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Weedmonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Weedmonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Weedmonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Holymonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Holymonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Holymonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Winterfull | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Winterfull | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Blotemonth | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Blotemonth | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Blotemonth | 26 | 246 | 30 | NORMAL |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Ererlitha 17: NORMAL
- 2004 -> Threemilkmonth 29: NORMAL
- 2005 -> Ererlitha 10: NORMAL
- 2006 -> Ererlitha 21: NORMAL
- 2007 -> Afterlitha 2: NORMAL
- 2008 -> Afterlitha 13: NORMAL
- 2009 -> Afterlitha 23: NORMAL
- 2010 -> Weedmonth 5: NORMAL
- 2011 -> Weedmonth 15: NORMAL
- 2012 -> Weedmonth 27: NORMAL
- 2013 -> Holymonth 8: NORMAL
- 2014 -> Holymonth 19: NORMAL
- 2015 -> Holymonth 30: NORMAL
- 2016 -> Winterfull 12: NORMAL
- 2017 -> Winterfull 22: NORMAL
- 2018 -> Blotemonth 3: NORMAL
- 2019 -> Blotemonth 14: NORMAL
- 2020 -> Blotemonth 26: NORMAL
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 11

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Ererlitha | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Ererlitha | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Afterlitha | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Afterlitha | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Weedmonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Weedmonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Weedmonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Holymonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Holymonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Holymonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Winterfull | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Winterfull | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Winterfull | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Blotemonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Blotemonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Ererlitha 17: NORMAL
- 2004 -> Ererlitha 29: NORMAL
- 2005 -> Afterlitha 10: NORMAL
- 2006 -> Afterlitha 21: NORMAL
- 2007 -> Weedmonth 2: NORMAL
- 2008 -> Weedmonth 13: NORMAL
- 2009 -> Weedmonth 23: NORMAL
- 2010 -> Holymonth 5: NORMAL
- 2011 -> Holymonth 15: NORMAL
- 2012 -> Holymonth 27: NORMAL
- 2013 -> Winterfull 8: NORMAL
- 2014 -> Winterfull 19: NORMAL
- 2015 -> Winterfull 30: NORMAL
- 2016 -> Blotemonth 12: NORMAL
- 2017 -> Blotemonth 22: NORMAL
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 12

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Threelitha | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Ererlitha | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Afterlitha | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Afterlitha | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Weedmonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Weedmonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Weedmonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Holymonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Holymonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Holymonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Winterfull | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Winterfull | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Winterfull | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Blotemonth | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Blotemonth | 22 | 209 | 29 | NORMAL |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Threelitha 17: NORMAL
- 2004 -> Ererlitha 29: NORMAL
- 2005 -> Afterlitha 10: NORMAL
- 2006 -> Afterlitha 21: NORMAL
- 2007 -> Weedmonth 2: NORMAL
- 2008 -> Weedmonth 13: NORMAL
- 2009 -> Weedmonth 23: NORMAL
- 2010 -> Holymonth 5: NORMAL
- 2011 -> Holymonth 15: NORMAL
- 2012 -> Holymonth 27: NORMAL
- 2013 -> Winterfull 8: NORMAL
- 2014 -> Winterfull 19: NORMAL
- 2015 -> Winterfull 30: NORMAL
- 2016 -> Blotemonth 12: NORMAL
- 2017 -> Blotemonth 22: NORMAL
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 13

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Afterlitha | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Afterlitha | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Weedmonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Weedmonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Holymonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Holymonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Holymonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Winterfull | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Winterfull | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Winterfull | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Blotemonth | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Blotemonth | 19 | 172 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Afterlitha 17: NORMAL
- 2004 -> Afterlitha 29: NORMAL
- 2005 -> Weedmonth 10: NORMAL
- 2006 -> Weedmonth 21: NORMAL
- 2007 -> Holymonth 2: NORMAL
- 2008 -> Holymonth 13: NORMAL
- 2009 -> Holymonth 23: NORMAL
- 2010 -> Winterfull 5: NORMAL
- 2011 -> Winterfull 15: NORMAL
- 2012 -> Winterfull 27: NORMAL
- 2013 -> Blotemonth 8: NORMAL
- 2014 -> Blotemonth 19: NORMAL
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 14

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Weedmonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Weedmonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Holymonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Holymonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Winterfull | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Winterfull | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Winterfull | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Blotemonth | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Blotemonth | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Blotemonth | 27 | 147 | 29 | NORMAL |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule | 19 | 172 | 30 | INTERCALARY |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2014, 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Weedmonth 17: NORMAL
- 2004 -> Weedmonth 29: NORMAL
- 2005 -> Holymonth 10: NORMAL
- 2006 -> Holymonth 21: NORMAL
- 2007 -> Winterfull 2: NORMAL
- 2008 -> Winterfull 13: NORMAL
- 2009 -> Winterfull 23: NORMAL
- 2010 -> Blotemonth 5: NORMAL
- 2011 -> Blotemonth 15: NORMAL
- 2012 -> Blotemonth 27: NORMAL
- 2013 -> Ereryule 8: NORMAL
- 2014 -> Ereryule 19: INTERCALARY
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 15

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Holymonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Holymonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Winterfull | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Winterfull | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Blotemonth | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Blotemonth | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Blotemonth | 23 | 110 | 29 | NORMAL |
| 2010 | 2009-12-21T17:46:43.479Z | Ereryule | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ereryule | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ereryule | 27 | 147 | 29 | INTERCALARY |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule | 19 | 172 | 30 | INTERCALARY |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2012, 2014, 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2013, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Holymonth 17: NORMAL
- 2004 -> Holymonth 29: NORMAL
- 2005 -> Winterfull 10: NORMAL
- 2006 -> Winterfull 21: NORMAL
- 2007 -> Blotemonth 2: NORMAL
- 2008 -> Blotemonth 13: NORMAL
- 2009 -> Blotemonth 23: NORMAL
- 2010 -> Ereryule 5: NORMAL
- 2011 -> Ereryule 15: NORMAL
- 2012 -> Ereryule 27: INTERCALARY
- 2013 -> Ereryule 8: NORMAL
- 2014 -> Ereryule 19: INTERCALARY
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2011 | 2010-12-21T23:38:26.473Z | 2010-12-21T02:12:25.283Z | 2010-12-22T02:12:54.651Z | Ereryule 15 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 16

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Winterfull | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Winterfull | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Blotemonth | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Blotemonth | 21 | 73 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Ereryule | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Ereryule | 23 | 110 | 29 | INTERCALARY |
| 2010 | 2009-12-21T17:46:43.479Z | Ereryule | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ereryule | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ereryule | 27 | 147 | 29 | INTERCALARY |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule | 19 | 172 | 30 | INTERCALARY |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2009, 2012, 2014, 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2006, 2007, 2008, 2010, 2011, 2013, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Winterfull 17: NORMAL
- 2004 -> Winterfull 29: NORMAL
- 2005 -> Blotemonth 10: NORMAL
- 2006 -> Blotemonth 21: NORMAL
- 2007 -> Ereryule 2: NORMAL
- 2008 -> Ereryule 13: NORMAL
- 2009 -> Ereryule 23: INTERCALARY
- 2010 -> Ereryule 5: NORMAL
- 2011 -> Ereryule 15: NORMAL
- 2012 -> Ereryule 27: INTERCALARY
- 2013 -> Ereryule 8: NORMAL
- 2014 -> Ereryule 19: INTERCALARY
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2011 | 2010-12-21T23:38:26.473Z | 2010-12-21T02:12:25.283Z | 2010-12-22T02:12:54.651Z | Ereryule 15 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 17

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Blotemonth | 17 | 36 | 30 | NORMAL |
| 2004 | 2003-12-22T07:03:59.402Z | Blotemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Ereryule | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Ereryule | 21 | 73 | 30 | INTERCALARY |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Ereryule | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Ereryule | 23 | 110 | 29 | INTERCALARY |
| 2010 | 2009-12-21T17:46:43.479Z | Ereryule | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ereryule | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ereryule | 27 | 147 | 29 | INTERCALARY |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule | 19 | 172 | 30 | INTERCALARY |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2006, 2009, 2012, 2014, 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2003, 2004, 2005, 2007, 2008, 2010, 2011, 2013, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Blotemonth 17: NORMAL
- 2004 -> Blotemonth 29: NORMAL
- 2005 -> Ereryule 10: NORMAL
- 2006 -> Ereryule 21: INTERCALARY
- 2007 -> Ereryule 2: NORMAL
- 2008 -> Ereryule 13: NORMAL
- 2009 -> Ereryule 23: INTERCALARY
- 2010 -> Ereryule 5: NORMAL
- 2011 -> Ereryule 15: NORMAL
- 2012 -> Ereryule 27: INTERCALARY
- 2013 -> Ereryule 8: NORMAL
- 2014 -> Ereryule 19: INTERCALARY
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2011 | 2010-12-21T23:38:26.473Z | 2010-12-21T02:12:25.283Z | 2010-12-22T02:12:54.651Z | Ereryule 15 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2004 | 2003-12-22T07:03:59.402Z | Blotemonth | 29 | 48 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Requested sequence 18

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Ereryule | 17 | 36 | 30 | INTERCALARY |
| 2004 | 2003-12-22T07:03:59.402Z | Blotemonth | 29 | 48 | 30 | NORMAL |
| 2005 | 2004-12-21T12:41:45.861Z | Ereryule | 10 | 61 | 30 | NORMAL |
| 2006 | 2005-12-21T18:35:24.305Z | Ereryule | 21 | 73 | 30 | INTERCALARY |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2008 | 2007-12-22T06:07:45.405Z | Ereryule | 13 | 98 | 29 | NORMAL |
| 2009 | 2008-12-21T12:03:45.938Z | Ereryule | 23 | 110 | 29 | INTERCALARY |
| 2010 | 2009-12-21T17:46:43.479Z | Ereryule | 5 | 123 | 30 | NORMAL |
| 2011 | 2010-12-21T23:38:26.473Z | Ereryule | 15 | 135 | 29 | NORMAL |
| 2012 | 2011-12-22T05:30:12.945Z | Ereryule | 27 | 147 | 29 | INTERCALARY |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule | 8 | 160 | 29 | NORMAL |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule | 19 | 172 | 30 | INTERCALARY |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule | 12 | 197 | 30 | NORMAL |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule | 22 | 209 | 29 | INTERCALARY |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule | 3 | 222 | 30 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule | 14 | 234 | 30 | NORMAL |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule | 26 | 246 | 30 | INTERCALARY |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule | 7 | 259 | 30 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule | 17 | 271 | 29 | INTERCALARY |
| 2023 | 2022-12-21T21:47:57.105Z | Blotemonth | 28 | 283 | 30 | NORMAL |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule | 10 | 296 | 29 | NORMAL |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule | 21 | 308 | 30 | INTERCALARY |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule | 12 | 333 | 29 | NORMAL |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule | 24 | 345 | 30 | INTERCALARY |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule | 5 | 358 | 30 | NORMAL |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule | 16 | 370 | 30 | INTERCALARY |
| 2031 | 2030-12-21T20:09:24.868Z | Blotemonth | 26 | 382 | 29 | NORMAL |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule | 8 | 395 | 30 | NORMAL |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule | 19 | 407 | 29 | INTERCALARY |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule | 11 | 432 | 30 | NORMAL |

INTERCALARY YEARS: 2003, 2006, 2009, 2012, 2014, 2017, 2020, 2022, 2025, 2028, 2030, 2033.

NORMAL YEARS: 2004, 2005, 2007, 2008, 2010, 2011, 2013, 2015, 2016, 2018, 2019, 2021, 2023, 2024, 2026, 2027, 2029, 2031, 2032, 2034, 2035.

Compact solstice-month sequence:

- 2003 -> Ereryule 17: INTERCALARY
- 2004 -> Blotemonth 29: NORMAL
- 2005 -> Ereryule 10: NORMAL
- 2006 -> Ereryule 21: INTERCALARY
- 2007 -> Ereryule 2: NORMAL
- 2008 -> Ereryule 13: NORMAL
- 2009 -> Ereryule 23: INTERCALARY
- 2010 -> Ereryule 5: NORMAL
- 2011 -> Ereryule 15: NORMAL
- 2012 -> Ereryule 27: INTERCALARY
- 2013 -> Ereryule 8: NORMAL
- 2014 -> Ereryule 19: INTERCALARY
- 2015 -> Blotemonth 30: NORMAL
- 2016 -> Ereryule 12: NORMAL
- 2017 -> Ereryule 22: INTERCALARY
- 2018 -> Ereryule 3: NORMAL
- 2019 -> Ereryule 14: NORMAL
- 2020 -> Ereryule 26: INTERCALARY
- 2021 -> Ereryule 7: NORMAL
- 2022 -> Ereryule 17: INTERCALARY
- 2023 -> Blotemonth 28: NORMAL
- 2024 -> Ereryule 10: NORMAL
- 2025 -> Ereryule 21: INTERCALARY
- 2026 -> Ereryule 2: NORMAL
- 2027 -> Ereryule 12: NORMAL
- 2028 -> Ereryule 24: INTERCALARY
- 2029 -> Ereryule 5: NORMAL
- 2030 -> Ereryule 16: INTERCALARY
- 2031 -> Blotemonth 26: NORMAL
- 2032 -> Ereryule 8: NORMAL
- 2033 -> Ereryule 19: INTERCALARY
- 2034 -> Blotemonth 30: NORMAL
- 2035 -> Ereryule 11: NORMAL

### Threshold-adjacent Ereryule14-18

| Year | Solstice UTC | Night start UTC | Next start UTC | Month/night | Result |
| ---: | --- | --- | --- | --- | --- |
| 2003 | 2002-12-22T01:14:46.020Z | 2002-12-21T02:12:23.986Z | 2002-12-22T02:12:53.281Z | Ereryule 17 | INTERCALARY |
| 2011 | 2010-12-21T23:38:26.473Z | 2010-12-21T02:12:25.283Z | 2010-12-22T02:12:54.651Z | Ereryule 15 | NORMAL |
| 2019 | 2018-12-21T22:22:11.945Z | 2018-12-21T02:12:25.930Z | 2018-12-22T02:12:55.347Z | Ereryule 14 | NORMAL |
| 2022 | 2021-12-21T15:59:17.980Z | 2021-12-21T02:12:33.097Z | 2021-12-22T02:13:02.854Z | Ereryule 17 | INTERCALARY |
| 2030 | 2029-12-21T14:14:16.296Z | 2029-12-21T02:12:34.516Z | 2029-12-22T02:13:04.344Z | Ereryule 16 | INTERCALARY |

### Month-boundary cases

| Following year | Solstice UTC | Named month | Night | Raw k | Month length | Rule result |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 2004 | 2003-12-22T07:03:59.402Z | Blotemonth | 29 | 48 | 30 | NORMAL |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule | 2 | 86 | 30 | NORMAL |
| 2015 | 2014-12-21T23:03:05.916Z | Blotemonth | 30 | 184 | 30 | NORMAL |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule | 2 | 321 | 30 | NORMAL |
| 2034 | 2033-12-21T13:45:32.404Z | Blotemonth | 30 | 419 | 30 | NORMAL |

### Secondary comparison only

| Year | Experiment | Production angle | Conjunction-night | Elapsed11days | Old anchor count |
| ---: | --- | --- | --- | --- | --- |
| 2003 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2004 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2005 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2006 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2007 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2008 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2009 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2010 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2011 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2012 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2013 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2014 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2015 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2016 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2017 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2018 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2019 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2020 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2021 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2022 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2023 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2024 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2025 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2026 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2027 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2028 | INTERCALARY | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2029 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2030 | INTERCALARY | NORMAL | NORMAL | NORMAL | 12 |
| 2031 | NORMAL | INTERCALARY | INTERCALARY | INTERCALARY | 13 |
| 2032 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |
| 2033 | INTERCALARY | INTERCALARY | INTERCALARY | NORMAL | 13 |
| 2034 | NORMAL | NORMAL | INTERCALARY | INTERCALARY | 12 |
| 2035 | NORMAL | NORMAL | NORMAL | NORMAL | 12 |

## Calibration2033-2034

The December2033 solstice is recalculated at2033-12-21T13:45:32.404Z in k419 Night30. All retained solutions must label it Blotemonth30 and2034 NORMAL. k420 remains Ereryule, opening2033-12-22T02:13:04.973Z. Astronomical conjunction at2033-12-21T18:46:31.760Z is not a month-opening override. Names are propagated over the accepted sequence, not timestamps moved to fit them.

## Ambiguous and impossible points

- 2003: 18 requested-range alternatives: start k48, Afteryule17, NORMAL; start k48, Cakemonth17, NORMAL; start k47, Cakemonth17, NORMAL; start k47, Hrethemonth17, NORMAL; start k46, Hrethemonth17, NORMAL; start k46, Eastermonth17, NORMAL; start k45, Eastermonth17, NORMAL; start k45, Threemilkmonth17, NORMAL; start k44, Threemilkmonth17, NORMAL; start k44, Ererlitha17, NORMAL; start k43, Ererlitha17, NORMAL; start k43, Threelitha17, NORMAL; start k42, Afterlitha17, NORMAL; start k41, Weedmonth17, NORMAL; start k40, Holymonth17, NORMAL; start k39, Winterfull17, NORMAL; start k38, Blotemonth17, NORMAL; start k37, Ereryule17, INTERCALARY.
- 2004: 11 requested-range alternatives: start k60, Afteryule29, NORMAL; start k59, Cakemonth29, NORMAL; start k58, Hrethemonth29, NORMAL; start k57, Eastermonth29, NORMAL; start k56, Threemilkmonth29, NORMAL; start k55, Ererlitha29, NORMAL; start k54, Afterlitha29, NORMAL; start k53, Weedmonth29, NORMAL; start k52, Holymonth29, NORMAL; start k51, Winterfull29, NORMAL; start k50, Blotemonth29, NORMAL.
- 2005: 11 requested-range alternatives: start k72, Cakemonth10, NORMAL; start k71, Hrethemonth10, NORMAL; start k70, Eastermonth10, NORMAL; start k69, Threemilkmonth10, NORMAL; start k68, Ererlitha10, NORMAL; start k67, Afterlitha10, NORMAL; start k66, Weedmonth10, NORMAL; start k65, Holymonth10, NORMAL; start k64, Winterfull10, NORMAL; start k63, Blotemonth10, NORMAL; start k62, Ereryule10, NORMAL.
- 2006: 11 requested-range alternatives: start k84, Cakemonth21, NORMAL; start k83, Hrethemonth21, NORMAL; start k82, Eastermonth21, NORMAL; start k81, Threemilkmonth21, NORMAL; start k80, Ererlitha21, NORMAL; start k79, Afterlitha21, NORMAL; start k78, Weedmonth21, NORMAL; start k77, Holymonth21, NORMAL; start k76, Winterfull21, NORMAL; start k75, Blotemonth21, NORMAL; start k74, Ereryule21, INTERCALARY.
- 2007: 10 requested-range alternatives: start k96, Hrethemonth2, NORMAL; start k95, Eastermonth2, NORMAL; start k94, Threemilkmonth2, NORMAL; start k93, Ererlitha2, NORMAL; start k92, Afterlitha2, NORMAL; start k91, Weedmonth2, NORMAL; start k90, Holymonth2, NORMAL; start k89, Winterfull2, NORMAL; start k88, Blotemonth2, NORMAL; start k87, Ereryule2, NORMAL.
- 2008: 10 requested-range alternatives: start k108, Hrethemonth13, NORMAL; start k107, Eastermonth13, NORMAL; start k106, Threemilkmonth13, NORMAL; start k105, Ererlitha13, NORMAL; start k104, Afterlitha13, NORMAL; start k103, Weedmonth13, NORMAL; start k102, Holymonth13, NORMAL; start k101, Winterfull13, NORMAL; start k100, Blotemonth13, NORMAL; start k99, Ereryule13, NORMAL.
- 2009: 10 requested-range alternatives: start k120, Hrethemonth23, NORMAL; start k119, Eastermonth23, NORMAL; start k118, Threemilkmonth23, NORMAL; start k117, Ererlitha23, NORMAL; start k116, Afterlitha23, NORMAL; start k115, Weedmonth23, NORMAL; start k114, Holymonth23, NORMAL; start k113, Winterfull23, NORMAL; start k112, Blotemonth23, NORMAL; start k111, Ereryule23, INTERCALARY.
- 2010: 9 requested-range alternatives: start k132, Eastermonth5, NORMAL; start k131, Threemilkmonth5, NORMAL; start k130, Ererlitha5, NORMAL; start k129, Afterlitha5, NORMAL; start k128, Weedmonth5, NORMAL; start k127, Holymonth5, NORMAL; start k126, Winterfull5, NORMAL; start k125, Blotemonth5, NORMAL; start k124, Ereryule5, NORMAL.
- 2011: 9 requested-range alternatives: start k144, Eastermonth15, NORMAL; start k143, Threemilkmonth15, NORMAL; start k142, Ererlitha15, NORMAL; start k141, Afterlitha15, NORMAL; start k140, Weedmonth15, NORMAL; start k139, Holymonth15, NORMAL; start k138, Winterfull15, NORMAL; start k137, Blotemonth15, NORMAL; start k136, Ereryule15, NORMAL.
- 2012: 9 requested-range alternatives: start k156, Eastermonth27, NORMAL; start k155, Threemilkmonth27, NORMAL; start k154, Ererlitha27, NORMAL; start k153, Afterlitha27, NORMAL; start k152, Weedmonth27, NORMAL; start k151, Holymonth27, NORMAL; start k150, Winterfull27, NORMAL; start k149, Blotemonth27, NORMAL; start k148, Ereryule27, INTERCALARY.
- 2013: 8 requested-range alternatives: start k168, Threemilkmonth8, NORMAL; start k167, Ererlitha8, NORMAL; start k166, Afterlitha8, NORMAL; start k165, Weedmonth8, NORMAL; start k164, Holymonth8, NORMAL; start k163, Winterfull8, NORMAL; start k162, Blotemonth8, NORMAL; start k161, Ereryule8, NORMAL.
- 2014: 8 requested-range alternatives: start k180, Threemilkmonth19, NORMAL; start k179, Ererlitha19, NORMAL; start k178, Afterlitha19, NORMAL; start k177, Weedmonth19, NORMAL; start k176, Holymonth19, NORMAL; start k175, Winterfull19, NORMAL; start k174, Blotemonth19, NORMAL; start k173, Ereryule19, INTERCALARY.
- 2015: 7 requested-range alternatives: start k192, Threemilkmonth30, NORMAL; start k191, Ererlitha30, NORMAL; start k190, Afterlitha30, NORMAL; start k189, Weedmonth30, NORMAL; start k188, Holymonth30, NORMAL; start k187, Winterfull30, NORMAL; start k186, Blotemonth30, NORMAL.
- 2016: 7 requested-range alternatives: start k204, Ererlitha12, NORMAL; start k203, Afterlitha12, NORMAL; start k202, Weedmonth12, NORMAL; start k201, Holymonth12, NORMAL; start k200, Winterfull12, NORMAL; start k199, Blotemonth12, NORMAL; start k198, Ereryule12, NORMAL.
- 2017: 7 requested-range alternatives: start k216, Ererlitha22, NORMAL; start k215, Afterlitha22, NORMAL; start k214, Weedmonth22, NORMAL; start k213, Holymonth22, NORMAL; start k212, Winterfull22, NORMAL; start k211, Blotemonth22, NORMAL; start k210, Ereryule22, INTERCALARY.
- 2018: 6 requested-range alternatives: start k228, Afterlitha3, NORMAL; start k227, Weedmonth3, NORMAL; start k226, Holymonth3, NORMAL; start k225, Winterfull3, NORMAL; start k224, Blotemonth3, NORMAL; start k223, Ereryule3, NORMAL.
- 2019: 6 requested-range alternatives: start k240, Afterlitha14, NORMAL; start k239, Weedmonth14, NORMAL; start k238, Holymonth14, NORMAL; start k237, Winterfull14, NORMAL; start k236, Blotemonth14, NORMAL; start k235, Ereryule14, NORMAL.
- 2020: 6 requested-range alternatives: start k252, Afterlitha26, NORMAL; start k251, Weedmonth26, NORMAL; start k250, Holymonth26, NORMAL; start k249, Winterfull26, NORMAL; start k248, Blotemonth26, NORMAL; start k247, Ereryule26, INTERCALARY.
- 2021: 5 requested-range alternatives: start k264, Weedmonth7, NORMAL; start k263, Holymonth7, NORMAL; start k262, Winterfull7, NORMAL; start k261, Blotemonth7, NORMAL; start k260, Ereryule7, NORMAL.
- 2022: 5 requested-range alternatives: start k276, Weedmonth17, NORMAL; start k275, Holymonth17, NORMAL; start k274, Winterfull17, NORMAL; start k273, Blotemonth17, NORMAL; start k272, Ereryule17, INTERCALARY.
- 2023: 4 requested-range alternatives: start k288, Weedmonth28, NORMAL; start k287, Holymonth28, NORMAL; start k286, Winterfull28, NORMAL; start k285, Blotemonth28, NORMAL.
- 2024: 4 requested-range alternatives: start k300, Holymonth10, NORMAL; start k299, Winterfull10, NORMAL; start k298, Blotemonth10, NORMAL; start k297, Ereryule10, NORMAL.
- 2025: 4 requested-range alternatives: start k312, Holymonth21, NORMAL; start k311, Winterfull21, NORMAL; start k310, Blotemonth21, NORMAL; start k309, Ereryule21, INTERCALARY.
- 2026: 3 requested-range alternatives: start k324, Winterfull2, NORMAL; start k323, Blotemonth2, NORMAL; start k322, Ereryule2, NORMAL.
- 2027: 3 requested-range alternatives: start k336, Winterfull12, NORMAL; start k335, Blotemonth12, NORMAL; start k334, Ereryule12, NORMAL.
- 2028: 3 requested-range alternatives: start k348, Winterfull24, NORMAL; start k347, Blotemonth24, NORMAL; start k346, Ereryule24, INTERCALARY.
- 2029: 2 requested-range alternatives: start k360, Blotemonth5, NORMAL; start k359, Ereryule5, NORMAL.
- 2030: 2 requested-range alternatives: start k372, Blotemonth16, NORMAL; start k371, Ereryule16, INTERCALARY.

Multiple requested-range solutions survive; all materialized requested sequences are shown, with the exhaustive DAG retained in JSON.

## Validation

`node scripts/test-ereryule-leap-rule.mjs`. Checks rebuild33 containing months using the accepted engine and match exact starts/ends,lengths,and numbered nights; reproduce solstice timestamps; verify29/30lengths; test Ereryule15 normal,Ereryule16 intercalary,outside-Ereryule normal; validate each surviving year type and naming sequence; assert k419/k420 calibration and2034 Blotemonth30 normal; and compare SHA-256 hashes of production astronomy/calendar and both accepted data files. No production module imports the policy experiment. Historical correctness is not asserted.
