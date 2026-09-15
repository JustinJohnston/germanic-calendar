import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";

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

