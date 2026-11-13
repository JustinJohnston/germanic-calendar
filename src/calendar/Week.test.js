import { describe, it, expect } from "vitest";
import { 
    getGermanicWeekday,
    getCurrentGermanicWeek,
    getGermanicWeekPhase,
    getGermanicWeekPhaseAnchor,
    getNightsSincePreviousHolytide,
    getNightsUntilNextHolytide
} from "./Week.js";
import {
    getGermanicNightStart,
    getAdjacentLunarNightBoundary
} from "./Night.js";
import { CalendarCore } from "./CalendarCore.js";


const TEST_LOCATIONS = {
    lakeArrowhead: {
        latitude: 34.2257,
        longitude: -117.189,
        timeZone: "America/Los_Angeles"
    },
    uppsala: {
        latitude: 59.8586,
        longitude: 17.6389,
        timeZone: "Europe/Stockholm"
    },
    reykjavik: {
        latitude: 64.1466,
        longitude: -21.9426,
        timeZone: "Atlantic/Reykjavik"
    },
    london: {
        latitude: 51.5074,
        longitude: -0.1278,
        timeZone: "Europe/London"
    },
    tromso: {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo"
    }
};

describe("Week calculations", () => {

    for (const [name, location] of Object.entries(TEST_LOCATIONS)) {

        it(`calculates a valid Germanic weekday in ${name}`, () => {
            const date = new Date("2026-11-10T20:00:00Z");

            const weekday = getGermanicWeekday(date, location);

            expect([
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ]).toContain(weekday.modernName);
        });

    }

    for (const [name, location] of Object.entries(TEST_LOCATIONS)) {

        it(`changes weekday at the night boundary in ${name}`, () => {
            const date = new Date("2026-11-10T12:00:00Z");

            const boundary = getGermanicNightStart(date, location);

            const before = new Date(boundary.date.getTime() - 1000);
            const after = new Date(boundary.date.getTime() + 1000);

            const weekdayBefore = getGermanicWeekday(before, location);
            const weekdayAfter = getGermanicWeekday(after, location);

            expect(weekdayBefore.modernName)
                .not.toBe(weekdayAfter.modernName);
        });

    }

    it("calculates the current week from elapsed nights", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsSince = 17;

        const result = getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince
        );

        expect(result.completeWeeks).toBe(2);
        expect(result.nightsIntoWeek).toBe(3);
        expect(result.anchorHolytide).toEqual(adjacentHolytides.previous);
        expect(result.start.valid).toBe(true);
    });

    it("identifies the correct opening night of the week", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsSince = 17;

        const currentNight = getGermanicNightStart(date, location);

        const result = getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince,
            currentNight
        );

        let expectedStart = currentNight;

        for (let i = 0; i < 3; i++) {
            expectedStart = getAdjacentLunarNightBoundary(
                expectedStart,
                location,
                -1
            );
        }

        expect(result.start.date.getTime())
            .toBe(expectedStart.date.getTime());
    });

    it("identifies the correct Germanic week anchors", () => {

        const cases = [
            ["Winter Nights", "season", "Winter"],
            ["Easter", "season", "Summer"],
            ["Yule", "holytide", "Yule"],
            ["Midsummer", "holytide", "Midsummer"]
        ];

        for (const [holytide, type, name] of cases) {

            const result = getGermanicWeekPhaseAnchor({
                name: holytide
            });

            expect(result).toEqual({
                type,
                name
            });
        }
    });

    it("counts forward during the first eight weeks", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsSince = 17;
        const nightsUntil = 70;

        const result = getGermanicWeekPhase(
            date,
            location,
            adjacentHolytides,
            nightsSince,
            nightsUntil
        );

        expect(result.phase).toBe("forward");
        expect(result.weekNumber).toBe(3);
        expect(result.anchor).toEqual(adjacentHolytides.previous);
        expect(result.reckoningAnchor).toEqual({
            type: "season",
            name: "Winter"
        });
        expect(result.weekStart.valid).toBe(true);
    });

    it("counts down toward the next holytide after week eight", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsSince = 60;
        const nightsUntil = 24;

        const result = getGermanicWeekPhase(
            date,
            location,
            adjacentHolytides,
            nightsSince,
            nightsUntil
        );

        expect(result.phase).toBe("countdown");
        expect(result.anchor).toEqual(adjacentHolytides.next);

        expect(result.reckoningAnchor).toEqual({
            type: "holytide",
            name: "Yule"
        });

        expect(result.weeksUntil).toBe(3);
        expect(result.remainingNights).toBe(3);
        expect(result.weekStart.valid).toBe(true);
    });

    it("switches from forward to countdown after eight weeks", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsUntil = 24;

        const lastForwardNight = getGermanicWeekPhase(
            date,
            location,
            adjacentHolytides,
            55,
            nightsUntil
        );

        const firstCountdownNight = getGermanicWeekPhase(
            date,
            location,
            adjacentHolytides,
            56,
            nightsUntil
        );

        expect(lastForwardNight.phase).toBe("forward");
        expect(lastForwardNight.weekNumber).toBe(8);

        expect(firstCountdownNight.phase).toBe("countdown");
        expect(firstCountdownNight.weeksUntil).toBe(3);
        expect(firstCountdownNight.remainingNights).toBe(3);
    });

    it("counts nights since the previous holytide", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const currentNight = getGermanicNightStart(date, location);

        let holytideStart = currentNight;

        for (let i = 0; i < 17; i++) {
            holytideStart = getAdjacentLunarNightBoundary(
                holytideStart,
                location,
                -1
            );
        }

        const previousHolytide = {
            name: "Winter Nights",
            start: holytideStart
        };

        const result = getNightsSincePreviousHolytide(
            date,
            location,
            previousHolytide,
            currentNight
        );

        expect(result).toBe(17);
    });

    it("counts nights until the next holytide", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const currentNight = getGermanicNightStart(date, location);

        let holytideStart = currentNight;

        for (let i = 0; i < 24; i++) {
            holytideStart = getAdjacentLunarNightBoundary(
                holytideStart,
                location,
                1
            );
        }

        const nextHolytide = {
            name: "Yule",
            start: holytideStart
        };

        const result = getNightsUntilNextHolytide(
            date,
            location,
            nextHolytide,
            currentNight
        );

        expect(result).toBe(24);
    });

});

describe("Legacy Calendarcore regression tests", () => {

    it("matches the original current-week calculation", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const nightsSince = 17;

        const original = CalendarCore.getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince
        );

        const refactored = getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince
        );

        expect(refactored.completeWeeks).toBe(original.completeWeeks);
        expect(refactored.nightsIntoWeek).toBe(original.nightsIntoWeek);

        expect(refactored.start.date.getTime())
            .toBe(original.start.date.getTime());
    });

    it("matches the original Germanic week phase calculation", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const adjacentHolytides = {
            previous: { name: "Winter Nights" },
            next: { name: "Yule" }
        };

        const cases = [
            { nightsSince: 17, nightsUntil: 70 },
            { nightsSince: 60, nightsUntil: 24 }
        ];

        for (const { nightsSince, nightsUntil } of cases) {
            const original = CalendarCore.getGermanicWeekPhase(
                date,
                location,
                adjacentHolytides,
                nightsSince,
                nightsUntil
            );

            const refactored = getGermanicWeekPhase(
                date,
                location,
                adjacentHolytides,
                nightsSince,
                nightsUntil
            );

            expect(refactored).toEqual(original);
        }
    });

    it("matches the original nights-since-holytide calculation", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const currentNight = getGermanicNightStart(date, location);

        let holytideStart = currentNight;

        for (let i = 0; i < 17; i++) {
            holytideStart = getAdjacentLunarNightBoundary(
                holytideStart,
                location,
                -1
            );
        }

        const previousHolytide = {
            name: "Winter Nights",
            start: holytideStart
        };

        const original = CalendarCore.getNightsSincePreviousHolytide(
            date,
            location,
            previousHolytide,
            currentNight
        );

        const refactored = getNightsSincePreviousHolytide(
            date,
            location,
            previousHolytide,
            currentNight
        );

        expect(refactored).toBe(original);
        expect(refactored).toBe(17);
    });

    it("matches the original nights-until-holytide calculation", () => {
        const date = new Date("2026-11-10T20:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        const currentNight = getGermanicNightStart(date, location);

        let holytideStart = currentNight;

        for (let i = 0; i < 24; i++) {
            holytideStart = getAdjacentLunarNightBoundary(
                holytideStart,
                location,
                1
            );
        }

        const nextHolytide = {
            name: "Yule",
            start: holytideStart
        };

        const original = CalendarCore.getNightsUntilNextHolytide(
            date,
            location,
            nextHolytide,
            currentNight
        );

        const refactored = getNightsUntilNextHolytide(
            date,
            location,
            nextHolytide,
            currentNight
        );

        expect(refactored).toBe(original);
        expect(refactored).toBe(24);
    });

});