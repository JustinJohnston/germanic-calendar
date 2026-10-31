/**
 * ========================================
 * Germanic Lunar Calendar
 * ========================================
 *
 *
 * Purpose
 * -------
 * Takes the astronomical data from Astronomy.js
 * and interprets it according to the cultural Germanic reckoning.
 *
 * Calendar answers one question:
 *
 *     "How does the Germanic system reckon
 *     time according to the sun and moon?"
 *
 * =====================================
 * REFERENCE GUIDE
 * =====================================
 * Months begin at the night boundary closest to the full moon:
 * descending astronomical darkness, otherwise reconstructed nattmal.
 * 
 * Two seasons are reckoned: winter and summer
 * 
 * Holytides of focus are: Yule, Easter/Sigrblot, Midsummer, and Winter Nights
 * 
 * Dating should involve something like the following:
 * ------------------------------------------
 * ---------Month Name, week count-----------
 * ----------(Marked if leapyear)------------
 * ----------X nights until event------------
 * ----moon name + phase + waxing/waning-----
 * -------------illumination %---------------
 * ------------------------------------------
 * 
 * ------------------------------
 * 🌕 Germanic Time v.1
 * ------------------------------
• [display] current Germanic Time in Anglish (month)
• [display] month information such as from Bede
• [display] current moon (phase/percent, moon name, waxing or waning)
• [display] previous and upcoming Holytides/Solstice/Equinox counting nights 
  from/until with specific modern date for clarity
• [display] whether or not it is a leap year
• [display] added year view to see dating for the whole year
• [added logic] allow users to search dates and convert to Germanic time
 *  
 */


import { Astronomy } from "../astronomy/Astronomy.js";

/*================================
// CONSTANTS
//
==================================*/
const NORMAL_MONTHS = [
    { name : "Afteryule", oldEnglishName : "Æfterra Ġēola" },
    { name : "Cakemonth", oldEnglishName : "Solmōnaþ" },
    { name : "Hrethemonth", oldEnglishName : "Hrēþmōnaþ" },
    { name : "Eastermonth", oldEnglishName : "Ēostremōnaþ" },
    { name : "Threemilkmonth", oldEnglishName : "Þrimilcemōnaþ" },
    { name : "Ererlitha", oldEnglishName : "Ærra Līþa" },
    { name : "Afterlitha", oldEnglishName : "Æftera Līþa" },
    { name : "Weedmonth", oldEnglishName : "Ƿēodmōnaþ" },
    { name : "Holymonth", oldEnglishName : "Hāligmōnaþ" },
    { name : "Winterfull", oldEnglishName : "Ƿinterfylleþ" },
    { name : "Blotemonth", oldEnglishName : "Blōtmōnaþ" },
    { name : "Ereryule", oldEnglishName : "Ærra Ġēola" }
];

const LEAP_MONTHS = [
    { name : "Afteryule", oldEnglishName : "Æfterra Ġēola" },
    { name : "Cakemonth", oldEnglishName : "Solmōnaþ" },
    { name : "Hrethemonth", oldEnglishName : "Hrēþmōnaþ" },
    { name : "Eastermonth", oldEnglishName : "Ēostremōnaþ" },
    { name : "Threemilkmonth", oldEnglishName : "Þrimilcemōnaþ" },
    { name : "Ererlitha", oldEnglishName : "Ærra Līþa" },
    { name : "Threelitha", oldEnglishName : "Þrilīþa" },
    { name : "Afterlitha", oldEnglishName : "Æftera Līþa" },
    { name : "Weedmonth", oldEnglishName : "Ƿēodmōnaþ" },
    { name : "Holymonth", oldEnglishName : "Hāligmōnaþ" },
    { name : "Winterfull", oldEnglishName : "Ƿinterfylleþ" },
    { name : "Blotemonth", oldEnglishName : "Blōtmōnaþ" },
    { name : "Ereryule", oldEnglishName : "Ærra Ġēola" }
];

const HOLYTIDES = [
    { name: "Yule", month: "Afteryule" },
    { name: "Easter", month: "Eastermonth" },
    { name: "Midsummer", month: "Afterlitha" },
    { name: "Winter Nights", month: "Winterfull" }
];

const WEEKDAYS = [
    {
        name: "Sunnasday",
        oldEnglishName: "Sunnandæġ",
        modernName: "Sunday"
    },
    {
        name: "Moonsday",
        oldEnglishName: "Mōnandæġ",
        modernName: "Monday"
    },
    {
        name: "Tiwsday",
        oldEnglishName: "Tīƿesdæġ",
        modernName: "Tuesday"
    },
    {
        name: "Wodensday",
        oldEnglishName: "Ƿōdnesdæġ",
        modernName: "Wednesday"
    },
    {
        name: "Thunorsday",
        oldEnglishName: "Þūnresdæġ",
        modernName: "Thursday"
    },
    {
        name: "Frigesday",
        oldEnglishName: "Frīġedæġ",
        modernName: "Friday"
    },
    {
        name: "Washday",
        oldEnglishName: "Sæturnesdæġ",
        modernName: "Saturday"
    }
];

const NORMAL_MOON_NAMES = [
    { name: "Yulemoon", otherNames: "Midwinter Moon, Wolf Moon" },
    { name: "Snow Moon", otherNames: "Storm Moon" },
    { name: "Lentenmoon", otherNames: "" },
    { name: "Eastermoon", otherNames: "Pink Moon, Seed Moon, Planter's Moon, Summer Moon, Egg Moon" },
    { name: "Hare Moon", otherNames: "Milk Moon, Flower Moon" },
    { name: "Flower Moon", otherNames: "Strawberry Moon" },
    { name: "Lithamoon", otherNames: "Midsummer Moon, Mead Moon, Hay Moon" },
    { name: "Grain Moon", otherNames: "Corn Moon" },
    { name: "Barley Moon", otherNames: "Grain Moon, Harvest Moon" },
    { name: "Wintermoon", otherNames: "Hunter's Moon, Elves' Moon" },
    { name: "Goremoon", otherNames: "Frost Moon" },
    { name: "Oak Moon", otherNames: "" },
];

const LEAP_MOON_NAMES = [
    { name: "Yulemoon", otherNames: "Midwinter Moon, Wolf Moon" },
    { name: "Snow Moon", otherNames: "Storm Moon" },
    { name: "Lentenmoon", otherNames: "" },
    { name: "Eastermoon", otherNames: "Pink Moon, Seed Moon, Planter's Moon, Summer Moon, Egg Moon" },
    { name: "Hare Moon", otherNames: "Milk Moon, Flower Moon" },
    { name: "Flower Moon", otherNames: "Strawberry Moon" },
    { name: "Leapmoon", otherNames: "Leapyears Moon" },
    { name: "Lithamoon", otherNames: "Midsummer Moon, Mead Moon, Hay Moon" },
    { name: "Grain Moon", otherNames: "Corn Moon" },
    { name: "Barley Moon", otherNames: "Grain Moon, Harvest Moon" },
    { name: "Wintermoon", otherNames: "Hunter's Moon, Elves' Moon" },
    { name: "Goremoon", otherNames: "Frost Moon" },
    { name: "Oak Moon", otherNames: "" },
];


class Calendar {

    static ASTRONOMICAL_DARKNESS_ALTITUDE_DEG = -18;
    // Conventional north-zero, clockwise azimuth: 225 degrees = southwest.
    static NATTMAL_SOLAR_AZIMUTH_DEG = 225;
    static #nightBoundaryCache = new Map();

    static observe(date, location) {

        const sky = Astronomy.observe(date, location);

        return sky;

    }

    /*================================
    // GERMANIC YEAR BOUNDARIES
    //
    // The Germanic year for this calendar is reckoned 
    // to begin with Yule, the first full moon
    // after the first new moon after the winter solstice
    //
    ==================================*/

    static getWinterSolstice(year) {

        const seasonalEvents =
            Astronomy.getSeasonalEventsBetween(
                new Date(
                    Date.UTC(year,11,1)
                ),
                new Date(
                    Date.UTC(year + 1,0,1)
                )
            );

        const winterSolstice =
            seasonalEvents.find(
                (event) =>
                    event.type === "decemberSolstice"
            );

        return winterSolstice;

    }

    // Finds the Afteryule full moon associated with a
    // winter solstice:
    //
    // winter solstice
    // → first new moon after the solstice
    // → first full moon after that new moon

    static getAfteryuleFullMoon(year) {

        const winterSolstice = this.getWinterSolstice(year);

        const searchEnd = new Date(Date.UTC(year + 1,2,1));

        const lunarEvents = Astronomy.getLunarEventsBetween(winterSolstice.date, searchEnd);

        const firstNewMoon =
            lunarEvents.find(
                (event) =>
                    event.type === "newMoon"
            );

        const afteryuleFullMoon =
            lunarEvents.find(
                (event) =>
                    event.type ===
                        "fullMoon" &&
                    event.julianDay >
                        firstNewMoon.julianDay
            );


        return afteryuleFullMoon;

    }

    static getYulemoonLunation(year) {
        
        const afteryuleFullMoon = this.getAfteryuleFullMoon(year - 1);

        return Astronomy.calculateLunation(afteryuleFullMoon.k);
    
    }

    static getMoonName(lunation, year, boundaries = null) {

        let startK;

        let endK;
       
        if (boundaries) {

        startK = boundaries.start.k;
        endK = boundaries.end.k;

        } else {

            const yulemoonLunation =
                this.getYulemoonLunation(year);

            const nextYulemoonLunation =
                this.getYulemoonLunation(year + 1);

            startK = yulemoonLunation.k;
            endK = nextYulemoonLunation.k;

        }

        const lunationCount = endK - startK;

        if (boundaries && lunationCount !== 12 && lunationCount !== 13) {
            throw new Error("Germanic moon-name sequence must contain 12 or 13 lunations.");
        }

        const moonNames = lunationCount === 13
            ? LEAP_MOON_NAMES
            : NORMAL_MOON_NAMES;

        // Moon names follow New-Moon-to-New-Moon lunations. The Germanic
        // year opens later, at the night boundary closest to the identifying Full
        // Moon, so the next Yulemoon can begin before the current year ends.
        // Both name sequences begin with Yulemoon and end with Oak Moon;
        // this also identifies the lunation immediately before this sequence.
        if (lunation.k === endK) {
            return moonNames[0];
        }

        if (lunation.k === startK - 1) {
            return moonNames[moonNames.length - 1];
        }

        const moonIndex = lunation.k - startK;

        if (moonIndex < 0 || moonIndex >= moonNames.length) {
            return null;
        }

        return moonNames[moonIndex];
    }

    /*================================
    // GERMANIC MONTH BOUNDARY
    //
    // A Germanic month is marked by its full moon.
    // It begins at the closest night boundary:
    // astronomical darkness when available, otherwise reconstructed nattmal.
    //
    // Equal distances select the earlier boundary.
    //
    ==================================*/

    static getGermanicMonthStart(fullMoon, location) {

        const previousBoundary =
            this.getGermanicNightStart(fullMoon.date, location);

        const nextBoundary =
            this.getNextGermanicNightStart(fullMoon.date, location);

        const previousDifference =
            fullMoon.date.getTime() -
            previousBoundary.date.getTime();

        const nextDifference =
            nextBoundary.date.getTime() -
            fullMoon.date.getTime();

        if (previousDifference <= nextDifference) {
            return previousBoundary;
        }

        return nextBoundary;

    }

    /*================================
    // SET THE GERMANIC YEAR BOUNDARY
    //
    ================================*/

    // Legacy field names startSunset/endSunset hold generic night boundaries.
    static getGermanicYearBoundaries(date, location) {

        const modernYear = date.getUTCFullYear();


        // Get enough Afteryule candidates to determine
        // and correct the surrounding Germanic year boundaries.

        const afteryuleFromThreeSolsticesAgo = this.getAfteryuleFullMoon(modernYear - 3);

        const afteryuleFromEarlierSolstice = this.getAfteryuleFullMoon(modernYear - 2);

        const afteryuleFromPreviousSolstice = this.getAfteryuleFullMoon(modernYear - 1);

        const afteryuleFromCurrentSolstice = this.getAfteryuleFullMoon(modernYear);


        // In rare cases, the first new moon after the winter
        // solstice occurs almost immediately after the solstice.
        //
        // The normal Afteryule calculation can then identify a
        // full moon that would end an already-established leap
        // year one lunation too early.
        //
        // This helper validates the candidate boundary against
        // the required number of lunations and corrects it when
        // necessary.

        const correctEndBoundary = (startFullMoon, candidateEndFullMoon) => {

            const startSunset = this.getGermanicMonthStart(startFullMoon, location);

            let endFullMoon = candidateEndFullMoon;

            let endSunset = this.getGermanicMonthStart(endFullMoon, location);


            // Create provisional boundaries so isLeapYear()
            // does not call getGermanicYearBoundaries()
            // again.

            const provisionalBoundaries = {
                start: startFullMoon,

                startSunset: startSunset,

                end: endFullMoon,

                endSunset: endSunset
            };

            const leapYear = this.isLeapYear(startFullMoon.date, location, provisionalBoundaries);

            const fullMoons =
                Astronomy.getLunarEventsBetween(
                    startFullMoon.date,
                    endFullMoon.date
                ).filter(
                    (event) =>
                        event.type === "fullMoon"
                );


            // A leap Germanic year must contain
            // 13 lunar months.
            //
            // If the nominal Afteryule boundary
            // gives us only 12, it occurred one
            // lunation too early.

            if (
                leapYear &&
                fullMoons.length === 12
            ) {

                const searchEnd =
                    new Date(
                        endFullMoon.date.getTime() +
                        40 *
                        24 *
                        60 *
                        60 *
                        1000
                    );


                const lunarEvents = Astronomy.getLunarEventsBetween(endFullMoon.date, searchEnd);

                const nextFullMoon =
                    lunarEvents.find(
                        (event) =>
                            event.type === "fullMoon" &&
                            event.date.getTime() >
                                endFullMoon.date.getTime()
                    );


                if (!nextFullMoon) {

                    throw new Error(
                        "Unable to find corrected Germanic year boundary."
                    );
                }


                endFullMoon = nextFullMoon;


                endSunset = this.getGermanicMonthStart(endFullMoon, location);
            }


            return {
                fullMoon: endFullMoon,

                sunset: endSunset
            };
        };


        // Correct the boundaries sequentially.
        //
        // This is important because a corrected ending
        // boundary also becomes the starting boundary
        // of the following Germanic year.

        const earlierBoundary =
            correctEndBoundary(
                afteryuleFromThreeSolsticesAgo,
                afteryuleFromEarlierSolstice
            );


        const previousBoundary =
            correctEndBoundary(
                earlierBoundary.fullMoon,
                afteryuleFromPreviousSolstice
            );


        const currentBoundary =
            correctEndBoundary(
                previousBoundary.fullMoon,
                afteryuleFromCurrentSolstice
            );


        // If the requested date falls on or after
        // the corrected previous boundary, it belongs
        // to the Germanic year beginning there.

        if (
            date.getTime() >=
            previousBoundary.sunset.date.getTime()
        ) {

            return {
                start: previousBoundary.fullMoon,

                startSunset: previousBoundary.sunset,

                end: currentBoundary.fullMoon,

                endSunset: currentBoundary.sunset
            };
        }


        // Otherwise the requested date still belongs
        // to the preceding Germanic year.

        return {
            start: earlierBoundary.fullMoon,

            startSunset: earlierBoundary.sunset,

            end: previousBoundary.fullMoon,

            endSunset: previousBoundary.sunset
        };
    }

    /*================================
    // GERMANIC LEAP YEAR RECKONING
    //
    // Leap status is determined from the Moon's
    // cycle angle at the winter solstice preceding
    // the start of the Germanic year.
    //
    // Current validated rule based upon traditional
    // reckoning as suggested by scholars:
    //
    // NORMAL YEAR
    // cycleAngle <= 225°
    // or
    // cycleAngle >= 350°
    //
    // LEAP YEAR
    // 225° < cycleAngle < 350°
    //
    // This range has been validated against a
    // known leap-year sequence covering multiple 
    // decades and calculated outside of this engine.
    //
    // The year-boundary logic separately verifies
    // that a leap year contains 13 lunations to
    // keep the engine logic from accidentally 
    // giving a leap year only 12 moons and the 
    // following normal year 13 moons.
    //
    =================================*/

    static isLeapYear(date, location, boundaries = null) {

        if (!boundaries) {

            boundaries = this.getGermanicYearBoundaries(date, location);
        }

        const germanicYearStart = boundaries.start.date;

        const solsticeYear = germanicYearStart.getUTCFullYear() - 1;

        const winterSolstice = this.getWinterSolstice(solsticeYear);

        const sky = Astronomy.observe(winterSolstice.date, location);

        const cycleAngle = sky.moon.cycleAngle;

        return (
            cycleAngle > 225 &&
            cycleAngle < 350
        );

    }
    
    /*================================
    // GERMANIC YEAR FULL MOONS
    //
    ================================*/

    static getGermanicYearFullMoons(date, location, boundaries = null) {

        if (!boundaries) {

            boundaries = this.getGermanicYearBoundaries(date, location);
        }

        // Expand the astronomical search slightly
        // beyond the exact boundary instants.
        //
        // The actual Germanic year boundaries are
        // enforced below using lunation number k.

        const searchStart = new Date(
                boundaries.start.date.getTime() - 1000
            );

        const searchEnd = new Date(
                boundaries.end.date.getTime() + 1000
            );

        const lunarEvents = Astronomy.getLunarEventsBetween(searchStart, searchEnd);

        const fullMoons = lunarEvents.filter(
                (event) =>
                    event.type === "fullMoon" &&
                    event.k >= boundaries.start.k &&
                    event.k < boundaries.end.k
            );

        return fullMoons;

    }

    /*================================
    // GERMANIC YEAR MONTH MAPPING
    //
    // Takes the full moons of the Germanic year
    // and maps them to Germanic months
    //
    ================================*/

    static getGermanicYearMonths(date, location, boundaries = null, leapYear = null) {

        if (!boundaries) {

            boundaries = this.getGermanicYearBoundaries(date, location);
        }

        const fullMoons = this.getGermanicYearFullMoons(date, location, boundaries);

        if (leapYear === null) {

            leapYear = this.isLeapYear(date, location, boundaries);

        }

        const monthNames =
            leapYear
                ? LEAP_MONTHS
                : NORMAL_MONTHS;

        // This also acts as a consistency check:
        // normal years must contain 12 full moons,
        // and leap years must contain 13.

        if (fullMoons.length !== monthNames.length) {
            throw new Error(
                "Germanic month count does not match full moon count."
            );
        }

        const months =
            fullMoons.map(
                (fullMoon, index) => {

                    const monthName = monthNames[index];

                    const start = this.getGermanicMonthStart(fullMoon, location);

                    return {
                        name: monthName.name,
                        oldEnglishName: monthName.oldEnglishName,
                        fullMoon: fullMoon,
                        start: start
                    };

                }
            );

        return months;

    }

    /*================================
    // GERMANIC MONTH SEARCH
    //
    // Takes a date and reckons what month 
    // it belongs to. This calendar reckons
    // the night boundary closest to the full moon
    // to count as the start of each Germanic month.
    // 
    // There is a previous function that
    // dictates the start of a Germanic month.
    //
    ================================*/

    static getGermanicMonth(date, location, boundaries = null, months = null) {

        boundaries ??= this.getGermanicYearBoundaries(date, location);

        months ??= this.getGermanicYearMonths(date, location, boundaries);

        const requestedTime = date.getTime();

        const currentMonth =
            months.find(
                (month, index) => {

                    const monthStart = month.start;

                    const nextMonth = months[index + 1];

                    const nextMonthStart = nextMonth
                        ? nextMonth.start
                        : boundaries.endSunset;

                    return (
                        requestedTime >=
                            monthStart.date.getTime() &&
                        requestedTime <
                            nextMonthStart.date.getTime()
                    );

                }
            );

        return currentMonth;

    }


    /*================================
    // GERMANIC NIGHT RECKONING
    //
    // This calendar follows traditional reckoning
    // in which the night precedes the day.
    //
    // Each solar cycle contributes one boundary: descending -18 degrees,
    // otherwise southwest solar azimuth (reconstructed nattmal). Night 1 begins at
    // the boundary closest to that month's full moon.
    //
    ==================================*/

    static getLocalDayBounds(date, location) {

        const requestedTime = date.getTime();

        if (!Number.isFinite(requestedTime)) {
            throw new RangeError("A valid date is required for a local day boundary.");
        }

        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone: location.timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        });

        const localDay = formatter.format(date);
        const searchSpan = 48 * 60 * 60 * 1000;

        // Find where the local date changes, rather than assuming a day
        // lasts 24 hours. This also handles daylight-saving transitions.
        // If midnight is skipped, the day's first real instant is used.
        let lower = requestedTime - searchSpan;
        let upper = requestedTime;

        while (upper - lower > 1) {
            const middle = Math.floor((lower + upper) / 2);

            if (formatter.format(new Date(middle)) === localDay) {
                upper = middle;
            } else {
                lower = middle;
            }
        }

        const start = new Date(upper);

        lower = requestedTime;
        upper = requestedTime + searchSpan;

        while (upper - lower > 1) {
            const middle = Math.floor((lower + upper) / 2);

            if (formatter.format(new Date(middle)) === localDay) {
                lower = middle;
            } else {
                upper = middle;
            }
        }

        return { start, end: new Date(upper) };

    }

    static getGermanicDayBoundary(date, location) {
        return this.getNightBoundary(date, location);
    }

    /** Select the solar cycle nearest the middle of the requested local date.
     * A post-noon event may spill past civil midnight; it still belongs to
     * that solar cycle. No sunset prerequisite and no clock-time fallback.
     */
    static getNightBoundary(date, location) {
        const invalid = reason => ({ valid: false, reason, method: null,
            name: null, date: null, julianDay: null });
        if (!(date instanceof Date) || !Number.isFinite(+date)) return invalid('INVALID_DATE');
        if (!location || !Number.isFinite(location.latitude) || Math.abs(location.latitude) > 90
            || !Number.isFinite(location.longitude) || Math.abs(location.longitude) > 180) {
            return invalid('INVALID_COORDINATES');
        }
        let bounds;
        try { bounds = this.getLocalDayBounds(date, location); }
        catch { return invalid('INVALID_TIME_ZONE'); }
        const { start, end } = bounds;
        const key = [location.latitude, location.longitude, location.timeZone, +start,
            this.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG, this.NATTMAL_SOLAR_AZIMUTH_DEG].join('|');
        if (this.#nightBoundaryCache.has(key)) return structuredClone(this.#nightBoundaryCache.get(key));
        const events = Astronomy.calculateSolarEveningEvents(new Date((+start + +end) / 2),
            location.latitude, location.longitude, this.ASTRONOMICAL_DARKNESS_ALTITUDE_DEG,
            this.NATTMAL_SOLAR_AZIMUTH_DEG);
        if (!events.valid) return invalid(events.reason);
        const boundaryDate = events.altitudeCrossing ?? events.azimuthCrossing;
        if (!boundaryDate) return invalid('NO_NIGHT_BOUNDARY');
        const method = events.altitudeCrossing ? 'astronomical_darkness' : 'nattmal';
        const sun = Astronomy.calculateHorizontalCoordinates(boundaryDate,
            location.latitude, location.longitude, { includeMoon: false }).sun;
        const result = { valid: true, reason: null, method,
            name: method === 'astronomical_darkness' ? 'Astronomical Darkness' : 'Nattmal',
            date: boundaryDate, julianDay: Astronomy.getJulianDay(boundaryDate),
            solarAltitudeDeg: sun.altitudeDeg, solarAzimuthDeg: sun.azimuthDeg,
            solarNoon: events.solarNoon, solarMidnight: events.solarMidnight,
            minimumSolarAltitudeDeg: events.minimumAltitudeDeg,
            localDayStart: start };
        // Bound memory when exploring historical years. Return copies so callers
        // cannot mutate a cached Date and corrupt subsequent boundary lookups.
        if (this.#nightBoundaryCache.size >= 4096) this.#nightBoundaryCache.clear();
        this.#nightBoundaryCache.set(key, result);
        return structuredClone(result);
    }

    /** Chronological lookup, including cycles whose boundary is after midnight.
     * A missing cycle is an explicit error for counting callers, never a skipped
     * night or a fabricated midnight. getNightBoundary exposes structured failure.
     */
    static findGermanicNightBoundary(date, location, next = false) {
        const { start, end } = this.getLocalDayBounds(date, location);
        const previous = this.getLocalDayBounds(new Date(+start - 1), location);
        const probes = [new Date(+previous.start - 1), new Date(+start - 1), date, end];
        const boundaries = probes.map(probe => this.getNightBoundary(probe, location));
        const invalid = boundaries.find(boundary => !boundary.valid);
        if (invalid) {
            throw new RangeError(`Cannot assign Germanic night: ${invalid.reason}`);
        }
        const matches = boundaries.filter(boundary => next ? boundary.date > date : boundary.date <= date)
            .sort((a, b) => a.date - b.date);
        const result = next ? matches[0] : matches.at(-1);
        if (!result) throw new RangeError('Cannot assign Germanic night: NO_NIGHT_BOUNDARY');
        return result;
    }

    static getGermanicNightStart(date, location) {
        return this.findGermanicNightBoundary(date, location);
    }

    static getNextGermanicNightStart(date, location) {
        return this.findGermanicNightBoundary(date, location, true);
    }

    static getGermanicMonthNightStart(date, location, boundaries = null, months = null) {

        const currentMonth = this.getGermanicMonth(date, location, boundaries, months);

        return currentMonth.start;

    }

    static getGermanicNightNumber(
        date, 
        location, 
        boundaries = null, 
        months = null, 
        nightStart = null
        ) {

        const monthNightStart = this.getGermanicMonthNightStart(date, location, boundaries, months);

        nightStart ??= this.getGermanicNightStart(date, location);

        let nightNumber = 1;

        let boundary = nightStart;

        while (
            boundary.date.getTime() >
            monthNightStart.date.getTime()
        ) {

            // Step one millisecond behind the current boundary
            // so recalculation cannot return the same boundary.
            const previousSearchDate = new Date(boundary.date.getTime() - 1);

            boundary = this.getGermanicNightStart(previousSearchDate, location);

            nightNumber++;

        }

        return nightNumber;

    }

    /*================================
    // GERMANIC HOLYTIDE RECKONING
    //
    // Each Holytide is anchored to the opening
    // of a specific Germanic month.
    //
    // The Holytide therefore begins at the same night boundary
    // that begins that month's Night 1.
    //
    // Yule          → Afteryule
    // Easter        → Eastermonth
    // Midsummer     → Afterlitha
    // Winter Nights → Winterfull
    //
    =================================*/

    static getGermanicYearHolytides(date, location, boundaries = null, months = null) {

        months ??= this.getGermanicYearMonths(date, location, boundaries);

        const holytides =
            HOLYTIDES.map(
                (holytide) => {

                    const month =
                        months.find(
                            (month) =>
                                month.name ===
                                holytide.month
                        );

                    return {
                        name: holytide.name,
                        month: month.name,
                        fullMoon: month.fullMoon,
                        start: month.start
                    };

                }
            );

        return holytides;

    }

    static getAdjacentHolytides(date, location, boundaries = null, months = null) {

        boundaries ??= this.getGermanicYearBoundaries(date, location);

        const holytides = this.getGermanicYearHolytides(date, location, boundaries, months);

        const requestedTime = date.getTime();

        let previousHolytide = null;
        let nextHolytide = null;

        for (
            let index = 0;
            index < holytides.length;
            index++
        ) {

            const holytide = holytides[index];

            const holytideTime = holytide.start.date.getTime();

            if (
                holytideTime <= requestedTime
            ) {

                previousHolytide = holytide;

            } else {

                nextHolytide = holytide;

                break;

            }

        }

        if (!nextHolytide) {

            nextHolytide = {
                name: "Yule",
                month: "Afteryule",
                fullMoon: boundaries.end,
                start: boundaries.endSunset
            };

        }

        return {
            previous: previousHolytide,
            next: nextHolytide
        };

    }

    /*================================
    // GERMANIC HOLYTIDE NIGHT COUNTER
    //
    ==================================*/

    static getNightsSincePreviousHolytide(date, location, previousHolytide = null, nightStart = null) {

        if (!previousHolytide) {

            const adjacentHolytides = this.getAdjacentHolytides(date, location);

            previousHolytide = adjacentHolytides.previous;
        }

        nightStart ??= this.getGermanicNightStart(date, location);

        let nightCount = 0;

        let boundary = nightStart;

        while (
            boundary.date.getTime() >
            previousHolytide.start.date.getTime()
        ) {

            const previousSearchDate = new Date(boundary.date.getTime() - 1);

            boundary = this.getGermanicNightStart(previousSearchDate, location);

            nightCount++;
        }

        return nightCount;
    }

    static getNightsUntilNextHolytide(date, location, nextHolytide = null, nightStart = null) {

        if (!nextHolytide) {

            const adjacentHolytides = this.getAdjacentHolytides(date, location);

            nextHolytide = adjacentHolytides.next;
        }

        nightStart ??= this.getGermanicNightStart(date, location);

        let nightCount = 0;

        let boundary = nightStart;

        while (
            boundary.date.getTime() <
            nextHolytide.start.date.getTime()
        ) {

            boundary = this.getNextGermanicNightStart(boundary.date, location);

            nightCount++;

        }

        return nightCount;
    }

    /*================================
    // GERMANIC WEEK RECKONING SYSTEM
    //
    ================================*/

    static getCurrentGermanicWeek(
        date,
        location,
        adjacentHolytides = null,
        nightsSince = null,
        nightStart = null
    ) {

        if (!adjacentHolytides) {

            adjacentHolytides = this.getAdjacentHolytides(date, location);
        }

        const previousHolytide = adjacentHolytides.previous;

        if (nightsSince === null) {

            nightsSince = this.getNightsSincePreviousHolytide(date, location, previousHolytide);
        }

        const completeWeeks = Math.floor(nightsSince / 7);

        const nightsIntoWeek = nightsSince % 7;

        nightStart ??= this.getGermanicNightStart(date, location);

        let weekStart = nightStart;

        for (
            let count = 0;
            count < nightsIntoWeek;
            count++
        ) {

            const previousSearchDate = new Date(weekStart.date.getTime() - 1);

            weekStart = this.getGermanicNightStart(previousSearchDate, location);
        }

        return {
            anchorHolytide: previousHolytide,
            completeWeeks: completeWeeks,
            nightsIntoWeek: nightsIntoWeek,
            start: weekStart
        };
    }

    // Germanic weeks are reckoned relative to Holytide
    // and seasonal anchors rather than a fixed weekday.
    //
    // Phase 1:
    // The first eight weeks count forward from the
    // previous anchor.
    //
    // Phase 2:
    // After Week 8, reckoning switches to a countdown
    // toward the next anchor.
    //
    // The seven-night rhythm itself does not reset when
    // the wording changes from forward to countdown.

    static getGermanicWeekPhase(
        date,
        location,
        adjacentHolytides = null,
        nightsSince = null,
        nightsUntil = null,
        currentWeek = null
    ) {

        if (!adjacentHolytides) {

            adjacentHolytides = this.getAdjacentHolytides(date, location);
        }

        const previousHolytide = adjacentHolytides.previous;

        const nextHolytide = adjacentHolytides.next;


        if (nightsSince === null) {

            nightsSince =
                this.getNightsSincePreviousHolytide(
                    date,
                    location,
                    previousHolytide
                );
        }


        if (nightsUntil === null) {

            nightsUntil =
                this.getNightsUntilNextHolytide(
                    date,
                    location,
                    nextHolytide
                );
        }


        if (!currentWeek) {

            currentWeek =
                this.getCurrentGermanicWeek(
                    date,
                    location,
                    adjacentHolytides,
                    nightsSince
                );
        }


        const weekNumber = Math.floor(nightsSince / 7) + 1;


        if (weekNumber <= 8) {

            const reckoningAnchor = this.getGermanicWeekPhaseAnchor(previousHolytide);

            return {
                phase: "forward",
                anchor: previousHolytide,
                reckoningAnchor: reckoningAnchor,
                weekNumber: weekNumber,
                weekStart: currentWeek.start
            };
        }


        const weeksUntil = Math.floor(nightsUntil / 7);

        const remainingNights = nightsUntil % 7;

        const reckoningAnchor = this.getGermanicWeekPhaseAnchor(nextHolytide);


        return {
            phase: "countdown",
            anchor: nextHolytide,
            reckoningAnchor: reckoningAnchor,
            weeksUntil: weeksUntil,
            remainingNights: remainingNights,
            weekStart: currentWeek.start
        };
    }

    static getGermanicWeekPhaseAnchor(holytide) {

        if (holytide.name === "Winter Nights") {
            return {
                type: "season",
                name: "Winter"
            };
        }

        if (holytide.name === "Easter") {
            return {
                type: "season",
                name: "Summer"
            };
        }

        if (holytide.name === "Yule") {
            return {
                type: "holytide",
                name: "Yule"
            };
        }

        if (holytide.name === "Midsummer") {
            return {
                type: "holytide",
                name: "Midsummer"
            };
        }

        throw new Error("Unknown Germanic reckoning anchor.");
    }

    static getGermanicWeekday(date, location, nightStart = null) {

        nightStart ??= this.getGermanicNightStart(date, location);

        const formatter =
            new Intl.DateTimeFormat(
                "en-US",
                {
                    timeZone: location.timeZone,
                    weekday: "short"
                }
            );

        // Label by the owning solar cycle, even if twilight ends after midnight.
        const weekdayName = formatter.format(nightStart.solarNoon ?? nightStart.date);

        const weekdayIndexes = {
            Sun: 0,
            Mon: 1,
            Tue: 2,
            Wed: 3,
            Thu: 4,
            Fri: 5,
            Sat: 6
        };

        const nightStartWeekdayIndex =  weekdayIndexes[weekdayName];

        // Retain the following-weekday convention, advancing once per cycle.
        const germanicWeekdayIndex = (nightStartWeekdayIndex + 1) % 7;

        return WEEKDAYS[germanicWeekdayIndex];

    }


    static reckon(date, location) {
        // ---------------------------------
        // 1. Gather astronomical information
        // ---------------------------------

        const sky = this.observe(date, location);

        const sunrise =
            sky.solarEvents.find(
                (event) =>
                    event.name === "Sunrise"
            ) ?? null;

        const sunset =
            sky.solarEvents.find(
                (event) =>
                    event.name === "Sunset"
            ) ?? null;

        const boundaries = this.getGermanicYearBoundaries(date, location);

        const leapYear = this.isLeapYear(date, location, boundaries);


        const seasonalEvents =
            Astronomy.getSeasonalEventsBetween(
                boundaries.startSunset.date,
                boundaries.endSunset.date
            );

        const germanicYearMonths =
            this.getGermanicYearMonths(
                date,
                location,
                boundaries,
                leapYear
            );

        // ---------------------------------
        // 2. Reckon the Germanic calendar date
        // ---------------------------------


        const germanicYear = boundaries.start.date.getUTCFullYear();

        const germanicNightStart = this.getGermanicNightStart(date, location);

        const germanicMonth = this.getGermanicMonth(date, location, boundaries, germanicYearMonths);

        const moonName = this.getMoonName(sky.currentLunation, germanicYear, boundaries);

        const germanicNightNumber = 
            this.getGermanicNightNumber(
                date, 
                location, 
                boundaries, 
                germanicYearMonths,
                germanicNightStart
            );

        const germanicWeekday = this.getGermanicWeekday(date, location, germanicNightStart);

        const adjacentHolytides = 
            this.getAdjacentHolytides(
                date, 
                location, 
                boundaries, 
                germanicYearMonths
            );

        const nightsSincePreviousHolytide =
            this.getNightsSincePreviousHolytide(
                date,
                location,
                adjacentHolytides.previous,
                germanicNightStart
            );

        const nightsUntilNextHolytide =
            this.getNightsUntilNextHolytide(
                date,
                location,
                adjacentHolytides.next,
                germanicNightStart
            );

        const germanicWeek =
            this.getCurrentGermanicWeek(
                date,
                location,
                adjacentHolytides,
                nightsSincePreviousHolytide,
                germanicNightStart
            );

        const germanicWeekPhase = 
            this.getGermanicWeekPhase(
                date, 
                location, 
                adjacentHolytides,
                nightsSincePreviousHolytide,
                nightsUntilNextHolytide,
                germanicWeek
            );



        // ---------------------------------
        // 3. Return completed reckoning
        // ---------------------------------

        return {
            date,
            germanicYear,
            boundaries,
            germanicYearMonths,
            germanicMonth,
            germanicNightStart,
            germanicNightNumber,
            germanicWeekday,
            germanicWeek,
            germanicWeekPhase,
            adjacentHolytides,
            nightsSincePreviousHolytide,
            nightsUntilNextHolytide,
            moonName,
            moon: sky.moon,
            leapYear,
            sunrise,
            sunset,
            seasonalEvents
        };

    }


}



export { Calendar };
