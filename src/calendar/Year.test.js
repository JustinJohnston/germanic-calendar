
import { describe, it, expect } from "vitest";
import {
    HOLYTIDES,
    LEAP_MONTHS,
    NORMAL_MONTHS,
    getReferenceEreryule,
    getSolsticePlacement,
    getWinterSolstice,
    classifySolstice,
    getEstablishedYear,
    getYulemoonLunation,
    getAfteryuleFullMoon,
    getGermanicYearBoundaries,
    isLeapYear,
    getNamedYearMonths,
    getGermanicYearMonths,
    getGermanicYearFullMoons,
    getGermanicYearHolytides,
    getAdjacentHolytides,
    getMoonName
} from "./Year.js";
import { 
    assignAstronomicalEvent
 } from "./Night.js";
import { buildLunarMonthSequence } from "./Month.js";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";



describe("Germanic year reckoning", () => {

    it.each([
        ["the calibrated location", Calendar.establishedLocation, 20, "2026-01-19T02:02:57.346Z"],
        ["Uppsala", { latitude: 59.8586, longitude: 17.6389, timeZone: "Europe/Stockholm" }, 21,
            "2026-01-19T16:15:33.985Z"]
    ])("builds a continuous 2025 Germanic year at %s", (_label, location, solsticeNight, nextOpening) => {
        const reference = getReferenceEreryule(location);
        const placement = getSolsticePlacement(
            2024,
            location,
            k => {
                expect(k).toBe(reference.k);
                return reference;
            },
            k => k === reference.k ? reference.name : null
        );
        expect(placement).toEqual({ solsticeMonth: "Ereryule", solsticeNight, leap: true });

        const names = placement.leap ? LEAP_MONTHS : NORMAL_MONTHS;
        const sequence = buildLunarMonthSequence(location, {
            months: names.length,
            anchor: { k: reference.k + 1, start: reference.end }
        });

        expect(sequence.valid).toBe(true);
        expect(sequence.months).toHaveLength(13);
        const months = sequence.months.map((month, index) => ({ ...month, ...names[index] }));
        expect(months[0].name).toBe("Afteryule");
        expect(months[6].name).toBe("Threelitha");
        expect(months.at(-1).name).toBe("Ereryule");
        expect(months.at(-1).end.date.toISOString()).toBe(nextOpening);

        for (const [index, month] of months.entries()) {
            const previous = index === 0 ? reference : months[index - 1];
            expect(month.k).toBe(previous.k + 1);
            expect(month.start.date).toEqual(previous.end.date);
            expect([14, 15, 16]).toContain(month.fullMoon.nightNumber);
        }

        if (location === Calendar.establishedLocation) {
            const year = getEstablishedYear(2025, location);
            expect(placement.leap).toBe(year.leap);
            expect(months[0].k).toBe(year.startK);
            expect(months.at(-1).k + 1).toBe(year.endK);
            const expectedOpenings = Calendar.establishedMonthOpenings.filter(
                ([k]) => k >= year.startK && k < year.endK
            );
            const actualOpenings = months.map(month => [
                month.k, month.start.date.toISOString(), month.end.date.toISOString()
            ]);
            expect(actualOpenings).toEqual(expectedOpenings);
        }
    });

    it("calculates valid winter solstices across the established year range", () => {
        const years = [1900, 2026, 2033, 2100];

        for (const year of years) {
            const modern = getWinterSolstice(year);

            expect(modern).toBeDefined();
            expect(modern.type).toBe("decemberSolstice");
            expect(modern.date).toBeInstanceOf(Date);
            expect(Number.isNaN(modern.date.getTime())).toBe(false);

            expect(modern.date.getUTCFullYear()).toBe(year);
            expect(modern.date.getUTCMonth()).toBe(11);
        }
    });

    
    it("assigns the winter solstice to the nearest Germanic night opening", () => {
        const location = {
            latitude: 34.2257,
            longitude: -117.189,
            timeZone: "America/Los_Angeles"
        };

        const years = [1900, 2026, 2033, 2040];

        for (const year of years) {
            const solstice = getWinterSolstice(year);
            const assignment = assignAstronomicalEvent(solstice, location);

            const eventTime = solstice.date.getTime();
            const previousTime = assignment.previous.date.getTime();
            const nextTime = assignment.next.date.getTime();
            const openingTime = assignment.opening.date.getTime();

            expect(previousTime).toBeLessThanOrEqual(eventTime);
            expect(nextTime).toBeGreaterThan(eventTime);

            const previousDistance = eventTime - previousTime;
            const nextDistance = nextTime - eventTime;

            const expectedOpening =
                previousDistance <= nextDistance
                    ? previousTime
                    : nextTime;

            expect(openingTime).toBe(expectedOpening);
        }
    });


    it("classifies solstices according to the Ereryule-19 rule", () => {
        const cases = [
            { month: "Ereryule", night: 1, leap: false },
            { month: "Ereryule", night: 18, leap: false },
            { month: "Ereryule", night: 19, leap: true },
            { month: "Ereryule", night: 30, leap: true },
            { month: "Afteryule", night: 1, leap: true },
            { month: "Afteryule", night: 30, leap: true },
            { month: "Blotemonth", night: 29, leap: false }
        ];

        for (const { month, night, leap } of cases) {
            const result = classifySolstice(month, night);

            expect(result.leap).toBe(leap);
        }

        expect(
            classifySolstice("Blotemonth", 29).diagnostic
        ).toBe("UNUSUAL_SOLSTICE_MONTH");

        for (const invalidNight of [0, 31, 1.5, NaN]) {
            expect(() =>
                classifySolstice("Ereryule", invalidNight)
            ).toThrow(RangeError);
        }
    });


    it("retrieves valid established year records", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2025, 2026, 2027, 2028]) {
            const result = getEstablishedYear(year, location);

            expect(result.year).toBe(year);
            expect(typeof result.leap).toBe("boolean");

            expect(result.endK - result.startK).toBe(
                result.leap ? 13 : 12
            );
        }
    });


    it("builds a named year for a different location and rejects an out-of-range year", () => {
        const location = Calendar.establishedLocation;
        const nearbyLocation = { ...location, latitude: location.latitude + 1 };
        const localYear = getEstablishedYear(2026, nearbyLocation);

        expect(localYear.year).toBe(2026);
        expect(localYear.months).toHaveLength(localYear.leap ? 13 : 12);
        expect(localYear.start.date).not.toEqual(getEstablishedYear(2026, location).start.date);
        expect(() => getEstablishedYear(9999, location)).toThrow(
            expect.objectContaining({ code: "ESTABLISHED_YEAR_NAMING_REQUIRED" })
        );
    }, 30000);

    it("enforces the established-year range boundaries", () => {
        const location = Calendar.establishedLocation;

        // First and last supported years.
        const first = getEstablishedYear(2025, location);
        const last = getEstablishedYear(2199, location);

        expect(first.year).toBe(2025);
        expect(last.year).toBe(2199);

        expect(first.endK - first.startK).toBe(
            first.leap ? 13 : 12
        );

        expect(last.endK - last.startK).toBe(
            last.leap ? 13 : 12
        );

        // Years outside the established sequence.
        for (const year of [2024, 2200]) {
            expect(() =>
                getEstablishedYear(year, location)
            ).toThrowError(
                expect.objectContaining({
                    code: "ESTABLISHED_YEAR_NAMING_REQUIRED"
                })
            );
        }
    }, 240000);


    it("identifies Yulemoon as the opening lunation of the Germanic year", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2025, 2026, 2028, 2033, 2040]) {
            const yulemoon = getYulemoonLunation(year, location);
            const established = getEstablishedYear(year, location);

            expect(yulemoon).toBeDefined();
            expect(yulemoon.k).toBe(established.startK);

            const lunation = Astronomy.calculateLunation(
                established.startK
            );

            expect(yulemoon.k).toBe(lunation.k);
        }
    });


    it("identifies the Afteryule full moon from the established year", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const solsticeYear of [2024, 2025, 2027, 2032, 2040]) {
            const fullMoon = getAfteryuleFullMoon(
                solsticeYear,
                location,
                observedMonth
            );

            const established = getEstablishedYear(
                solsticeYear + 1,
                location
            );

            const month = observedMonth(established.startK, location);

            expect(fullMoon).toBeDefined();
            expect(fullMoon.k).toBe(established.startK);
            expect(fullMoon.date).toBeInstanceOf(Date);
            expect(fullMoon.date.getTime()).toBe(
                month.fullMoon.date.getTime()
            );
        }
    }, 15000);


    it("calculates Germanic year boundaries from established lunations", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2025-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const boundaries = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const established = getEstablishedYear(
                boundaries.year,
                location
            );

            const firstMonth = observedMonth(
                established.startK,
                location
            );

            const nextYearFirstMonth = observedMonth(
                established.endK,
                location
            );

            expect(boundaries.year).toBe(established.year);

            expect(boundaries.startSunset.date.getTime()).toBe(
                firstMonth.start.date.getTime()
            );

            expect(boundaries.endSunset.date.getTime()).toBe(
                nextYearFirstMonth.start.date.getTime()
            );

            expect(boundaries.startSunset.date.getTime())
                .toBeLessThan(date.getTime());

            expect(boundaries.endSunset.date.getTime())
                .toBeGreaterThan(date.getTime());

            expect(established.endK - established.startK).toBe(
                established.leap ? 13 : 12
            );
        }
    });


    it("changes Germanic years at the exact established night boundary", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const year of [2026, 2027, 2033]) {
            const established = getEstablishedYear(year, location);

            const firstMonth = observedMonth(
                established.startK,
                location
            );

            const boundary = firstMonth.start.date;

            const before = new Date(boundary.getTime() - 1);
            const at = new Date(boundary.getTime());

            const beforeYear = getGermanicYearBoundaries(
                before,
                location,
                observedMonth
            );

            const atYear = getGermanicYearBoundaries(
                at,
                location,
                observedMonth
            );

            // One millisecond before the boundary:
            // the previous Germanic year still applies.
            expect(beforeYear.year).toBe(year - 1);

            // At the exact boundary:
            // the new Germanic year begins.
            expect(atYear.year).toBe(year);

            // Both years share the same transition instant.
            expect(beforeYear.endSunset.date.getTime()).toBe(
                boundary.getTime()
            );

            expect(atYear.startSunset.date.getTime()).toBe(
                boundary.getTime()
            );
        }
    });


    it("identifies normal and intercalary Germanic years", () => {
        const location = Calendar.establishedLocation;

        const cases = [
            { year: 2025, leap: true },
            { year: 2028, leap: true },
            { year: 2026, leap: false },
            { year: 2033, leap: true },
            { year: 2034, leap: false },
            { year: 2040, leap: false }
        ];

        for (const { year, leap } of cases) {
            const date = new Date(Date.UTC(year, 5, 15, 12));

            const boundaries = getGermanicYearBoundaries(date, location);

            const established = getEstablishedYear(
                boundaries.year,
                location
            );

            expect(boundaries.year).toBe(year);
            expect(isLeapYear(date, location)).toBe(leap);
            expect(isLeapYear(date, location, boundaries)).toBe(leap);
            expect(established.leap).toBe(leap);

            expect(established.endK - established.startK).toBe(
                leap ? 13 : 12
            );
        }
    });


    it("builds a continuous sequence of named Germanic year months", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const year of [2025, 2026, 2028, 2033, 2040]) {
            const months = getNamedYearMonths(
                year,
                location,
                observedMonth
            );

            const established = getEstablishedYear(year, location);

            // Normal years have 12 months; intercalary years have 13.
            expect(months.length).toBe(established.leap ? 13 : 12);

            // The first month must match the established year's opening.
            expect(months[0].k).toBe(established.startK);

            // Every month must follow the previous lunation.
            for (let i = 1; i < months.length; i++) {
                expect(months[i].k).toBe(months[i - 1].k + 1);

                // No gaps or overlaps between month boundaries.
                expect(+months[i - 1].end.date).toBe(
                    +months[i].start.date
                );
            }

            // The final month must be the year's final lunation.
            expect(months[months.length - 1].k).toBe(
                established.endK - 1
            );
        }
    }, 30000);

    it("places Threelitha correctly in intercalary years", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const cases = [
            { year: 2025, leap: true },
            { year: 2026, leap: false },
            { year: 2033, leap: true },
            { year: 2034, leap: false }
        ];

        for (const { year, leap } of cases) {
            const months = getNamedYearMonths(
                year,
                location,
                observedMonth
            );

            const names = months.map(month => month.name);

            expect(months).toHaveLength(leap ? 13 : 12);

            const ererlitha = names.indexOf("Ererlitha");
            const afterlitha = names.indexOf("Afterlitha");

            expect(ererlitha).toBe(5);

            if (leap) {
                expect(names[6]).toBe("Threelitha");
                expect(afterlitha).toBe(7);
                expect(names.filter(name =>
                    name === "Threelitha"
                )).toHaveLength(1);
            } else {
                expect(names).not.toContain("Threelitha");
                expect(afterlitha).toBe(6);
            }

            expect(months.every(
                month => month.ownerYear === year
            )).toBe(true);
        }
    });


    it("retrieves the correct Germanic year months for requested dates", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2025-06-15T12:00:00Z"),
            new Date("2028-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2040-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const months = getGermanicYearMonths(
                date,
                location,
                observedMonth
            );

            const boundaries = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const established = getEstablishedYear(
                boundaries.year,
                location
            );

            expect(months.length).toBe(established.leap ? 13 : 12);

            expect(months[0].k).toBe(established.startK);

            expect(months[months.length - 1].k).toBe(
                established.endK - 1
            );

            expect(+months[0].start.date).toBe(
                +boundaries.startSunset.date
            );

            expect(+months[months.length - 1].end.date).toBe(
                +boundaries.endSunset.date
            );
        }
    });


    it("retrieves the correct full moons for each Germanic year", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2025-06-15T12:00:00Z"),
            new Date("2028-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2040-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const fullMoons = getGermanicYearFullMoons(
                date,
                location,
                observedMonth
            );

            const boundaries = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const established = getEstablishedYear(
                boundaries.year,
                location
            );

            // Each lunar month has one full moon.
            expect(fullMoons.length).toBe(
                established.leap ? 13 : 12
            );

            // Verify each full moon against its observed lunar month.
            for (let i = 0; i < fullMoons.length; i++) {
                const k = established.startK + i;
                const month = observedMonth(k, location);

                expect(fullMoons[i].k).toBe(k);

                expect(fullMoons[i].date.getTime()).toBe(
                    month.fullMoon.date.getTime()
                );

                // Full moons must occur in chronological order.
                if (i > 0) {
                    expect(fullMoons[i].date.getTime()).toBeGreaterThan(
                        fullMoons[i - 1].date.getTime()
                    );
                }
            }
        }
    });


    it("calculates the four Germanic year holytides", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2025-06-15T12:00:00Z"),
            new Date("2028-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2040-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const holytides = getGermanicYearHolytides(
                date,
                location,
                observedMonth
            );

            const months = getGermanicYearMonths(
                date,
                location,
                observedMonth
            );

            expect(holytides).toHaveLength(HOLYTIDES.length);

            for (let i = 0; i < HOLYTIDES.length; i++) {
                const expected = HOLYTIDES[i];
                const holy = holytides[i];

                const month = months.find(
                    month => month.name === expected.month
                );

                expect(month).toBeDefined();

                // Verify the correct festival and lunar month.
                expect(holy.name).toBe(expected.name);
                expect(holy.month).toBe(expected.month);

                // Verify the festival uses its month's full moon.
                expect(holy.fullMoon.date.getTime()).toBe(
                    month.fullMoon.date.getTime()
                );

                // Verify the festival begins on the night
                // assigned to that astronomical full moon.
                const assigned = assignAstronomicalEvent(
                    month.fullMoon,
                    location
                );

                expect(holy.start.date.getTime()).toBe(
                    assigned.opening.date.getTime()
                );

                // Festivals must occur in chronological order.
                if (i > 0) {
                    expect(holy.start.date.getTime()).toBeGreaterThan(
                        holytides[i - 1].start.date.getTime()
                    );
                }
            }
        }
    });


    it("identifies the previous and next holytides", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2027-01-10T12:00:00Z"),
            new Date("2025-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2026-12-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const result = getAdjacentHolytides(
                date,
                location,
                observedMonth
            );

            expect(result.previous).toBeDefined();
            expect(result.next).toBeDefined();

            // The previous holytide must have already begun.
            expect(result.previous.start.date.getTime())
                .toBeLessThanOrEqual(date.getTime());

            // The next holytide must still be upcoming.
            expect(result.next.start.date.getTime())
                .toBeGreaterThan(date.getTime());

            // The two events must be chronologically ordered.
            expect(result.previous.start.date.getTime())
                .toBeLessThan(result.next.start.date.getTime());

            // Both events must be recognized holytides.
            const validNames = HOLYTIDES.map(holy => holy.name);

            expect(validNames).toContain(result.previous.name);
            expect(validNames).toContain(result.next.name);
        }
    });

    it("identifies the correct adjacent holytide names", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const year = 2026;

        const months = getNamedYearMonths(
            year,
            location,
            observedMonth
        );

        const date = new Date(
            months[0].start.date.getTime() + 1000
        );

        const holytides = getGermanicYearHolytides(
            date,
            location,
            observedMonth
        );

        const expectedNames = [
            "Yule",
            "Easter",
            "Midsummer",
            "Winter Nights",
            "Yule"
        ];

        const nextYear = getNamedYearMonths(
            year + 1,
            location,
            observedMonth
        );

        const nextYuleMoon = nextYear[0].fullMoon;

        const nextYuleStart = assignAstronomicalEvent(
            nextYuleMoon,
            location
        ).opening;

        const starts = [
            ...holytides.map(holy => holy.start.date),
            nextYuleStart.date
        ];

        for (let i = 0; i < starts.length - 1; i++) {
            const midpoint = new Date(
                Math.floor(
                    (starts[i].getTime() +
                    starts[i + 1].getTime()) / 2
                )
            );

            const result = getAdjacentHolytides(
                midpoint,
                location,
                observedMonth
            );

            expect(result.previous.name).toBe(
                expectedNames[i]
            );

            expect(result.next.name).toBe(
                expectedNames[i + 1]
            );

            expect(result.previous.start.date).toEqual(
                starts[i]
            );

            expect(result.next.start.date).toEqual(
                starts[i + 1]
            );
        }
    });

    it("assigns correct moon names including adjacent lunations", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2025, 2026, 2028, 2033, 2040]) {
            const row = getEstablishedYear(year, location);

            const indices = [
                row.startK - 1,
                row.startK,
                row.startK + 1,
                row.endK - 1,
                row.endK
            ];

            const expectedNames = [
                "Oak Moon",
                "Yulemoon",
                "Snow Moon",
                "Oak Moon",
                "Yulemoon"
            ];

            for (let i = 0; i < indices.length; i++) {
                const lunation = Astronomy.calculateLunation(
                    indices[i]
                );

                const result = getMoonName(lunation, year);

                expect(result.name).toBe(expectedNames[i]);
                expect(typeof result.otherNames).toBe("string");
            }
        }
    });
    
    it("assigns the complete moon-name sequence for normal and intercalary years", () => {
        const location = Calendar.establishedLocation;

        const normalNames = [
            "Yulemoon",
            "Snow Moon",
            "Lentenmoon",
            "Eastermoon",
            "Hare Moon",
            "Flower Moon",
            "Lithamoon",
            "Grain Moon",
            "Barley Moon",
            "Wintermoon",
            "Goremoon",
            "Oak Moon"
        ];

        const leapNames = [
            "Yulemoon",
            "Snow Moon",
            "Lentenmoon",
            "Eastermoon",
            "Hare Moon",
            "Flower Moon",
            "Leapmoon",
            "Lithamoon",
            "Grain Moon",
            "Barley Moon",
            "Wintermoon",
            "Goremoon",
            "Oak Moon"
        ];

        for (const year of [2025, 2026, 2033, 2034]) {
            const row = getEstablishedYear(year, location);

            const expected = row.leap
                ? leapNames
                : normalNames;

            const actual = [];

            for (let k = row.startK; k < row.endK; k++) {
                const lunation = Astronomy.calculateLunation(k);

                const name = getMoonName(lunation, year);

                actual.push(name.name);
            }

            expect(actual).toEqual(expected);

            expect(actual).toHaveLength(
                row.leap ? 13 : 12
            );
        }
    });

});
