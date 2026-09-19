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