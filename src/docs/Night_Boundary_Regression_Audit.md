# Initial regression failure audit

The first full run after implementation retained every original assertion: 117 tests, 77 failures.
No tests were skipped. Each initial failure is classified below; equivalent boundary, counting,
month/year and week tests were migrated to the new solar events.

| Original test | Classification | Explanation |
| --- | --- | --- |
| Local day and night boundaries uses local midnight without a sunset for 2026-06-21T12:00:00+02:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Local day and night boundaries uses local midnight without a sunset for 2026-12-21T12:00:00+01:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Local day and night boundaries changes fallback nights exactly at local midnight | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Local day and night boundaries uses midnight until the first returning sunset occurs | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Local day and night boundaries uses midnight on the first missing-sunset day despite an earlier sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month opening with real astronomy opens at June 30 local midnight during Tromso's polar summer | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month night counting with real astronomy counts 2026-06-30T00:00:00+02:00 as Night 1 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month night counting with real astronomy counts 2026-06-30T12:00:00+02:00 as Night 1 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month night counting with real astronomy counts 2026-06-30T23:59:59.999+02:00 as Night 1 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month night counting with real astronomy counts 2026-07-01T00:00:00+02:00 as Night 2 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar month night counting with real astronomy counts 2026-07-02T00:00:00+02:00 as Night 3 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights since a Holytide anchor counts 2026-06-30T00:00:00+02:00 as 0 nights since the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights since a Holytide anchor counts 2026-06-30T12:00:00+02:00 as 0 nights since the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights since a Holytide anchor counts 2026-07-01T00:00:00+02:00 as 1 nights since the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights since a Holytide anchor counts 2026-07-02T00:00:00+02:00 as 2 nights since the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights until a Holytide anchor counts 2026-06-30T00:00:00+02:00 as 2 nights until the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights until a Holytide anchor counts 2026-06-30T12:00:00+02:00 as 2 nights until the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights until a Holytide anchor counts 2026-07-01T00:00:00+02:00 as 1 nights until the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar nights until a Holytide anchor counts 2026-07-02T00:00:00+02:00 as 0 nights until the anchor | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar week counting with real astronomy counts the week at local midnight on 2026-06-30 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar week counting with real astronomy counts the week at local midnight on 2026-07-02 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar week counting with real astronomy counts the week at local midnight on 2026-07-07 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Polar week counting with real astronomy counts the week at local midnight on 2026-07-08 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the continuous weekday sequence at polar midnight for 2026-06-30T00:00:00+02:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the continuous weekday sequence at polar midnight for 2026-06-30T23:59:59.999+02:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the continuous weekday sequence at polar midnight for 2026-07-01T00:00:00+02:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the sunset weekday transition in Los Angeles for 2026-09-26T18:39:37.814-07:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the sunset weekday transition in Los Angeles for 2026-09-26T18:39:37.815-07:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Germanic weekdays at midnight and sunset boundaries preserves the sunset weekday transition in Los Angeles for 2026-09-26T18:39:37.816-07:00 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar summer month opening reckons 2026-06-29T23:59:59.999+02:00 through the complete calendar | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar summer month opening reckons 2026-06-30T00:00:00+02:00 through the complete calendar | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar summer month opening reckons 2026-07-01T00:00:00+02:00 through the complete calendar | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar winter month opening reckons 2026-12-23T23:59:59.999+01:00 during polar winter | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar winter month opening reckons 2026-12-24T00:00:00+01:00 during polar winter | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() across a polar winter month opening reckons 2026-12-25T00:00:00+01:00 during polar winter | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2026-05-15T22:00:00.000Z (Midnight) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2026-05-16T22:02:56.697Z (Sunset) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2026-05-18T22:00:00.000Z (Midnight) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2026-07-26T22:13:16.205Z (Sunset) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2026-11-27T23:00:00.000Z (Midnight) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Real polar sunset and midnight transitions counts exactly once at 2027-01-15T11:12:47.451Z (Sunset) | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the September 18 sunset becomes Weedmonth Night 23 one minute after sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the Weedmonth–Holymonth boundary begins Holymonth Night 1 exactly at sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the Weedmonth–Holymonth boundary remains Holymonth Night 1 one minute after sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the Germanic year boundary remains in Ereryule and the 2026 Germanic year one minute before sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the Germanic year boundary begins Afteryule Night 1 and the 2027 Germanic year exactly at sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the Germanic year boundary remains in Afteryule Night 1 and the 2027 Germanic year one minute after sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at an Afteryule opening in February remains Ereryule Night 30 one minute before the February opening | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at an Afteryule opening in February begins Afteryule Night 1 in February exactly at sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at an Afteryule opening in February remains Afteryule Night 1 one minute after the February opening | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() for a normal Germanic year returns the agreed 12-month sequence for the 2026 Germanic year | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Calendar.reckon() for leap Germanic years returns the agreed 13-month sequence for the 2025 Germanic year | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Calendar.reckon() for leap Germanic years returns the agreed 13-month sequence for the 2028 Germanic year | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Calendar.reckon() at the 2025 leap-month boundaries transition into Threelitha begins Threelitha Night 1 exactly at sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the 2025 leap-month boundaries transition into Threelitha remains Threelitha Night 1 one minute after sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the 2025 leap-month boundaries transition out of Threelitha begins Afterlitha Night 1 exactly at sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at the 2025 leap-month boundaries transition out of Threelitha remains Afterlitha Night 1 one minute after sunset | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at a regular moon-name transition changes from Grain Moon to Barley Moon without changing the Germanic date | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Calendar.reckon() at 2028 leap-moon transitions transition from Leapmoon to Lithamoon ends Leapmoon without changing the Germanic date | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Calendar.reckon() at the Week 8 countdown transition changes from Week 8 to countdown while preserving the weekly rhythm | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Yule boundary approaches Yule from Winter Nights one minute before the boundary | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Yule boundary switches anchors and resets the count exactly at Yule | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Yule boundary keeps the new anchors one minute after Yule begins | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Easter boundary approaches Easter from Yule one minute before the boundary | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Easter boundary switches anchors and resets the count exactly at Easter | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() at 2026 Holytide boundaries Easter boundary keeps the new anchors one minute after Easter begins | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() between Easter and Midsummer in leap year 2025 changes after Week 8 without resetting the seven-night rhythm | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Calendar.reckon() between Easter and Midsummer in leap year 2025 continues the countdown while the leap month is in progress | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Tromso complete-year boundary consistency advances weekdays once at every boundary in 2025 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Tromso complete-year boundary consistency advances weekdays once at every boundary in 2026 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Tromso complete-year boundary consistency assigns and traverses every local-day boundary in 2025 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Tromso complete-year boundary consistency assigns and traverses every local-day boundary in 2026 | Obsolete boundary expectation | Encoded sunset or midnight as the effective night boundary; replaced by equivalent solar-position event assertions. |
| Tromso complete Germanic years checks every month and counted night in Germanic year 2025 | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Tromso complete Germanic years checks every month and counted night in Germanic year 2026 | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Tromso complete Germanic years changes Germanic year exactly at 2025-01-13T23:00:00.000Z | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Tromso complete Germanic years changes Germanic year exactly at 2026-02-01T13:32:35.310Z | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |
| Tromso complete Germanic years changes Germanic year exactly at 2027-01-22T12:28:45.608Z | Expected output change | Fixed night number or opening timestamp changes with the new boundary; lunar and year rules are unchanged. |

Totals: {"Obsolete boundary expectation":67,"Expected output change":10}. No actual regression was identified in that initial failure set.

## Migrated ordinary-location event fixtures

These preserve offsets (before/at/after) from their owning solar-cycle events.
New physical event altitudes are separately verified in the position-based tests.
Lunation timestamps are not migrated.

| Old sunset-based fixture | New boundary fixture |
| --- | --- |
| 2026-09-18T18:49:53.927-07:00 | 2026-09-19T03:13:54.177Z |
| 2026-09-18T18:51:53.927-07:00 | 2026-09-19T03:15:54.177Z |
| 2026-09-26T18:38:37.815-07:00 | 2026-09-27T03:01:59.137Z |
| 2026-09-26T18:39:37.815-07:00 | 2026-09-27T03:02:59.137Z |
| 2026-09-26T18:40:37.815-07:00 | 2026-09-27T03:03:59.137Z |
| 2027-01-21T17:06:57.103-08:00 | 2027-01-22T02:34:18.707Z |
| 2026-02-02T01:19:07.586Z | 2026-02-02T02:44:56.140Z |
| 2027-01-22T01:07:57.103Z | 2027-01-22T02:35:18.707Z |
| 2027-01-21T17:07:57.103-08:00 | 2027-01-22T02:35:18.707Z |
| 2028-01-12T00:58:12.515Z | 2028-01-12T02:26:51.259Z |
| 2027-01-21T17:08:57.103-08:00 | 2027-01-22T02:36:18.707Z |
| 2026-02-01T17:18:07.586-08:00 | 2026-02-02T02:43:56.140Z |
| 2026-02-01T17:19:07.586-08:00 | 2026-02-02T02:44:56.140Z |
| 2026-02-01T17:20:07.586-08:00 | 2026-02-02T02:45:56.140Z |
| 2025-01-14T01:00:43.157Z | 2025-01-14T02:29:03.035Z |
| 2029-01-30T01:16:24.847Z | 2029-01-30T02:42:35.578Z |
| 2025-07-10T20:01:53.798-07:00 | 2025-07-11T04:44:22.787Z |
| 2025-07-10T20:02:53.798-07:00 | 2025-07-11T04:45:22.787Z |
| 2025-07-11T03:02:53.798Z | 2025-07-11T04:45:22.787Z |
| 2025-07-10T20:03:53.798-07:00 | 2025-07-11T04:46:22.787Z |
| 2025-08-08T19:41:59.166-07:00 | 2025-08-09T04:15:16.892Z |
| 2025-08-08T19:42:59.166-07:00 | 2025-08-09T04:16:16.892Z |
| 2025-08-09T02:42:59.166Z | 2025-08-09T04:16:16.892Z |
| 2025-08-08T19:43:59.166-07:00 | 2025-08-09T04:17:16.892Z |
| 2026-06-27T03:04:36.505Z | 2026-06-27T04:49:34.497Z |
| 2026-06-27T03:03:36.505Z | 2026-06-27T04:48:34.497Z |
| 2026-07-04T03:05:27.508Z | 2026-07-04T04:49:30.191Z |
| 2026-06-20T03:03:29.011Z | 2026-06-20T04:48:41.847Z |
| 2026-07-04T03:04:27.508Z | 2026-07-04T04:48:30.191Z |
| 2026-02-02T01:18:07.586Z | 2026-02-02T02:43:56.140Z |
| 2026-02-02T01:20:07.586Z | 2026-02-02T02:45:56.140Z |
| 2026-05-02T02:33:06.085Z | 2026-05-02T04:06:03.515Z |
| 2026-05-02T02:32:06.085Z | 2026-05-02T04:05:03.515Z |
| 2026-05-02T02:34:06.085Z | 2026-05-02T04:07:03.515Z |
| 2025-04-13T02:18:25.766Z | 2025-04-13T03:46:03.499Z |
