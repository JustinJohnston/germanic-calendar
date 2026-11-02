> Historical record: superseded by the accepted observational policy and production integration on November 1, 2026. The old angle/anchor conflict below no longer governs production. See [integration](Observational_Production_Integration.md).

# Production lunar integration: year-rule conflict

Production integration is paused at the dependency-audit stage under section 11
of the integration request: if the existing year/intercalation rules cannot
be mapped cleanly, document the conflict and stop before inventing a replacement.
No production code, astronomical policy, anchor, or leap predicate was changed
during this integration audit. The accepted experimental implementation and
its results remain intact.

## Verified conflict

The production calendar currently requires both:

1. The existing corrected Afteryule full moons delimit each Germanic year.
2. `225 < solsticeMoonCycleAngle < 350` determines leap status; normal years
   receive 12 names, leap years 13.

Those requirements disagree in some supported years. The year anchors enclose
13 lunations, but the solstice predicate returns false. Mapping the continuous
29/30-night months by identifying full-moon k therefore gives 13 months and
only 12 normal-year names. Changing month starts does not change this k count.

The current production API already throws in these cases, before integration:

| Germanic year | Start k | End k (exclusive) | Lunations | Solstice cycle angle | Leap predicate |
| --- | ---: | ---: | ---: | ---: | --- |
| 1623 | −4663 | −4650 | 13 | 224.47093663198245° | false |
| 1643 | −4416 | −4403 | 13 | 358.2778992999531° | false |
| 1966 | −421 | −408 | 13 | 350.82495721734335° | false |

For each row, `getGermanicYearMonths` throws:

```text
Germanic month count does not match full moon count.
```

Astronomical anchor instants (UTC):

| Year | Starting full moon | Ending full moon |
| --- | --- | --- |
| 1623 | 1623-01-16T16:18:40.769Z | 1624-02-04T12:52:22.468Z |
| 1643 | 1643-01-05T01:45:02.577Z | 1644-01-23T21:31:43.300Z |
| 1966 | 1966-01-07T05:16:01.335Z | 1967-01-26T06:40:23.799Z |

A preliminary astronomical audit of 1601–2199 identified twelve years with
this mismatch: **1623, 1643, 1737, 1757, 1776, 1795, 1852, 1871, 1966,
2109, 2129, 2148**. The three examples above were then verified directly
through the current public year-boundary, leap-status and month-mapping APIs.

## Reproduction

At the project default location:

```js
const location = {
    latitude: 34.2257,
    longitude: -117.189,
    timeZone: 'America/Los_Angeles'
};
const date = new Date('1623-06-15T12:00:00Z');
const boundaries = Calendar.getGermanicYearBoundaries(date, location);

boundaries.end.k - boundaries.start.k; // 13
Calendar.isLeapYear(date, location, boundaries); // false
Calendar.getGermanicYearMonths(date, location, boundaries); // throws
```

Relevant code is `getGermanicYearBoundaries` (including its end-anchor
correction), `isLeapYear`, and `getGermanicYearMonths` in Calendar.js.
The current correction handles a leap year with only 12 nominal lunations,
but does not reconcile a normal year spanning 13.

## Decision required before integration

The existing rules do not specify which requirement takes precedence in these
cases. Preserving the current anchors and all enclosed months would require
revising intercalation status or the normal naming rule. Preserving the
current leap predicate and 12/13-name counts would require revising the year
anchor selection/correction. Either is an additional calendar-policy decision.

The unnamed experimental sequence does not resolve this naming/year conflict;
its acceptance therefore does not select one of those policies. No month
is dropped, renamed, duplicated, or reanchored to conceal the mismatch.

One requested diagnostic relationship was also checked independently against
the accepted CSV: **all 297 default-location Night-16 cases immediately follow
a crescent override**. There were zero exceptions. This confirms that no
additional Night-16 correction is needed and is separate from the year issue.

No new production long-run comparison has been claimed or performed: the
integration has not been implemented. Existing 120-test results belong to
the preceding experimental task; this audit made only this documentation change.
