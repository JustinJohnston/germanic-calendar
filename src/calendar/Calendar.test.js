import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";

const DEFAULT_LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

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

    it("keeps the previous month just before the opening sunset", () => {
        const date = new Date("2026-02-01T00:59:59.999Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Afteryule");
    });

    it("starts the new month exactly at the opening sunset", () => {
        const date = new Date("2026-02-01T01:00:00.000Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Cakemonth");
    });

    it("keeps the new month just after the opening sunset", () => {
        const date = new Date("2026-02-01T01:00:00.001Z");

        const month = Calendar.getGermanicMonth(
            date, null, boundaries, months
        );

        expect(month.name).toBe("Cakemonth");
    });
});

describe("Germanic month opening sunset", () => {
    // Invented times that make the distance comparisons easy to check.
    const previousSunset = {
        date: new Date("2026-02-01T18:00:00Z"),
    };

    const nextSunset = {
        date: new Date("2026-02-02T18:00:00Z"),
    };

    beforeEach(() => {
        vi.spyOn(Astronomy, "getPreviousSunset")
            .mockReturnValue(previousSunset);

        vi.spyOn(Astronomy, "getNextSunset")
            .mockReturnValue(nextSunset);
    });

    afterEach(() => {
        // Restore real astronomy functions for other tests.
        vi.restoreAllMocks();
    });

    it("chooses the previous sunset when it is closer", () => {
        // 4 hours after the previous sunset; 20 before the next.
        const fullMoon = {
            date: new Date("2026-02-01T22:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, null);

        expect(start).toEqual(previousSunset);
    });

    it("chooses the next sunset when it is closer", () => {
        // 20 hours after the previous sunset; 4 before the next.
        const fullMoon = {
            date: new Date("2026-02-02T14:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, null);

        expect(start).toEqual(nextSunset);
    });

    it("chooses the previous sunset when both are equally close", () => {
        // Exactly 12 hours from either sunset.
        const fullMoon = {
            date: new Date("2026-02-02T06:00:00Z"),
        };

        const start = Calendar.getGermanicMonthStart(fullMoon, null);

        expect(start).toEqual(previousSunset);
    });
});

describe("Month transition with real astronomy", () => {
    
    const location = DEFAULT_LOCATION;

    it("starts the new month and Night 1 at its opening sunset", () => {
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
                `Opening sunset: ${at.toISOString()}, ` +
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
        // Weedmonth opened August 28 at 02:21 UTC.
        // That is August 27 at 7:21 p.m. local time, beginning Night 1.
        // September 18 at 5:40 p.m. falls within Night 22.
        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(22);
    });
});

describe("Calendar.reckon() at the September 18 sunset", () => {
    const location = DEFAULT_LOCATION;

    // Calculated sunset: September 18 at 6:50:53.927 p.m. local time.
    // Expected night numbers follow our agreed offline reckoning.

    it("remains Weedmonth Night 22 one minute before sunset", () => {
        const date = new Date("2026-09-18T18:49:53.927-07:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(22);
    });

    it("becomes Weedmonth Night 23 one minute after sunset", () => {
        const date = new Date("2026-09-18T18:51:53.927-07:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(23);
    });
});

describe("Calendar.reckon() at the Weedmonth–Holymonth boundary", () => {
    const location = DEFAULT_LOCATION;

    // Opening sunset: September 26, 2026, at 6:39:37.815 p.m.
    // Agreed reckoning: Weedmonth Night 30 becomes Holymonth Night 1.

    it("remains Weedmonth Night 30 one minute before sunset", () => {
        const date = new Date("2026-09-26T18:38:37.815-07:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Weedmonth");
        expect(result.germanicNightNumber).toBe(30);
    });

    it("begins Holymonth Night 1 exactly at sunset", () => {
        const date = new Date("2026-09-26T18:39:37.815-07:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Holymonth");
        expect(result.germanicNightNumber).toBe(1);
    });

    it("remains Holymonth Night 1 one minute after sunset", () => {
        const date = new Date("2026-09-26T18:40:37.815-07:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Holymonth");
        expect(result.germanicNightNumber).toBe(1);
    });
});

describe("Calendar.reckon() at the Germanic year boundary", () => {
    const location = DEFAULT_LOCATION;

    // The 2027 Germanic year begins at the sunset closest to its
    // identifying Afteryule Full Moon.
    //
    // Opening sunset:
    // January 21, 2027, at 5:07:57.103 p.m. PST
    // January 22, 2027, at 01:07:57.103 UTC
    //
    // Agreed reckoning:
    // Ereryule Night 29 becomes Afteryule Night 1.

    it("remains in Ereryule and the 2026 Germanic year one minute before sunset", () => {
        const date = new Date("2027-01-21T17:06:57.103-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Ereryule");
        expect(result.germanicNightNumber).toBe(29);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T01:19:07.586Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2027-01-22T01:07:57.103Z");
    });

    it("begins Afteryule Night 1 and the 2027 Germanic year exactly at sunset", () => {
        const date = new Date("2027-01-21T17:07:57.103-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2027);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2027-01-22T01:07:57.103Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2028-01-12T00:58:12.515Z");
    });

    it("remains in Afteryule Night 1 and the 2027 Germanic year one minute after sunset", () => {
        const date = new Date("2027-01-21T17:08:57.103-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2027);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2027-01-22T01:07:57.103Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2028-01-12T00:58:12.515Z");
    });
});

describe("Calendar.reckon() at an Afteryule opening in February", () => {
    const location = DEFAULT_LOCATION;

    // Opening sunset:
    // February 1, 2026, at 5:19:07.586 p.m. PST
    // February 2, 2026, at 01:19:07.586 UTC
    //
    // Ereryule opened January 2 at 4:51:00.023 p.m. PST,
    // so its final night is Night 30.

    it("remains Ereryule Night 30 one minute before the February opening", () => {
        const date = new Date("2026-02-01T17:18:07.586-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Ereryule");
        expect(result.germanicNightNumber).toBe(30);
        expect(result.germanicYear).toBe(2025);

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2026-02-02T01:19:07.586Z");
    });

    it("begins Afteryule Night 1 in February exactly at sunset", () => {
        const date = new Date("2026-02-01T17:19:07.586-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T01:19:07.586Z");
    });

    it("remains Afteryule Night 1 one minute after the February opening", () => {
        const date = new Date("2026-02-01T17:20:07.586-08:00");

        const result = Calendar.reckon(date, location);

        expect(result.germanicMonth.name).toBe("Afteryule");
        expect(result.germanicNightNumber).toBe(1);
        expect(result.germanicYear).toBe(2026);

        expect(result.boundaries.startSunset.date.toISOString())
            .toBe("2026-02-02T01:19:07.586Z");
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
            .toBe("2026-02-02T01:19:07.586Z");

        expect(result.boundaries.endSunset.date.toISOString())
            .toBe("2027-01-22T01:07:57.103Z");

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
            startSunset: "2025-01-14T01:00:43.157Z",
            endSunset: "2026-02-02T01:19:07.586Z",
        },
        {
            germanicYear: 2028,
            date: "2028-07-01T12:00:00Z",
            startSunset: "2028-01-12T00:58:12.515Z",
            endSunset: "2029-01-30T01:16:24.847Z",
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
        // Threelitha opens July 10, 2025, at 8:02:53.798 p.m. PDT.
        // Ererlitha Night 30 becomes Threelitha Night 1.

        it("remains Ererlitha Night 30 one minute before sunset", () => {
            const date =
                new Date("2025-07-10T20:01:53.798-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Ererlitha");
            expect(result.germanicNightNumber).toBe(30);
        });

        it("begins Threelitha Night 1 exactly at sunset", () => {
            const date =
                new Date("2025-07-10T20:02:53.798-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(1);

            expect(result.germanicMonth.start.date.toISOString())
                .toBe("2025-07-11T03:02:53.798Z");
        });

        it("remains Threelitha Night 1 one minute after sunset", () => {
            const date =
                new Date("2025-07-10T20:03:53.798-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(1);
        });
    });

    describe("transition out of Threelitha", () => {
        // Afterlitha opens August 8, 2025, at 7:42:59.166 p.m. PDT.
        // Threelitha Night 29 becomes Afterlitha Night 1.

        it("remains Threelitha Night 29 one minute before sunset", () => {
            const date =
                new Date("2025-08-08T19:41:59.166-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Threelitha");
            expect(result.germanicNightNumber).toBe(29);
        });

        it("begins Afterlitha Night 1 exactly at sunset", () => {
            const date =
                new Date("2025-08-08T19:42:59.166-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicYear).toBe(2025);
            expect(result.germanicMonth.name).toBe("Afterlitha");
            expect(result.germanicNightNumber).toBe(1);

            expect(result.germanicMonth.start.date.toISOString())
                .toBe("2025-08-09T02:42:59.166Z");
        });

        it("remains Afterlitha Night 1 one minute after sunset", () => {
            const date =
                new Date("2025-08-08T19:43:59.166-07:00");

            const result = Calendar.reckon(date, location);

            expect(result.leapYear).toBe(true);
            expect(result.germanicMonth.name).toBe("Afterlitha");
            expect(result.germanicNightNumber).toBe(1);
        });
    });
});