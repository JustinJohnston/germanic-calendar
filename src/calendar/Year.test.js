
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
import { 
    assignAstronomicalEvent,
    getGermanicNightStart
 } from "./Night.js";
import { ObservationalCalendar } from "./ObservationalCalendar.js";
import { CalendarCore } from "./CalendarCore.js";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";
import { getGermanicMonth,
        getGermanicMonthNightStart,
        getGermanicMonthStart,
        getObservedMonth,
        reckonObserved,
        buildLunarMonthSequence,
        getLunarNightNumber,
        reconstructObservedMonth
 } from "./Month.js";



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
    }, 30000);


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

    it("matches production Germanic month selection", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const date = new Date(Date.UTC(year, 5, 15, 12));

            const boundaries = Calendar.getGermanicYearBoundaries(
                date,
                location
            );

            const months = Calendar.getGermanicYearMonths(
                date,
                location,
                boundaries
            );

            const expected = Calendar.getGermanicMonth(
                date,
                location,
                boundaries,
                months
            );

            const actual = getGermanicMonth(
                date,
                boundaries,
                months
            );

            expect(actual).toEqual(expected);
        }
    });

    it("matches production Germanic month night starts", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const date = new Date(Date.UTC(year, 5, 15, 12));

            const boundaries = Calendar.getGermanicYearBoundaries(
                date,
                location
            );

            const months = Calendar.getGermanicYearMonths(
                date,
                location,
                boundaries
            );

            const expected = Calendar.getGermanicMonthNightStart(
                date,
                location,
                boundaries,
                months
            );

            const actual = getGermanicMonthNightStart(
                date,
                boundaries,
                months
            );

            expect(actual).toEqual(expected);
        }
    });

    it("matches production observed months for established lunations", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const row = Calendar.getEstablishedYear(year, location);

            for (const k of [
                row.startK,
                row.startK + 1,
                row.endK - 1
            ]) {
                const expected = Calendar.getObservedMonth(k, location);

                const actual = getObservedMonth(k, location);

                expect(actual).toEqual(expected);
            }
        }
    });

    it("uses astronomical reconstruction when no established month exists", () => {
        const location = Calendar.establishedLocation;
        const k = 99999;

        const reconstructedMonth = {
            k,
            valid: true,
            observational: true,
            start: { date: new Date("2500-01-01T00:00:00Z") },
            end: { date: new Date("2500-01-30T00:00:00Z") }
        };

        let reconstructionCalls = 0;

        const actual = getObservedMonth(k, location, {
            reconstructMonth: (requestedK, requestedLocation) => {
                reconstructionCalls++;

                expect(requestedK).toBe(k);
                expect(requestedLocation).toEqual(location);

                return {
                    valid: true,
                    reason: null,
                    candidates: [reconstructedMonth]
                };
            }
        });

        expect(reconstructionCalls).toBe(1);
        expect(actual).toEqual(reconstructedMonth);
        expect(actual).not.toBe(reconstructedMonth);
    });

    it("preserves observed-month reconstruction failure diagnostics", () => {
        const location = Calendar.establishedLocation;

        const failures = [
            { k: 99998, reason: "AMBIGUOUS_RECONSTRUCTION" },
            { k: 99997, reason: "NO_RECONSTRUCTION" }
        ];

        for (const { k, reason } of failures) {
            expect(() =>
                getObservedMonth(k, location, {
                    reconstructMonth: () => ({
                        valid: false,
                        reason,
                        candidates: []
                    })
                })
            ).toThrowError(reason);

            try {
                getObservedMonth(k, location, {
                    reconstructMonth: () => ({
                        valid: false,
                        reason,
                        candidates: []
                    })
                });
            } catch (error) {
                expect(error.code).toBe(reason);
            }
        }
    });

    it("caches observed months and returns independent clones", () => {
        const location = Calendar.establishedLocation;
        const k = 99996;

        let reconstructionCalls = 0;

        const reconstructMonth = () => {
            reconstructionCalls++;

            return {
                valid: true,
                reason: null,
                candidates: [{
                    k,
                    valid: true,
                    start: {
                        date: new Date("2500-02-01T00:00:00Z")
                    },
                    end: {
                        date: new Date("2500-03-01T00:00:00Z")
                    }
                }]
            };
        };

        const first = getObservedMonth(k, location, {
            reconstructMonth
        });

        first.start.date.setUTCFullYear(1900);

        const second = getObservedMonth(k, location, {
            reconstructMonth
        });

        expect(reconstructionCalls).toBe(1);

        expect(second.start.date).toEqual(
            new Date("2500-02-01T00:00:00Z")
        );

        expect(first).not.toBe(second);
        expect(first.start).not.toBe(second.start);
    });

    it("rejects conflicting established month boundaries", () => {
        const location = Calendar.establishedLocation;
        const row = Calendar.getEstablishedYear(2026, location);
        const k = row.startK;

        let constructionCalls = 0;

        expect(() =>
            getObservedMonth(k, location, {
                darknessAltitude: -11,
                getNightStart: date => ({
                    date,
                    valid: true
                }),
                buildMonth: (start, requestedK) => {
                    constructionCalls++;

                    return {
                        valid: true,
                        k: requestedK,
                        start,
                        end: {
                            date: new Date(
                                start.date.getTime() + 1000
                            )
                        }
                    };
                }
            })
        ).toThrowError("ESTABLISHED_MONTH_BOUNDARY_CONFLICT");

        expect(constructionCalls).toBe(1);
    });

    it("preserves invalid established-month construction diagnostics", () => {
        const location = Calendar.establishedLocation;
        const row = Calendar.getEstablishedYear(2026, location);

        const k = row.startK;

        let constructionCalls = 0;

        try {
            getObservedMonth(k, location, {
                darknessAltitude: -10,
                buildMonth: () => {
                    constructionCalls++;

                    return {
                        valid: false,
                        reason: "RECONSTRUCTION_REQUIRED"
                    };
                }
            });

            throw new Error("Expected getObservedMonth to throw");
        } catch (error) {
            expect(error.code).toBe("RECONSTRUCTION_REQUIRED");
        }

        expect(constructionCalls).toBe(1);
    });

    it("matches production observational date reckoning", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const row = Calendar.getEstablishedYear(year, location);

            const month = Calendar.getObservedMonth(
                row.startK,
                location
            );

            const date = new Date(
                month.start.date.getTime() + 60 * 60 * 1000
            );

            const options = {
                establishedMonths: [month]
            };

            const expected = Calendar.reckonObserved(
                date,
                location,
                options
            );

            const actual = reckonObserved(
                date,
                location,
                options
            );

            expect(actual).toEqual(expected);
            expect(actual.valid).toBe(true);
            expect(actual.k).toBe(month.k);
            expect(actual.night).toBe(1);
            expect(actual.namingDiagnostic).toBe(
                "ESTABLISHED_YEAR_NAMING_REQUIRED"
            );
        }
    });

    it("preserves named-month context in observational reckoning", () => {
        const location = Calendar.establishedLocation;
        const row = Calendar.getEstablishedYear(2026, location);

        const month = Calendar.getObservedMonth(
            row.startK,
            location
        );

        const date = new Date(
            month.start.date.getTime() + 60 * 60 * 1000
        );

        const options = {
            establishedMonths: [month],
            namedMonths: [{
                k: month.k,
                name: "Afteryule",
                ownerYear: 2026
            }]
        };

        const expected = Calendar.reckonObserved(
            date,
            location,
            options
        );

        const actual = reckonObserved(
            date,
            location,
            options
        );

        expect(actual).toEqual(expected);
        expect(actual.valid).toBe(true);
        expect(actual.name).toBe("Afteryule");
        expect(actual.year).toBe(2026);
        expect(actual.namingDiagnostic).toBeNull();
    });

    it("matches production observational reconstruction diagnostics", () => {
        const location = Calendar.establishedLocation;

        const date = new Date("2026-06-15T12:00:00Z");

        const expected = Calendar.reckonObserved(
            date,
            location
        );

        const actual = reckonObserved(
            date,
            location
        );

        expect(actual).toEqual(expected);

        if (!actual.valid) {
            expect([
                "AMBIGUOUS_RECONSTRUCTION",
                "NO_RECONSTRUCTION",
                "DATE_RECONSTRUCTION_AMBIGUOUS"
            ]).toContain(actual.reason);
        }
    }, 30000);

    it("preserves observational reconstruction failure diagnostics", () => {
        const location = Calendar.establishedLocation;
        const date = new Date("2026-06-15T12:00:00Z");

        for (const reason of [
            "AMBIGUOUS_RECONSTRUCTION",
            "NO_RECONSTRUCTION"
        ]) {
            let reconstructionCalls = 0;

            const actual = reckonObserved(date, location, {
                reconstructMonth: () => {
                    reconstructionCalls++;

                    return {
                        valid: false,
                        reason,
                        candidates: []
                    };
                }
            });

            expect(reconstructionCalls).toBe(1);
            expect(actual.valid).toBe(false);
            expect(actual.reason).toBe(reason);
            expect(actual.reconstruction).toEqual({
                valid: false,
                reason,
                candidates: []
            });
        }
    });

    it("rejects unresolved observational date reconstruction", () => {
        const location = Calendar.establishedLocation;
        const date = new Date("2026-06-15T12:00:00Z");

        let reconstructionCalls = 0;

        const actual = reckonObserved(date, location, {
            reconstructMonth: k => {
                reconstructionCalls++;

                return {
                    valid: true,
                    reason: null,
                    candidates: [{
                        k,
                        valid: true,
                        start: {
                            date: new Date("2000-01-01T00:00:00Z")
                        },
                        end: {
                            date: new Date("2000-01-30T00:00:00Z")
                        }
                    }]
                };
            }
        });

        expect(reconstructionCalls).toBe(3);

        expect(actual).toEqual({
            valid: false,
            reason: "DATE_RECONSTRUCTION_AMBIGUOUS"
        });
    });

    it("rejects multiple matching observational months", () => {
        const location = Calendar.establishedLocation;
        const date = new Date("2026-06-15T12:00:00Z");

        let reconstructionCalls = 0;

        const actual = reckonObserved(date, location, {
            reconstructMonth: k => {
                reconstructionCalls++;

                return {
                    valid: true,
                    reason: null,
                    candidates: [{
                        k,
                        valid: true,
                        start: {
                            date: new Date("2026-06-01T00:00:00Z")
                        },
                        end: {
                            date: new Date("2026-07-01T00:00:00Z")
                        }
                    }]
                };
            }
        });

        expect(reconstructionCalls).toBe(3);

        expect(actual).toEqual({
            valid: false,
            reason: "DATE_RECONSTRUCTION_AMBIGUOUS"
        });
    });

    it("matches production observational reckoning for astronomical events", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const row = Calendar.getEstablishedYear(year, location);

            const month = Calendar.getObservedMonth(
                row.startK,
                location
            );

            const eventDate = month.fullMoon.date;

            const options = {
                establishedMonths: [month],
                event: true
            };

            const expected = Calendar.reckonObserved(
                eventDate,
                location,
                options
            );

            const actual = reckonObserved(
                eventDate,
                location,
                options
            );

            expect(actual).toEqual(expected);

            expect(actual.valid).toBe(true);
            expect(actual.k).toBe(month.k);

            const assigned = Calendar.assignAstronomicalEvent(
                eventDate,
                location
            );

            expect(actual.opening).toEqual(assigned.opening);

            expect(actual.night).toBe(
                Calendar.getLunarNightNumber(
                    assigned.opening.date,
                    month
                )
            );
        }
    });

    it('requires an explicit lunar sequence anchor', () => {
        expect(() =>
            Calendar.buildLunarMonthSequence(
                Calendar.establishedLocation
            )
        ).toThrow('INVALID_SEQUENCE_ANCHOR');
    });

    it("matches production lunar sequences with an explicit anchor", () => {
        const location = Calendar.establishedLocation;

        const anchor = CalendarCore.getExperimentalLunarAnchor(location);

        for (const direction of ["forward", "backward"]) {
            const options = {
                months: 2,
                direction,
                anchor
            };

            const expected = Calendar.buildLunarMonthSequence(
                location,
                options
            );

            const actual = buildLunarMonthSequence(
                location,
                options
            );

            // Production includes legacy experimental metadata.
            const removeExperimentalMetadata = sequence => {
            const { experimental, ...result } = sequence;

            return {
                ...result,
                months: result.months.map(month => {
                    const { experimental, ...cleanMonth } = month;
                    return cleanMonth;
                })
            };
        };

        expect(removeExperimentalMetadata(actual)).toEqual(
            removeExperimentalMetadata(expected)
        );
        }
    });

    it("preserves public Germanic night numbering with optional arguments", () => {
        const location = Calendar.establishedLocation;

        for (const year of [2023, 2026, 2033]) {
            const date = new Date(Date.UTC(year, 5, 15, 12));

            const boundaries = Calendar.getGermanicYearBoundaries(
                date,
                location
            );

            const months = Calendar.getGermanicYearMonths(
                date,
                location,
                boundaries
            );

            const month = getGermanicMonth(
                date,
                boundaries,
                months
            );

            const expected = getLunarNightNumber(date, month);

            expect(
                Calendar.getGermanicNightNumber(
                    date,
                    location,
                    boundaries,
                    months
                )
            ).toBe(expected);

            expect(
                Calendar.getGermanicNightNumber(date, location)
            ).toBe(expected);
        }
    });

});
