import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";

const DEFAULT_LOCATION = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

describe("Local day and night boundaries", () => {
    const polarLocation = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    afterEach(() => vi.restoreAllMocks());

    it.each([
        ["2026-03-08T12:00:00-07:00", "2026-03-08T08:00:00Z", "2026-03-09T07:00:00Z"],
        ["2026-11-01T12:00:00-08:00", "2026-11-01T07:00:00Z", "2026-11-02T08:00:00Z"],
    ])("finds local midnights across DST for %s", (input, start, end) => {
        expect(Calendar.getLocalDayBounds(new Date(input), DEFAULT_LOCATION))
            .toEqual({ start: new Date(start), end: new Date(end) });
    });

    it.each([
        ["2026-06-21T12:00:00+02:00", "2026-06-20T22:00:00Z"],
        ["2026-12-21T12:00:00+01:00", "2026-12-20T23:00:00Z"],
    ])("uses local midnight without a sunset for %s", (input, expected) => {
        const start = Calendar.getGermanicNightStart(new Date(input), polarLocation);
        expect(start.name).toBe("Midnight");
        expect(start.date).toEqual(new Date(expected));
        expect(start.julianDay).toBe(Astronomy.getJulianDay(start.date));
    });

    it("changes fallback nights exactly at local midnight", () => {
        expect(Calendar.getGermanicNightStart(
            new Date("2026-06-21T23:59:59.999+02:00"), polarLocation
        ).date).toEqual(new Date("2026-06-21T00:00:00+02:00"));
        expect(Calendar.getGermanicNightStart(
            new Date("2026-06-22T00:00:00+02:00"), polarLocation
        ).date).toEqual(new Date("2026-06-22T00:00:00+02:00"));
    });

    it("uses midnight until the first returning sunset occurs", () => {
        // Synthetic transition: June 21 has no sunset; June 22 has one.
        const sunset = { name: "Sunset", date: new Date("2026-06-22T20:00:00+02:00") };
        vi.spyOn(Astronomy, "getNextSunset").mockReturnValue(sunset);

        expect(Calendar.getGermanicDayBoundary(
            new Date("2026-06-21T12:00:00+02:00"), polarLocation
        ).name).toBe("Midnight");
        expect(Calendar.getGermanicNightStart(
            new Date(sunset.date.getTime() - 1), polarLocation
        ).date).toEqual(new Date("2026-06-21T00:00:00+02:00"));
        expect(Calendar.getGermanicNightStart(sunset.date, polarLocation)).toEqual(sunset);
    });

    it("uses midnight on the first missing-sunset day despite an earlier sunset", () => {
        const oldSunset = { name: "Sunset", date: new Date("2026-06-20T23:00:00+02:00") };
        vi.spyOn(Astronomy, "getPreviousSunset").mockReturnValue(oldSunset);
        vi.spyOn(Astronomy, "getNextSunset").mockReturnValue(null);
        expect(Calendar.getGermanicNightStart(
            new Date("2026-06-21T00:00:00+02:00"), polarLocation
        ).date).toEqual(new Date("2026-06-21T00:00:00+02:00"));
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
        // 4 hours after the previous sunset; 20 before the next.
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

describe("Polar month opening with real astronomy", () => {
    it("opens at June 30 local midnight during Tromso's polar summer", () => {
        const location = {
            latitude: 69.6492,
            longitude: 18.9553,
            timeZone: "Europe/Oslo",
        };

        const fullMoons = Astronomy.getLunarEventsBetween(
            new Date("2026-06-01T00:00:00Z"),
            new Date("2026-07-01T00:00:00Z")
        ).filter(event => event.type === "fullMoon");

        expect(fullMoons).toHaveLength(1);
        const fullMoon = fullMoons[0];

        // The engine places this Full Moon at June 30, 01:56:36.990
        // in Oslo (June 29, 23:56:36.990 UTC). Thus June 30 midnight
        // is about 1h 57m away; July 1 midnight is about 22h 3m away.
        // These fixed candidate midnights establish the expected answer
        // independently of Calendar's boundary-selection helpers.
        const earlierMidnight = new Date("2026-06-30T00:00:00+02:00");
        const laterMidnight = new Date("2026-07-01T00:00:00+02:00");

        expect(fullMoon.date.getTime()).toBeGreaterThan(earlierMidnight.getTime());
        expect(fullMoon.date.getTime()).toBeLessThan(laterMidnight.getTime());
        expect(fullMoon.date - earlierMidnight)
            .toBeLessThan(laterMidnight - fullMoon.date);

        // Neither candidate local day contains a sunset. A later sunset
        // returned by Astronomy would also be outside the day's interval.
        for (const [start, end] of [
            [earlierMidnight, laterMidnight],
            [laterMidnight, new Date("2026-07-02T00:00:00+02:00")],
        ]) {
            const sunset = Astronomy.getNextSunset(start, location);
            expect(sunset === null || sunset.date >= end).toBe(true);
        }

        const opening = Calendar.getGermanicMonthStart(fullMoon, location);

        expect(opening.name).toBe("Midnight");
        expect(opening.date).toEqual(new Date("2026-06-29T22:00:00Z"));
        expect(opening.julianDay).toBe(Astronomy.getJulianDay(earlierMidnight));
    });
});

describe("Polar month night counting with real astronomy", () => {
    const location = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    // June 30 local midnight is the previously established month opening.
    // With no sunsets, each subsequent local midnight adds exactly one night.
    it.each([
        ["2026-06-30T00:00:00+02:00", 1],
        ["2026-06-30T12:00:00+02:00", 1],
        ["2026-06-30T23:59:59.999+02:00", 1],
        ["2026-07-01T00:00:00+02:00", 2],
        ["2026-07-02T00:00:00+02:00", 3],
    ])("counts %s as Night %i", (input, expectedNight) => {
        const date = new Date(input);
        const boundaries = Calendar.getGermanicYearBoundaries(date, location);
        const months = Calendar.getGermanicYearMonths(date, location, boundaries);
        const month = Calendar.getGermanicMonth(date, location, boundaries, months);

        expect(month.start.date).toEqual(new Date("2026-06-29T22:00:00Z"));
        expect(Calendar.getGermanicNightStart(date, location).name).toBe("Midnight");
        expect(Calendar.getGermanicNightNumber(date, location, boundaries, months))
            .toBe(expectedNight);
    });
});

describe("Polar nights since a Holytide anchor", () => {
    const location = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    // Controlled anchor for counting only: this does not assert that
    // an actual Holytide falls on June 30. Boundary lookups use real astronomy.
    const previousHolytide = {
        start: { date: new Date("2026-06-30T00:00:00+02:00") },
    };

    it.each([
        ["2026-06-30T00:00:00+02:00", 0],
        ["2026-06-30T12:00:00+02:00", 0],
        ["2026-07-01T00:00:00+02:00", 1],
        ["2026-07-02T00:00:00+02:00", 2],
    ])("counts %s as %i nights since the anchor", (input, expectedNights) => {
        const date = new Date(input);

        expect(Calendar.getGermanicNightStart(date, location).name).toBe("Midnight");
        expect(Calendar.getNightsSincePreviousHolytide(date, location, previousHolytide))
            .toBe(expectedNights);
    });
});

describe("Polar nights until a Holytide anchor", () => {
    const location = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    // Controlled target for counting only, not an actual Holytide date.
    // Real astronomy supplies the sunset-or-midnight boundaries.
    const nextHolytide = {
        start: { date: new Date("2026-07-02T00:00:00+02:00") },
    };

    it.each([
        ["2026-06-30T00:00:00+02:00", 2],
        ["2026-06-30T12:00:00+02:00", 2],
        ["2026-07-01T00:00:00+02:00", 1],
        ["2026-07-02T00:00:00+02:00", 0],
    ])("counts %s as %i nights until the anchor", (input, expectedNights) => {
        const date = new Date(input);

        expect(Calendar.getGermanicNightStart(date, location).name).toBe("Midnight");
        expect(Calendar.getNightsUntilNextHolytide(date, location, nextHolytide))
            .toBe(expectedNights);
    });
});

describe("Polar week counting with real astronomy", () => {
    const location = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    // Controlled anchor, not an assertion about an actual Holytide date.
    // Leave nightsSince and nightStart unset so real boundary counting runs.
    const previousHolytide = {
        start: { date: new Date("2026-06-30T00:00:00+02:00") },
    };

    it.each([
        ["2026-06-30", 0, 0, "2026-06-30"],
        ["2026-07-02", 0, 2, "2026-06-30"],
        ["2026-07-07", 1, 0, "2026-07-07"],
        ["2026-07-08", 1, 1, "2026-07-07"],
    ])("counts the week at local midnight on %s", (day, completeWeeks, nightsIntoWeek, startDay) => {
        const date = new Date(`${day}T00:00:00+02:00`);
        const week = Calendar.getCurrentGermanicWeek(
            date, location, { previous: previousHolytide }
        );

        expect(week.anchorHolytide).toBe(previousHolytide);
        expect(week.completeWeeks).toBe(completeWeeks);
        expect(week.nightsIntoWeek).toBe(nightsIntoWeek);
        expect(week.start.name).toBe("Midnight");
        expect(week.start.date).toEqual(new Date(`${startDay}T00:00:00+02:00`));
    });
});

describe("Germanic weekdays at midnight and sunset boundaries", () => {
    const polarLocation = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    it.each([
        ["2026-06-30T00:00:00+02:00", "Wodensday"],
        ["2026-06-30T23:59:59.999+02:00", "Wodensday"],
        ["2026-07-01T00:00:00+02:00", "Thunorsday"],
    ])("preserves the continuous weekday sequence at polar midnight for %s", (input, expectedName) => {
        const date = new Date(input);

        // Preserve the sunset naming convention on fallback dates as well:
        // Tuesday's boundary starts Wodensday; Wednesday's starts Thunorsday.
        expect(Calendar.getGermanicNightStart(date, polarLocation).name).toBe("Midnight");
        expect(Calendar.getGermanicWeekday(date, polarLocation).name).toBe(expectedName);
    });

    it.each([
        ["2026-09-26T18:39:37.814-07:00", "Washday"],
        ["2026-09-26T18:39:37.815-07:00", "Sunnasday"],
        ["2026-09-26T18:39:37.816-07:00", "Sunnasday"],
    ])("preserves the sunset weekday transition in Los Angeles for %s", (input, expectedName) => {
        const date = new Date(input);

        // Saturday's established sunset begins Sunnasday; the instant
        // immediately before it still belongs to Washday.
        expect(Calendar.getGermanicNightStart(date, DEFAULT_LOCATION).name).toBe("Sunset");
        expect(Calendar.getGermanicWeekday(date, DEFAULT_LOCATION).name).toBe(expectedName);
    });
});

describe("Calendar.reckon() across a polar summer month opening", () => {
    const location = {
        latitude: 69.6492,
        longitude: 18.9553,
        timeZone: "Europe/Oslo",
    };

    // Independent expectations from the normal month sequence and astronomy:
    // May 31 Full Moon (10:45 local) selects May 31 midnight: Threemilkmonth.
    // June 30 Full Moon (01:56 local) selects June 30 midnight: Ererlitha.
    // Thus June 29 is Night 30, followed by Nights 1 and 2.
    // Easter selects May 1 sunset; Midsummer selects July 29 sunset.
    // One boundary per local date gives 59/60/61 nights since May 1 and
    // 30/29/28 until July 29. Dividing by seven gives eight complete weeks
    // plus 3/4/5 nights; all three dates share the June 26 week start.
    it.each([
        ["2026-06-29T23:59:59.999+02:00", "Threemilkmonth", 30, "Tiwsday", 59, 30, 3, 2],
        ["2026-06-30T00:00:00+02:00", "Ererlitha", 1, "Wodensday", 60, 29, 4, 1],
        ["2026-07-01T00:00:00+02:00", "Ererlitha", 2, "Thunorsday", 61, 28, 5, 0],
    ])("reckons %s through the complete calendar", (input, month, night, weekday, since, until, intoWeek, remaining) => {
        const result = Calendar.reckon(new Date(input), location);
        const weekStart = new Date("2026-06-26T00:00:00+02:00");

        expect(result.germanicYear).toBe(2026);
        expect(result.leapYear).toBe(false);
        expect(result.germanicMonth.name).toBe(month);
        expect(result.germanicNightNumber).toBe(night);
        expect(result.germanicWeekday.name).toBe(weekday);
        expect(result.sunrise).toBeNull();
        expect(result.sunset).toBeNull();

        expect(result.adjacentHolytides.previous.name).toBe("Easter");
        expect(result.adjacentHolytides.previous.start.date)
            .toEqual(new Date("2026-05-01T20:06:03.178Z"));
        expect(result.adjacentHolytides.next.name).toBe("Midsummer");
        expect(result.adjacentHolytides.next.start.date)
            .toEqual(new Date("2026-07-29T21:37:59.238Z"));
        expect(result.nightsSincePreviousHolytide).toBe(since);
        expect(result.nightsUntilNextHolytide).toBe(until);
        expect(result.germanicWeek).toMatchObject({
            completeWeeks: 8,
            nightsIntoWeek: intoWeek,
            start: { name: "Midnight", date: weekStart },
        });
        expect(result.germanicWeekPhase).toMatchObject({
            phase: "countdown",
            reckoningAnchor: { type: "holytide", name: "Midsummer" },
            weeksUntil: 4,
            remainingNights: remaining,
            weekStart: { name: "Midnight", date: weekStart },
        });
    });
});

describe("Calendar.reckon() across a polar winter month opening", () => {
    const location = { latitude: 69.6492, longitude: 18.9553, timeZone: "Europe/Oslo" };

    // December's Full Moon is Dec 24 at 02:28 local: Dec 24 midnight
    // is closer than Dec 25 midnight. Blotemonth opens Nov 24, so Dec 23
    // is Night 30. Winter Nights opens Oct 26; Yule opens Jan 22.
    // Calendar-date differences give 58/59/60 since and 30/29/28 until.
    it.each([
        ["2026-12-23T23:59:59.999+01:00", "Blotemonth", 30, "Thunorsday", 58, 30, 2],
        ["2026-12-24T00:00:00+01:00", "Ereryule", 1, "Frigesday", 59, 29, 3],
        ["2026-12-25T00:00:00+01:00", "Ereryule", 2, "Washday", 60, 28, 4],
    ])("reckons %s during polar winter", (input, month, night, weekday, since, until, intoWeek) => {
        const result = Calendar.reckon(new Date(input), location);
        expect(result.germanicMonth.name).toBe(month);
        expect(result.germanicNightNumber).toBe(night);
        expect(result.germanicWeekday.name).toBe(weekday);
        expect(result.sunrise).toBeNull();
        expect(result.sunset).toBeNull();
        expect(result.adjacentHolytides.previous.name).toBe("Winter Nights");
        expect(result.adjacentHolytides.next.name).toBe("Yule");
        expect(result.nightsSincePreviousHolytide).toBe(since);
        expect(result.nightsUntilNextHolytide).toBe(until);
        expect(result.germanicWeek).toMatchObject({
            completeWeeks: 8,
            nightsIntoWeek: intoWeek,
            start: { name: "Midnight", date: new Date("2026-12-21T00:00:00+01:00") },
        });
        expect(result.germanicWeekPhase).toMatchObject({
            phase: "countdown",
            reckoningAnchor: { type: "holytide", name: "Yule" },
            weeksUntil: 4,
            remainingNights: until - 28,
        });
    });
});

describe("Real polar sunset and midnight transitions", () => {
    const location = { latitude: 69.6492, longitude: 18.9553, timeZone: "Europe/Oslo" };

    // Fixed astronomy-engine sunset fixtures, not independently measured
    // sunset times. Midnight fixtures follow the agreed local-day rule.
    // Include the brief May gap as sunsets cross local midnight, as well
    // as sustained polar summer/winter disappearance and return.
    it.each([
        ["2026-05-15T22:00:00.000Z", "Midnight", "2026-05-15T21:48:27.373Z", "Sunset"],
        ["2026-05-16T22:02:56.697Z", "Sunset", "2026-05-15T22:00:00.000Z", "Midnight"],
        ["2026-05-18T22:00:00.000Z", "Midnight", "2026-05-17T22:28:31.065Z", "Sunset"],
        ["2026-07-26T22:13:16.205Z", "Sunset", "2026-07-25T22:00:00.000Z", "Midnight"],
        ["2026-11-27T23:00:00.000Z", "Midnight", "2026-11-27T10:42:07.889Z", "Sunset"],
        ["2027-01-15T11:12:47.451Z", "Sunset", "2027-01-13T23:00:00.000Z", "Midnight"],
    ])("counts exactly once at %s (%s)", (input, name, previousInput, previousName) => {
        const date = new Date(input);
        const previousDate = new Date(previousInput);
        const beforeDate = new Date(date.getTime() - 1);
        const afterDate = new Date(date.getTime() + 1);

        expect(Calendar.getGermanicNightStart(beforeDate, location))
            .toMatchObject({ name: previousName, date: previousDate });
        expect(Calendar.getNextGermanicNightStart(previousDate, location))
            .toMatchObject({ name, date });
        expect(Calendar.getGermanicNightStart(date, location)).toMatchObject({ name, date });
        expect(Calendar.getGermanicNightStart(afterDate, location)).toMatchObject({ name, date });
        expect(Calendar.getNextGermanicNightStart(date, location).date.getTime())
            .toBeGreaterThan(date.getTime());

        const before = Calendar.reckon(beforeDate, location);
        const at = Calendar.reckon(date, location);
        const after = Calendar.reckon(afterDate, location);

        // The UI receives the already-calculated current night boundary,
        // including whether the transition selected sunset or midnight.
        expect(before.germanicNightStart).toMatchObject({ name: previousName, date: previousDate });
        expect(at.germanicNightStart).toMatchObject({
            name, date, julianDay: Astronomy.getJulianDay(date),
        });
        expect(after.germanicNightStart).toEqual(at.germanicNightStart);

        // None of these fixtures is a month or Holytide opening. Switching
        // boundary type must add one night, independent of elapsed hours.
        expect(at.germanicMonth.name).toBe(before.germanicMonth.name);
        expect(at.germanicNightNumber).toBe(before.germanicNightNumber + 1);
        expect(at.nightsSincePreviousHolytide).toBe(before.nightsSincePreviousHolytide + 1);
        expect(at.nightsUntilNextHolytide).toBe(before.nightsUntilNextHolytide - 1);
        expect(at.germanicWeek.completeWeeks * 7 + at.germanicWeek.nightsIntoWeek)
            .toBe(before.germanicWeek.completeWeeks * 7 + before.germanicWeek.nightsIntoWeek + 1);
        expect(after.germanicNightNumber).toBe(at.germanicNightNumber);
        expect(after.nightsSincePreviousHolytide).toBe(at.nightsSincePreviousHolytide);
        expect(after.nightsUntilNextHolytide).toBe(at.nightsUntilNextHolytide);
        expect(after.germanicWeek).toEqual(at.germanicWeek);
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

describe("Calendar.reckon() at a regular moon-name transition", () => {
    const location = DEFAULT_LOCATION;

    // The New Moon occurs September 10, 2026, at
    // 8:26:48.814 p.m. PDT (2026-09-11T03:26:48.814Z).
    //
    // Moon names follow New-Moon-to-New-Moon lunations.
    // This transition occurs within Weedmonth Night 15,
    // independently of the Germanic month boundary.

    it("changes from Grain Moon to Barley Moon without changing the Germanic date", () => {
        const beforeNewMoon =
            new Date("2026-09-10T20:25:48.814-07:00");

        const afterNewMoon =
            new Date("2026-09-10T20:27:48.814-07:00");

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

        expect(before.germanicNightNumber).toBe(15);
        expect(after.germanicNightNumber).toBe(15);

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
        // The transition occurs within Threelitha Night 16.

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

            expect(before.germanicNightNumber).toBe(16);
            expect(after.germanicNightNumber).toBe(16);

            expect(before.germanicYear).toBe(2028);
            expect(after.germanicYear).toBe(2028);
        });
    });
});

describe("Calendar.reckon() at the Week 8 countdown transition", () => {
    const location = DEFAULT_LOCATION;

    // Eight complete weeks after Easter are reached at sunset on
    // June 26, 2026:
    // 2026-06-27T03:04:36.505Z
    //
    // At that sunset, forward counting changes to a countdown
    // toward Midsummer. The continuous seven-night rhythm does
    // not reset.

    it("changes from Week 8 to countdown while preserving the weekly rhythm", () => {
        const beforeTransition =
            Calendar.reckon(
                new Date("2026-06-27T03:03:36.505Z"),
                location
            );

        const atTransition =
            Calendar.reckon(
                new Date("2026-06-27T03:04:36.505Z"),
                location
            );

        const followingWeek =
            Calendar.reckon(
                new Date("2026-07-04T03:05:27.508Z"),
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
            .toBe("2026-06-20T03:03:29.011Z");

        // The next sunset completes eight weeks and begins countdown.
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
            .toBe("2026-06-27T03:04:36.505Z");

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
            .toBe("2026-07-04T03:04:27.508Z");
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
        // 2026-02-02T01:19:07.586Z
        //
        // Independent sunset count:
        // Winter Nights to Yule = 88 sunset intervals.
        // Yule to Easter = 89 sunset intervals.

        it("approaches Yule from Winter Nights one minute before the boundary", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T01:18:07.586Z"),
                location
            );

            expectHolytideState(result, {
                previous: "Winter Nights",
                next: "Yule",
                nightsSince: 87,
                nightsUntil: 1,
            });

            expect(
                result.adjacentHolytides.next.start.date.toISOString()
            ).toBe("2026-02-02T01:19:07.586Z");
        });

        it("switches anchors and resets the count exactly at Yule", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T01:19:07.586Z"),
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
            ).toBe("2026-02-02T01:19:07.586Z");

            expect(
                result.germanicMonth.start.date.toISOString()
            ).toBe("2026-02-02T01:19:07.586Z");
        });

        it("keeps the new anchors one minute after Yule begins", () => {
            const result = Calendar.reckon(
                new Date("2026-02-02T01:20:07.586Z"),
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
        // 2026-05-02T02:33:06.085Z
        //
        // Independent sunset count:
        // Yule to Easter = 89 sunset intervals.
        // Easter to Midsummer = 88 sunset intervals.

        it("approaches Easter from Yule one minute before the boundary", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T02:32:06.085Z"),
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
            ).toBe("2026-05-02T02:33:06.085Z");
        });

        it("switches anchors and resets the count exactly at Easter", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T02:33:06.085Z"),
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
            ).toBe("2026-05-02T02:33:06.085Z");

            expect(
                result.germanicMonth.start.date.toISOString()
            ).toBe("2026-05-02T02:33:06.085Z");
        });

        it("keeps the new anchors one minute after Easter begins", () => {
            const result = Calendar.reckon(
                new Date("2026-05-02T02:34:06.085Z"),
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
        new Date("2025-04-13T02:18:25.766Z");

    function advanceSunsets(startDate, numberOfSunsets) {
        let sunset = {
            date: new Date(startDate),
        };

        for (
            let count = 0;
            count < numberOfSunsets;
            count++
        ) {
            const searchFrom =
                new Date(sunset.date.getTime() + 60000);

            sunset =
                Astronomy.getNextSunset(
                    searchFrom,
                    location
                );
        }

        return sunset;
    }

    it("changes after Week 8 without resetting the seven-night rhythm", () => {
        const finalNightOfWeek8 =
            advanceSunsets(easterOpening, 55);

        const countdownOpening =
            advanceSunsets(easterOpening, 56);

        const followingWeekOpening =
            advanceSunsets(easterOpening, 63);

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

        // The next sunset begins countdown after eight full weeks.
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
        // Threelitha opens at this sunset, 89 nights after Easter
        // and 29 nights before Midsummer.
        const threelithaOpening =
            new Date("2025-07-11T03:02:53.798Z");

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
