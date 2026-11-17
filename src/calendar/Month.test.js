import { describe, it, expect, vi } from "vitest";

import {
    getLunarNightNumber,
    getLunarFullMoonPlacement,
    determineRegulatedMonthLength,
    isEstablishedWaxingCrescent,
    evaluateLunarCrescentOverride,
    getLunarCrescentObservations,
    synchronizeMonthStart,
    buildLunarMonth,
    buildObservedMonth,
    getPreviousLunarMonthCandidates,
    buildLunarMonthSequence,
    reconstructObservedMonth
} from "./Month.js";

import { Astronomy } from "../astronomy/Astronomy.js";
import * as Night from "./Night.js";

import { ObservationalCalendar } from "./ObservationalCalendar.js";
import { Calendar } from "./Calendar.js";

describe("Germanic lunar month reckoning", () => {

    describe("Lunar night numbering", () => {

        it("counts nights using actual boundaries", () => {

            const start = new Date("2026-11-01T00:00:00Z");

            const nightStarts = Array.from(
                { length: 30 },
                (_, index) => ({
                    date: new Date(start.getTime() + index * 86400000)
                })
            );

            const month = {
                start: nightStarts[0],
                end: {
                    date: new Date(start.getTime() + 30 * 86400000)
                },
                nightStarts
            };

            expect(
                getLunarNightNumber(nightStarts[0].date, month)
            ).toBe(1);

            expect(
                getLunarNightNumber(nightStarts[13].date, month)
            ).toBe(14);

            expect(
                getLunarNightNumber(nightStarts[14].date, month)
            ).toBe(15);

            expect(
                getLunarNightNumber(nightStarts[29].date, month)
            ).toBe(30);

            expect(
                getLunarNightNumber(month.end.date, month)
            ).toBe(null);

        });


        it("handles exact boundaries and dates outside the month", () => {
            const start = new Date("2026-11-01T00:00:00Z");

            // Deliberately use unequal intervals to simulate
            // actual astronomical night boundaries.
            const offsets = [0, 23.8, 48.2, 72.1];

            const nightStarts = offsets.map(hours => ({
                date: new Date(start.getTime() + hours * 3600000)
            }));

            const month = {
                start: nightStarts[0],
                end: {
                    date: new Date(start.getTime() + 96 * 3600000)
                },
                nightStarts
            };

            const boundary = nightStarts[2].date;

            // Immediately before Night 3 begins, it is Night 2.
            expect(
                getLunarNightNumber(
                    new Date(boundary.getTime() - 1),
                    month
                )
            ).toBe(2);

            // At the exact boundary, Night 3 begins.
            expect(
                getLunarNightNumber(boundary, month)
            ).toBe(3);

            // Immediately afterward, it remains Night 3.
            expect(
                getLunarNightNumber(
                    new Date(boundary.getTime() + 1),
                    month
                )
            ).toBe(3);

            // Before the month begins, no night is assigned.
            expect(
                getLunarNightNumber(
                    new Date(start.getTime() - 1),
                    month
                )
            ).toBeNull();

            // The final boundary is exclusive.
            expect(
                getLunarNightNumber(month.end.date, month)
            ).toBeNull();

            // Invalid dates must be rejected.
            expect(() =>
                getLunarNightNumber(new Date(NaN), month)
            ).toThrow(RangeError);
        });


    });


    describe("Full moon placement", () => {

        it("assigns the full moon to the nearest night opening", () => {
            const start = new Date("2026-11-01T00:00:00Z");

            // Generate 31 boundaries for 30 possible nights.
            const boundaries = Array.from(
                { length: 31 },
                (_, index) => ({
                    date: new Date(start.getTime() + index * 86400000)
                })
            );

            // Night 14 begins at boundary index 13.
            const night14 = boundaries[13].date;

            // Full moon occurs 3 hours after Night 14 begins.
            const fullMoon = {
                date: new Date(night14.getTime() + 3 * 3600000)
            };

            const result = getLunarFullMoonPlacement(
                fullMoon,
                boundaries
            );

            expect(result.nightNumber).toBe(14);
            expect(result.placement).toBe("NIGHT_14");
            expect(result.assignedOpening).toBe(boundaries[13]);
            expect(result.outsideTargetNights).toBe(false);

            // The original full-moon timestamp is preserved.
            expect(result.date.getTime()).toBe(fullMoon.date.getTime());
        });


        it("assigns an equidistant full moon to the earlier opening", () => {
            const start = new Date("2026-11-01T00:00:00Z");

            const boundaries = Array.from(
                { length: 31 },
                (_, index) => ({
                    date: new Date(start.getTime() + index * 86400000)
                })
            );

            const night14 = boundaries[13].date;
            const night15 = boundaries[14].date;

            // Exactly halfway between Night 14 and Night 15.
            const midpoint = new Date(
                (night14.getTime() + night15.getTime()) / 2
            );

            const result = getLunarFullMoonPlacement(
                { date: midpoint },
                boundaries
            );

            expect(result.nightNumber).toBe(14);
            expect(result.placement).toBe("NIGHT_14");
            expect(result.assignedOpening).toBe(boundaries[13]);

            // One millisecond beyond the midpoint should favor Night 15.
            const afterMidpoint = getLunarFullMoonPlacement(
                { date: new Date(midpoint.getTime() + 1) },
                boundaries
            );

            expect(afterMidpoint.nightNumber).toBe(15);
            expect(afterMidpoint.placement).toBe("NIGHT_15");
            expect(afterMidpoint.assignedOpening).toBe(boundaries[14]);
        });

    });


    describe("Month length regulation", () => {

        it("assigns 29 or 30 nights based on full-moon placement", () => {
            const start = new Date("2026-11-01T00:00:00Z");

            const boundaries = Array.from(
                { length: 31 },
                (_, index) => ({
                    date: new Date(start.getTime() + index * 86400000)
                })
            );

            // Full moon 3 hours after Night 14 opens.
            const earlyFullMoon = {
                date: new Date(
                    boundaries[13].date.getTime() + 3 * 3600000
                )
            };

            const early = determineRegulatedMonthLength(
                earlyFullMoon,
                boundaries
            );

            expect(early.normalLength).toBe(29);
            expect(early.reason).toBe("FULL_MOON_EARLY");
            expect(early.fullMoon.nightNumber).toBe(14);

            // Full moon 3 hours after Night 15 opens.
            const lateFullMoon = {
                date: new Date(
                    boundaries[14].date.getTime() + 3 * 3600000
                )
            };

            const late = determineRegulatedMonthLength(
                lateFullMoon,
                boundaries
            );

            expect(late.normalLength).toBe(30);
            expect(late.reason).toBe("FULL_MOON_LATE");
            expect(late.fullMoon.nightNumber).toBe(15);
        });

    });


    describe("Waxing crescent qualification", () => {

        it("requires Yallop A, at least 2% illumination, and waxing phase", () => {
            const validCrescent = {
                valid: true,
                category: "A",
                illumination: 0.025
            };

            // All requirements satisfied.
            expect(
                isEstablishedWaxingCrescent(validCrescent, 20)
            ).toBe(true);

            // Exactly 2% illumination is accepted.
            expect(
                isEstablishedWaxingCrescent(
                    { ...validCrescent, illumination: 0.02 },
                    20
                )
            ).toBe(true);

            // Below 2% is rejected.
            expect(
                isEstablishedWaxingCrescent(
                    { ...validCrescent, illumination: 0.0199 },
                    20
                )
            ).toBe(false);

            // Yallop B does not qualify.
            expect(
                isEstablishedWaxingCrescent(
                    { ...validCrescent, category: "B" },
                    20
                )
            ).toBe(false);

            // Waning crescent does not qualify.
            expect(
                isEstablishedWaxingCrescent(validCrescent, 340)
            ).toBe(false);

            // Invalid visibility does not qualify.
            expect(
                isEstablishedWaxingCrescent(
                    { ...validCrescent, valid: false },
                    20
                )
            ).toBe(false);
        });

    });


    describe("Visible crescent override", () => {

        it("rejects invalid crescent visibility", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const night30 = {
                date: new Date("2026-11-10T02:00:00Z")
            };

            const normalEnd = {
                date: new Date("2026-11-11T02:00:00Z")
            };

            const visibility = {
                valid: false,
                reason: "INVALID_GEOMETRY"
            };

            const result = evaluateLunarCrescentOverride(
                visibility,
                location,
                night30,
                normalEnd
            );

            expect(result.applied).toBe(false);
            expect(result.reason).toBe("INVALID_GEOMETRY");
        });


        it("applies the override when a qualifying crescent belongs to Night 30", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            // Find a real Yallop A observation with sufficient illumination
            // and a waxing cycle angle.
            let visibility = null;

            for (let day = 1; day <= 31; day++) {
                const date = new Date(Date.UTC(2026, 9, day));

                const candidate = Astronomy.yallopVisibility(
                    date,
                    location.latitude,
                    location.longitude
                );

                if (!candidate?.valid || !(candidate.bestTime instanceof Date)) {
                    continue;
                }

                const position = Astronomy.calculateHorizontalCoordinates(
                    candidate.bestTime,
                    location.latitude,
                    location.longitude
                );

                if (isEstablishedWaxingCrescent(candidate, position.cycleAngleDeg)) {
                    visibility = candidate;
                    break;
                }
            }

            expect(visibility).not.toBeNull();

            // Determine which Germanic opening owns the observation.
            const ownership = Night.assignAstronomicalEvent(
                visibility.bestTime,
                location
            );

            const night30 = ownership.opening;

            const normalEnd = Night.getAdjacentLunarNightBoundary(
                night30,
                location
            );

            const result = evaluateLunarCrescentOverride(
                visibility,
                location,
                night30,
                normalEnd
            );

            expect(result.applied).toBe(true);
            expect(result.reason).toBe("VISIBLE_CRESCENT_CORRECTION");
            expect(result.assignedOpening.date.getTime())
                .toBe(night30.date.getTime());
        });

        
        it("rejects a qualifying crescent assigned outside Night 30", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            let visibility = null;

            for (let day = 1; day <= 31; day++) {
                const date = new Date(Date.UTC(2026, 9, day));

                const candidate = Astronomy.yallopVisibility(
                    date,
                    location.latitude,
                    location.longitude
                );

                if (!candidate?.valid || !(candidate.bestTime instanceof Date)) {
                    continue;
                }

                const position = Astronomy.calculateHorizontalCoordinates(
                    candidate.bestTime,
                    location.latitude,
                    location.longitude
                );

                if (isEstablishedWaxingCrescent(candidate, position.cycleAngleDeg)) {
                    visibility = candidate;
                    break;
                }
            }

            expect(visibility).not.toBeNull();

            const ownership = Night.assignAstronomicalEvent(
                visibility.bestTime,
                location
            );

            // Deliberately supply the following night as Night 30.
            const night30 = Night.getAdjacentLunarNightBoundary(
                ownership.opening,
                location
            );

            const normalEnd = Night.getAdjacentLunarNightBoundary(
                night30,
                location
            );

            const result = evaluateLunarCrescentOverride(
                visibility,
                location,
                night30,
                normalEnd
            );

            expect(result.applied).toBe(false);
            expect(result.reason).toBe("OUTSIDE_NIGHT_30");

            // Verify the observation still qualifies as a waxing crescent.
            const position = Astronomy.calculateHorizontalCoordinates(
                visibility.bestTime,
                location.latitude,
                location.longitude
            );

            expect(
                isEstablishedWaxingCrescent(visibility, position.cycleAngleDeg)
            ).toBe(true);

            // Its assigned opening must differ from the supplied Night 30.
            expect(result.assignedOpening.date.getTime())
                .not.toBe(night30.date.getTime());
        });

    });


    describe("Crescent observation search", () => {

        it("evaluates local mean solar dates for possible crescent observations", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const night30 = Night.getGermanicNightStart(
                new Date("2026-11-10T06:00:00Z"),
                location
            );

            const normalEnd = Night.getAdjacentLunarNightBoundary(
                night30,
                location
            );

            const observations = getLunarCrescentObservations(
                night30,
                normalEnd,
                location
            );

            expect(Array.isArray(observations)).toBe(true);
            expect(observations.length).toBeGreaterThan(0);

            for (const observation of observations) {
                expect(observation.solarDate).toBeInstanceOf(Date);
                expect(Number.isFinite(+observation.solarDate)).toBe(true);

                expect(typeof observation.applied).toBe("boolean");
                expect(typeof observation.reason).toBe("string");

                // Every observation must have a crescent evaluation.
                expect(observation.visibility).toBeDefined();
            }

            // Confirm that the search includes the preceding
            // local mean solar date, as required by the algorithm.
            const day = 86400000;
            const longitudeOffset = location.longitude * day / 360;

            const expectedFirstDay =
                Math.floor((+night30.date + longitudeOffset) / day) - 1;

            const expectedFirstDate = new Date(
                (expectedFirstDay + 0.5) * day - longitudeOffset
            );

            expect(+observations[0].solarDate).toBe(+expectedFirstDate);
        });

    });


    describe("Month start synchronization", () => {

        it("preserves the opening when the full moon belongs to Night 14, 15, or 16", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const start = Night.getGermanicNightStart(
                new Date("2026-11-01T06:00:00Z"),
                location
            );

            // Construct actual consecutive Germanic night boundaries.
            const boundaries = [start];

            for (let i = 0; i < 16; i++) {
                boundaries.push(
                    Night.getAdjacentLunarNightBoundary(
                        boundaries.at(-1),
                        location
                    )
                );
            }

            for (const nightNumber of [14, 15, 16]) {
                const fullMoon = {
                    date: boundaries[nightNumber - 1].date
                };

                const result = synchronizeMonthStart(
                    start,
                    fullMoon,
                    location
                );

                expect(result.provisionalNight).toBe(nightNumber);
                expect(result.correction).toBeNull();
                expect(+result.start.date).toBe(+start.date);
            }
        });


        it("corrects month openings when the full moon falls on Night 13 or 17", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const start = Night.getGermanicNightStart(
                new Date("2026-11-01T06:00:00Z"),
                location
            );

            // Construct actual consecutive Germanic night boundaries.
            const boundaries = [start];

            for (let i = 0; i < 17; i++) {
                boundaries.push(
                    Night.getAdjacentLunarNightBoundary(
                        boundaries.at(-1),
                        location
                    )
                );
            }

            // CASE 1: Full moon assigned to Night 13.
            const earlyFullMoon = {
                date: boundaries[12].date
            };

            const early = synchronizeMonthStart(
                start,
                earlyFullMoon,
                location
            );

            const previousOpening = Night.getAdjacentLunarNightBoundary(
                start,
                location,
                -1
            );

            expect(early.provisionalNight).toBe(13);
            expect(early.correction).toEqual({
                type: "FULL_MOON_CORRECTION",
                shift: -1
            });
            expect(+early.start.date).toBe(+previousOpening.date);

            // CASE 2: Full moon assigned to Night 17.
            const lateFullMoon = {
                date: boundaries[16].date
            };

            const late = synchronizeMonthStart(
                start,
                lateFullMoon,
                location
            );

            const nextOpening = Night.getAdjacentLunarNightBoundary(
                start,
                location,
                1
            );

            expect(late.provisionalNight).toBe(17);
            expect(late.correction).toEqual({
                type: "FULL_MOON_CORRECTION",
                shift: 1
            });
            expect(+late.start.date).toBe(+nextOpening.date);
        });


        it("flags larger month-opening corrections for reconstruction", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const start = Night.getGermanicNightStart(
                new Date("2026-11-01T06:00:00Z"),
                location
            );

            const boundaries = [start];

            for (let i = 0; i < 18; i++) {
                boundaries.push(
                    Night.getAdjacentLunarNightBoundary(
                        boundaries.at(-1),
                        location
                    )
                );
            }

            // CASE 1: Full moon provisionally assigned to Night 12.
            const early = synchronizeMonthStart(
                start,
                { date: boundaries[11].date },
                location
            );

            expect(early.provisionalNight).toBe(12);
            expect(early.correction).toEqual({
                type: "RECONSTRUCTION_REQUIRED",
                shift: -2
            });

            const twoNightsEarlier = Night.getAdjacentLunarNightBoundary(
                Night.getAdjacentLunarNightBoundary(start, location, -1),
                location,
                -1
            );

            expect(+early.start.date).toBe(+twoNightsEarlier.date);

            // CASE 2: Full moon provisionally assigned to Night 18.
            const late = synchronizeMonthStart(
                start,
                { date: boundaries[17].date },
                location
            );

            expect(late.provisionalNight).toBe(18);
            expect(late.correction).toEqual({
                type: "RECONSTRUCTION_REQUIRED",
                shift: 2
            });

            const twoNightsLater = Night.getAdjacentLunarNightBoundary(
                Night.getAdjacentLunarNightBoundary(start, location, 1),
                location,
                1
            );

            expect(+late.start.date).toBe(+twoNightsLater.date);
        });


    });


    describe("Lunar month construction", () => {

        it("builds a complete month with consecutive night boundaries", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            // Use a real lunation to establish the full moon.
            const k = Math.round(
                (2026 - 2000) * 12.3685
            );

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            // Begin approximately 14 nights before the full moon.
            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const month = buildLunarMonth(start, k, location);

            expect(month.k).toBe(k);
            expect([29, 30]).toContain(month.length);
            expect(month.nightStarts).toHaveLength(month.length);

            expect(+month.start.date).toBe(+start.date);
            expect(+month.nightStarts[0].date).toBe(+start.date);

            // Each opening must be the next calculated Germanic boundary.
            for (let i = 1; i < month.nightStarts.length; i++) {
                const expected = Night.getAdjacentLunarNightBoundary(
                    month.nightStarts[i - 1],
                    location
                );

                expect(+month.nightStarts[i].date)
                    .toBe(+expected.date);
            }

            // The month end must immediately follow its final night.
            const expectedEnd = Night.getAdjacentLunarNightBoundary(
                month.nightStarts.at(-1),
                location
            );

            expect(+month.end.date).toBe(+expectedEnd.date);

            expect(month.fullMoon.nightNumber).toBe(14);
            expect(month.decision.finalLength).toBe(month.length);
        });


        it("regulates a month to 29 nights when the full moon is assigned to Night 14", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            let start = assigned.opening;

            // Position the full moon on Night 14.
            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const month = buildLunarMonth(start, k, location);

            expect(month.fullMoon.nightNumber).toBe(14);

            expect(month.length).toBe(29);
            expect(month.decision.normalLength).toBe(29);
            expect(month.decision.finalLength).toBe(29);

            expect(month.decision.reason).toBe("FULL_MOON_EARLY");

            // A 29-night month must not evaluate a Night 30 override.
            expect(month.observations).toHaveLength(0);
            expect(month.crescentOverride.applied).toBe(false);
            expect(month.crescentOverride.reason)
                .toBe("NOT_A_30_NIGHT_MONTH");

            expect(month.nightStarts).toHaveLength(29);
        });


        it("regulates a month to 30 nights when the full moon is assigned to Night 15", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            let start = assigned.opening;

            // Position the full moon on Night 15.
            for (let i = 0; i < 14; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const month = buildLunarMonth(start, k, location);

            expect(month.fullMoon.nightNumber).toBe(15);

            // Night 15 normally produces a 30-night month.
            expect(month.decision.normalLength).toBe(30);
            expect(month.decision.regulationReason).toBe("FULL_MOON_LATE");

            // The crescent override may shorten it to 29.
            expect([29, 30]).toContain(month.length);
            expect(month.decision.finalLength).toBe(month.length);

            expect(month.observations.length).toBeGreaterThan(0);

            if (month.crescentOverride.applied) {
                expect(month.length).toBe(29);
                expect(month.decision.reason).toBe("CRESCENT_OVERRIDE");
            } else {
                expect(month.length).toBe(30);
                expect(month.decision.reason).toBe("FULL_MOON_LATE");
            }

            expect(month.nightStarts).toHaveLength(month.length);
        });

    });


    describe("Observed lunar month construction", () => {

        it("builds a valid observed month without synchronization correction", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            // Use the same full-moon calculation as buildObservedMonth.
            const fullMoon = {
                date: Astronomy.calculateLunation(k).fullMoonDate
            };

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            // Establish a month opening that places the full moon
            // on provisional Night 14.
            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const month = buildObservedMonth(start, k, location);

            expect(month.valid).toBe(true);
            expect(month.observational).toBe(true);

            expect(month.k).toBe(k);
            expect([29, 30]).toContain(month.length);

            // The proposed opening should remain unchanged.
            expect(+month.start.date).toBe(+start.date);

            expect(month.synchronization.provisionalNight).toBe(14);
            expect(month.synchronization.correction).toBeNull();

            expect(month.corrections).toEqual([]);

            expect(month.nightStarts).toHaveLength(month.length);

            expect(month.decision.finalLength).toBe(month.length);
        });


        it("rejects a month opening that conflicts with the previous month", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = {
                date: Astronomy.calculateLunation(k).fullMoonDate
            };

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            // Construct a valid proposed opening with the
            // full moon assigned to Night 14.
            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            // Simulate a previous month ending one night too early.
            const incorrectPreviousEnd = Night.getAdjacentLunarNightBoundary(
                start,
                location,
                -1
            );

            const previousMonth = {
                end: incorrectPreviousEnd
            };

            const result = buildObservedMonth(
                start,
                k,
                location,
                { previousMonth }
            );

            expect(result.valid).toBe(false);

            expect(result.reason).toBe(
                "ADJACENT_MONTH_RECONSTRUCTION_REQUIRED"
            );

            expect(result.synchronization.provisionalNight).toBe(14);
            expect(result.synchronization.correction).toBeNull();

            // A rejected month should not contain constructed month data.
            expect(result.nightStarts).toBeUndefined();
            expect(result.length).toBeUndefined();
        });


        it("rejects a month when synchronization requires reconstruction", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = {
                date: Astronomy.calculateLunation(k).fullMoonDate
            };

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            // Construct an opening that places the full moon
            // on provisional Night 12.
            let start = assigned.opening;

            for (let i = 0; i < 11; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const result = buildObservedMonth(start, k, location);

            expect(result.valid).toBe(false);
            expect(result.reason).toBe("RECONSTRUCTION_REQUIRED");

            expect(result.synchronization.provisionalNight).toBe(12);

            expect(result.synchronization.correction).toEqual({
                type: "RECONSTRUCTION_REQUIRED",
                shift: -2
            });

            // Reconstruction must be requested before a month is built.
            expect(result.nightStarts).toBeUndefined();
            expect(result.length).toBeUndefined();
            expect(result.decision).toBeUndefined();
        });


    });


    describe("Previous lunar month reconstruction", () => {

        it("preserves both valid predecessors when backward reconstruction is ambiguous", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            // Establish an opening that places the full moon
            // on Night 14.
            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const originalMonth = buildLunarMonth(
                start,
                k,
                location
            );

            const result = getPreviousLunarMonthCandidates(
                originalMonth.end,
                k + 1,
                location
            );
            
            expect(result.valid).toBe(false);
            expect(result.reason).toBe("AMBIGUOUS_PREDECESSOR");
            expect(result.candidates).toHaveLength(2);

            // Both candidates must end at the requested boundary.
            for (const candidate of result.candidates) {
                expect(+candidate.end.date).toBe(+originalMonth.end.date);
                expect(candidate.k).toBe(k);
            }

            // Both possible month lengths must be represented.
            const lengths = result.candidates
                .map(candidate => candidate.length)
                .sort((a, b) => a - b);

            expect(lengths).toEqual([29, 30]);

            // The original month must remain among the candidates.
            expect(
                result.candidates.some(candidate =>
                    +candidate.start.date === +originalMonth.start.date &&
                    candidate.length === originalMonth.length
                )
            ).toBe(true);

        });
        
        it("preserves the original predecessor across multiple lunations", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            for (let k = 320; k < 332; k++) {
                const fullMoon = Astronomy.createLunarEvent(
                    "fullMoon",
                    k,
                    Astronomy.calculateFullMoonJulianDay(k)
                );

                const assigned = Night.assignAstronomicalEvent(
                    fullMoon,
                    location
                );

                let start = assigned.opening;

                // Construct a month with its full moon on Night 14.
                for (let i = 0; i < 13; i++) {
                    start = Night.getAdjacentLunarNightBoundary(
                        start,
                        location,
                        -1
                    );
                }

                const original = buildLunarMonth(start, k, location);

                const result = getPreviousLunarMonthCandidates(
                    original.end,
                    k + 1,
                    location
                );

                // Every returned candidate must reproduce the
                // requested ending boundary.
                for (const candidate of result.candidates) {
                    expect(candidate.k).toBe(k);
                    expect(+candidate.end.date).toBe(+original.end.date);
                }

                // The original month must never be discarded.
                expect(
                    result.candidates.some(candidate =>
                        +candidate.start.date === +original.start.date &&
                        candidate.length === original.length
                    )
                ).toBe(true);

                // An unresolved reconstruction must explicitly
                // report why it cannot select a unique candidate.
                if (!result.valid) {
                    expect([
                        "AMBIGUOUS_PREDECESSOR",
                        "NO_PREDECESSOR"
                    ]).toContain(result.reason);
                }
            }
        });



    });


    describe("Lunar month sequences", () => {

        it("constructs consecutive lunar months without gaps or overlaps", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = Math.round((2026 - 2000) * 12.3685);

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const result = buildLunarMonthSequence(
                location,
                {
                    months: 3,
                    direction: "forward",
                    anchor: { start, k }
                }
            );

            expect(result.valid).toBe(true);
            expect(result.reason).toBeNull();
            expect(result.months).toHaveLength(3);

            expect(+result.months[0].start.date).toBe(+start.date);

            for (let i = 0; i < result.months.length; i++) {
                const month = result.months[i];

                expect(month.k).toBe(k + i);
                expect([29, 30]).toContain(month.length);
                expect(month.nightStarts).toHaveLength(month.length);

                if (i > 0) {
                    const previous = result.months[i - 1];

                    expect(+month.start.date).toBe(+previous.end.date);
                }
            }
        });

        it("stops backward reconstruction when the predecessor is ambiguous", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = 322;

            const fullMoon = Astronomy.createLunarEvent(
                "fullMoon",
                k,
                Astronomy.calculateFullMoonJulianDay(k)
            );

            const assigned = Night.assignAstronomicalEvent(
                fullMoon,
                location
            );

            // Construct the known 29-night predecessor.
            let start = assigned.opening;

            for (let i = 0; i < 13; i++) {
                start = Night.getAdjacentLunarNightBoundary(
                    start,
                    location,
                    -1
                );
            }

            const originalMonth = buildLunarMonth(start, k, location);

            expect(originalMonth.length).toBe(29);

            // Its ending boundary becomes the backward sequence anchor.
            const result = buildLunarMonthSequence(
                location,
                {
                    months: 3,
                    direction: "backward",
                    anchor: {
                        start: originalMonth.end,
                        k: k + 1
                    }
                }
            );

            expect(result.valid).toBe(false);
            expect(result.reason).toBe("AMBIGUOUS_PREDECESSOR");

            // No month should be selected before resolving ambiguity.
            expect(result.months).toHaveLength(0);

            expect(result.unresolved).toBeDefined();
            expect(result.unresolved.candidates).toHaveLength(2);

            // Both candidates must end at the requested boundary.
            for (const candidate of result.unresolved.candidates) {
                expect(+candidate.end.date).toBe(+originalMonth.end.date);
                expect(candidate.k).toBe(k);
            }

            // The known predecessor must remain available.
            expect(
                result.unresolved.candidates.some(candidate =>
                    +candidate.start.date === +originalMonth.start.date &&
                    candidate.length === originalMonth.length
                )
            ).toBe(true);
        });


    });


    describe("Independent observational reconstruction", () => {

        it("returns candidates derived from complete continuous reconstruction paths", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = 322;
            const lookback = 2;

            const result = reconstructObservedMonth(
                k,
                location,
                { lookback }
            );

            expect(typeof result.valid).toBe("boolean");
            expect(Array.isArray(result.candidates)).toBe(true);
            expect(Array.isArray(result.paths)).toBe(true);

            // Every accepted path must contain the complete
            // reconstruction window.
            for (const path of result.paths) {
                expect(path).toHaveLength(lookback + 1);

                for (let i = 0; i < path.length; i++) {
                    const month = path[i];

                    expect(month.valid).toBe(true);
                    expect(month.k).toBe(k - lookback + i);
                    expect([29, 30]).toContain(month.length);

                    expect(month.synchronization.correction).toBeNull();

                    if (i > 0) {
                        expect(+month.start.date)
                            .toBe(+path[i - 1].end.date);
                    }
                }
            }

            // Each candidate must be the final month of
            // at least one accepted reconstruction path.
            for (const candidate of result.candidates) {
                expect(
                    result.paths.some(path => {
                        const finalMonth = path.at(-1);

                        return (
                            +finalMonth.start.date === +candidate.start.date &&
                            +finalMonth.end.date === +candidate.end.date
                        );
                    })
                ).toBe(true);
            }

            // Result validity must reflect the number of
            // distinct final-month candidates.
            expect(result.valid).toBe(result.candidates.length === 1);

            if (result.candidates.length === 0) {
                expect(result.reason).toBe("NO_RECONSTRUCTION");
            } else if (result.candidates.length > 1) {
                expect(result.reason).toBe("AMBIGUOUS_RECONSTRUCTION");
            } else {
                expect(result.reason).toBeNull();
            }
        });


        it("rejects invalid reconstruction lookback values", () => {
            const location = {
                latitude: 34.2257,
                longitude: -117.189
            };

            const k = 322;

            const invalidValues = [
                0,
                -1,
                25,
                1.5,
                NaN,
                Infinity
            ];

            for (const lookback of invalidValues) {
                expect(() =>
                    reconstructObservedMonth(
                        k,
                        location,
                        { lookback }
                    )
                ).toThrowError("INVALID_LOOKBACK");
            }

            // Valid boundary values should pass input validation.
            // Use lookback = 1 for a lightweight reconstruction.
            const result = reconstructObservedMonth(
                k,
                location,
                { lookback: 1 }
            );

            expect(result).toHaveProperty("valid");
            expect(result).toHaveProperty("candidates");
            expect(result).toHaveProperty("paths");
        });


    });

/*
    describe("Legacy month regression", () => {

        it("matches legacy observational and established production months", () => {
            const location = Calendar.establishedLocation;
            const established = Calendar.establishedMonthOpenings;

            // Sample established months across the available
            // calibrated sequence, including its endpoints.
            const sampleCount = 12;

            const indices = [...new Set(
                Array.from({ length: sampleCount }, (_, i) =>
                    Math.floor(
                        i * (established.length - 1) /
                        (sampleCount - 1)
                    )
                )
            )];

            expect(indices.length).toBe(sampleCount);

            for (const index of indices) {
                const [k, startISO, endISO] = established[index];

                const start = Calendar.getGermanicNightStart(
                    new Date(startISO),
                    location
                );

                // Original observational implementation.
                const legacy = ObservationalCalendar.buildObservedMonth(
                    start,
                    k,
                    location
                );

                // Newly extracted Month.js implementation.
                const modern = buildObservedMonth(
                    start,
                    k,
                    location
                );

                // Calibrated production implementation.
                const production = Calendar.getObservedMonth(
                    k,
                    location
                );

                expect(legacy.valid).toBe(true);
                expect(modern.valid).toBe(true);

                // 1. Month boundaries and length.
                expect(+modern.start.date).toBe(+legacy.start.date);
                expect(+modern.end.date).toBe(+legacy.end.date);
                expect(modern.length).toBe(legacy.length);

                // 2. Agreement with established production data.
                expect(+modern.start.date).toBe(Date.parse(startISO));
                expect(+modern.end.date).toBe(Date.parse(endISO));

                expect(+modern.start.date).toBe(+production.start.date);
                expect(+modern.end.date).toBe(+production.end.date);
                expect(modern.length).toBe(production.length);

                // 3. Every individual lunar night boundary.
                expect(
                    modern.nightStarts.map(n => +n.date)
                ).toEqual(
                    legacy.nightStarts.map(n => +n.date)
                );

                // 4. Full-moon astronomical instant and placement.
                expect(+modern.fullMoon.date)
                    .toBe(+legacy.fullMoon.date);

                expect(modern.fullMoon.nightNumber)
                    .toBe(legacy.fullMoon.nightNumber);

                expect(modern.fullMoon.placement)
                    .toBe(legacy.fullMoon.placement);

                expect(+modern.fullMoon.assignedOpening.date)
                    .toBe(+legacy.fullMoon.assignedOpening.date);

                // 5. Month-length regulation.
                expect(modern.decision)
                    .toEqual(legacy.decision);

                // 6. Visible-crescent correction.
                expect(modern.crescentOverride.applied)
                    .toBe(legacy.crescentOverride.applied);

                expect(modern.crescentOverride.reason)
                    .toBe(legacy.crescentOverride.reason);

                // 7. Crescent observation evaluations.
                expect(modern.observations.length)
                    .toBe(legacy.observations.length);

                for (let i = 0; i < legacy.observations.length; i++) {
                    const oldObservation = legacy.observations[i];
                    const newObservation = modern.observations[i];

                    expect(+newObservation.solarDate)
                        .toBe(+oldObservation.solarDate);

                    expect(newObservation.applied)
                        .toBe(oldObservation.applied);

                    expect(newObservation.reason)
                        .toBe(oldObservation.reason);

                    expect(newObservation.visibility.category)
                        .toBe(oldObservation.visibility.category);
                }

                // 8. Synchronization and correction metadata.
                expect(modern.synchronization)
                    .toEqual(legacy.synchronization);

                expect(modern.corrections)
                    .toEqual(legacy.corrections);
            }
        });


        it("reproduces continuous production month sequences without drift", () => {
            const location = Calendar.establishedLocation;
            const established = Calendar.establishedMonthOpenings;

            const sequenceLength = 24;

            // Test multiple two-year sequences distributed
            // across the established calendar range.
            const startIndices = [
                0,
                Math.floor((established.length - sequenceLength) / 2),
                established.length - sequenceLength
            ];

            for (const startIndex of startIndices) {
                const [startK, startISO] = established[startIndex];

                const start = Calendar.getGermanicNightStart(
                    new Date(startISO),
                    location
                );

                const sequence = buildLunarMonthSequence(location, {
                    months: sequenceLength,
                    direction: "forward",
                    anchor: {
                        start,
                        k: startK
                    }
                });

                expect(sequence.valid).toBe(true);
                expect(sequence.months).toHaveLength(sequenceLength);

                for (let i = 0; i < sequenceLength; i++) {
                    const month = sequence.months[i];
                    const [expectedK, expectedStart, expectedEnd] =
                        established[startIndex + i];

                    const legacy = ObservationalCalendar.buildLunarMonth(
                        month.start,
                        month.k,
                        location
                    );

                    // Correct lunation progression.
                    expect(month.k).toBe(expectedK);

                    // Exact agreement with established production.
                    expect(+month.start.date).toBe(Date.parse(expectedStart));
                    expect(+month.end.date).toBe(Date.parse(expectedEnd));

                    // Agreement with the legacy observational rules.
                    expect(month.length).toBe(legacy.length);
                    expect(+month.end.date).toBe(+legacy.end.date);

                    expect(month.decision).toEqual(legacy.decision);

                    expect(month.fullMoon.nightNumber)
                        .toBe(legacy.fullMoon.nightNumber);

                    expect(month.crescentOverride.applied)
                        .toBe(legacy.crescentOverride.applied);

                    // No gaps or overlaps between lunar months.
                    if (i > 0) {
                        const previous = sequence.months[i - 1];

                        expect(+previous.end.date)
                            .toBe(+month.start.date);

                        expect(month.k)
                            .toBe(previous.k + 1);
                    }
                }
            }
        });


        it("matches legacy independent observational reconstruction", () => {
            const location = Calendar.establishedLocation;

            // Sample several astronomical periods.
            const lunations = [300, 322, 350, 400];
            const lookback = 4;

            for (const k of lunations) {
                const legacy = ObservationalCalendar.reconstructObservedMonth(
                    k,
                    location,
                    { lookback }
                );

                const modern = reconstructObservedMonth(
                    k,
                    location,
                    { lookback }
                );

                // Reconstruction outcome.
                expect(modern.valid).toBe(legacy.valid);
                expect(modern.reason).toBe(legacy.reason);

                // Candidate count and reconstruction path count.
                expect(modern.candidates.length)
                    .toBe(legacy.candidates.length);

                expect(modern.paths.length)
                    .toBe(legacy.paths.length);

                // Compare the exact candidate month boundaries.
                const summarizeCandidates = result =>
                    result.candidates.map(month => ({
                        k: month.k,
                        start: +month.start.date,
                        end: +month.end.date,
                        length: month.length,
                        fullMoonNight: month.fullMoon.nightNumber,
                        decision: month.decision.reason
                    }));

                expect(summarizeCandidates(modern))
                    .toEqual(summarizeCandidates(legacy));

                // Compare every reconstructed month in every path.
                const summarizePaths = result =>
                    result.paths.map(path =>
                        path.map(month => ({
                            k: month.k,
                            start: +month.start.date,
                            end: +month.end.date,
                            length: month.length,
                            fullMoonNight: month.fullMoon.nightNumber,
                            decision: month.decision.reason,
                            corrections: month.corrections
                        }))
                    );

                expect(summarizePaths(modern))
                    .toEqual(summarizePaths(legacy));
            }
        });


    });
*/

});