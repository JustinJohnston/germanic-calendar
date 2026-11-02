# Blotemonth to Ereryule alignment audit

Diagnostic only. Production behavior, accepted lunar sequence, astronomy, night boundaries and previous audit files are unchanged. A raw experimental night number is never used as a month name. The previous anonymous threshold counts remain computational data but are not evidence for or against a named-Ereryule threshold.

## December2033 -> following year2034: independent user calibration

**2034=NORMAL is independently verified by the user for this diagnostic.** The user independently identifies the renewal near December21,2033 as associated with the beginning of Ereryule, and the preceding/end-month position as Blotemonth. This new supplied identification supersedes the earlier treatment of2034 as merely a prior experiment expectation; it does not change engine timestamps.

Exact solstice: 2033-12-21T13:45:32.404Z. Exact next conjunction: 2033-12-21T18:46:31.760Z. Engine conjunction at project default timezone: Wednesday, December 21, 2033 at 10:46:31 AM PST. The supplied approximate10:48AM has no explicit timezone; if intended as Los Angeles time, the engine gives about10:46:31.760AM PST, roughly1m28s earlier. No timestamp is adjusted to force agreement.

The solstice-containing month is k419, [2033-11-22T02:08:57.424Z, 2033-12-22T02:13:04.973Z), 30 nights. Its final Night30 opens at 2033-12-21T02:12:35.123Z. The solstice therefore remains raw Night30. Under the USER-SUPPLIED LOCAL ALIGNMENT that is **Blotemonth30**, not Ereryule30.

Conjunction falls at k419 raw Night30, containing boundary 2033-12-21T02:12:35.123Z. The established experimental Ereryule opening under this calibration is 2033-12-22T02:13:04.973Z. The solstice precedes conjunction by 18059356ms and Ereryule opening by 44852569ms. Astronomical renewal and regulated lunar-month opening are distinct instants; the approximate cusp identification does not make them equal.

## Surrounding lunar months

| Role | k | Name status | Start UTC | End UTC | Length | Full Moon UTC | Starting conjunction UTC | Ending conjunction UTC |
| --- | ---: | --- | --- | --- | ---: | --- | --- | --- |
| preceding | 418 | UNRESOLVED | 2033-10-24T02:28:22.698Z | 2033-11-22T02:08:57.424Z | 29 | 2033-11-06T20:32:01.445Z | 2033-10-23T07:28:26.255Z | 2033-11-22T01:39:10.114Z |
| solstice-containing | 419 | Blotemonth: user calibration | 2033-11-22T02:08:57.424Z | 2033-12-22T02:13:04.973Z | 30 | 2033-12-06T07:22:00.790Z | 2033-11-22T01:39:10.114Z | 2033-12-21T18:46:31.760Z |
| following | 420 | Ereryule: user calibration | 2033-12-22T02:13:04.973Z | 2034-01-20T02:33:51.896Z | 29 | 2034-01-04T19:47:04.816Z | 2033-12-21T18:46:31.760Z | 2034-01-20T10:01:34.490Z |

Both conjunctions for each identifying astronomical lunation are retained to avoid confusing the conjunction at the end of Blotemonth with the conjunction associated with its own identifying Full Moon. Month night boundaries are regulated separately.

## Actual signed named-night coordinate

Ereryule Night1 has coordinate0; Night2 is+1. Blotemonth final night is-1; penultimate is-2. Coordinates are enumerated actual opening-boundary buckets, not elapsed24-hour days. Event containment remains [opening,next opening).

Solstice coordinate=-1; conjunction coordinate=-1. Neither raw Night30 is relabeled+29 merely because its number is30.

| Named month | Night | Signed coordinate | Opening UTC |
| --- | ---: | ---: | --- |
| Blotemonth | 1 | -30 | 2033-11-22T02:08:57.424Z |
| Blotemonth | 2 | -29 | 2033-11-23T02:08:41.746Z |
| Blotemonth | 3 | -28 | 2033-11-24T02:08:27.795Z |
| Blotemonth | 4 | -27 | 2033-11-25T02:08:15.573Z |
| Blotemonth | 5 | -26 | 2033-11-26T02:08:05.078Z |
| Blotemonth | 6 | -25 | 2033-11-27T02:07:56.310Z |
| Blotemonth | 7 | -24 | 2033-11-28T02:07:49.263Z |
| Blotemonth | 8 | -23 | 2033-11-29T02:07:43.935Z |
| Blotemonth | 9 | -22 | 2033-11-30T02:07:40.320Z |
| Blotemonth | 10 | -21 | 2033-12-01T02:07:38.410Z |
| Blotemonth | 11 | -20 | 2033-12-02T02:07:38.196Z |
| Blotemonth | 12 | -19 | 2033-12-03T02:07:39.668Z |
| Blotemonth | 13 | -18 | 2033-12-04T02:07:42.816Z |
| Blotemonth | 14 | -17 | 2033-12-05T02:07:47.627Z |
| Blotemonth | 15 | -16 | 2033-12-06T02:07:54.086Z |
| Blotemonth | 16 | -15 | 2033-12-07T02:08:02.178Z |
| Blotemonth | 17 | -14 | 2033-12-08T02:08:11.887Z |
| Blotemonth | 18 | -13 | 2033-12-09T02:08:23.193Z |
| Blotemonth | 19 | -12 | 2033-12-10T02:08:36.078Z |
| Blotemonth | 20 | -11 | 2033-12-11T02:08:50.520Z |
| Blotemonth | 21 | -10 | 2033-12-12T02:09:06.497Z |
| Blotemonth | 22 | -9 | 2033-12-13T02:09:23.987Z |
| Blotemonth | 23 | -8 | 2033-12-14T02:09:42.963Z |
| Blotemonth | 24 | -7 | 2033-12-15T02:10:03.401Z |
| Blotemonth | 25 | -6 | 2033-12-16T02:10:25.273Z |
| Blotemonth | 26 | -5 | 2033-12-17T02:10:48.551Z |
| Blotemonth | 27 | -4 | 2033-12-18T02:11:13.206Z |
| Blotemonth | 28 | -3 | 2033-12-19T02:11:39.207Z |
| Blotemonth | 29 | -2 | 2033-12-20T02:12:06.524Z |
| Blotemonth | 30 | -1 | 2033-12-21T02:12:35.123Z |
| Ereryule | 1 | 0 | 2033-12-22T02:13:04.973Z |
| Ereryule | 2 | 1 | 2033-12-23T02:13:36.038Z |
| Ereryule | 3 | 2 | 2033-12-24T02:14:08.286Z |
| Ereryule | 4 | 3 | 2033-12-25T02:14:41.680Z |
| Ereryule | 5 | 4 | 2033-12-26T02:15:16.184Z |
| Ereryule | 6 | 5 | 2033-12-27T02:15:51.764Z |
| Ereryule | 7 | 6 | 2033-12-28T02:16:28.381Z |
| Ereryule | 8 | 7 | 2033-12-29T02:17:05.998Z |
| Ereryule | 9 | 8 | 2033-12-30T02:17:44.579Z |
| Ereryule | 10 | 9 | 2033-12-31T02:18:24.085Z |
| Ereryule | 11 | 10 | 2034-01-01T02:19:04.480Z |
| Ereryule | 12 | 11 | 2034-01-02T02:19:45.725Z |
| Ereryule | 13 | 12 | 2034-01-03T02:20:27.781Z |
| Ereryule | 14 | 13 | 2034-01-04T02:21:10.613Z |
| Ereryule | 15 | 14 | 2034-01-05T02:21:54.181Z |
| Ereryule | 16 | 15 | 2034-01-06T02:22:38.450Z |
| Ereryule | 17 | 16 | 2034-01-07T02:23:23.381Z |
| Ereryule | 18 | 17 | 2034-01-08T02:24:08.938Z |
| Ereryule | 19 | 18 | 2034-01-09T02:24:55.085Z |
| Ereryule | 20 | 19 | 2034-01-10T02:25:41.786Z |
| Ereryule | 21 | 20 | 2034-01-11T02:26:29.006Z |
| Ereryule | 22 | 21 | 2034-01-12T02:27:16.711Z |
| Ereryule | 23 | 22 | 2034-01-13T02:28:04.866Z |
| Ereryule | 24 | 23 | 2034-01-14T02:28:53.439Z |
| Ereryule | 25 | 24 | 2034-01-15T02:29:42.397Z |
| Ereryule | 26 | 25 | 2034-01-16T02:30:31.709Z |
| Ereryule | 27 | 26 | 2034-01-17T02:31:21.344Z |
| Ereryule | 28 | 27 | 2034-01-18T02:32:11.272Z |
| Ereryule | 29 | 28 | 2034-01-19T02:33:01.466Z |

## Consecutive2032/33 and2033/34 comparison

| Following year | Classification evidence | Raw k/night | Correct independently aligned name/night | Signed coordinate |
| ---: | --- | --- | --- | --- |
| 1612 | INTERCALARY: USER-SUPPLIED INDEPENDENT EXPECTATION | -4800/18 | UNRESOLVED | UNRESOLVED |
| 1756 | INTERCALARY: USER-SUPPLIED INDEPENDENT EXPECTATION | -3019/18 | UNRESOLVED | UNRESOLVED |
| 1966 | INTERCALARY: USER-SUPPLIED INDEPENDENT EXPECTATION | -422/28 | UNRESOLVED | UNRESOLVED |
| 2003 | INTERCALARY: USER-SUPPLIED INDEPENDENT EXPECTATION | 36/17 | UNRESOLVED | UNRESOLVED |
| 2015 | INTERCALARY: USER-SUPPLIED INDEPENDENT EXPECTATION | 184/30 | UNRESOLVED | UNRESOLVED |
| 2033 | INTERCALARY: PRIOR PROJECT EXPECTATION (not external historical validation) | 407/19 | UNRESOLVED | UNRESOLVED |
| 2034 | NORMAL: USER INDEPENDENTLY VERIFIED | 419/30 | Blotemonth 30 | -1 |

For2033 the December2032 solstice placement is recalculated Night19, but its Ereryule identity is unresolved independently of production anchors. The2033 intercalary classification is retained as a prior project expectation. For2034 the December2033 solstice is now independently aligned Blotemonth30 at coordinate-1 and independently supplied Normal. These are consecutive facts, not permission to infer all intermediate month names.

## Full continuous timeline across2033

| k | Name evidence | Opening UTC | End UTC | Nights | Identifying Full Moon UTC | Full Moon night |
| ---: | --- | --- | --- | ---: | --- | ---: |
| 407 | UNRESOLVED | 2032-12-03T02:07:40.340Z | 2033-01-01T02:19:14.581Z | 29 | 2032-12-16T20:48:55.504Z | 14 |
| 408 | UNRESOLVED | 2033-01-01T02:19:14.581Z | 2033-01-31T02:43:28.127Z | 30 | 2033-01-15T13:07:00.646Z | 15 |
| 409 | UNRESOLVED | 2033-01-31T02:43:28.127Z | 2033-03-02T03:08:42.130Z | 30 | 2033-02-14T07:04:01.409Z | 15 |
| 410 | UNRESOLVED | 2033-03-02T03:08:42.130Z | 2033-03-31T03:33:36.146Z | 29 | 2033-03-16T01:37:14.033Z | 14 |
| 411 | UNRESOLVED | 2033-03-31T03:33:36.146Z | 2033-04-30T04:04:10.576Z | 30 | 2033-04-14T19:17:18.277Z | 15 |
| 412 | UNRESOLVED | 2033-04-30T04:04:10.576Z | 2033-05-29T04:35:09.949Z | 29 | 2033-05-14T10:42:41.768Z | 15 |
| 413 | UNRESOLVED | 2033-05-29T04:35:09.949Z | 2033-06-28T04:49:30.435Z | 30 | 2033-06-12T23:19:09.190Z | 15 |
| 414 | UNRESOLVED | 2033-06-28T04:49:30.435Z | 2033-07-27T04:31:59.388Z | 29 | 2033-07-12T09:28:30.480Z | 15 |
| 415 | UNRESOLVED | 2033-07-27T04:31:59.388Z | 2033-08-26T03:51:32.873Z | 30 | 2033-08-10T18:07:34.365Z | 15 |
| 416 | UNRESOLVED | 2033-08-26T03:51:32.873Z | 2033-09-24T03:06:56.861Z | 29 | 2033-09-09T02:20:21.800Z | 14 |
| 417 | UNRESOLVED | 2033-09-24T03:06:56.861Z | 2033-10-24T02:28:22.698Z | 30 | 2033-10-08T10:57:59.767Z | 15 |
| 418 | UNRESOLVED | 2033-10-24T02:28:22.698Z | 2033-11-22T02:08:57.424Z | 29 | 2033-11-06T20:32:01.445Z | 14 |
| 419 | Blotemonth: supplied | 2033-11-22T02:08:57.424Z | 2033-12-22T02:13:04.973Z | 30 | 2033-12-06T07:22:00.790Z | 15 |
| 420 | Ereryule: supplied | 2033-12-22T02:13:04.973Z | 2034-01-20T02:33:51.896Z | 29 | 2034-01-04T19:47:04.816Z | 14 |
| 421 | UNRESOLVED | 2034-01-20T02:33:51.896Z | 2034-02-19T02:59:22.607Z | 30 | 2034-02-03T10:04:33.887Z | 15 |

The timeline preserves all months through the two solstices and into the following renewal. The intercalary year is supplied/previously expected, but the physical sequence itself is not regenerated differently when leap status changes. Intercalation determines naming/alignment, not the existence of these continuous lunar months. Claiming which2033 month was inserted requires a naming/year-ownership policy. We do not propagate the new2034 label backward using the old Afteryule system.

## What currently defines the names?

- ALREADY IMPLEMENTED: approved1601 seed, continuous29/30night regulation, identifying Full Moon k, numbered-night containment, and the separate Night30 crescent override. These do not assign recurring historical month names.
- PREVIOUS PRODUCTION ASSUMPTION: first New Moon after solstice -> following Full Moon identifies Afteryule; corrected year anchors plus leap status select12/13 names, inserting Threelitha. This remains production behavior and is not used to label this audit.
- INDEPENDENTLY SUPPLIED CALENDAR IDENTIFICATION: the December2033 end-month is Blotemonth and following renewal Ereryule;2034 normal. This resolves that local pair only.
- NEW RULE/EVIDENCE REQUIRED: specify a recurring, independently justified Ereryule lunation identification, a year/naming seed and ownership convention, and how intercalation changes the name progression. A single calibrated pair plus anonymous numbered nights does not uniquely determine599 named seasons. Inferring names from the leap threshold being tested would be circular.

##1966 evidentiary review

The1966 raw Night28 is reproduced. The earlier audit called it Ereryule by taking the Full Moon immediately before the production Afteryule identifying Full Moon. That was inherited production-anchor adjacency, not independently supplied month identity. Its supplied intercalary expectation remains valid as evidence, but Ereryule28 and signed+27 remain UNRESOLVED under this audit. If independent Ereryule identity is later supplied, comparing it to2034 Blotemonth30/-1 would be meaningful and noncontradictory.

## Reassessment of the anonymous threshold dataset

Of599 solstice cases: independently aligned Ereryule=0; Blotemonth=1; another month=0; unresolved=598. These count only the new independently supplied local identity; the Ereryule month itself begins after the calibrated solstice and contains no audited winter solstice. The previous neutral reports did not actually assign all599 names, but treating their raw threshold results or2034 as an Ereryule counterexample was unsupported. This report corrects that interpretation while preserving the numerical data.

Only one named solstice calibration is established here, and it is a Normal case at-1. No clean named-Ereryule threshold can be established or refuted from one calibrated pair. The2034 anonymous-Night30 Normal case is specifically NOT a counterexample to a late-Ereryule intercalation rule. Previously supplied intercalary classifications without named-month identity cannot fill that gap. No universal threshold is evaluated or adopted.

## Reproduction and validation

`node scripts/audit-blotemonth-ereryule-alignment.mjs`. All seven solstices are recalculated; containing months are rebuilt from accepted CSV starts/k and checked for exact end/length matches,29/30length, all prior raw-night placements, interval continuity, and unchanged source/accepted-data hashes. Names and signed coordinates are stored separately from raw nights. Only the user-calibrated pair receives names. All other identities explicitly remain UNRESOLVED. Full numbered nights and astronomical conjunctions for the three surrounding months and entire transition are in JSON. Previous audit files and production behavior are unchanged.
