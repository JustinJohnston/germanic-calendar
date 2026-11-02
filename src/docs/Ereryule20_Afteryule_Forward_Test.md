# Forward leap test: Ereryule20+ or any Afteryule

Standalone diagnostic; production and previous tests are unchanged. Uses the same independent December19,2002 opening=Ereryule15 seed (k36). Only the policy changes: Ereryule20 through end OR any Afteryule night predicts the following year INTERCALARY; otherwise NORMAL. Names are propagated anew forward, inserting Threelitha after Ererlitha when predicted. No supplied expected result determines the propagation.

YearY uses the exact DecemberY-1 solstice. Exact event/month/night inputs are reused from the preceding validated2003-2035 experiment. The supplied leap list is treated as complete within that timeframe; unlisted years are expected normal.2036 is retained as independently verified but outside this run, not silently tested or used as a seed.

| Following year | Preceding winter solstice UTC | Named position | Month length | Prediction | Supplied expectation | Match |
| ---: | --- | --- | ---: | --- | --- | --- |
| 2003 | 2002-12-22T01:14:46.020Z | Ereryule 17 | 30 | NORMAL | NORMAL | true |
| 2004 | 2003-12-22T07:03:59.402Z | Ereryule 29 | 30 | INTERCALARY | INTERCALARY | true |
| 2005 | 2004-12-21T12:41:45.861Z | Ereryule 10 | 30 | NORMAL | NORMAL | true |
| 2006 | 2005-12-21T18:35:24.305Z | Ereryule 21 | 30 | INTERCALARY | INTERCALARY | true |
| 2007 | 2006-12-22T00:22:00.525Z | Ereryule 2 | 30 | NORMAL | NORMAL | true |
| 2008 | 2007-12-22T06:07:45.405Z | Ereryule 13 | 29 | NORMAL | NORMAL | true |
| 2009 | 2008-12-21T12:03:45.938Z | Ereryule 23 | 29 | INTERCALARY | INTERCALARY | true |
| 2010 | 2009-12-21T17:46:43.479Z | Ereryule 5 | 30 | NORMAL | NORMAL | true |
| 2011 | 2010-12-21T23:38:26.473Z | Ereryule 15 | 29 | NORMAL | NORMAL | true |
| 2012 | 2011-12-22T05:30:12.945Z | Ereryule 27 | 29 | INTERCALARY | INTERCALARY | true |
| 2013 | 2012-12-21T11:11:47.372Z | Ereryule 8 | 29 | NORMAL | NORMAL | true |
| 2014 | 2013-12-21T17:11:11.672Z | Ereryule 19 | 30 | NORMAL | NORMAL | true |
| 2015 | 2014-12-21T23:03:05.916Z | Ereryule 30 | 30 | INTERCALARY | INTERCALARY | true |
| 2016 | 2015-12-22T04:48:10.833Z | Ereryule 12 | 30 | NORMAL | NORMAL | true |
| 2017 | 2016-12-21T10:44:18.082Z | Ereryule 22 | 29 | INTERCALARY | INTERCALARY | true |
| 2018 | 2017-12-21T16:28:10.248Z | Ereryule 3 | 30 | NORMAL | NORMAL | true |
| 2019 | 2018-12-21T22:22:11.945Z | Ereryule 14 | 30 | NORMAL | NORMAL | true |
| 2020 | 2019-12-22T04:19:18.161Z | Ereryule 26 | 30 | INTERCALARY | INTERCALARY | true |
| 2021 | 2020-12-21T10:02:48.628Z | Ereryule 7 | 30 | NORMAL | NORMAL | true |
| 2022 | 2021-12-21T15:59:17.980Z | Ereryule 17 | 29 | NORMAL | NORMAL | true |
| 2023 | 2022-12-21T21:47:57.105Z | Ereryule 28 | 30 | INTERCALARY | INTERCALARY | true |
| 2024 | 2023-12-22T03:27:31.670Z | Ereryule 10 | 29 | NORMAL | NORMAL | true |
| 2025 | 2024-12-21T09:20:20.129Z | Ereryule 21 | 30 | INTERCALARY | INTERCALARY | true |
| 2026 | 2025-12-21T15:03:03.931Z | Ereryule 2 | 30 | NORMAL | NORMAL | true |
| 2027 | 2026-12-21T20:50:06.736Z | Ereryule 12 | 29 | NORMAL | NORMAL | true |
| 2028 | 2027-12-22T02:42:10.502Z | Ereryule 24 | 30 | INTERCALARY | INTERCALARY | true |
| 2029 | 2028-12-21T08:19:59.176Z | Ereryule 5 | 30 | NORMAL | NORMAL | true |
| 2030 | 2029-12-21T14:14:16.296Z | Ereryule 16 | 30 | NORMAL | NORMAL | true |
| 2031 | 2030-12-21T20:09:24.868Z | Ereryule 26 | 29 | INTERCALARY | INTERCALARY | true |
| 2032 | 2031-12-22T01:55:55.605Z | Ereryule 8 | 30 | NORMAL | NORMAL | true |
| 2033 | 2032-12-21T07:56:02.560Z | Ereryule 19 | 29 | NORMAL | INTERCALARY | false |
| 2034 | 2033-12-21T13:45:32.404Z | Ereryule 30 | 30 | INTERCALARY | NORMAL | false |
| 2035 | 2034-12-21T19:33:51.314Z | Ereryule 11 | 30 | NORMAL | NORMAL | true |

PREDICTED INTERCALARY: 2004, 2006, 2009, 2012, 2015, 2017, 2020, 2023, 2025, 2028, 2031, 2034.

PREDICTED NORMAL: 2003, 2005, 2007, 2008, 2010, 2011, 2013, 2014, 2016, 2018, 2019, 2021, 2022, 2024, 2026, 2027, 2029, 2030, 2032, 2033, 2035.

Agreement:31/33 (93.939394%). False positives:2034. False negatives:2033.2036 not tested.

## All mismatches

- 2033: Ereryule19, predicted NORMAL, expected INTERCALARY.
- 2034: Ereryule30, predicted INTERCALARY, expected NORMAL.

## Goal: no winter solstice in Blotemonth

Goal met: true. Blotemonth solstice count: 0. This is measured after propagation; names are not forced to satisfy the goal.


## Threshold and month-boundary examples

| Year | Position | Solstice UTC | Opening UTC | Closing UTC | Prediction |
| ---: | --- | --- | --- | --- | --- |
| 2006 | Ereryule 21 | 2005-12-21T18:35:24.305Z | 2005-12-21T02:12:31.404Z | 2005-12-22T02:13:01.041Z | INTERCALARY |
| 2014 | Ereryule 19 | 2013-12-21T17:11:11.672Z | 2013-12-21T02:12:33.074Z | 2013-12-22T02:13:02.770Z | NORMAL |
| 2017 | Ereryule 22 | 2016-12-21T10:44:18.082Z | 2016-12-21T02:12:40.545Z | 2016-12-22T02:13:10.566Z | INTERCALARY |
| 2025 | Ereryule 21 | 2024-12-21T09:20:20.129Z | 2024-12-21T02:12:40.703Z | 2024-12-22T02:13:10.799Z | INTERCALARY |
| 2033 | Ereryule 19 | 2032-12-21T07:56:02.560Z | 2032-12-21T02:12:42.386Z | 2032-12-22T02:13:12.538Z | NORMAL |

## Reproduction and checks

`node scripts/test-ereryule20-afteryule-forward.mjs`. Assertions cover Ereryule19 normal/20 intercalary, Afteryule1 and30 intercalary, Blotemonth30 normal, exact reproduction of the prior default experiment,33year coverage, all results following only the new named policy, and unchanged production/accepted-data/previous-output hashes. Expected classifications are comparison only; no assertion forces agreement.
