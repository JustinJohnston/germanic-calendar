// Archived pre-integration expectations for the legacy/experimental core only.
// Production policy is covered by Calendar.production.test.js.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CalendarCore as Calendar } from "./CalendarCore.js";

const DEFAULT_LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

describe("Local day and night boundaries", () => {
    afterEach(() => vi.restoreAllMocks());

    it.each([
        ["2026-03-08T12:00:00-07:00", "2026-03-08T08:00:00Z", "2026-03-09T07:00:00Z"],
        ["2026-11-01T12:00:00-08:00", "2026-11-01T07:00:00Z", "2026-11-02T08:00:00Z"],
    ])("finds local midnights across DST for %s", (input, start, end) => {
        expect(Calendar.getLocalDayBounds(new Date(input), DEFAULT_LOCATION))
            .toEqual({ start: new Date(start), end: new Date(end) });
    });

});

describe("Germanic week anchors", () => {
    it("uses Summer as the seasonal anchor for Easter", () => {
        const anchor = Calendar.getGermanicWeekPhaseAnchor({
            name: "Easter",
        });

        expect(anchor).toEqual({
            type: "season",
            name: "Summer",
        });
    });
});

describe("Germanic month boundaries", () => {
    const months = [
        {
            name: "Afteryule",
            start: { date: new Date("2026-01-03T01:00:00Z") },
        },
        {
            name: "Cakemonth",
            start: { date: new Date("2026-02-01T01:00:00Z") },
        },
    ];

    const boundaries = {
        endSunset: {
            date: new Date("2026-03-03T01:00:00Z"),
        },
    };

    it("keeps the previous month just before the opening boundary", () => {
        const date = new Date("2026-02-01T00:59:59.999Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Afteryule");
    });

    it("starts the new month exactly at the opening boundary", () => {
        const date = new Date("2026-02-01T01:00:00.000Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Cakemonth");
    });

    it("keeps the new month just after the opening boundary", () => {
        const date = new Date("2026-02-01T01:00:00.001Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Cakemonth");
    });
});

describe("Germanic month opening boundary", () => {
    // Invented times that make the distance comparisons easy to check.
    const previousSunset = {
        date: new Date("2026-02-01T18:00:00Z"),
    };

    const nextSunset = {
        date: new Date("2026-02-02T18:00:00Z"),
    };

    beforeEach(() => {
        vi.spyOn(Calendar, "getGermanicNightStart")
            .mockReturnValue(previousSunset);

        vi.spyOn(Calendar, "getNextGermanicNightStart")
            .mockReturnValue(nextSunset);
    });

    afterEach(() => {
        // Restore real astronomy functions for other tests.
        vi.restoreAllMocks();
    });

    it("chooses the earlier boundary when it is closer", () => {
        // 4 hours after the previous boundary; 20 before the next.
        const fullMoon = {
            date: new Date("2026-02-01T22:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, DEFAULT_LOCATION);

        expect(start).toEqual(previousSunset);
        expect(Calendar.getGermanicNightStart)
            .toHaveBeenCalledWith(fullMoon.date, DEFAULT_LOCATION);
        expect(Calendar.getNextGermanicNightStart)
            .toHaveBeenCalledWith(fullMoon.date, DEFAULT_LOCATION);
    });

    it("chooses the next boundary when it is closer", () => {
        // 20 hours after the previous boundary; 4 before the next.
        const fullMoon = {
            date: new Date("2026-02-02T14:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, null);

        expect(start).toEqual(nextSunset);
    });

    it("chooses the previous boundary when both are equally close", () => {
        // Exactly 12 hours from either boundary.
        const fullMoon = {
            date: new Date("2026-02-02T06:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, null);

        expect(start).toEqual(previousSunset);
    });
});

describe("Month transition with real astronomy", () => {
    
    const location = DEFAULT_LOCATION;

    it("starts the new month and Night 1 at its opening boundary", () => {
        const date = new Date("2026-06-15T12:00:00Z");

        const boundaries = Calendar.getGermanicYearBoundaries(
            date, location
        );

        const months = Calendar.getGermanicYearMonths(
            date, location, boundaries
        );

        // Choose the second month so both sides are in the same year.
        const previousMonth = months[0];
        const nextMonth = months[1];
        const openingTime = nextMonth.start.date.getTime();

        const before = new Date(openingTime - 1);
        const at = new Date(openingTime);
        const after = new Date(openingTime + 1);

        expect(Calendar.getGermanicMonth(before, location).name)
            .toBe(previousMonth.name);

        for (const instant of [at, after]) {
            const context =
                `Opening boundary: ${at.toISOString()}, ` +
                `input: ${instant.toISOString()}`;

            expect(
                Calendar.getGermanicMonth(instant, location).name,
                context
            ).toBe(nextMonth.name);

            expect(
                Calendar.getGermanicNightNumber(instant, location),
                context
            ).toBe(1);
        }
    });
});

describe("Calendar.reckon()", () => {
    it("reckons September 18, 2026 at 5:40 p.m. as Weedmonth Night 22", () => {
        const location = DEFAULT_LOCATION;

        const date = new Date("2026-09-18T17:40:00-07:00");

        const result = Calendar.reckon(date, location);

        // Offline reckoning:
        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(22);
    });
});

describe("Calendar.reckon() at the September 18 boundary", () => {
    const location = DEFAULT_LOCATION;

    // Expected night numbers follow our agreed offline reckoning.

    it("remains Weedmonth Night 22 one minute before boundary", () => {
        const date = new Date("2026-09-19T03:13:54.177Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(22);
    });

    it("becomes Weedmonth Night 23 one minute after boundary", () => {
        const date = new Date("2026-09-19T03:15:54.177Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(23);
    });
});

describe("Calendar.reckon() at the Weedmonth–Holymonth boundary", () => {
    const location = DEFAULT_LOCATION;

    // Agreed reckoning: Weedmonth Night 30 becomes Holymonth Night 1.

    it("remains Weedmonth Night 30 one minute before boundary", () => {
        const date = new Date("2026-09-27T03:01:59.137Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(30);
    });

    it("begins Holymonth Night 1 exactly at boundary", () => {
        const date = new Date("2026-09-27T03:02:59.137Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Holymonth");
        expect(result.germanicNightNumber).toBe(1);
    });

    it("remains Holymonth Night 1 one minute after boundary", () => {
        const date = new Date("2026-09-27T03:03:59.137Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Holymonth");
        expect(result.germanicNightNumber).toBe(1);
    });
});

describe("Calendar.reckon() at the Germanic year boundary", () => {
    const location = DEFAULT_LOCATION;

    // The 2027 Germanic year begins at the boundary closest to its
    // identifying Afteryule Full Moon.
    //
    // Opening boundary:
    //
    // Agreed reckoning:
    // Ereryule Night 29 becomes Afteryule Night 1.

    it("remains in Ereryule and the 2026 Germanic year one minute before boundary", () => {
        const date = new Date("2027-01-22T02:34:18.707Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Ereryule");
        expect(result.germanicNightNumber).toBe(29);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T02:44:56.140Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2027-01-22T02:35:18.707Z");
    });

    it("begins Afteryule Night 1 and the 2027 Germanic year exactly at boundary", () => {
        const date = new Date("2027-01-22T02:35:18.707Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2027);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2027-01-22T02:35:18.707Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2028-01-12T02:26:51.259Z");
    });

    it("remains in Afteryule Night 1 and the 2027 Germanic year one minute after boundary", () => {
        const date = new Date("2027-01-22T02:36:18.707Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2027);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2027-01-22T02:35:18.707Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2028-01-12T02:26:51.259Z");
    });
});

describe("Calendar.reckon() at an Afteryule opening in February", () => {
    const location = DEFAULT_LOCATION;

    // Opening boundary:
    //
    // so its final night is Night 30.

    it("remains Ereryule Night 30 one minute before the February opening", () => {
        const date = new Date("2026-02-02T02:43:56.140Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Ereryule");
        expect(result.germanicNightNumber).toBe(30);
        expect(result.germanicYear).toBe(2025);

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2026-02-02T02:44:56.140Z");
    });

    it("begins Afteryule Night 1 in February exactly at boundary", () => {
        const date = new Date("2026-02-02T02:44:56.140Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T02:44:56.140Z");
    });

    it("remains Afteryule Night 1 one minute after the February opening", () => {
        const date = new Date("2026-02-02T02:45:56.140Z");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T02:44:56.140Z");
    });
});

describe("Calendar.reckon() for a normal Germanic year", () => {
    const location = DEFAULT_LOCATION;

    it("returns the agreed 12-month sequence for the 2026 Germanic year", () => {
        // This date falls within the Germanic year that opens
        // February 1, 2026, and ends January 21, 2027.
        const date = new Date("2026-06-15T12:00:00Z");

        const result = Calendar.reckon(date, location);

        const monthNames =
            result.germanicYearMonths.map((month) => month.name);

        expect(result.germanicYear).toBe(2026);
        expect(result.leapYear).toBe(false);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T02:44:56.140Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2027-01-22T02:35:18.707Z");

        expect(result.germanicYearMonths).toHaveLength(12);

        expect(monthNames).toEqual([
            "Afteryule",
            "Cakemonth",
            "Hrethemonth",
            "Eastermonth",
            "Threemilkmonth",
            "Ererlitha",
            "Afterlitha",
            "Weedmonth",
            "Holymonth",
            "Winterfull",
            "Blotemonth",
            "Ereryule",
        ]);
    });
});

describe("Calendar.reckon() for leap Germanic years", () => {
    const location = DEFAULT_LOCATION;

    const expectedMonthNames = [
        "Afteryule",
        "Cakemonth",
        "Hrethemonth",
        "Eastermonth",
        "Threemilkmonth",
        "Ererlitha",
        "Threelitha",
        "Afterlitha",
        "Weedmonth",
        "Holymonth",
        "Winterfull",
        "Blotemonth",
        "Ereryule",
    ];

    const leapYearCases = [
        {
            germanicYear: 2025,
            date: "2025-07-01T12:00:00Z",
            startSunset: "2025-01-14T02:29:03.035Z",
            endSunset: "2026-02-02T02:44:56.140Z",
        },
        {
            germanicYear: 2028,
            date: "2028-07-01T12:00:00Z",
            startSunset: "2028-01-12T02:26:51.259Z",
            endSunset: "2029-01-30T02:42:35.578Z",
        },
    ];

    it.each(leapYearCases)(
        "returns the agreed 13-month sequence for the $germanicYear Germanic year",
        ({ germanicYear, date, startSunset, endSunset }) => {
            const result = Calendar.reckon(
                new Date(date),
                location
            );

            const monthNames =
                result.germanicYearMonths.map(
                    (month) => month.name
                );

            expect(result.germanicYear).toBe(germanicYear);
            expect(result.leapYear).toBe(true);

            expect(
                result.boundaries.startSunset.date.toISOString()
            ).toBe(startSunset);

            expect(
                result.boundaries.endSunset.date.toISOString()
            ).toBe(endSunset);

            expect(result.germanicYearMonths).toHaveLength(13);
            expect(monthNames).toEqual(expectedMonthNames);

            expect(monthNames[5]).toBe("Ererlitha");
            expect(monthNames[6]).toBe("Threelitha");
            expect(monthNames[7]).toBe("Afterlitha");
        }
    );
});

describe("Calendar.reckon() at the 2025 leap-month boundaries", () => {
    const location = DEFAULT_LOCATION;

    describe("transition into Threelitha", () => {
        // Ererlitha Night 30 becomes Threelitha Night 1.

        it("remains Ererlitha Night 30 one minute before boundary", () => {
            const date =
                new Date("2025-07-11T04:44:22.787Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Ererlitha");
            expect(result.germanicNightNumber).toBe(30);
        });

        it("begins Threelitha Night 1 exactly at boundary", () => {
            const date =
                new Date("2025-07-11T04:45:22.787Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(1);

            expect(result.germanicMonth.start.date.toISOString())
                .toBe("2025-07-11T04:45:22.787Z");
        });

        it("remains Threelitha Night 1 one minute after boundary", () => {
            const date =
                new Date("2025-07-11T04:46:22.787Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(1);
        });
    });

    describe("transition out of Threelitha", () => {
        // Threelitha Night 29 becomes Afterlitha Night 1.

        it("remains Threelitha Night 29 one minute before boundary", () => {
            const date =
                new Date("2025-08-09T04:15:16.892Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(29);
        });

        it("begins Afterlitha Night 1 exactly at boundary", () => {
            const date =
                new Date("2025-08-09T04:16:16.892Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Afterlitha");
            expect(result.germanicNightNumber).toBe(1);

            expect(result.germanicMonth.start.date.toISOString())
                .toBe("2025-08-09T04:16:16.892Z");
        });

        it("remains Afterlitha Night 1 one minute after boundary", () => {
            const date =
                new Date("2025-08-09T04:17:16.892Z");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicMonth.name).toBe("Afterlitha");
            expect(result.germanicNightNumber).toBe(1);
        });
    });
});

describe("Calendar.reckon() at a regular moon-name transition", () => {
    const location = DEFAULT_LOCATION;

    // The New Moon occurs at 2026-09-11T03:26:48.814Z.
    //
    // Moon names follow New-Moon-to-New-Moon lunations.
    // Darkness begins 23.847 seconds after conjunction. Use +/-1 second
    // to isolate the moon-name transition within Weedmonth Night 14,
    // independently of the Germanic month boundary.

    it("changes from Grain Moon to Barley Moon without changing the Germanic date", () => {
        const beforeNewMoon =
            new Date("2026-09-10T20:26:47.814-07:00");

        const afterNewMoon =
            new Date("2026-09-10T20:26:49.814-07:00");

        const before = Calendar.reckon(
            beforeNewMoon,
            location
        );

        const after = Calendar.reckon(
            afterNewMoon,
            location
        );

        expect(before.moonName.name).toBe("Grain Moon");
        expect(after.moonName.name).toBe("Barley Moon");

        expect(before.germanicMonth.name).toBe("Weedmonth");
        expect(after.germanicMonth.name).toBe("Weedmonth");

        expect(before.germanicNightNumber).toBe(14);
        expect(after.germanicNightNumber).toBe(14);

        expect(before.germanicYear).toBe(2026);
        expect(after.germanicYear).toBe(2026);
    });
});

describe("Calendar.reckon() at 2028 leap-moon transitions", () => {
    const location = DEFAULT_LOCATION;

    describe("transition from Flower Moon to Leapmoon", () => {
        // New Moon:
        // June 22, 2028, at 18:27:27.658 UTC.
        //
        // The transition occurs within Ererlitha Night 16.

        it("begins Leapmoon without changing the Germanic date", () => {
            const beforeNewMoon =
                new Date("2028-06-22T18:26:27.658Z");

            const afterNewMoon =
                new Date("2028-06-22T18:28:27.658Z");

            const before = Calendar.reckon(
                beforeNewMoon,
                location
            );

            const after = Calendar.reckon(
                afterNewMoon,
                location
            );

            expect(before.leapYear).toBe(true);
            expect(after.leapYear).toBe(true);

            expect(before.moonName.name).toBe("Flower Moon");
            expect(after.moonName.name).toBe("Leapmoon");

            expect(before.germanicMonth.name).toBe("Ererlitha");
            expect(after.germanicMonth.name).toBe("Ererlitha");

            expect(before.germanicNightNumber).toBe(16);
            expect(after.germanicNightNumber).toBe(16);

            expect(before.germanicYear).toBe(2028);
            expect(after.germanicYear).toBe(2028);
        });
    });

    describe("transition from Leapmoon to Lithamoon", () => {
        // New Moon:
        // July 22, 2028, at 03:01:28.978 UTC.
        //
        // The new darkness boundary is later than this conjunction,
        // so the transition occurs within Threelitha Night 15.

        it("ends Leapmoon without changing the Germanic date", () => {
            const beforeNewMoon =
                new Date("2028-07-22T03:00:28.978Z");

            const afterNewMoon =
                new Date("2028-07-22T03:02:28.978Z");

            const before = Calendar.reckon(
                beforeNewMoon,
                location
            );

            const after = Calendar.reckon(
                afterNewMoon,
                location
            );

            expect(before.leapYear).toBe(true);
            expect(after.leapYear).toBe(true);

            expect(before.moonName.name).toBe("Leapmoon");
            expect(after.moonName.name).toBe("Lithamoon");

            expect(before.germanicMonth.name).toBe("Threelitha");
            expect(after.germanicMonth.name).toBe("Threelitha");

            expect(before.germanicNightNumber).toBe(15);
            expect(after.germanicNightNumber).toBe(15);

            expect(before.germanicYear).toBe(2028);
            expect(after.germanicYear).toBe(2028);
        });
    });
});

describe("Calendar.reckon() at the Week 8 countdown transition", () => {
    const location = DEFAULT_LOCATION;

    // Eight complete weeks after Easter are reached at boundary on
    // June 26, 2026:
    // 2026-06-27T04:49:34.497Z
    //
    // At that boundary, forward counting changes to a countdown
    // toward Midsummer. The continuous seven-night rhythm does
    // not reset.

    it("changes from Week 8 to countdown while preserving the weekly rhythm", () => {
        const beforeTransition =
            Calendar.reckon(
                new Date("2026-06-27T04:48:34.497Z"),
                location
            );

        const atTransition =
            Calendar.reckon(
                new Date("2026-06-27T04:49:34.497Z"),
                location
            );

        const followingWeek =
            Calendar.reckon(
                new Date("2026-07-04T04:49:30.191Z"),
                location
            );

        // The final night of Week 8 still uses forward reckoning.
        expect(beforeTransition.germanicWeekPhase.phase)
            .toBe("forward");

        expect(beforeTransition.germanicWeekPhase.weekNumber)
            .toBe(8);

        expect(beforeTransition.germanicWeekPhase.reckoningAnchor)
            .toEqual({
                type: "season",
                name: "Summer",
            });

        expect(beforeTransition.nightsSincePreviousHolytide)
            .toBe(55);

        expect(beforeTransition.germanicWeek.completeWeeks)
            .toBe(7);

        expect(beforeTransition.germanicWeek.nightsIntoWeek)
            .toBe(6);

        expect(beforeTransition.germanicWeek.start.date.toISOString())
            .toBe("2026-06-20T04:48:41.847Z");

        // The next boundary completes eight weeks and begins countdown.
        expect(atTransition.germanicWeekPhase.phase)
            .toBe("countdown");

        expect(atTransition.germanicWeekPhase.reckoningAnchor)
            .toEqual({
                type: "holytide",
                name: "Midsummer",
            });

        expect(atTransition.nightsSincePreviousHolytide)
            .toBe(56);

        expect(atTransition.nightsUntilNextHolytide)
            .toBe(32);

        expect(atTransition.germanicWeek.completeWeeks)
            .toBe(8);

        expect(atTransition.germanicWeek.nightsIntoWeek)
            .toBe(0);

        expect(atTransition.germanicWeekPhase.weeksUntil)
            .toBe(4);

        expect(atTransition.germanicWeekPhase.remainingNights)
            .toBe(4);

        expect(atTransition.germanicWeekday.name)
            .toBe("Washday");

        expect(atTransition.germanicWeek.start.date.toISOString())
            .toBe("2026-06-27T04:49:34.497Z");

        // Seven nights later, another week begins on the same
        // weekday marker and the countdown advances by one week.
        expect(followingWeek.germanicWeekPhase.phase)
            .toBe("countdown");

        expect(followingWeek.germanicWeek.completeWeeks)
            .toBe(9);

        expect(followingWeek.germanicWeek.nightsIntoWeek)
            .toBe(0);

        expect(followingWeek.germanicWeekPhase.weeksUntil)
            .toBe(3);

        expect(followingWeek.germanicWeekPhase.remainingNights)
            .toBe(4);

        expect(followingWeek.germanicWeekday.name)
            .toBe("Washday");

        expect(followingWeek.germanicWeek.start.date.toISOString())
            .toBe("2026-07-04T04:48:30.191Z");
    });
});

describe("Calendar.reckon() at 2026 Holytide boundaries", () => {
    const location = DEFAULT_LOCATION;

    function expectHolytideState(
        result,
        {
            previous,
            next,
            nightsSince,
            nightsUntil,
        }
    ) {
        expect(result.adjacentHolytides.previous.name)
            .toBe(previous);

        expect(result.adjacentHolytides.next.name)
            .toBe(next);

        expect(result.nightsSincePreviousHolytide)
            .toBe(nightsSince);

        expect(result.nightsUntilNextHolytide)
            .toBe(nightsUntil);
    }

    describe("Yule boundary", () => {
        // Yule opens with Afteryule at:
        // 2026-02-02T02:44:56.140Z
        //
        // Independent boundary count:
        // Closest-darkness selection moves Winter Nights one cycle earlier:
        // Nov 4 through Feb 1 gives 89 boundary intervals to Yule.
        // Yule to Easter = 89 boundary intervals.

        it("approaches Yule from Winter Nights one minute before the boundary", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T02:43:56.140Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Winter Nights",
                next: "Yule",
                nightsSince: 88,
                nightsUntil: 1,
            });

            expect(
                result.adjacentHolytides.next.start.date.toISOString()
            ).toBe("2026-02-02T02:44:56.140Z");
        });

        it("switches anchors and resets the count exactly at Yule", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T02:44:56.140Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Yule",
                next: "Easter",
                nightsSince: 0,
                nightsUntil: 89,
            });

            expect(result.germanicMonth.name).toBe("Afteryule");
            expect(result.germanicNightNumber).toBe(1);

            expect(
                result.adjacentHolytides.previous.start.date.toISOString()
            ).toBe("2026-02-02T02:44:56.140Z");

            expect(
                result.germanicMonth.start.date.toISOString()
            ).toBe("2026-02-02T02:44:56.140Z");
        });

        it("keeps the new anchors one minute after Yule begins", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T02:45:56.140Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Yule",
                next: "Easter",
                nightsSince: 0,
                nightsUntil: 89,
            });

            expect(result.germanicMonth.name).toBe("Afteryule");
            expect(result.germanicNightNumber).toBe(1);
        });
    });

    describe("Easter boundary", () => {
        // Easter opens with Eastermonth at:
        // 2026-05-02T04:06:03.515Z
        //
        // Independent boundary count:
        // Yule to Easter = 89 boundary intervals.
        // Easter to Midsummer = 88 boundary intervals.

        it("approaches Easter from Yule one minute before the boundary", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T04:05:03.515Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Yule",
                next: "Easter",
                nightsSince: 88,
                nightsUntil: 1,
            });

            expect(
                result.adjacentHolytides.next.start.date.toISOString()
            ).toBe("2026-05-02T04:06:03.515Z");
        });

        it("switches anchors and resets the count exactly at Easter", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T04:06:03.515Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Easter",
                next: "Midsummer",
                nightsSince: 0,
                nightsUntil: 88,
            });

            expect(result.germanicMonth.name).toBe("Eastermonth");
            expect(result.germanicNightNumber).toBe(1);

            expect(
                result.adjacentHolytides.previous.start.date.toISOString()
            ).toBe("2026-05-02T04:06:03.515Z");

            expect(
                result.germanicMonth.start.date.toISOString()
            ).toBe("2026-05-02T04:06:03.515Z");
        });

        it("keeps the new anchors one minute after Easter begins", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T04:07:03.515Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Easter",
                next: "Midsummer",
                nightsSince: 0,
                nightsUntil: 88,
            });

            expect(result.germanicMonth.name).toBe("Eastermonth");
            expect(result.germanicNightNumber).toBe(1);
        });
    });
});

describe("Calendar.reckon() between Easter and Midsummer in leap year 2025", () => {
    const location = DEFAULT_LOCATION;

    const easterOpening =
        new Date("2025-04-13T03:46:03.499Z");

    function advanceBoundaries(startDate, numberOfBoundaries) {
        let boundary = {
            date: new Date(startDate),
        };

        for (
            let count = 0;
            count < numberOfBoundaries;
            count++
        ) {
            const searchFrom =
                new Date(boundary.date.getTime() + 60000);

            boundary =
                Calendar.getNextGermanicNightStart(
                    searchFrom,
                    location
                );
        }

        return boundary;
    }

    it("changes after Week 8 without resetting the seven-night rhythm", () => {
        const finalNightOfWeek8 =
            advanceBoundaries(easterOpening, 55);

        const countdownOpening =
            advanceBoundaries(easterOpening, 56);

        const followingWeekOpening =
            advanceBoundaries(easterOpening, 63);

        const beforeCountdown = Calendar.reckon(
            new Date(finalNightOfWeek8.date.getTime() + 1000),
            location
        );

        const countdown = Calendar.reckon(
            new Date(countdownOpening.date.getTime() + 1000),
            location
        );

        const followingWeek = Calendar.reckon(
            new Date(followingWeekOpening.date.getTime() + 1000),
            location
        );

        // The final night of Week 8 is still forward-counted.
        expect(beforeCountdown.germanicWeekPhase.phase)
            .toBe("forward");

        expect(beforeCountdown.germanicWeekPhase.weekNumber)
            .toBe(8);

        expect(beforeCountdown.nightsSincePreviousHolytide)
            .toBe(55);

        expect(beforeCountdown.nightsUntilNextHolytide)
            .toBe(63);

        expect(beforeCountdown.germanicWeek.completeWeeks)
            .toBe(7);

        expect(beforeCountdown.germanicWeek.nightsIntoWeek)
            .toBe(6);

        // The next boundary begins countdown after eight full weeks.
        expect(countdown.germanicWeekPhase.phase)
            .toBe("countdown");

        expect(countdown.germanicWeekPhase.reckoningAnchor)
            .toEqual({
                type: "holytide",
                name: "Midsummer",
            });

        expect(countdown.nightsSincePreviousHolytide)
            .toBe(56);

        expect(countdown.nightsUntilNextHolytide)
            .toBe(62);

        expect(countdown.germanicWeek.completeWeeks)
            .toBe(8);

        expect(countdown.germanicWeek.nightsIntoWeek)
            .toBe(0);

        expect(countdown.germanicWeekPhase.weeksUntil)
            .toBe(8);

        expect(countdown.germanicWeekPhase.remainingNights)
            .toBe(6);

        // Seven sunsets later, the same weekday begins another week.
        expect(followingWeek.germanicWeekPhase.phase)
            .toBe("countdown");

        expect(followingWeek.nightsSincePreviousHolytide)
            .toBe(63);

        expect(followingWeek.nightsUntilNextHolytide)
            .toBe(55);

        expect(followingWeek.germanicWeek.completeWeeks)
            .toBe(9);

        expect(followingWeek.germanicWeek.nightsIntoWeek)
            .toBe(0);

        expect(followingWeek.germanicWeekPhase.weeksUntil)
            .toBe(7);

        expect(followingWeek.germanicWeekPhase.remainingNights)
            .toBe(6);

        expect(followingWeek.germanicWeekday.name)
            .toBe(countdown.germanicWeekday.name);
    });

    it("continues the countdown while the leap month is in progress", () => {
        // Threelitha opens at this boundary, 89 nights after Easter
        // and 29 nights before Midsummer.
        const threelithaOpening =
            new Date("2025-07-11T04:45:22.787Z");

        const result = Calendar.reckon(
            threelithaOpening,
            location
        );

        expect(result.leapYear).toBe(true);
        expect(result.germanicMonth.name).toBe("Threelitha");
        expect(result.germanicNightNumber).toBe(1);

        expect(result.adjacentHolytides.previous.name)
            .toBe("Easter");

        expect(result.adjacentHolytides.next.name)
            .toBe("Midsummer");

        expect(result.nightsSincePreviousHolytide)
            .toBe(89);

        expect(result.nightsUntilNextHolytide)
            .toBe(29);

        expect(result.germanicWeekPhase.phase)
            .toBe("countdown");

        expect(result.germanicWeekPhase.weeksUntil)
            .toBe(4);

        expect(result.germanicWeekPhase.remainingNights)
            .toBe(1);

        // 89 nights preserve the original seven-night rhythm:
        // 12 complete weeks plus 5 nights.
        expect(result.germanicWeek.completeWeeks)
            .toBe(12);

        expect(result.germanicWeek.nightsIntoWeek)
            .toBe(5);
    });
});
