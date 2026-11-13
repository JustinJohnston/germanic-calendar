
import { describe, it, expect } from "vitest";
import {
    HOLYTIDES,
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
import { assignAstronomicalEvent } from "./Night.js";
import { ObservationalCalendar } from "./ObservationalCalendar.js";
import { CalendarCore } from "./CalendarCore.js";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";



describe("Legacy Regression Testing for Germanic year reckoning", () => {

    it("calculates the same winter solstice as the legacy engine", () => {
        const years = [1900, 2026, 2033, 2100];

        for (const year of years) {
            const modern = getWinterSolstice(year);
            const legacy = CalendarCore.getWinterSolstice(year);

            expect(modern).toBeDefined();
            expect(modern.type).toBe("decemberSolstice");

            expect(+modern.date).toBe(+legacy.date);
            expect(modern.type).toBe(legacy.type);
        }
    });

    
    it("assigns the winter solstice to the same Germanic night as the legacy engine", () => {
        const location = {
            latitude: 34.2257,
            longitude: -117.189,
            timeZone: "America/Los_Angeles"
        };

        const years = [1900, 2026, 2033, 2100];

        for (const year of years) {
            const solstice = getWinterSolstice(year);

            // New Night.js implementation
            const modern = assignAstronomicalEvent(solstice, location);

            // Existing legacy implementation
            const legacy = ObservationalCalendar.assignAstronomicalEvent(
                solstice,
                location
            );

            // Verify both assign the solstice to the same night opening
            expect(+modern.opening.date).toBe(+legacy.opening.date);
        }
    });


    it("classifies solstices using the legacy intercalation rule", () => {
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
            const modern = classifySolstice(month, night);
            const legacy = ObservationalCalendar.classifySolstice(
                month,
                night
            );

            expect(modern).toEqual(legacy);
            expect(modern.leap).toBe(leap);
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


    it("retrieves the same established year records as production", () => {
        const location = Calendar.establishedLocation;

        for (const year of [1900, 2023, 2026, 2033, 2100]) {
            const modern = getEstablishedYear(year, location);
            const legacy = Calendar.getEstablishedYear(year, location);

            expect(modern).toEqual(legacy);
            expect(modern.year).toBe(year);
            expect(modern.endK - modern.startK).toBe(
                modern.leap ? 13 : 12
            );
        }
    });


    it("rejects unsupported locations and missing established years", () => {
        const location = Calendar.establishedLocation;

        const unsupportedLocation = {
            ...location,
            latitude: location.latitude + 1
        };

        const cases = [
            [2026, unsupportedLocation],
            [9999, location]
        ];

        for (const [year, testLocation] of cases) {
            let modernError;
            let legacyError;

            try {
                getEstablishedYear(year, testLocation);
            } catch (error) {
                modernError = error;
            }

            try {
                Calendar.getEstablishedYear(year, testLocation);
            } catch (error) {
                legacyError = error;
            }

            expect(modernError).toBeInstanceOf(Error);
            expect(legacyError).toBeInstanceOf(Error);

            expect(modernError.code).toBe(
                "ESTABLISHED_YEAR_NAMING_REQUIRED"
            );

            expect(modernError.code).toBe(legacyError.code);
            expect(modernError.message).toBe(legacyError.message);
        }
    });


    it("calculates the same Yulemoon lunation as production", () => {
        const location = Calendar.establishedLocation;

        for (const year of [1900, 2023, 2026, 2033, 2100]) {
            const modern = getYulemoonLunation(year, location);
            const legacy = Calendar.getYulemoonLunation(year, location);

            expect(modern).toEqual(legacy);

            const established = getEstablishedYear(year, location);

            expect(modern.k).toBe(established.startK);
        }
    });


    it("retrieves the same Afteryule full moon as production", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const solsticeYear of [1900, 2022, 2025, 2032, 2099]) {
            const modern = getAfteryuleFullMoon(
                solsticeYear,
                location,
                observedMonth
            );

            const legacy = Calendar.getAfteryuleFullMoon(
                solsticeYear,
                location
            );

            expect(modern).toEqual(legacy);

            const row = getEstablishedYear(
                solsticeYear + 1,
                location
            );

            expect(modern.k).toBe(row.startK);
        }
    });


    it("matches production Germanic year boundaries", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2023-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const modern = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.getGermanicYearBoundaries(
                date,
                location
            );

            expect(modern).toEqual(legacy);
        }
    });


    it("changes Germanic years at the exact established night boundary", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const year of [2023, 2026, 2033]) {
            const row = getEstablishedYear(year, location);

            const firstMonth = observedMonth(row.startK, location);
            const boundary = firstMonth.start.date;

            const before = new Date(+boundary - 1);
            const at = new Date(+boundary);

            const modernBefore = getGermanicYearBoundaries(
                before, location, observedMonth
            );

            const modernAt = getGermanicYearBoundaries(
                at, location, observedMonth
            );

            const legacyBefore = Calendar.getGermanicYearBoundaries(
                before, location
            );

            const legacyAt = Calendar.getGermanicYearBoundaries(
                at, location
            );

            expect(modernBefore).toEqual(legacyBefore);
            expect(modernAt).toEqual(legacyAt);

            expect(modernBefore.year).toBe(year - 1);
            expect(modernAt.year).toBe(year);

            expect(+modernAt.startSunset.date).toBe(+boundary);
            expect(+modernBefore.endSunset.date).toBe(+boundary);
        }
    });


    it("matches production leap-year classifications", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const years = [1900, 2023, 2026, 2033, 2034, 2100];

        for (const year of years) {
            const date = new Date(
                Date.UTC(year, 5, 15, 12)
            );

            const modern = isLeapYear(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.isLeapYear(
                date,
                location
            );

            expect(modern).toBe(legacy);

            const boundaries = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const row = getEstablishedYear(
                boundaries.year,
                location
            );

            expect(modern).toBe(row.leap);
        }
    });


    it("matches production named Germanic year months", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        for (const year of [1900, 2023, 2026, 2033, 2100]) {
            const modern = getNamedYearMonths(
                year,
                location,
                observedMonth
            );

            const legacy = Calendar.getNamedYearMonths(
                year,
                location
            );

            expect(modern).toEqual(legacy);

            const row = getEstablishedYear(year, location);

            expect(modern.length).toBe(row.leap ? 13 : 12);

            for (let i = 1; i < modern.length; i++) {
                expect(+modern[i - 1].end.date).toBe(
                    +modern[i].start.date
                );
            }
        }
    });


    it("matches production Germanic year months for requested dates", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("1900-06-15T12:00:00Z"),
            new Date("2023-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2100-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const modern = getGermanicYearMonths(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.getGermanicYearMonths(
                date,
                location
            );

            expect(modern).toEqual(legacy);
        }
    });


    it("matches production Germanic year full moons", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("1900-06-15T12:00:00Z"),
            new Date("2023-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2100-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const modern = getGermanicYearFullMoons(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.getGermanicYearFullMoons(
                date,
                location
            );

            expect(modern).toEqual(legacy);

            const boundaries = getGermanicYearBoundaries(
                date,
                location,
                observedMonth
            );

            const row = getEstablishedYear(
                boundaries.year,
                location
            );

            expect(modern.length).toBe(row.leap ? 13 : 12);
        }
    });


    it("matches production Germanic year holytides", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("1900-06-15T12:00:00Z"),
            new Date("2023-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z"),
            new Date("2100-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const modern = getGermanicYearHolytides(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.getGermanicYearHolytides(
                date,
                location
            );

            expect(modern).toEqual(legacy);
            expect(modern).toHaveLength(HOLYTIDES.length);
        }
    });


    it("matches production adjacent holytides", () => {
        const location = Calendar.establishedLocation;

        const observedMonth = (k, loc) =>
            Calendar.getObservedMonth(k, loc);

        const dates = [
            new Date("2023-01-15T12:00:00Z"),
            new Date("2023-06-15T12:00:00Z"),
            new Date("2026-06-15T12:00:00Z"),
            new Date("2026-12-15T12:00:00Z"),
            new Date("2033-06-15T12:00:00Z")
        ];

        for (const date of dates) {
            const modern = getAdjacentHolytides(
                date,
                location,
                observedMonth
            );

            const legacy = Calendar.getAdjacentHolytides(
                date,
                location
            );

            expect(modern).toEqual(legacy);
        }
    });


    it("matches production moon naming including adjacent lunations", () => {
        const location = Calendar.establishedLocation;

        for (const year of [1900, 2023, 2026, 2033, 2100]) {
            const row = getEstablishedYear(year, location);

            const indices = [
                row.startK - 1,
                row.startK,
                row.startK + 1,
                row.endK - 1,
                row.endK
            ];

            for (const k of indices) {
                const lunation = Astronomy.calculateLunation(k);

                const modern = getMoonName(lunation, year);
                const legacy = Calendar.getMoonName(
                    lunation,
                    year
                );

                expect(modern).toEqual(legacy);
            }
        }
    });


});
