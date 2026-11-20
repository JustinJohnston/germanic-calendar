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
    reconstructObservedMonth,
    getGermanicMonth,
    getGermanicMonthNightStart,
    getGermanicMonthStart,
    getObservedMonth,
    reckonObserved
} from "./Month.js";
import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";
import * as Night from "./Night.js";



describe("Germanic lunar month reckoning", () => {

    describe("Full Moon reassignment at a shared month boundary", () => {
        const location = { latitude: 59.8586, longitude: 17.6389, timeZone: "Europe/Stockholm" };

        function getOpening(instant) {
            return Night.getGermanicNightStart(new Date(instant), location);
        }

        it("preserves the July 22 opening and recovers the usual Full Moon nights in Uppsala", () => {
            const previousMonth = buildLunarMonth(getOpening("2039-06-22T12:57:00.679Z"), 488, location);
            const month = buildObservedMonth(previousMonth.end, 489, location, { previousMonth });

            expect(month.valid).toBe(true);
            expect(month.start.date.toISOString()).toBe("2039-07-22T13:07:12.058Z");
            expect(month.fullMoon.date.toISOString()).toBe("2039-08-04T09:56:26.860Z");
            expect(month.fullMoon.nightNumber).toBe(14);
            expect(month.fullMoon.assignedOpening.date.toISOString()).toBe("2039-08-04T21:52:25.184Z");
            expect(month.length).toBe(29);
            expect(month.synchronization.correction).toBeNull();
            expect(month.synchronization.fullMoonReassignment).toMatchObject({
                originalOpening: { date: new Date("2039-08-03T22:00:55.611Z") },
                assignedOpening: month.fullMoon.assignedOpening,
                extraDistanceMs: 27_075,
            });

            let previous = month;
            for (const [k, night] of [[490, 14], [491, 15], [492, 14]]) {
                const next = buildObservedMonth(previous.end, k, location, { previousMonth: previous });
                expect(next.valid).toBe(true);
                expect(next.start.date).toEqual(previous.end.date);
                expect(next.fullMoon.nightNumber).toBe(night);
                expect(next.synchronization.fullMoonReassignment).toBeUndefined();
                previous = next;
            }
        });

        it.each([
            ["accepts exactly 60 seconds and assigns Night 17 to Night 16", "2039-07-23T14:00:00Z",
                "2039-08-07T21:31:11.157Z", 60_000, true],
            ["rejects a distance difference of 60 seconds plus one millisecond", "2039-07-22T14:00:00Z",
                "2039-08-03T22:00:55.611Z", -60_001, false],
        ])("%s", (_label, startDate, earlierDate, signedExtraDistanceMs, accepted) => {
            const start = getOpening(startDate);
            const earlier = getOpening(earlierDate);
            const later = Night.getNextGermanicNightStart(earlier.date, location);
            const fullMoonDate = new Date((+earlier.date + +later.date + signedExtraDistanceMs) / 2);
            expect(2 * +fullMoonDate - +earlier.date - +later.date).toBe(signedExtraDistanceMs);

            const lunation = vi.spyOn(Astronomy, "calculateLunation").mockReturnValue({ fullMoonDate });
            const createLunarEvent = Astronomy.createLunarEvent.bind(Astronomy);
            const lunarEvent = vi.spyOn(Astronomy, "createLunarEvent").mockImplementation((type, k, julianDay) => {
                const event = createLunarEvent(type, k, julianDay);
                return type === "fullMoon" ? { ...event, date: fullMoonDate } : event;
            });

            try {
                const month = buildObservedMonth(start, 489, location, { previousMonth: { end: start } });

                if (accepted) {
                    expect(month.valid).toBe(true);
                    expect(month.fullMoon.nightNumber).toBe(16);
                    expect(month.fullMoon.assignedOpening.date).toEqual(earlier.date);
                    expect(month.start.date).toEqual(start.date);
                    expect(month.decision.normalLength).toBe(30);
                    expect(month.synchronization.fullMoonReassignment.extraDistanceMs).toBe(60_000);
                } else {
                    expect(month.valid).toBe(false);
                    expect(month.reason).toBe("ADJACENT_MONTH_RECONSTRUCTION_REQUIRED");
                    expect(month.synchronization.provisionalNight).toBe(13);
                }
            } finally {
                lunarEvent.mockRestore();
                lunation.mockRestore();
            }
        });

        it("rejects an input start that already disagrees with the previous end", () => {
            const start = getOpening("2039-07-22T13:07:12.058Z");
            const end = Night.getNextGermanicNightStart(start.date, location);
            const month = buildObservedMonth(start, 489, location, { previousMonth: { end } });

            expect(month.valid).toBe(false);
            expect(month.reason).toBe("ADJACENT_MONTH_RECONSTRUCTION_REQUIRED");
            expect(month.synchronization.fullMoonReassignment).toBeUndefined();
        });
    });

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

        it("reckons astronomical events to the correct lunar night", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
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

                const actual = reckonObserved(
                    eventDate,
                    location,
                    options
                );

                // Astronomical event reckoning must succeed.
                expect(actual.valid).toBe(true);

                // The correct lunar month must be identified.
                expect(actual.k).toBe(month.k);

                // Independently assign the event to a Germanic night.
                const assigned = Night.assignAstronomicalEvent(
                    eventDate,
                    location
                );

                // Verify the correct opening night boundary.
                expect(actual.opening).toEqual(assigned.opening);

                // Verify the correct lunar night number.
                const expectedNight = getLunarNightNumber(
                    assigned.opening.date,
                    month
                );

                expect(actual.night).toBe(expectedNight);

                // Full moons must fall on Night 14 or 15.
                expect([14, 15]).toContain(actual.night);
            }
        }, 30000);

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

        it("retrieves the Germanic month opening from its full moon", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
                const row = Calendar.getEstablishedYear(year, location);

                for (const k of [
                    row.startK,
                    row.startK + 1,
                    row.endK - 1
                ]) {
                    const month = getObservedMonth(k, location);

                    const fullMoon = {
                        k,
                        date: month.fullMoon.date
                    };

                    const actual = getGermanicMonthStart(
                        fullMoon,
                        location,
                        getObservedMonth
                    );

                    // The opening must match the observed month's start.
                    expect(actual).toEqual(month.start);

                    // The opening must precede the full moon.
                    expect(actual.date.getTime()).toBeLessThan(
                        fullMoon.date.getTime()
                    );

                    // The opening must be a valid Germanic night boundary.
                    expect(actual.valid).toBe(true);
                }
            }
        });
        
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

        it("returns the opening night of the selected Germanic month", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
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

                const actual = getGermanicMonthNightStart(
                    date,
                    boundaries,
                    months
                );

                expect(month).toBeDefined();

                // The returned boundary must be the selected month's opening.
                expect(actual).toEqual(month.start);

                // The opening must not occur after the requested date.
                expect(actual.date.getTime()).toBeLessThanOrEqual(
                    date.getTime()
                );
            }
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

        it("rejects invalid lunation indices", () => {
            const location = Calendar.establishedLocation;

            const [k, startISO] = Calendar.establishedMonthOpenings[0];

            const start = Night.getGermanicNightStart(
                new Date(startISO),
                location
            );

            // Confirm that the test uses a valid night boundary.
            expect(start.valid).toBe(true);
            expect(Number.isInteger(k)).toBe(true);

            const invalidIndices = [
                null,
                undefined,
                NaN,
                Infinity,
                -Infinity,
                1.5,
                "320"
            ];

            for (const invalidK of invalidIndices) {
                expect(() =>
                    buildLunarMonth(start, invalidK, location)
                ).toThrowError(
                    expect.objectContaining({
                        name: "RangeError",
                        message: "Integer lunation k required"
                    })
                );
            }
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

        it("constructs valid observed months for established lunations", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
                const row = Calendar.getEstablishedYear(year, location);

                for (const k of [
                    row.startK,
                    row.startK + 1,
                    row.endK - 1
                ]) {
                    const month = getObservedMonth(k, location);
                    const lunation = Astronomy.calculateLunation(k);

                    // Verify the correct lunation.
                    expect(month.k).toBe(k);

                    // Verify valid month boundaries.
                    expect(month.start.date).toBeInstanceOf(Date);
                    expect(month.end.date).toBeInstanceOf(Date);

                    expect(month.end.date.getTime()).toBeGreaterThan(
                        month.start.date.getTime()
                    );

                    // Verify the correct astronomical full moon.
                    expect(month.fullMoon.date.getTime()).toBe(
                        lunation.fullMoonDate.getTime()
                    );

                    // The full moon must occur within the observed month.
                    expect(month.fullMoon.date.getTime()).toBeGreaterThanOrEqual(
                        month.start.date.getTime()
                    );

                    expect(month.fullMoon.date.getTime()).toBeLessThan(
                        month.end.date.getTime()
                    );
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

            expect(() =>
                getObservedMonth(k, location, {
                    darknessAltitude: -10,
                    buildMonth: () => {
                        constructionCalls++;

                        return {
                            valid: false,
                            reason: "RECONSTRUCTION_REQUIRED"
                        };
                    }
                })
            ).toThrowError(
                expect.objectContaining({
                    code: "RECONSTRUCTION_REQUIRED"
                })
            );

            expect(constructionCalls).toBe(1);
        });

        it("reckons observed dates within established lunar months", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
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

                const actual = reckonObserved(
                    date,
                    location,
                    options
                );

                // The observational reckoning must be valid.
                expect(actual.valid).toBe(true);

                // The correct lunar month must be identified.
                expect(actual.k).toBe(month.k);

                // One hour after the opening is still Night 1.
                expect(actual.night).toBe(1);

                // Naming diagnostics must be preserved.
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

            const actual = reckonObserved(
                date,
                location,
                options
            );

            // Observational reckoning succeeds.
            expect(actual.valid).toBe(true);

            // The correct lunar month and night are identified.
            expect(actual.k).toBe(month.k);
            expect(actual.night).toBe(1);

            // Supplied Germanic naming context is preserved.
            expect(actual.name).toBe("Afteryule");
            expect(actual.year).toBe(2026);

            // No naming diagnostic is necessary.
            expect(actual.namingDiagnostic).toBeNull();
        });

        it("returns valid observational reckoning or reconstruction diagnostics", () => {
            const location = Calendar.establishedLocation;
            const date = new Date("2026-06-15T12:00:00Z");

            const actual = reckonObserved(date, location);

            expect(typeof actual.valid).toBe("boolean");

            if (actual.valid) {
                // Successful reconstruction must identify a lunar month
                // and a valid night number.
                expect(Number.isInteger(actual.k)).toBe(true);
                expect(Number.isInteger(actual.night)).toBe(true);

                expect(actual.night).toBeGreaterThanOrEqual(1);
                expect(actual.night).toBeLessThanOrEqual(30);
            } else {
                // Failed reconstruction must provide a recognized reason.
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

        it("requires an explicit lunar sequence anchor", () => {
            expect(() =>
                buildLunarMonthSequence(
                    Calendar.establishedLocation
                )
            ).toThrow("INVALID_SEQUENCE_ANCHOR");
        });

        it("rejects invalid lunar sequence options", () => {
            const location = Calendar.establishedLocation;

            const [k, startISO] = Calendar.establishedMonthOpenings[0];

            const anchor = {
                k,
                start: Night.getGermanicNightStart(
                    new Date(startISO),
                    location
                )
            };

            const invalidOptions = [
                { months: 0 },
                { months: -1 },
                { months: 1.5 },
                { months: NaN },
                { months: 10001 },
                { direction: "sideways" },
                { direction: null }
            ];

            for (const options of invalidOptions) {
                expect(() =>
                    buildLunarMonthSequence(location, {
                        months: 2,
                        direction: "forward",
                        anchor,
                        ...options
                    })
                ).toThrowError(
                    expect.objectContaining({
                        message: "INVALID_SEQUENCE_OPTIONS"
                    })
                );
            }
        });

        it("builds lunar sequences in both directions from an explicit anchor", () => {
            const location = Calendar.establishedLocation;

            const [k, startISO] = Calendar.establishedMonthOpenings[0];

            const anchor = {
                k,
                start: Night.getGermanicNightStart(
                    new Date(startISO),
                    location
                )
            };

            for (const direction of ["forward", "backward"]) {
                const options = {
                    months: 2,
                    direction,
                    anchor
                };

                const result = buildLunarMonthSequence(
                    location,
                    options
                );

                // Verify the sequence metadata.
                expect(result.anchor).toEqual(anchor);
                expect(result.direction).toBe(direction);

                if (direction === "forward") {
                    expect(result.valid).toBe(true);
                }

                // A successful sequence must contain two months.
                if (result.valid) {
                    expect(result.reason).toBeNull();
                    expect(result.months).toHaveLength(2);

                    const [first, second] = result.months;

                    expect(first.start.date).toBeInstanceOf(Date);
                    expect(first.end.date).toBeInstanceOf(Date);

                    expect(second.start.date).toBeInstanceOf(Date);
                    expect(second.end.date).toBeInstanceOf(Date);

                    // Each month must have valid boundaries.
                    for (const month of result.months) {
                        expect(month.end.date.getTime()).toBeGreaterThan(
                            month.start.date.getTime()
                        );
                    }

                    if (direction === "forward") {
                        // Forward sequences begin at the anchor.
                        expect(first.k).toBe(k);
                        expect(first.start.date).toEqual(anchor.start.date);

                        expect(second.k).toBe(k + 1);

                        // Consecutive months share a boundary.
                        expect(first.end.date).toEqual(second.start.date);
                    } else {
                        // Backward sequences precede the anchor.
                        expect(first.k).toBe(k - 1);
                        expect(second.k).toBe(k - 2);

                        // The first reconstructed month ends at the anchor.
                        expect(first.end.date).toEqual(anchor.start.date);

                        // Consecutive months share a boundary.
                        expect(second.end.date).toEqual(first.start.date);
                    }
                } else {
                    // Backward reconstruction may report unresolved candidates.
                    expect(direction).toBe("backward");
                    expect([
                        "AMBIGUOUS_PREDECESSOR",
                        "NO_PREDECESSOR"
                    ]).toContain(result.reason);
                    expect(result.unresolved).toBeDefined();
                }
            }
        });

        it("selects the correct Germanic month for a requested date", () => {
            const location = Calendar.establishedLocation;

            for (const year of [2025, 2026, 2033]) {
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

                const actual = getGermanicMonth(
                    date,
                    boundaries,
                    months
                );

                expect(actual).toBeDefined();
                expect(months).toContain(actual);

                const index = months.indexOf(actual);

                const start = actual.start.date.getTime();

                const end = index + 1 < months.length
                    ? months[index + 1].start.date.getTime()
                    : boundaries.endSunset.date.getTime();

                // The requested date belongs to the selected month.
                expect(date.getTime()).toBeGreaterThanOrEqual(start);
                expect(date.getTime()).toBeLessThan(end);

                // The opening boundary belongs to this month.
                expect(
                    getGermanicMonth(
                        new Date(start),
                        boundaries,
                        months
                    )
                ).toBe(actual);

                // The instant before the next month begins
                // still belongs to the selected month.
                expect(
                    getGermanicMonth(
                        new Date(end - 1),
                        boundaries,
                        months
                    )
                ).toBe(actual);

                // The ending boundary is excluded.
                expect(
                    getGermanicMonth(
                        new Date(end),
                        boundaries,
                        months
                    )
                ).not.toBe(actual);
            }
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

});