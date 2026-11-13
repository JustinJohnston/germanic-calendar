import { describe, it, expect } from "vitest";
import { getNightBoundary,
         getGermanicNightStart,
         getNextGermanicNightStart,
         getAdjacentLunarNightBoundary,
         getGermanicWeekday,
         assignAstronomicalEvent
 } from "./Night.js";
import { CalendarCore } from "./CalendarCore.js";
import { ObservationalCalendar } from "./ObservationalCalendar.js";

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

    tromso: {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo"
    },

    london: {
        latitude: 51.5074,
        longitude: -0.1278,
        timeZone: "Europe/London"
    }
};

describe("Night calculations", () => {

    it.each(Object.entries(TEST_LOCATIONS))(
        "calculates a valid night boundary for %s", 
        (name, location) => {

        // Arrange
        const date = new Date("2026-11-10T12:00:00Z");

        // Act
        const boundary = getNightBoundary(date, location);

        // Assert
        expect(boundary.valid).toBe(true);
        expect(boundary.date).toBeInstanceOf(Date);

    });

    it.each(Object.entries(TEST_LOCATIONS))(
        "assigns the correct night around its boundary in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");
            const boundary = getNightBoundary(date, location);

            const before = new Date(boundary.date.getTime() - 60000);
            const at = new Date(boundary.date.getTime());
            const after = new Date(boundary.date.getTime() + 60000);

            // Act
            const nightBefore = getGermanicNightStart(before, location);
            const nightAt = getGermanicNightStart(at, location);
            const nightAfter = getGermanicNightStart(after, location);

            // Assert
            expect(nightBefore.date.getTime())
                .toBeLessThan(boundary.date.getTime());

            expect(nightAt.date.getTime())
                .toBe(boundary.date.getTime());

            expect(nightAfter.date.getTime())
                .toBe(boundary.date.getTime());

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "finds the next Germanic night in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");

            // Act
            const currentNight = getGermanicNightStart(date, location);
            const nextNight = getNextGermanicNightStart(date, location);

            // Assert
            expect(nextNight.date.getTime())
                .toBeGreaterThan(date.getTime());

            const hoursBetween =
                (nextNight.date.getTime() - currentNight.date.getTime())
                / 3600000;

            expect(hoursBetween).toBeGreaterThan(20);
            expect(hoursBetween).toBeLessThan(28);

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "traverses adjacent lunar nights in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");
            const current = getGermanicNightStart(date, location);

            // Act
            const next = getAdjacentLunarNightBoundary(current, location, 1);
            const previous = getAdjacentLunarNightBoundary(current, location, -1);
            const returned = getAdjacentLunarNightBoundary(next, location, -1);

            // Assert
            expect(next.date.getTime())
                .toBeGreaterThan(current.date.getTime());

            expect(previous.date.getTime())
                .toBeLessThan(current.date.getTime());

            expect(returned.date.getTime())
                .toBe(current.date.getTime());

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "assigns a valid Germanic weekday in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");

            // Act
            const weekday = getGermanicWeekday(date, location);

            // Assert
            expect(weekday).toHaveProperty("name");
            expect(weekday).toHaveProperty("oldEnglishName");
            expect(weekday).toHaveProperty("modernName");

            expect([
                "Sunday", "Monday", "Tuesday",
                "Wednesday", "Thursday", "Friday", "Saturday"
            ]).toContain(weekday.modernName);

        }
    );

    it("uses Sunseve as the Germanic name for Saturday", () => {

        // Arrange
        const date = new Date("2026-11-14T12:00:00Z");
        const location = TEST_LOCATIONS.lakeArrowhead;

        // Act
        const weekday = getGermanicWeekday(date, location);

        // Assert
        expect(weekday.name).toBe("Sunseve");
        expect(weekday.modernName).toBe("Saturday");

    });

    it.each(Object.entries(TEST_LOCATIONS))(
        "assigns an astronomical event to the nearest night boundary in %s",
        (name, location) => {

            // Arrange
            const event = new Date("2026-11-10T12:00:00Z");

            // Act
            const assignment = assignAstronomicalEvent(event, location);

            // Assert
            expect(assignment.instant.getTime())
                .toBe(event.getTime());

            expect(assignment.previous.date.getTime())
                .toBeLessThanOrEqual(event.getTime());

            expect(assignment.next.date.getTime())
                .toBeGreaterThan(event.getTime());

            const previousDistance = Math.abs(
                event.getTime() - assignment.previous.date.getTime()
            );

            const nextDistance = Math.abs(
                assignment.next.date.getTime() - event.getTime()
            );

            const expectedOpening =
                previousDistance <= nextDistance
                    ? assignment.previous
                    : assignment.next;

            expect(assignment.opening.date.getTime())
                .toBe(expectedOpening.date.getTime());

        }
    );

    it.each([
        ["spring transition", "2026-03-08T12:00:00Z"],
        ["fall transition", "2026-11-01T12:00:00Z"]
    ])(
        "maintains consecutive night boundaries during %s",
        (transition, timestamp) => {

            // Arrange
            const date = new Date(timestamp);
            const location = TEST_LOCATIONS.lakeArrowhead;

            // Act
            const current = getGermanicNightStart(date, location);

            const next = getAdjacentLunarNightBoundary(
                current, location, 1
            );

            const returned = getAdjacentLunarNightBoundary(
                next, location, -1
            );

            // Assert
            expect(next.date.getTime())
                .toBeGreaterThan(current.date.getTime());

            expect(returned.date.getTime())
                .toBe(current.date.getTime());

        }
    );

    it.each([
        ["spring DST", "2026-03-07T12:00:00Z"],
        ["fall DST", "2026-10-31T12:00:00Z"]
    ])(
        "maintains consecutive nights across %s",
        (transition, timestamp) => {

            // Arrange
            const location = TEST_LOCATIONS.lakeArrowhead;
            const date = new Date(timestamp);

            // Act
            let current = getGermanicNightStart(date, location);

            for (let i = 0; i < 5; i++) {
                const next = getAdjacentLunarNightBoundary(
                    current, location, 1
                );

                // Assert
                const hoursBetween =
                    (next.date.getTime() - current.date.getTime())
                    / 3600000;

                expect(hoursBetween).toBeGreaterThan(20);
                expect(hoursBetween).toBeLessThan(28);

                expect(
                    getAdjacentLunarNightBoundary(next, location, -1)
                        .date.getTime()
                ).toBe(current.date.getTime());

                current = next;
            }

        }
    );

    it("uses nattmal when astronomical darkness is unavailable", () => {

        // Arrange
        const date = new Date("2026-06-21T12:00:00Z");
        const location = TEST_LOCATIONS.tromso;

        // Act
        const boundary = getNightBoundary(date, location);

        // Assert
        expect(boundary.valid).toBe(true);
        expect(boundary.method).toBe("nattmal");

        expect(boundary.solarAzimuthDeg)
            .toBeCloseTo(225, 1);

    });

    it.each(Object.entries(TEST_LOCATIONS))(
        "uses nautical twilight when available in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-12-21T12:00:00Z");

            // Act
            const boundary = getNightBoundary(date, location);

            // Assert
            expect(boundary.valid).toBe(true);
            expect(boundary.method).toBe("astronomical_darkness");

            expect(boundary.solarAltitudeDeg)
                .toBeCloseTo(-12, 1);

        }
    );

    it.each([
        ["Lake Arrowhead — summer", TEST_LOCATIONS.lakeArrowhead, "2026-06-21T12:00:00Z"],
        ["Lake Arrowhead — winter", TEST_LOCATIONS.lakeArrowhead, "2026-12-21T12:00:00Z"],
        ["Tromsø — summer", TEST_LOCATIONS.tromso, "2026-06-21T12:00:00Z"],
        ["Tromsø — winter", TEST_LOCATIONS.tromso, "2026-12-21T12:00:00Z"]
    ])(
        "maintains 30 consecutive nights in %s",
        (scenario, location, timestamp) => {

            // Arrange
            const date = new Date(timestamp);
            let current = getGermanicNightStart(date, location);

            for (let i = 0; i < 30; i++) {

                const next = getAdjacentLunarNightBoundary(
                    current, location, 1
                );

                const context = [
                    `Scenario: ${scenario}`,
                    `Transition: ${i + 1} of 30`,
                    `Current: ${current.date.toISOString()}`,
                    `Next: ${next.date.toISOString()}`
                ].join("\n");

                // Boundaries must advance chronologically.
                expect(next.date.getTime(), context)
                    .toBeGreaterThan(current.date.getTime());

                // Moving backward must return to the original boundary.
                const previous = getAdjacentLunarNightBoundary(
                    next, location, -1
                );

                expect(previous.date.getTime(), context)
                    .toBe(current.date.getTime());

                // Consecutive boundaries should be approximately one day apart.
                const hoursBetween =
                    (next.date.getTime() - current.date.getTime()) / 3600000;

                expect(hoursBetween, context).toBeGreaterThan(20);
                expect(hoursBetween, context).toBeLessThan(28);

                current = next;
            }
        }
    );

    it("tracks seasonal night-boundary methods in Tromsø", () => {

        // Arrange
        const location = TEST_LOCATIONS.tromso;
        const date = new Date("2026-03-01T12:00:00Z");

        let current = getGermanicNightStart(date, location);

        const transitions = [];

        for (let i = 0; i < 250; i++) {

            const next = getAdjacentLunarNightBoundary(
                current, location, 1
            );

            if (next.method !== current.method) {

                const hoursBetween =
                    (next.date.getTime() - current.date.getTime()) / 3600000;

                expect(next.solarNoon.getTime())
                    .toBeGreaterThan(current.solarNoon.getTime());

                const solarNoonHours =
                    (next.solarNoon.getTime() - current.solarNoon.getTime()) / 3600000;

                expect(solarNoonHours).toBeGreaterThan(23);
                expect(solarNoonHours).toBeLessThan(25);

                transitions.push({
                    date: next.date.toISOString(),
                    from: current.method,
                    to: next.method,
                    previousBoundary: current.date.toISOString(),
                    hoursBetween: Number(hoursBetween.toFixed(2))
                });

            }

            expect(next.solarNoon.getTime())
                .toBeGreaterThan(current.solarNoon.getTime());

            const solarNoonHours =
                (next.solarNoon.getTime() - current.solarNoon.getTime()) / 3600000;

            expect(solarNoonHours).toBeGreaterThan(23);
            expect(solarNoonHours).toBeLessThan(25);

            current = next;
        }

        console.table(transitions);

        expect(transitions.length).toBeGreaterThanOrEqual(2);

        expect(transitions.some(
            transition =>
                transition.from === "astronomical_darkness"
                && transition.to === "nattmal"
        )).toBe(true);

        expect(transitions.some(
            transition =>
                transition.from === "nattmal"
                && transition.to === "astronomical_darkness"
        )).toBe(true);

    });

});

describe ("CalendarCore regression tests comparing with Night.js", () => {

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches the original night boundary from CalendarCore in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");

            // Act
            const newBoundary = getNightBoundary(date, location);
            const oldBoundary = CalendarCore.getNightBoundary(date, location);

            // Assert
            expect(newBoundary.valid).toBe(true);
            expect(oldBoundary.valid).toBe(true);

            expect(newBoundary.date.getTime())
                .toBe(oldBoundary.date.getTime());

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches CalendarCore night ownership in %s",
        (name, location) => {

            // Arrange
            const date = new Date("2026-11-10T12:00:00Z");

            // Act
            const newNight = getGermanicNightStart(date, location);
            const oldNight = CalendarCore.getGermanicNightStart(date, location);

            // Assert
            expect(newNight.date.getTime())
                .toBe(oldNight.date.getTime());

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches CalendarCore next night in %s",
        (name, location) => {

            const date = new Date("2026-11-10T12:00:00Z");

            const newNext = getNextGermanicNightStart(date, location);
            const oldNext = CalendarCore.getNextGermanicNightStart(date, location);

            expect(newNext.date.getTime())
                .toBe(oldNext.date.getTime());

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches CalendarCore adjacent night traversal in %s",
        (name, location) => {

            const date = new Date("2026-11-10T12:00:00Z");
            const current = getGermanicNightStart(date, location);

            for (const direction of [1, -1]) {
                const newBoundary = getAdjacentLunarNightBoundary(
                    current, location, direction
                );

                const oldBoundary = CalendarCore.getAdjacentLunarNightBoundary(
                    current, location, direction
                );

                expect(newBoundary.date.getTime())
                    .toBe(oldBoundary.date.getTime());
            }

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches CalendarCore weekday assignment in %s",
        (name, location) => {

            const date = new Date("2026-11-10T12:00:00Z");

            const newWeekday = getGermanicWeekday(date, location);
            const oldWeekday = CalendarCore.getGermanicWeekday(date, location);

            expect(newWeekday.modernName)
                .toBe(oldWeekday.modernName);

        }
    );

    it.each(Object.entries(TEST_LOCATIONS))(
        "matches original astronomical event assignment in %s",
        (name, location) => {

            // Arrange
            const event = new Date("2026-11-10T12:00:00Z");

            // Act
            const newAssignment = assignAstronomicalEvent(event, location);
            const oldAssignment =
                ObservationalCalendar.assignAstronomicalEvent(event, location);

            // Assert
            expect(newAssignment.opening.date.getTime())
                .toBe(oldAssignment.opening.date.getTime());

            expect(newAssignment.previous.date.getTime())
                .toBe(oldAssignment.previous.date.getTime());

            expect(newAssignment.next.date.getTime())
                .toBe(oldAssignment.next.date.getTime());

            expect(newAssignment.offsetMinutes)
                .toBe(oldAssignment.offsetMinutes);

        }
    );

});