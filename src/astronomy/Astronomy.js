/**
 * ========================================
 * Astronomy Engine
 * ========================================
 *
 *
 * Purpose
 * -------
 * Models the heavens using modern
 * astronomical calculations.
 *
 * Astronomy answers one question:
 *
 *     "What is happening in the heavens?"
 *
 * It performs no calendar reckoning or
 * cultural interpretation.
 *
 * Calendar.js is responsible for observing
 * this information and interpreting it
 * according to the Germanic calendar.
 * 
 * ========================================
 * REFERENCES
 * ========================================
 *
 * Primary Reference
 * -----------------
 * Jean Meeus
 * Astronomical Algorithms
 * Second Edition
 * Willmann-Bell, Inc.
 * 1998
 *
 * Many of the astronomical algorithms
 * implemented in this file are derived
 * from or adapted from this work.
 *
 * Additional references will be cited
 * throughout this file where appropriate.
 *
 * Variable names such as
 *
 *     M
 *     λ (lambda)
 *     ε (epsilon)
 *     Ω (omega)
 *
 * follow the standard notation used
 * throughout astronomical literature
 * whenever practical.
 *
 * Individual calculations include
 * chapter and equation references
 * where appropriate.
 * 
 * Comments are intended to explain the
 * physical meaning of each calculation,
 * while the mathematical notation follows
 * the conventions established by the
 * referenced works.
 */

class Location {

    constructor() {

        // Geographic Coordinates

        this.latitude = null;
        this.longitude = null;

        // Time - Currently does nothing, but can be used later if timezone is required

        this.timeZone = null;

    }

    static getUserLocation() {

        return new Promise((resolve, reject) => {

            navigator.geolocation.getCurrentPosition(
                (position) => {

                    const location = new Location();

                    location.latitude =
                        position.coords.latitude;

                    location.longitude =
                        position.coords.longitude;

                    resolve(location);

                },

                (error) => {

                    reject(error);

                }
            );

        });

    }

}

    
    const LUNAR_EVENT_TYPES = {

        NEW_MOON: "newMoon",
        FIRST_QUARTER: "firstQuarter",
        FULL_MOON: "fullMoon",
        THIRD_QUARTER: "thirdQuarter"

    };

    const SEASONAL_EVENT_TYPES = {

        MARCH_EQUINOX: "marchEquinox",
        JUNE_SOLSTICE: "juneSolstice",
        SEPTEMBER_EQUINOX: "septemberEquinox",
        DECEMBER_SOLSTICE: "decemberSolstice"

    };

    const SEASONAL_EVENT_PERIODIC_TERMS = [

        [485, 324.96, 1934.136],
        [203, 337.23, 32964.467],
        [199, 342.08, 20.186],
        [182, 27.85, 445267.112],
        [156, 73.14, 45036.886],
        [136, 171.52, 22518.443],
        [77, 222.54, 65928.934],
        [74, 296.72, 3034.906],
        [70, 243.58, 9037.513],
        [58, 119.81, 33718.147],
        [52, 297.17, 150.678],
        [50, 21.02, 2281.226],
        [45, 247.54, 29929.562],
        [44, 325.15, 31555.956],
        [29, 60.93, 4443.417],
        [18, 155.12, 67555.328],
        [17, 288.79, 4562.452],
        [16, 198.04, 62894.029],
        [14, 199.76, 31436.921],
        [12, 95.39, 14577.848],
        [12, 287.11, 31931.756],
        [12, 320.81, 34777.259],
        [9, 227.73, 1222.114],
        [8, 15.45, 16859.074]

    ];

class Astronomy {

    // =====================================
    // CONSTANTS
    // =====================================

    /**
     * Julian Day of the J2000.0 epoch.
     *
     * January 1, 2000
     * 12:00 TT
     */
    static J2000 = 2451545.0;

    /**
     * Number of days in one Julian Century.
     */
    static JULIAN_CENTURY = 36525;


    // =====================================
    // PUBLIC API
    // =====================================

    /**
     * Observes the state of the heavens
     * at a given moment.
     *
     * @param {Date} date
     * @param {Location} location
     * @returns {Sky}
     */
    static observe(date, location) {

        // =============================
        // TIME
        // =============================

        const time = new Time();

        time.date = date;
        time.utc = date.toUTCString();

        time.julianDay = this.getJulianDay(date);
        time.julianCentury = this.getJulianCenturies(time.julianDay);

        // =============================
        // SUN
        // =============================

        const sun = this.calculateSun(time.julianCentury);

        time.meanSolarTime =
            this.calculateMeanSolarTime(
            time,
            location
            );

        time.apparentSolarTime =
            this.calculateApparentSolarTime(
            time.meanSolarTime,
            sun
            );

        // =============================
        // MOON
        // =============================

        const moon = this.calculateMoon(time.julianCentury, sun);

        // =============================
        // LUNATIONS
        // =============================

        const currentLunation = this.calculateCurrentLunation(time.julianDay);

        moon.age = currentLunation.age;

        // =============================
        // EVENTS
        // =============================

        const solarEvents = this.calculateSolarEvents(time, location, sun);

        const lunarEvents = currentLunation.lunarEvents;

        // =============================
        // SKY
        // =============================

        return new Sky({

            time,

            location,

            sun,

            moon,

            currentLunation,

            solarEvents,

            lunarEvents

        });

    }

    // =====================================
    // MOON PHASE
    // =====================================

    /**
     * Calculates lunar illumination and movement
     * at a given moment.
     *
     * @param {Date} date
     * @returns {{ illumination: number, movement: string }}
     */
    static getMoonPhase(date) {

        const julianDay = this.getJulianDay(date);

        const julianCentury =
            this.getJulianCenturies(julianDay);

        const sun = this.calculateSun(julianCentury);

        const moon = this.calculateMoon(
            julianCentury,
            sun
        );

        return {
            illumination: moon.illumination,
            movement: moon.movement
        };
    }

    // =====================================
    // TIME
    // =====================================

    /**
     * Converts a JavaScript Date into
     * a Julian Day.
     *
     * Reference:
     * Jean Meeus,
     * Astronomical Algorithms,
     * Chapter 7.
     *
     * @param {Date} date
     * @returns {number}
     */
    static getJulianDay(date) {

        let year = date.getUTCFullYear();
        let month = date.getUTCMonth() + 1;
        let day = date.getUTCDate();

        const hour = date.getUTCHours();
        const minute = date.getUTCMinutes();
        const second = date.getUTCSeconds();
        const millisecond = date.getUTCMilliseconds();

        const dayFraction =
            (hour +
            minute / 60 +
            second / 3600 +
            millisecond / 3600000) / 24;

        day += dayFraction;

        if (month <= 2) {

            year--;
            month += 12;

        }

        const A = Math.floor(year / 100);
        const B = 2 - A + Math.floor(A / 4);

        return Math.floor(365.25 * (year + 4716))
            + Math.floor(30.6001 * (month + 1))
            + day
            + B
            - 1524.5;

    }

    static julianDayToDate(julianDay) {

        // =====================================
        // JULIAN DAY TO DATE
        // =====================================
        //
        // Converts a Julian Day value into a
        // JavaScript Date object in UTC.

        const milliseconds =
            (julianDay - 2440587.5) * 86400000;

        return new Date(milliseconds);
    }

    /**
     * Converts a Julian Day into
     * Julian Centuries.
     *
     * @param {number} julianDay
     * @returns {number}
     */
    static getJulianCenturies(julianDay) {

        return (julianDay - this.J2000) / this.JULIAN_CENTURY;

    }

    static calculateDeltaT(date) {

        // =====================================
        // DELTA T
        // =====================================
        //
        // Estimates the difference between
        // Terrestrial Time (TT) and Universal
        // Time (UT).
        //
        // ΔT = TT - UT
        //
        // Uses the piecewise polynomial
        // approximations developed by
        // Espenak and Meeus.
        //
        // Result is returned in seconds.

        const year = date.getUTCFullYear();

        const month = date.getUTCMonth() + 1;

        // Decimal year, evaluated approximately
        // at the middle of the month.

        const y = year + (month - 0.5) / 12;


        let deltaT;


        // =====================================
        // BEFORE -500
        // =====================================

        if (y < -500) {

            const u = (y - 1820) / 100;

            deltaT = -20 + 32 * u ** 2;

        }


        // =====================================
        // -500 TO 500
        // =====================================

        else if (y < 500) {

            const u = y / 100;

            const deltaT =
                10583.6
                - 1014.41 * u
                + 33.78311 * u ** 2
                - 5.952053 * u ** 3
                - 0.1798452 * u ** 4
                + 0.022174192 * u ** 5
                + 0.0090316521 * u ** 6;

            return deltaT;
        }


        // =====================================
        // 500 TO 1600
        // =====================================

        else if (y < 1600) {

            const u = (y - 1000) / 100;

            const deltaT =
                1574.2
                - 556.01 * u
                + 71.23472 * u ** 2
                + 0.319781 * u ** 3
                - 0.8503463 * u ** 4
                - 0.005050998 * u ** 5
                + 0.0083572073 * u ** 6;

            return deltaT;
        }


        // =====================================
        // 1600 TO 1700
        // =====================================

        else if (y < 1700) {

            const t = y - 1600;

            const deltaT =
                120
                - 0.9808 * t
                - 0.01532 * t ** 2
                + t ** 3 / 7129;

            return deltaT;
        }


        // =====================================
        // 1700 TO 1800
        // =====================================

        else if (y < 1800) {

            const t = y - 1700;

            const deltaT =
                8.83
                + 0.1603 * t
                - 0.0059285 * t ** 2
                + 0.00013336 * t ** 3
                - t ** 4 / 1174000;

            return deltaT;
        }


        // =====================================
        // 1800 TO 1860
        // =====================================

        else if (y < 1860) {

            const t = y - 1800;

            const deltaT =
                13.72
                - 0.332447 * t
                + 0.0068612 * t ** 2
                + 0.0041116 * t ** 3
                - 0.00037436 * t ** 4
                + 0.0000121272 * t ** 5
                - 0.0000001699 * t ** 6
                + 0.000000000875 * t ** 7;

            return deltaT;
        }


        // =====================================
        // 1860 TO 1900
        // =====================================

        else if (y < 1900) {

            const t = y - 1860;

            const deltaT =
                7.62
                + 0.5737 * t
                - 0.251754 * t ** 2
                + 0.01680668 * t ** 3
                - 0.0004473624 * t ** 4
                + t ** 5 / 233174;

            return deltaT;
        }


        // =====================================
        // 1900 TO 1920
        // =====================================

        else if (y < 1920) {

            const t = y - 1900;

            const deltaT =
                -2.79
                + 1.494119 * t
                - 0.0598939 * t ** 2
                + 0.0061966 * t ** 3
                - 0.000197 * t ** 4;

            return deltaT;
        }


        // =====================================
        // 1920 TO 1941
        // =====================================

        else if (y < 1941) {

            const t = y - 1920;

            const deltaT =
                21.20
                + 0.84493 * t
                - 0.076100 * t ** 2
                + 0.0020936 * t ** 3;

            return deltaT;
        }


        // =====================================
        // 1941 TO 1961
        // =====================================

        else if (y < 1961) {

            const t = y - 1950;

            const deltaT =
                29.07
                + 0.407 * t
                - t ** 2 / 233
                + t ** 3 / 2547;

            return deltaT;
        }


        // =====================================
        // 1961 TO 1986
        // =====================================

        else if (y < 1986) {

            const t = y - 1975;

            const deltaT =
                45.45
                + 1.067 * t
                - t ** 2 / 260
                - t ** 3 / 718;

            return deltaT;
        }


        // =====================================
        // 1986 TO 2005
        // =====================================

        else if (y < 2005) {

            const t = y - 2000;

            const deltaT =
                63.86
                + 0.3345 * t
                - 0.060374 * t ** 2
                + 0.0017275 * t ** 3
                + 0.000651814 * t ** 4
                + 0.00002373599 * t ** 5;

            return deltaT;
        }


        // =====================================
        // 2005 TO 2050
        // =====================================

        else if (y < 2050) {

            const t = y - 2000;

            const deltaT =
                62.92
                + 0.32217 * t
                + 0.005589 * t ** 2;

            return deltaT;
        }


        // =====================================
        // 2050 TO 2150
        // =====================================

        else if (y < 2150) {

            const deltaT =
                -20
                + 32 * ((y - 1820) / 100) ** 2
                - 0.5628 * (2150 - y);

            return deltaT;
        }


        // =====================================
        // AFTER 2150
        // =====================================

        else {

            const u = (y - 1820) / 100;

            const deltaT =
                -20
                + 32 * u ** 2;

            return deltaT;
        }


        return deltaT;

    }

    /**
     * Normalizes an angle into the range
     * 0° ≤ angle < 360°.
     *
     * @param {number} angle
     * @returns {number}
     */
    static normalizeAngle(angle) {

        angle %= 360;

        if (angle < 0) {
            angle += 360;
        }

        return angle;

    }

    /**
    * Converts degrees to radians.
    *
    * @param {number} degrees
    * @returns {number}
    */
    
    static toRadians(degrees) {

      return degrees * Math.PI / 180;

    }

    /**
    * Converts radians to degrees.
    *
    * @param {number} radians
    * @returns {number}
    */
    
    static toDegrees(radians) {

      return radians * (180 / Math.PI);

   }

    // =====================================
    // SUN
    //
    // Results have been compared 
    // against NASA Horizons and the U.S. Naval Observatory. 
    // Remaining discrepancies are small, stable, and 
    // accepted as consistent with the analytical approximation 
    // used by Meeus.
    // =====================================

    /**
     * Represents the apparent state of
     * the Sun at the observed moment.
     *
     * @param {number} T
     * @returns {Sun}
     */

    /** Equatorial conversion, degrees throughout (Meeus chapter 13). */
    static eclipticToEquatorial(longitude, latitude, obliquity) {
        const l = this.toRadians(longitude), b = this.toRadians(latitude);
        const e = this.toRadians(obliquity);
        return {
            rightAscension: this.normalizeAngle(this.toDegrees(Math.atan2(
                Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)))),
            declination: this.toDegrees(Math.asin(Math.sin(b) * Math.cos(e)
                + Math.cos(b) * Math.sin(e) * Math.sin(l)))
        };
    }

    /**
     * UT approximates UTC; TT = UT + Delta T. Sea-level ellipsoidal observer.
     * Apparent equatorial positions and apparent sidereal time share the same
     * short nutation model as calculateSun. Altitudes are NEVER refracted.
     * Meeus chapters 12, 13, 25, 40 and 47. Distances in km, angles in degrees.
     */
    static calculateHorizontalCoordinates(date, latitude, longitude, { includeMoon = true } = {}) {
        const jd = this.getJulianDay(date);
        const T = this.getJulianCenturies(jd + this.calculateDeltaT(date) / 86400);
        const sun = this.calculateSun(T);
        const uT = this.getJulianCenturies(jd);
        const sidereal = this.normalizeAngle(280.46061837 + 360.98564736629 * (jd - this.J2000)
            + 0.000387933 * uT ** 2 - uT ** 3 / 38710000
            + sun.nutationLongitude * Math.cos(this.toRadians(sun.trueObliquity)) + longitude);
        const phi = this.toRadians(latitude);
        const u = Math.atan(0.99664719 * Math.tan(phi));
        const rhoCos = Math.cos(u), rhoSin = 0.99664719 * Math.sin(u);
        const horizontal = (body) => {
            const H = this.toRadians(this.normalizeAngle(sidereal - body.rightAscension));
            const d = this.toRadians(body.declination);
            const parallax = Math.asin(6378.14 / body.distance);
            const deltaRA = Math.atan2(-rhoCos * Math.sin(parallax) * Math.sin(H),
                Math.cos(d) - rhoCos * Math.sin(parallax) * Math.cos(H));
            const dt = Math.atan2((Math.sin(d) - rhoSin * Math.sin(parallax)) * Math.cos(deltaRA),
                Math.cos(d) - rhoCos * Math.sin(parallax) * Math.cos(H));
            const altitude = (h, dec) => this.toDegrees(Math.asin(
                Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(h)));
            const azimuth = (h, dec) => this.normalizeAngle(180 + this.toDegrees(Math.atan2(
                Math.sin(h), Math.cos(h) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi))));
            return {
                hourAngleDeg: this.normalizeAngle(this.toDegrees(H) + 180) - 180,
                geocentricAltitudeDeg: altitude(H, d), altitudeDeg: altitude(H - deltaRA, dt),
                geocentricAzimuthDeg: azimuth(H, d), azimuthDeg: azimuth(H - deltaRA, dt),
                horizontalParallaxDeg: this.toDegrees(parallax), distanceKm: body.distance
            };
        };
        if (!includeMoon) return { sun: horizontal(sun), localSiderealTimeDeg: sidereal };
        const moon = this.calculateMoon(T, sun);
        // Rotate geometric lunar longitude into the apparent equatorial frame.
        const lunarEquatorial = this.eclipticToEquatorial(
            moon.eclipticLongitude + sun.nutationLongitude,
            moon.eclipticLatitude, sun.trueObliquity);
        return { sun: horizontal(sun), moon: horizontal({ ...moon, ...lunarEquatorial }),
            arclDeg: this.toDegrees(Math.acos(Math.max(-1, Math.min(1,
                Math.cos(this.toRadians(moon.eclipticLatitude)) * Math.cos(this.toRadians(
                    moon.eclipticLongitude + sun.nutationLongitude - sun.apparentLongitude)))))),
            cycleAngleDeg: this.normalizeAngle(moon.eclipticLongitude + sun.nutationLongitude - sun.apparentLongitude),
            illumination: moon.illumination, localSiderealTimeDeg: sidereal };
    }

    /** Bracketed continuous scalar crossing; returns an integer-millisecond Date.
     * Millisecond termination makes repeated exact-boundary lookups stable.
     */
    static bisectEventTime(left, right, value) {
        let lo = Math.floor(+left), hi = Math.floor(+right);
        const positive = value(lo) >= 0;
        while (hi - lo > 1) {
            const mid = Math.floor((lo + hi) / 2);
            if ((value(mid) >= 0) === positive) lo = mid; else hi = mid;
        }
        return new Date(hi);
    }

    /**
     * Solar events on the post-upper-transit limb of the cycle nearest date.
     * Targets are arbitrary degrees: no calendar policy, refraction or limb SD.
     * Uses the same TT positions, UT rotation and sea-level topocentric solar
     * center as calculateHorizontalCoordinates. A true polar observer has no
     * unique north/south azimuth and is explicitly unsupported.
     */
    static calculateSolarEveningEvents(date, latitude, longitude, altitudeDeg, azimuthDeg) {
        const invalid = reason => ({ valid: false, reason, altitudeCrossing: null, azimuthCrossing: null });
        if (!(date instanceof Date) || !Number.isFinite(+date)) return invalid('INVALID_DATE');
        if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude)
            || Math.abs(longitude) > 180) return invalid('INVALID_COORDINATES');
        if (!Number.isFinite(altitudeDeg) || Math.abs(altitudeDeg) > 90
            || !Number.isFinite(azimuthDeg)) return invalid('INVALID_TARGET');
        if (Math.abs(latitude) === 90) return invalid('UNDEFINED_POLAR_AZIMUTH');
        // Same conservative support interval as the horizontal/Yallop engine.
        if (date.getUTCFullYear() < 1600 || date.getUTCFullYear() > 2200) return invalid('OUTSIDE_RELIABLE_RANGE');
        const day = 86400000, hour = day / 24;
        const position = ms => this.calculateHorizontalCoordinates(new Date(ms), latitude, longitude,
            { includeMoon: false }).sun;
        const meanNoon = Math.round((+date - day / 2 + longitude * day / 360) / day)
            * day + day / 2 - longitude * day / 360;
        const transit = estimate => this.bisectEventTime(estimate - 3 * hour, estimate + 3 * hour,
            ms => position(ms).hourAngleDeg);
        const solarNoon = transit(meanNoon);
        const nextSolarNoon = transit(meanNoon + day);
        // Minimize actual altitude near lower transit. This avoids a fixed-step
        // scan missing the narrow pair of crossings near a grazing minimum.
        let lo = (+solarNoon + +nextSolarNoon) / 2 - 3 * hour;
        let hi = lo + 6 * hour;
        const ratio = (Math.sqrt(5) - 1) / 2;
        let x = hi - ratio * (hi - lo), y = lo + ratio * (hi - lo);
        let fx = position(x).altitudeDeg, fy = position(y).altitudeDeg;
        while (hi - lo > 1) {
            if (fx < fy) {
                hi = y; y = x; fy = fx; x = hi - ratio * (hi - lo); fx = position(x).altitudeDeg;
            } else {
                lo = x; x = y; fx = fy; y = lo + ratio * (hi - lo); fy = position(y).altitudeDeg;
            }
        }
        const solarMidnight = new Date(Math.round((lo + hi) / 2));
        const minimumAltitudeDeg = position(+solarMidnight).altitudeDeg;
        // 1e-7 deg (~0.00036 arcsec) distinguishes a crossing from a numerical
        // tangent; tangency alone is not a descending crossing.
        const tangentToleranceDeg = 1e-7;
        const height = ms => position(ms).altitudeDeg - altitudeDeg;
        const altitudeCrossing = height(+solarNoon) > tangentToleranceDeg
            && minimumAltitudeDeg < altitudeDeg - tangentToleranceDeg
            ? this.bisectEventTime(solarNoon, solarMidnight, height) : null;
        const azimuthDifference = ms => this.normalizeAngle(position(ms).azimuthDeg - azimuthDeg + 180) - 180;
        let azimuthCrossing = null;
        let left = +solarNoon, previous = azimuthDifference(left);
        // Search only after upper transit, accepting either azimuth direction.
        // Reject the discontinuity opposite the requested bearing.
        while (left < +solarMidnight) {
            const right = Math.min(left + 15 * 60000, +solarMidnight);
            const next = azimuthDifference(right);
            if (previous === 0 || (previous * next <= 0 && Math.abs(next - previous) < 180)) {
                azimuthCrossing = previous === 0 ? new Date(left)
                    : this.bisectEventTime(left, right, azimuthDifference);
                break;
            }
            left = right; previous = next;
        }
        if (!Number.isFinite(minimumAltitudeDeg)) return invalid('NUMERICAL_FAILURE');
        return { valid: true, reason: null, solarNoon, nextSolarNoon, solarMidnight,
            minimumAltitudeDeg, tangentToleranceDeg, altitudeCrossing, azimuthCrossing };
    }

    /**
     * Descending upper-limb crossing of a level sea horizon. Standard 34 arcmin
     * horizon refraction is applied ONLY to the event, never to Yallop ARCV.
     * Five-minute brackets, bisection to <0.1 seconds; no polar fallback.
     */
    static findBodySet(start, end, latitude, longitude, body) {
        const height = (ms) => {
            const p = this.calculateHorizontalCoordinates(new Date(ms), latitude, longitude)[body];
            const sd = body === 'moon' ? 0.27245 * p.horizontalParallaxDeg : 959.63 / 3600 * 149597870.7 / p.distanceKm;
            return p.altitudeDeg + sd + 34 / 60;
        };
        const events = [];
        let left = start.getTime(), previous = height(left);
        for (let right = Math.min(left + 300000, +end); left < +end; right = Math.min(left + 300000, +end)) {
            const next = height(right);
            if (previous >= 0 && next < 0) {
                let lo = left, hi = right;
                while (hi - lo > 100) {
                    const mid = (lo + hi) / 2;
                    if (height(mid) >= 0) lo = mid; else hi = mid;
                }
                events.push(new Date((lo + hi) / 2));
            }
            left = right; previous = next;
        }
        return events;
    }

    /**
     * B. D. Yallop, NAO Technical Note 69 (1997, updated 1998), sections
     * 3, 4 and 6, equations 3.8–3.10, 4.1 and 6.1:
     * https://astronomycenter.net/pdf/yallop_1997.pdf
     * ARCV is GEOCENTRIC, unrefracted. W' is in ARCMINUTES, not degrees.
     * SD = 0.27245 pi; SD' = SD (1 + sin(h) sin(pi)).
     * q = (ARCV - (11.8371 - 6.3226 W' + .7319 W'^2 - .1018 W'^3))/10.
     * Strict lower thresholds belong to the next category (Table 5).
     */
    static calculateYallopCriterion(arcvDeg, arclDeg, moonAltitudeDeg, parallaxDeg) {
        const semidiameterArcMin = 60 * 0.27245 * parallaxDeg;
        const topocentricSemidiameterArcMin = semidiameterArcMin * (1
            + Math.sin(this.toRadians(moonAltitudeDeg)) * Math.sin(this.toRadians(parallaxDeg)));
        const crescentWidthArcMin = topocentricSemidiameterArcMin * (1 - Math.cos(this.toRadians(arclDeg)));
        const w = crescentWidthArcMin;
        const expectedArcvDeg = 11.8371 - 6.3226 * w + 0.7319 * w ** 2 - 0.1018 * w ** 3;
        const q = (arcvDeg - expectedArcvDeg) / 10;
        return { q, ...this.classifyYallop(q), expectedArcvDeg, crescentWidthArcMin,
            semidiameterArcMin, topocentricSemidiameterArcMin };
    }

    static classifyYallop(q) {
        if (!Number.isFinite(q)) return { category: null, description: null };
        const categories = [
            [0.216, 'A', 'Easily visible to the unaided eye'],
            [-0.014, 'B', 'Visible under perfect atmospheric conditions'],
            [-0.160, 'C', 'May need optical aid to find the crescent before unaided-eye sighting'],
            [-0.232, 'D', 'Can only be seen with binoculars or a telescope'],
            [-0.293, 'E', 'Below the normal limit for detection with a telescope'],
            [-Infinity, 'F', 'Not visible, below the Danjon limit']
        ];
        const [, category, description] = categories.find(([threshold]) => q > threshold);
        return { category, description };
    }

    /** date selects a LOCAL MEAN SOLAR date (east-positive longitude).
     * options reserved; no calendar policy, elevation or weather model.
     * Conservative supported ephemeris interval: years 1600–2200 inclusive.
     * Earlier dates require independent validation and historical Delta T.
     */
    static yallopVisibility(date, latitude, longitude) {
        const result = { method: 'Yallop', valid: false, reason: null, category: null,
            description: null, q: null, sunset: null, moonset: null, bestTime: null, lagMinutes: null };
        const fail = (reason) => ({ ...result, reason });
        if (!(date instanceof Date) || !Number.isFinite(+date)) return fail('INVALID_DATE');
        if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude)
            || Math.abs(longitude) > 180) return fail('INVALID_COORDINATES');
        if (date.getUTCFullYear() < 1600 || date.getUTCFullYear() > 2200) return fail('OUTSIDE_RELIABLE_RANGE');
        const day = 86400000;
        const start = Math.floor((+date + longitude * day / 360) / day) * day - longitude * day / 360;
        const sunsets = this.findBodySet(new Date(start), new Date(start + day), latitude, longitude, 'sun');
        if (!sunsets.length) return fail('NO_SUNSET');
        result.sunset = sunsets[0];
        const atSunset = this.calculateHorizontalCoordinates(result.sunset, latitude, longitude);
        const sets = this.findBodySet(new Date(+result.sunset - day / 2), new Date(+result.sunset + day), latitude, longitude, 'moon');
        if (!sets.length) return fail('NO_MOONSET');
        if (atSunset.moon.altitudeDeg + 0.27245 * atSunset.moon.horizontalParallaxDeg + 34 / 60 <= 0) {
            result.moonset = sets.filter(d => d <= result.sunset).at(-1) ?? null;
            if (result.moonset) result.lagMinutes = (result.moonset - result.sunset) / 60000;
            return fail(result.moonset ? 'MOONSET_BEFORE_SUNSET' : 'MOON_BELOW_HORIZON');
        }
        result.moonset = sets.find(d => d > result.sunset) ?? null;
        if (!result.moonset) return fail('NO_MOONSET');
        result.lagMinutes = (result.moonset - result.sunset) / 60000;
        // Root resolution sets the numerical coincidence tolerance, not a visibility rule.
        if (result.lagMinutes <= 1 / 60) return fail('LAG_TOO_SHORT');
        result.bestTime = new Date(+result.sunset + (result.moonset - result.sunset) * 4 / 9);
        const p = this.calculateHorizontalCoordinates(result.bestTime, latitude, longitude);
        if (p.cycleAngleDeg >= 90) return fail('NOT_EARLY_WAXING_CRESCENT');
        if (p.moon.altitudeDeg <= 0) return fail('MOON_BELOW_HORIZON_AT_BEST_TIME');
        const arcvDeg = p.moon.geocentricAltitudeDeg - p.sun.geocentricAltitudeDeg;
        const criterion = this.calculateYallopCriterion(arcvDeg, p.arclDeg,
            p.moon.geocentricAltitudeDeg, p.moon.horizontalParallaxDeg);
        if (!Number.isFinite(criterion.q)) return fail('NUMERICAL_FAILURE');
        return { ...result, ...criterion, valid: true, arcvDeg, arclDeg: p.arclDeg,
            dazDeg: this.normalizeAngle(p.sun.geocentricAzimuthDeg - p.moon.geocentricAzimuthDeg + 180) - 180,
            moonAltitudeDeg: p.moon.altitudeDeg, sunAltitudeDeg: p.sun.altitudeDeg,
            moonGeocentricAltitudeDeg: p.moon.geocentricAltitudeDeg,
            sunGeocentricAltitudeDeg: p.sun.geocentricAltitudeDeg,
            lunarHorizontalParallaxDeg: p.moon.horizontalParallaxDeg,
            illumination: p.illumination,
            lunarAgeDays: this.calculateCurrentLunation(this.getJulianDay(result.bestTime)).age };
    }

    /** Evaluate successive local solar evenings after a supplied conjunction.
     * Caller supplies the conjunction instant (e.g. calculateNewMoonJulianDay).
     * Returns every evaluation, including invalid evenings; never selects a category.
     */
    static findWaxingCrescentCandidates(conjunction, latitude, longitude, { evenings = 5 } = {}) {
        if (!(conjunction instanceof Date) || !Number.isFinite(+conjunction)
            || !Number.isInteger(evenings) || evenings < 1 || evenings > 15) {
            throw new RangeError('Valid conjunction Date and evenings from 1 to 15 required');
        }
        const candidates = [];
        for (let offset = 0; candidates.length < evenings; offset++) {
            const date = new Date(+conjunction + offset * 86400000);
            const result = this.yallopVisibility(date, latitude, longitude);
            if (result.sunset && result.sunset < conjunction) continue;
            candidates.push({ date, ...result });
        }
        return candidates;
    }

    static calculateSun(T) {

      const sun = new Sun();

      // =====================================
      // ORBITAL ELEMENTS
      // =====================================
      //
      // Calculates the Earth's orbital
      // elements used to determine the
      // Sun's apparent position in the sky.

      // Reference:
      // Meeus, Ch. 25, Eq. 25.2
      //
      // Mean Longitude (degrees)
      //
      // Represents the Sun's average
      // ecliptic longitude, assuming the
      // Earth's orbit is perfectly circular.

      sun.meanLongitude = this.normalizeAngle(
        280.46646 + 36000.76983 * T + 0.0003032 * T * T
      );

      // Reference:
      // Meeus, Ch. 25, Eq. 25.3
      //
      // Mean Anomaly (degrees)
      //
      // Measures the Earth's progress around
      // its orbit relative to perihelion,
      // assuming uniform orbital motion.

      sun.meanAnomaly = this.normalizeAngle(
        357.52911 + 35999.05029 * T - 0.0001537 * T * T
      );

      // Convert the Mean Anomaly to radians
      // for JavaScript trigonometric functions.

      const M = this.toRadians(
        sun.meanAnomaly
      );

      // Reference:
      // Meeus, Ch. 25, Eq. 25.4
      //
      // Equation of Center (degrees)
      //
      // Corrects the Mean Anomaly for the
      // Earth's elliptical orbit to determine
      // the Sun's true ecliptic longitude.

      sun.equationOfCenter =
        (1.914602 - 0.004817 * T - 0.000014 * T * T)
          * Math.sin(M)
        + (0.019993 - 0.000101 * T)
          * Math.sin(2 * M)
        + 0.000289
          * Math.sin(3 * M);

      // -------------------------------------
      // RESULT
      // -------------------------------------
      //
      // The Sun's orbital elements have
      // been calculated.
      //
      // These values describe the Earth's
      // orbit and provide the foundation
      // for determining the Sun's apparent
      // position.
      // -------------------------------------



      // =====================================
      // ECLIPTIC POSITION
      // =====================================
      //
      // Determines the Sun's apparent
      // position along the ecliptic after
      // accounting for Earth's true orbit.

      // Reference:
      // Meeus, Ch. 25, Eq. 25.5
      //
      // True Longitude (degrees)
      //
      // Represents the Sun's true position
      // along the ecliptic after correcting
      // for the Earth's elliptical orbit.

      sun.trueLongitude = this.normalizeAngle(
        sun.meanLongitude + sun.equationOfCenter
      );

      // Reference:
      // Meeus, Ch. 25, Eq. 25.6
      //
      // Longitude of the Ascending Node (degrees)
      //
      // Represents the longitude of the
      // Moon's ascending node, which is
      // used to correct the Sun's apparent
      // position for nutation.

      const omega = this.normalizeAngle(
        125.04 - 1934.136 * T
      );

      // Convert the longitude of the
      // ascending node to radians for
      // JavaScript trigonometric functions.

      const omegaRad = this.toRadians(omega);

      // Reference:
      // Meeus, Ch. 25, Eq. 25.8
      //
      // Nutation in Longitude (degrees)
      //
      // Computes the nutation correction (Δψ)
      // applied to the Sun's apparent longitude.

      sun.nutationLongitude = 
        -0.00478 * Math.sin(omegaRad);

      // Reference:
      // Meeus, Ch. 25, Eq. 25.8
      //
      // Apparent Longitude (degrees)
      //
      // Represents the Sun's apparent position
      // along the ecliptic after correcting
      // for nutation and aberration.

      sun.apparentLongitude = this.normalizeAngle(
        sun.trueLongitude
          - 0.00569
          + sun.nutationLongitude
      );

      // -------------------------------------
      // RESULT
      // -------------------------------------
      //
      // The Sun's apparent position along
      // the ecliptic has been determined.
      //
      // This position accounts for the
      // Earth's elliptical orbit, nutation,
      // and aberration.
      // -------------------------------------



      // =====================================
      // EQUATORIAL POSITION
      // =====================================
      //
      // Converts the Sun's ecliptic position
      // into equatorial coordinates for its
      // apparent location on the celestial sphere.

      // Reference:
      // Meeus, Ch. 22, Eq. 22.2
      //
      // Mean Obliquity (degrees)
      //
      // Computes the Earth's mean axial tilt relative to the
      // ecliptic, excluding short-period nutation effects.
      // The polynomial correction is expressed in arcseconds
      // and converted to degrees.

      sun.meanObliquity =
        (23 + 26 / 60 + 21.448 / 3600)
        - (46.8150 * T + 0.00059 * T * T
        - 0.001813 * T * T * T) / 3600;

      // Reference:
      // Meeus, Ch. 25, Eq. 25.8
      //
      // True Obliquity (degrees)
      //
      // Represents the Earth's actual axial
      // tilt after accounting for nutation.

      sun.trueObliquity =
        sun.meanObliquity + 0.00256 * Math.cos(omegaRad);

      // Convert the Sun's apparent longitude
      // and the Earth's true obliquity to
      // radians for JavaScript's
      // trigonometric functions.

      const lambdaRad = this.toRadians(
          sun.apparentLongitude
      );

      const epsilonRad = this.toRadians(
        sun.trueObliquity
      );

      // Reference:
      // Meeus, Ch. 13, Eq. 13.3
      //
      // Right Ascension (degrees)
      //
      // Represents the Sun's apparent
      // angular position eastward along the
      // celestial equator.

      sun.rightAscension = this.normalizeAngle(

        this.toDegrees(

            Math.atan2(

                Math.cos(epsilonRad) *
                Math.sin(lambdaRad),

                Math.cos(lambdaRad)

            )

        )

      );

      // Declination (degrees)
      //
      // Meeus Ch. 25
      //
      // Converts the Sun's apparent ecliptic longitude into
      // equatorial coordinates using the true obliquity of
      // the ecliptic. Declination measures the Sun's angular
      // distance north (+) or south (−) of the celestial equator.

      sun.declination = this.toDegrees(

        Math.asin(

          Math.sin(epsilonRad) *
          Math.sin(lambdaRad)

        )

      );

      // Orbital Eccentricity
      //
      // Meeus Ch. 25
      //
      // Computes the eccentricity (e) of Earth's orbit,
      // describing how much the orbit deviates from a
      // perfect circle.

      const eccentricity =
        0.016708634 - 0.000042037 * T
        - 0.0000001267 * T * T;

      sun.eccentricity = eccentricity;

      // Calculate Equation of Time
      Astronomy.calculateEquationOfTime(sun);

      // True Anomaly (degrees)
      //
      // Meeus Ch. 25
      //
      // Computes the Sun's true anomaly (ν), representing
      // its angular position along Earth's elliptical orbit
      // measured from perihelion.

      const trueAnomaly = this.normalizeAngle(

        sun.meanAnomaly +
        sun.equationOfCenter

      );

      const trueAnomalyRad =
        this.toRadians(trueAnomaly);


      // =====================================
      // DISTANCE
      // =====================================
      //

      // Radius Vector (Astronomical Units)
      //
      // Meeus Ch. 25
      //
      // Computes the Earth–Sun distance (R) in
      // astronomical units (AU).

      sun.radiusVector =
        (1.000001018 * (1 - eccentricity * eccentricity)) /
        (1 + eccentricity * Math.cos(trueAnomalyRad));

      // Result:
      //
      // Earth–Sun distance (R) in astronomical units.
      //
      // One astronomical unit (AU) is the mean distance
      // between Earth and the Sun.

      // Distance (kilometers)
      // 
      // Converts the Earth–Sun distance from astronomical
      // units (AU) to kilometers using the IAU-defined
      // length of one astronomical unit.

      const AU_IN_KILOMETERS = 149597870.7;

      sun.distance = 
        sun.radiusVector * AU_IN_KILOMETERS;

      // Result:
      //
      // Earth–Sun distance in kilometers.


      // -------------------------------------
      // RESULT
      // -------------------------------------
      //
      // The Sun's apparent position and
      // Earth–Sun distance have been
      // determined.
      //
      // The returned object contains the
      // Sun's orbital elements, apparent
      // coordinates, and distance from Earth.
      // -------------------------------------



      // =====================================
      // END OF calculateSun()
      // =====================================

      return sun;
    }


    /**
    * Calculates the Mean Solar Time.
    * 
    * 
    */
    static calculateMeanSolarTime(time, location) {

        const utcHours =
            time.date.getUTCHours();

        const utcMinutes =
            time.date.getUTCMinutes();

        const utcSeconds =
            time.date.getUTCSeconds();

        const utcTotalMinutes =
            utcHours * 60 +
            utcMinutes +
            utcSeconds / 60;

        const longitudeCorrection =
            location.longitude * 4;

        let meanSolarMinutes =
            utcTotalMinutes + longitudeCorrection;

        // Keep the result within 0–1440 minutes
        meanSolarMinutes =
            ((meanSolarMinutes % 1440) + 1440) % 1440;

        return meanSolarMinutes;

    }

   /**
   * Calculates the Equation of Time.
   *
   * Reference:
   * Meeus, Ch. 28
   *
   * Computes the difference between
   * apparent solar time and mean solar
   * time for the observed instant.
   *
   * Result is expressed in minutes.
   *
   * @param {Sun} sun
   * @returns {number}
   */
  
   static calculateEquationOfTime(sun) {

    const obliquity = 23.4397; // Earth's axial tilt

    const y = Math.tan(
        (obliquity / 2) * Math.PI / 180
    ) ** 2;

    const L0 = sun.meanLongitude * Math.PI / 180;
    const meanAnomaly = sun.meanAnomaly * Math.PI / 180;

    const equationOfTimeAngle =
        y * Math.sin(2 * L0)
        - 2 * sun.eccentricity * Math.sin(meanAnomaly)
        + 4 * sun.eccentricity * y *
          Math.sin(meanAnomaly) * Math.cos(2 * L0)
        - 0.5 * y * y *
          Math.sin(4 * L0)
        - 1.25 * sun.eccentricity *
          sun.eccentricity *
          Math.sin(2 * meanAnomaly);

    sun.equationOfTime = equationOfTimeAngle * 4 * 180 / Math.PI;

    return sun;

   }

   /**
   * Calculates the Apparent Solar Time.
   *
   */
   static calculateApparentSolarTime(meanSolarTime, sun) {

        let apparentSolarTime =
            meanSolarTime + sun.equationOfTime;

        // Keep result within 0–1440 minutes
        apparentSolarTime =
            ((apparentSolarTime % 1440) + 1440) % 1440;

        return apparentSolarTime;

    }

    static calculateSolarNoon(location, sun) {

        const longitudeCorrection =
            location.longitude * 4;

        let solarNoon =
            720
            - longitudeCorrection
            - sun.equationOfTime;

        // Keep result within 0–1440 minutes
        solarNoon =
            ((solarNoon % 1440) + 1440) % 1440;

        return solarNoon;

    }

    static calculateSunriseSunsetHourAngle(location, sun) {

        const latitudeRad =
            this.toRadians(location.latitude);

        const declinationRad =
            this.toRadians(sun.declination);

        const horizonAltitudeRad =
            this.toRadians(-0.833);

        const cosHourAngle =
            (
                Math.sin(horizonAltitudeRad)
                - Math.sin(latitudeRad)
                * Math.sin(declinationRad)
            )
            /
            (
                Math.cos(latitudeRad)
                * Math.cos(declinationRad)
            );

        // Polar day:
        // The Sun never drops below the
        // sunrise/sunset horizon.
        if (cosHourAngle < -1) {

            return {
                condition: "polarDay",
                hourAngle: null
            };
        }

        // Polar night:
        // The Sun never rises above the
        // sunrise/sunset horizon.
        if (cosHourAngle > 1) {

            return {
                condition: "polarNight",
                hourAngle: null
            };
        }

        const hourAngleRad =
            Math.acos(cosHourAngle);

        const hourAngleDegrees =
            this.toDegrees(hourAngleRad);

        return {
            condition: "normal",
            hourAngle: hourAngleDegrees
        };
    }

    static calculateSunriseSunset(time, solarNoon, hourAngle) {

        const hourAngleMinutes =
            hourAngle * 4;

        const sunriseMinutes =
            solarNoon - hourAngleMinutes;

        const sunsetMinutes =
            solarNoon + hourAngleMinutes;

        const utcMidnight = new Date(
            Date.UTC(
                time.date.getUTCFullYear(),
                time.date.getUTCMonth(),
                time.date.getUTCDate(),
                0, 0, 0, 0
            )
        );

        const sunrise = new Date(
            utcMidnight.getTime() +
            sunriseMinutes * 60 * 1000
        );

        const sunset = new Date(
            utcMidnight.getTime() +
            sunsetMinutes * 60 * 1000
        );

        return {
            sunrise,
            sunset
        };
    }

    static calculateRefinedSunriseSunset(time, location, sun) {

        // =====================================
        // INITIAL ESTIMATE
        // =====================================

        const solarNoon = this.calculateSolarNoon(location, sun);

        const hourAngleResult = this.calculateSunriseSunsetHourAngle(location, sun);

        // If there is no sunrise or sunset,
        // return the solar condition immediately.
        if (hourAngleResult.condition !== "normal") {

            return {
                condition: hourAngleResult.condition,
                sunrise: null,
                sunset: null
            };
        }

        const events = this.calculateSunriseSunset(time, solarNoon, hourAngleResult.hourAngle);

        // =====================================
        // REFINE SUNRISE
        // =====================================

        const sunriseJulianDay = this.getJulianDay(events.sunrise);

        const sunriseT = this.getJulianCenturies(sunriseJulianDay);

        const sunriseSun = this.calculateSun(sunriseT);

        const sunriseHourAngleResult = this.calculateSunriseSunsetHourAngle(location, sunriseSun);

        if (sunriseHourAngleResult.condition !== "normal") {

            return {
                condition: sunriseHourAngleResult.condition,
                sunrise: null,
                sunset: null
            };
        }

        const sunriseSolarNoon = this.calculateSolarNoon(location, sunriseSun);

        const sunriseMinutes = sunriseSolarNoon - sunriseHourAngleResult.hourAngle * 4;


        // =====================================
        // REFINE SUNSET
        // =====================================

        const sunsetJulianDay = this.getJulianDay(events.sunset);

        const sunsetT = this.getJulianCenturies(sunsetJulianDay);

        const sunsetSun = this.calculateSun(sunsetT);

        const sunsetHourAngleResult = this.calculateSunriseSunsetHourAngle(location, sunsetSun);

        if (sunsetHourAngleResult.condition !== "normal") {

            return {
                condition: sunsetHourAngleResult.condition,
                sunrise: null,
                sunset: null
            };
        }

        const sunsetSolarNoon = this.calculateSolarNoon(location, sunsetSun);

        const sunsetMinutes = sunsetSolarNoon + sunsetHourAngleResult.hourAngle * 4;


        // =====================================
        // CONVERT TO DATE OBJECTS
        // =====================================

        const utcMidnight = new Date(Date.UTC(
                time.date.getUTCFullYear(),
                time.date.getUTCMonth(),
                time.date.getUTCDate(),
                0, 0, 0, 0
        ));

        const sunrise = new Date(utcMidnight.getTime() + sunriseMinutes * 60 * 1000);

        const sunset = new Date(utcMidnight.getTime() + sunsetMinutes * 60 * 1000);


        return {
            condition: "normal",
            sunrise,
            sunset
        };
    }

    // =====================================
    // MOON
    // =====================================

    /**
     * Represents the apparent state of
     * the Moon at the observed moment.
     *
     * @param {number} T
     * @param {Sun} sun
     * @returns {Moon}
     */
    static calculateMoon(T, sun) {

        const moon = new Moon();

        // =====================================
        // FUNDAMENTAL LUNAR ARGUMENTS
        // =====================================

        // Mean Longitude of the Moon (degrees)
        //
        // Meeus, Ch. 47
        //
        // Represents the Moon's mean position
        // along the ecliptic.

        moon.meanLongitude = this.normalizeAngle(
            218.3164477
            + 481267.88123421 * T
            - 0.0015786 * T * T
            + T * T * T / 538841
            - T * T * T * T / 65194000
        );

        // Mean Elongation of the Moon (degrees)
        //
        // Meeus, Ch. 47
        //
        // Represents the Moon's angular distance
        // eastward from the Sun.

        moon.meanElongation = this.normalizeAngle(
        297.8501921
        + 445267.1114034 * T
        - 0.0018819 * T * T
        + T * T * T / 545868
        - T * T * T * T / 113065000
        );

        // Mean Anomaly of the Moon (degrees)
        //
        // Meeus, Ch. 47
        //
        // Represents the Moon's position in its
        // elliptical orbit relative to perigee.

        moon.meanAnomaly = this.normalizeAngle(
        134.9633964
        + 477198.8675055 * T
        + 0.0087414 * T * T
        + T * T * T / 69699
        - T * T * T * T / 14712000
        );

        // Argument of Latitude of the Moon (degrees)
        //
        // Meeus, Ch. 47
        //
        // Represents the Moon's angular position
        // relative to the ascending node of its orbit.

        moon.argumentOfLatitude = this.normalizeAngle(
        93.2720950
        + 483202.0175233 * T
        - 0.0036539 * T * T
        - T * T * T / 3526000
        + T * T * T * T / 863310000
        );

        // =====================================
        // PERIODIC CORRECTIONS
        // =====================================

        // Convert fundamental arguments to radians
        // for trigonometric calculations.
        
        const LPrime = this.toRadians(moon.meanLongitude);
        const D = this.toRadians(moon.meanElongation);
        const M = this.toRadians(sun.meanAnomaly);
        const MPrime = this.toRadians(moon.meanAnomaly);
        const F = this.toRadians(moon.argumentOfLatitude);

        const E = 1 - 0.002516 * T - 0.0000074 * T ** 2;

        const longitudeDistanceTerms = [
            [0, 0, 1, 0, 6288774, -20905355],
            [2, 0, -1, 0, 1274027, -3699111],
            [2, 0, 0, 0, 658314, -2955968],
            [0, 0, 2, 0, 213618, -569925],
            [0, 1, 0, 0, -185116, 48888],
            [0, 0, 0, 2, -114332, -3149],
            [2, 0, -2, 0, 58793, 246158],
            [2, -1, -1, 0, 57066, -152138],
            [2, 0, 1, 0, 53322, -170733],
            [2, -1, 0, 0, 45758, -204586],
            [0, 1, -1, 0, -40923, -129620],
            [1, 0, 0, 0, -34720, 108743],
            [0, 1, 1, 0, -30383, 104755],
            [2, 0, 0, -2, 15327, 10321],
            [0, 0, 1, 2, -12528, 0],
            [0, 0, 1, -2, 10980, 79661],
            [4, 0, -1, 0, 10675, -34782],
            [0, 0, 3, 0, 10034, -23210],
            [4, 0, -2, 0, 8548, -21636],
            [2, 1, -1, 0, -7888, 24208],
            [2, 1, 0, 0, -6766, 30824],
            [1, 0, -1, 0, -5163, -8379],
            [1, 1, 0, 0, 4987, -16675],
            [2, -1, 1, 0, 4036, -12831],
            [2, 0, 2, 0, 3994, -10445],
            [4, 0, 0, 0, 3861, -11650],
            [2, 0, -3, 0, 3665, 14403],
            [0, 1, -2, 0, -2689, -7003],
            [2, 0, -1, 2, -2602, 0],
            [2, -1, -2, 0, 2390, 10056],
            [1, 0, 1, 0, -2348, 6322],
            [2, -2, 0, 0, 2236, -9884],
            [0, 1, 2, 0, -2120, 5751],
            [0, 2, 0, 0, -2069, 0],
            [2, -2, -1, 0, 2048, -4950],
            [2, 0, 1, -2, -1773, 4130],
            [2, 0, 0, 2, -1595, 0],
            [4, -1, -1, 0, 1215, -3958],
            [0, 0, 2, 2, -1110, 0],
            [3, 0, -1, 0, -892, 3258],
            [2, 1, 1, 0, -810, 2616],
            [4, -1, -2, 0, 759, -1897],
            [0, 2, -1, 0, -713, -2117],
            [2, 2, -1, 0, -700, 2354],
            [2, 1, -2, 0, 691, 0],
            [2, -1, 0, -2, 596, 0],
            [4, 0, 1, 0, 549, -1423],
            [0, 0, 4, 0, 537, -1117],
            [4, -1, 0, 0, 520, -1571],
            [1, 0, -2, 0, -487, -1739],
            [2, 1, 0, -2, -399, 0],
            [0, 0, 2, -2, -381, -4421],
            [1, 1, 1, 0, 351, 0],
            [3, 0, -2, 0, -340, 0],
            [4, 0, -3, 0, 330, 0],
            [2, -1, 2, 0, 327, 0],
            [0, 2, 1, 0, -323, 1165],
            [1, 1, -1, 0, 299, 0],
            [2, 0, 3, 0, 294, 0],
            [2, 0, -1, -2, 0, 8752]
        ];

        const latitudeTerms = [
            [0, 0, 0, 1, 5128122],
            [0, 0, 1, 1, 280602],
            [0, 0, 1, -1, 277693],
            [2, 0, 0, -1, 173237],
            [2, 0, -1, 1, 55413],
            [2, 0, -1, -1, 46271],
            [2, 0, 0, 1, 32573],
            [0, 0, 2, 1, 17198],
            [2, 0, 1, -1, 9266],
            [0, 0, 2, -1, 8822],
            [2, -1, 0, -1, 8216],
            [2, 0, -2, -1, 4324],
            [2, 0, 1, 1, 4200],
            [2, 1, 0, -1, -3359],
            [2, -1, -1, 1, 2463],
            [2, -1, 0, 1, 2211],
            [2, -1, -1, -1, 2065],
            [0, 1, -1, -1, -1870],
            [4, 0, -1, -1, 1828],
            [0, 1, 0, 1, -1794],
            [0, 0, 0, 3, -1749],
            [0, 1, -1, 1, -1565],
            [1, 0, 0, 1, -1491],
            [0, 1, 1, 1, -1475],
            [0, 1, 1, -1, -1410],
            [0, 1, 0, -1, -1344],
            [1, 0, 0, -1, -1335],
            [0, 0, 3, 1, 1107],
            [4, 0, 0, -1, 1021],
            [4, 0, -1, 1, 833],
            [0, 0, 1, -3, 777],
            [4, 0, -2, 1, 671],
            [2, 0, 0, -3, 607],
            [2, 0, 2, -1, 596],
            [2, -1, 1, -1, 491],
            [2, 0, -2, 1, -451],
            [0, 0, 3, -1, 439],
            [2, 0, 2, 1, 422],
            [2, 0, -3, -1, 421],
            [2, 1, -1, 1, -366],
            [2, 1, 0, 1, -351],
            [4, 0, 0, 1, 331],
            [2, -1, 1, 1, 315],
            [2, -2, 0, -1, 302],
            [0, 0, 1, 3, -283],
            [2, 1, 1, -1, -229],
            [1, 1, 0, -1, 223],
            [1, 1, 0, 1, 223],
            [0, 1, -2, -1, -220],
            [2, 1, -1, -1, -220],
            [1, 0, 1, 1, -185],
            [2, -1, -2, -1, 181],
            [0, 1, 2, 1, -177],
            [4, 0, -2, -1, 176],
            [4, -1, -1, -1, 166],
            [1, 0, 1, -1, -164],
            [4, 0, 1, -1, 132],
            [1, 0, -1, -1, -119],
            [4, -1, 0, -1, 115],
            [2, -2, 0, 1, 107]
        ];

        let longitudeCorrection = 0;
        let latitudeCorrection = 0;
        let distanceCorrection = 0;

        for (const term of longitudeDistanceTerms) {

            const [d, m, mPrime, f, longitudeCoefficient, distanceCoefficient] = term;

            const argument = d * D + m * M + mPrime * MPrime + f * F;

            let eccentricityFactor = 1;

            if (Math.abs(m) === 1) {
                eccentricityFactor = E;
            } else if (Math.abs(m) === 2) {
                eccentricityFactor = E ** 2;
            }

            longitudeCorrection += longitudeCoefficient * eccentricityFactor * Math.sin(argument);

            distanceCorrection += distanceCoefficient * eccentricityFactor * Math.cos(argument);
    
        }

        const A1 = this.toRadians(this.normalizeAngle(119.75 + 131.849 * T));
        const A2 = this.toRadians(this.normalizeAngle(53.09 + 479264.290 * T));

        longitudeCorrection +=
        3958 * Math.sin(A1)
        + 1962 * Math.sin(LPrime - F)
        + 318 * Math.sin(A2);

        moon.eclipticLongitude = this.normalizeAngle(
            moon.meanLongitude + longitudeCorrection / 1_000_000
        );

        for (const term of latitudeTerms) {

            const [d, m, mPrime, f, latitudeCoefficient] = term;

            const argument = d * D + m * M + mPrime * MPrime + f * F;

            let eccentricityFactor = 1;

            if (Math.abs(m) === 1) {
                eccentricityFactor = E;
            } else if (Math.abs(m) === 2) {
                eccentricityFactor = E ** 2;
            }

            latitudeCorrection +=
                latitudeCoefficient *
                eccentricityFactor *
                Math.sin(argument);
        }

        const A3 = this.toRadians(
            this.normalizeAngle(313.45 + 481266.484 * T)
        );

        latitudeCorrection +=
            -2235 * Math.sin(LPrime)
            + 382 * Math.sin(A3)
            + 175 * Math.sin(A1 - F)
            + 175 * Math.sin(A1 + F)
            + 127 * Math.sin(LPrime - MPrime)
            - 115 * Math.sin(LPrime + MPrime);

        moon.eclipticLatitude = latitudeCorrection / 1_000_000;

        moon.distance = 385000.56 + distanceCorrection / 1000;

        // =====================================
        // EQUATORIAL COORDINATES
        // =====================================

        // Convert lunar ecliptic coordinates
        // and Earth's true obliquity to radians.

        const lunarLongitudeRad = this.toRadians(moon.eclipticLongitude);
        const lunarLatitudeRad = this.toRadians(moon.eclipticLatitude);
        const obliquityRad = this.toRadians(sun.trueObliquity);

        // Right Ascension (degrees)
        //
        // Converts the Moon's ecliptic position
        // into equatorial coordinates.

        moon.rightAscension = this.normalizeAngle(
            this.toDegrees(
                Math.atan2(
                    Math.sin(lunarLongitudeRad) * Math.cos(obliquityRad)
                    - Math.tan(lunarLatitudeRad) * Math.sin(obliquityRad),
                    Math.cos(lunarLongitudeRad)
                )
            )
        );

        // Declination (degrees)
        //
        // Measures the Moon's angular distance
        // north (+) or south (-) of the
        // celestial equator.

        moon.declination = this.toDegrees(
            Math.asin(
                Math.sin(lunarLatitudeRad) * Math.cos(obliquityRad)
                + Math.cos(lunarLatitudeRad)
                * Math.sin(obliquityRad)
                * Math.sin(lunarLongitudeRad)
            )
        );

        // =====================================
        // LUNAR PHASE
        // =====================================

        // Convert the apparent solar longitude and
        // corrected lunar ecliptic coordinates to radians.

        const sunLongitudeRad = this.toRadians(sun.apparentLongitude);
        const moonLongitudeRad = this.toRadians(moon.eclipticLongitude);
        const moonLatitudeRad = this.toRadians(moon.eclipticLatitude);

        // Sun-Moon Elongation (radians)
        //
        // Calculates the angular separation between
        // the Sun and Moon as viewed from Earth.
        //
        // 0°   = New Moon region
        // 90°  = Quarter Moon region
        // 180° = Full Moon region

        const elongation = Math.acos(
            Math.cos(moonLatitudeRad) *
            Math.cos(moonLongitudeRad - sunLongitudeRad)
        );

        // Lunar Phase Angle (radians)
        //
        // Calculates the angle at the Moon between
        // the directions toward the Sun and Earth.
        //
        // 180° = New Moon
        // 90°  = Quarter Moon
        // 0°   = Full Moon

        const phaseAngle = Math.atan2(
            sun.distance * Math.sin(elongation),
            moon.distance - sun.distance * Math.cos(elongation)
        );

        // Illuminated Fraction
        //
        // Calculates the fraction of the Moon's
        // visible disk that is illuminated.
        //
        // 0 = 0% illuminated
        // 0.5 = 50% illuminated
        // 1 = 100% illuminated

        moon.illumination = (1 + Math.cos(phaseAngle)) / 2;

        // Lunar Cycle Angle
        //
        // Measures the Moon's directed angular
        // position eastward from the Sun.
        //
        // 0°   = New Moon
        // 90°  = First Quarter
        // 180° = Full Moon
        // 270° = Third Quarter
        //
        // This value is also used by Calendar.js
        // for calendar-specific lunar rules.

        moon.cycleAngle = this.normalizeAngle(
            moon.eclipticLongitude - sun.apparentLongitude
        );


        // Lunar Movement
        //
        // 0°–180°   = waxing
        // 180°–360° = waning

        moon.movement = moon.cycleAngle < 180 ? "waxing" : "waning";

        // Lunar Phase
        //
        // Divides the lunar cycle into eight
        // 45° phase regions centered on the
        // principal and intermediate phases.

        if (moon.cycleAngle >= 337.5 || moon.cycleAngle < 22.5) {

            moon.phase = "New Moon";

        } else if (moon.cycleAngle < 67.5) {

            moon.phase = "Waxing Crescent";

        } else if (moon.cycleAngle < 112.5) {

            moon.phase = "First Quarter";

        } else if (moon.cycleAngle < 157.5) {

            moon.phase = "Waxing Gibbous";

        } else if (moon.cycleAngle < 202.5) {

            moon.phase = "Full Moon";

        } else if (moon.cycleAngle < 247.5) {

            moon.phase = "Waning Gibbous";

        } else if (moon.cycleAngle < 292.5) {

            moon.phase = "Third Quarter";

        } else {

            moon.phase = "Waning Crescent";

        }

        return moon;

    }

    static calculatePhaseArguments(phaseK) {
        const phaseT = phaseK / 1236.85;

        const meanJDE =
            2451550.09765
            + 29.530588853 * phaseK
            + 0.0001337 * phaseT ** 2
            - 0.000000150 * phaseT ** 3
            + 0.00000000073 * phaseT ** 4;

        const M = this.toRadians(this.normalizeAngle(
            2.5534
            + 29.10535670 * phaseK
            - 0.0000014 * phaseT ** 2
            - 0.00000011 * phaseT ** 3
        ));

        const MPrime = this.toRadians(this.normalizeAngle(
            201.5643
            + 385.81693528 * phaseK
            + 0.0107582 * phaseT ** 2
            + 0.00001238 * phaseT ** 3
            - 0.000000058 * phaseT ** 4
        ));

        const F = this.toRadians(this.normalizeAngle(
            160.7108
            + 390.67050284 * phaseK
            - 0.0016118 * phaseT ** 2
            - 0.00000227 * phaseT ** 3
            + 0.000000011 * phaseT ** 4
        ));

        const omega = this.toRadians(this.normalizeAngle(
            124.7746
            - 1.56375588 * phaseK
            + 0.0020672 * phaseT ** 2
            + 0.00000215 * phaseT ** 3
        ));

        const E =
            1
            - 0.002516 * phaseT
            - 0.0000074 * phaseT ** 2;

        return {
            phaseK,
            phaseT,
            meanJDE,
            M,
            MPrime,
            F,
            omega,
            E
        };
    }

    static calculateAdditionalPhaseCorrection(phaseK, phaseT) {

        // =====================================
        // ADDITIONAL PHASE CORRECTIONS
        // =====================================
        //
        // Meeus, Ch. 49
        //
        // Additional small corrections caused
        // primarily by planetary perturbations.

        const A1 = this.toRadians(
            this.normalizeAngle(
                299.77 + 0.107408 * phaseK - 0.009173 * phaseT ** 2
            )
        );

        const A2 = this.toRadians(
            this.normalizeAngle(251.88 + 0.016321 * phaseK)
        );

        const A3 = this.toRadians(
            this.normalizeAngle(251.83 + 26.651886 * phaseK)
        );

        const A4 = this.toRadians(
            this.normalizeAngle(349.42 + 36.412478 * phaseK)
        );

        const A5 = this.toRadians(
            this.normalizeAngle(84.66 + 18.206239 * phaseK)
        );

        const A6 = this.toRadians(
            this.normalizeAngle(141.74 + 53.303771 * phaseK)
        );

        const A7 = this.toRadians(
            this.normalizeAngle(207.14 + 2.453732 * phaseK)
        );

        const A8 = this.toRadians(
            this.normalizeAngle(154.84 + 7.306860 * phaseK)
        );

        const A9 = this.toRadians(
            this.normalizeAngle(34.52 + 27.261239 * phaseK)
        );

        const A10 = this.toRadians(
            this.normalizeAngle(207.19 + 0.121824 * phaseK)
        );

        const A11 = this.toRadians(
            this.normalizeAngle(291.34 + 1.844379 * phaseK)
        );

        const A12 = this.toRadians(
            this.normalizeAngle(161.72 + 24.198154 * phaseK)
        );

        const A13 = this.toRadians(
            this.normalizeAngle(239.56 + 25.513099 * phaseK)
        );

        const A14 = this.toRadians(
            this.normalizeAngle(331.55 + 3.592518 * phaseK)
        );

        return (
            0.000325 * Math.sin(A1)
            + 0.000165 * Math.sin(A2)
            + 0.000164 * Math.sin(A3)
            + 0.000126 * Math.sin(A4)
            + 0.000110 * Math.sin(A5)
            + 0.000062 * Math.sin(A6)
            + 0.000060 * Math.sin(A7)
            + 0.000056 * Math.sin(A8)
            + 0.000047 * Math.sin(A9)
            + 0.000042 * Math.sin(A10)
            + 0.000040 * Math.sin(A11)
            + 0.000037 * Math.sin(A12)
            + 0.000035 * Math.sin(A13)
            + 0.000023 * Math.sin(A14)
        );
    }

    
    // =====================================
    // NEW MOON
    // =====================================

    static calculateNewMoon(k) {

       const {
            phaseT,
            meanJDE,
            M,
            MPrime,
            F,
            omega,
            E
        } = this.calculatePhaseArguments(k);

        // =====================================
        // NEW MOON PERIODIC CORRECTIONS
        // =====================================
        //
        // Meeus, Ch. 49
        //
        // Corrects the mean New Moon time for
        // perturbations in the Earth-Moon-Sun
        // system.
        //
        // Result is expressed in days.

        const newMoonCorrection =
            -0.40720 * Math.sin(MPrime)
            + 0.17241 * E * Math.sin(M)
            + 0.01608 * Math.sin(2 * MPrime)
            + 0.01039 * Math.sin(2 * F)
            + 0.00739 * E * Math.sin(MPrime - M)
            - 0.00514 * E * Math.sin(MPrime + M)
            + 0.00208 * E ** 2 * Math.sin(2 * M)
            - 0.00111 * Math.sin(MPrime - 2 * F)
            - 0.00057 * Math.sin(MPrime + 2 * F)
            + 0.00056 * E * Math.sin(2 * MPrime + M)
            - 0.00042 * Math.sin(3 * MPrime)
            + 0.00042 * E * Math.sin(M + 2 * F)
            + 0.00038 * E * Math.sin(M - 2 * F)
            - 0.00024 * E * Math.sin(2 * MPrime - M)
            - 0.00017 * Math.sin(omega)
            - 0.00007 * Math.sin(MPrime + 2 * M)
            + 0.00004 * Math.sin(2 * (MPrime - F))
            + 0.00004 * Math.sin(3 * M)
            + 0.00003 * Math.sin(MPrime + M - 2 * F)
            + 0.00003 * Math.sin(2 * (MPrime + F))
            - 0.00003 * Math.sin(MPrime + M + 2 * F)
            + 0.00003 * Math.sin(MPrime - M + 2 * F)
            - 0.00002 * Math.sin(MPrime - M - 2 * F)
            - 0.00002 * Math.sin(3 * MPrime + M)
            + 0.00002 * Math.sin(4 * MPrime);

        const additionalCorrection = this.calculateAdditionalPhaseCorrection(k, phaseT);

        const correctedJDE = meanJDE + newMoonCorrection + additionalCorrection;

        return correctedJDE;

    }

    static calculateNewMoonJulianDay(k) {

        // =====================================
        // NEW MOON JULIAN DAY
        // =====================================
        //
        // Converts the calculated New Moon
        // Julian Ephemeris Day (TT) to an
        // approximate UT-based Julian Day.

        const newMoonJDE = this.calculateNewMoon(k);

        // Convert the JDE to an approximate Date
        // so Delta T can be evaluated near the
        // actual lunar event.

        const approximateDate = new Date(
            (newMoonJDE - 2440587.5) * 86400000
        );

        const deltaT = this.calculateDeltaT(approximateDate);
        const newMoonJulianDay = newMoonJDE - deltaT / 86400;

        return newMoonJulianDay;
    }

    static calculateFirstQuarter(k) {

        // =====================================
        // FIRST QUARTER
        // =====================================
        //
        // Meeus, Ch. 49
        //
        // First Quarter occurs one quarter
        // of a lunation after New Moon.

        const phaseK = k + 0.25;

        const {
            phaseT,
            meanJDE,
            M,
            MPrime,
            F,
            omega,
            E
        } = this.calculatePhaseArguments(phaseK);


        // =====================================
        // FIRST QUARTER CORRECTIONS
        // =====================================

        const phaseCorrection =
            -0.62801 * Math.sin(MPrime)
            + 0.17172 * E * Math.sin(M)
            - 0.01183 * E * Math.sin(MPrime + M)
            + 0.00862 * Math.sin(2 * MPrime)
            + 0.00804 * Math.sin(2 * F)
            + 0.00454 * E * Math.sin(MPrime - M)
            + 0.00204 * E ** 2 * Math.sin(2 * M)
            - 0.00180 * Math.sin(MPrime - 2 * F)
            - 0.00070 * Math.sin(MPrime + 2 * F)
            - 0.00040 * Math.sin(3 * MPrime)
            - 0.00034 * E * Math.sin(2 * MPrime - M)
            + 0.00032 * E * Math.sin(M + 2 * F)
            + 0.00032 * E * Math.sin(M - 2 * F)
            - 0.00028 * E ** 2 * Math.sin(MPrime + 2 * M)
            + 0.00027 * E * Math.sin(2 * MPrime + M)
            - 0.00017 * Math.sin(omega)
            - 0.00005 * Math.sin(MPrime - M - 2 * F)
            + 0.00004 * Math.sin(2 * MPrime + 2 * F)
            - 0.00004 * Math.sin(MPrime + M + 2 * F)
            + 0.00004 * Math.sin(MPrime - 2 * M)
            + 0.00003 * Math.sin(MPrime + M - 2 * F)
            + 0.00003 * Math.sin(3 * M)
            + 0.00002 * Math.sin(2 * MPrime - 2 * F)
            + 0.00002 * Math.sin(MPrime - M + 2 * F)
            - 0.00002 * Math.sin(3 * MPrime + M);

        // =====================================
        // QUARTER PHASE CORRECTION
        // =====================================

        const W =
            0.00306
            - 0.00038 * E * Math.cos(M)
            + 0.00026 * Math.cos(MPrime)
            - 0.00002 * Math.cos(MPrime - M)
            + 0.00002 * Math.cos(MPrime + M)
            + 0.00002 * Math.cos(2 * F);

        // =====================================
        // ADDITIONAL PHASE CORRECTIONS
        // =====================================

        const additionalCorrection = this.calculateAdditionalPhaseCorrection(phaseK, phaseT);

        const correctedJDE = meanJDE + phaseCorrection + W + additionalCorrection;

        return correctedJDE;
    }

    static calculateFirstQuarterJulianDay(k) {

        // =====================================
        // FIRST QUARTER JULIAN DAY
        // =====================================
        //
        // Converts the calculated First Quarter
        // Julian Ephemeris Day (TT) to an
        // approximate UT-based Julian Day.

        const firstQuarterJDE = this.calculateFirstQuarter(k);

        // Convert the JDE to an approximate Date
        // so Delta T can be evaluated near the
        // actual First Quarter event.

        const approximateDate = new Date(
            (firstQuarterJDE - 2440587.5) * 86400000
        );

        const deltaT = this.calculateDeltaT(approximateDate);
        const firstQuarterJulianDay = firstQuarterJDE - deltaT / 86400;

        return firstQuarterJulianDay;
    }

    static calculateFullMoon(k) {

        // =====================================
        // FULL MOON
        // =====================================
        //
        // Meeus, Ch. 49
        //
        // Full Moon occurs one half of a
        // lunation after New Moon.

        const phaseK = k + 0.5;

        const {
            phaseT,
            meanJDE,
            M,
            MPrime,
            F,
            omega,
            E
        } = this.calculatePhaseArguments(phaseK);


        // =====================================
        // FULL MOON PERIODIC CORRECTIONS
        // =====================================
        //
        // Corrects the mean Full Moon time for
        // perturbations in the Earth-Moon-Sun
        // system.
        //
        // Result is expressed in days.

        const phaseCorrection =
            -0.40614 * Math.sin(MPrime)
            + 0.17302 * E * Math.sin(M)
            + 0.01614 * Math.sin(2 * MPrime)
            + 0.01043 * Math.sin(2 * F)
            + 0.00734 * E * Math.sin(MPrime - M)
            - 0.00515 * E * Math.sin(MPrime + M)
            + 0.00209 * E ** 2 * Math.sin(2 * M)
            - 0.00111 * Math.sin(MPrime - 2 * F)
            - 0.00057 * Math.sin(MPrime + 2 * F)
            + 0.00056 * E * Math.sin(2 * MPrime + M)
            - 0.00042 * Math.sin(3 * MPrime)
            + 0.00042 * E * Math.sin(M + 2 * F)
            + 0.00038 * E * Math.sin(M - 2 * F)
            - 0.00024 * E * Math.sin(2 * MPrime - M)
            - 0.00017 * Math.sin(omega)
            - 0.00007 * Math.sin(MPrime + 2 * M)
            + 0.00004 * Math.sin(2 * (MPrime - F))
            + 0.00004 * Math.sin(3 * M)
            + 0.00003 * Math.sin(MPrime + M - 2 * F)
            + 0.00003 * Math.sin(2 * (MPrime + F))
            - 0.00003 * Math.sin(MPrime + M + 2 * F)
            + 0.00003 * Math.sin(MPrime - M + 2 * F)
            - 0.00002 * Math.sin(MPrime - M - 2 * F)
            - 0.00002 * Math.sin(3 * MPrime + M)
            + 0.00002 * Math.sin(4 * MPrime);


        // =====================================
        // ADDITIONAL PHASE CORRECTIONS
        // =====================================

        const additionalCorrection = this.calculateAdditionalPhaseCorrection(phaseK, phaseT);

        const correctedJDE = meanJDE + phaseCorrection + additionalCorrection;

        return correctedJDE;
    }

    static calculateFullMoonJulianDay(k) {

        // =====================================
        // FULL MOON JULIAN DAY
        // =====================================
        //
        // Converts the calculated Full Moon
        // Julian Ephemeris Day (TT) to an
        // approximate UT-based Julian Day.

        const fullMoonJDE = this.calculateFullMoon(k);

        const approximateDate = new Date(
            (fullMoonJDE - 2440587.5) * 86400000
        );

        const deltaT = this.calculateDeltaT(approximateDate);
        const fullMoonJulianDay = fullMoonJDE - deltaT / 86400;

        return fullMoonJulianDay;
    }

    static calculateThirdQuarter(k) {

        // =====================================
        // THIRD QUARTER
        // =====================================
        //
        // Meeus, Ch. 49
        //
        // Third Quarter occurs three quarters
        // of a lunation after New Moon.

        const phaseK = k + 0.75;
        const {
            phaseT,
            meanJDE,
            M,
            MPrime,
            F,
            omega,
            E
        } = this.calculatePhaseArguments(phaseK);


        // =====================================
        // THIRD QUARTER CORRECTIONS
        // =====================================

        const phaseCorrection =
            -0.62801 * Math.sin(MPrime)
            + 0.17172 * E * Math.sin(M)
            - 0.01183 * E * Math.sin(MPrime + M)
            + 0.00862 * Math.sin(2 * MPrime)
            + 0.00804 * Math.sin(2 * F)
            + 0.00454 * E * Math.sin(MPrime - M)
            + 0.00204 * E ** 2 * Math.sin(2 * M)
            - 0.00180 * Math.sin(MPrime - 2 * F)
            - 0.00070 * Math.sin(MPrime + 2 * F)
            - 0.00040 * Math.sin(3 * MPrime)
            - 0.00034 * E * Math.sin(2 * MPrime - M)
            + 0.00032 * E * Math.sin(M + 2 * F)
            + 0.00032 * E * Math.sin(M - 2 * F)
            - 0.00028 * E ** 2 * Math.sin(MPrime + 2 * M)
            + 0.00027 * E * Math.sin(2 * MPrime + M)
            - 0.00017 * Math.sin(omega)
            - 0.00005 * Math.sin(MPrime - M - 2 * F)
            + 0.00004 * Math.sin(2 * MPrime + 2 * F)
            - 0.00004 * Math.sin(MPrime + M + 2 * F)
            + 0.00004 * Math.sin(MPrime - 2 * M)
            + 0.00003 * Math.sin(MPrime + M - 2 * F)
            + 0.00003 * Math.sin(3 * M)
            + 0.00002 * Math.sin(2 * MPrime - 2 * F)
            + 0.00002 * Math.sin(MPrime - M + 2 * F)
            - 0.00002 * Math.sin(3 * MPrime + M);


        // =====================================
        // QUARTER PHASE CORRECTION
        // =====================================
        //
        // W is added for First Quarter and
        // subtracted for Third Quarter.

        const W =
            0.00306
            - 0.00038 * E * Math.cos(M)
            + 0.00026 * Math.cos(MPrime)
            - 0.00002 * Math.cos(MPrime - M)
            + 0.00002 * Math.cos(MPrime + M)
            + 0.00002 * Math.cos(2 * F);


        // =====================================
        // ADDITIONAL PHASE CORRECTIONS
        // =====================================

        const additionalCorrection = this.calculateAdditionalPhaseCorrection(phaseK, phaseT);

        const correctedJDE = meanJDE + phaseCorrection - W + additionalCorrection;

        return correctedJDE;
    }

    static calculateThirdQuarterJulianDay(k) {

        // =====================================
        // THIRD QUARTER JULIAN DAY
        // =====================================
        //
        // Converts the calculated Third Quarter
        // Julian Ephemeris Day (TT) to an
        // approximate UT-based Julian Day.

        const thirdQuarterJDE = this.calculateThirdQuarter(k);

        const approximateDate = new Date(
            (thirdQuarterJDE - 2440587.5) * 86400000
        );

        const deltaT = this.calculateDeltaT(approximateDate);
        const thirdQuarterJulianDay = thirdQuarterJDE - deltaT / 86400;

        return thirdQuarterJulianDay;
    }

    // =====================================
    // LUNATION INDEX
    // =====================================

    static getLunationIndex(julianDay) {

        const LUNATION_EPOCH = 2451550.09765;
        const SYNODIC_MONTH = 29.530588853;

        return (
            (julianDay - LUNATION_EPOCH) /
            SYNODIC_MONTH
        );

    }



    static calculatePreviousNewMoon(julianDay) {

        // =====================================
        // PREVIOUS NEW MOON
        // =====================================

        // Estimate the lunation number relative
        // to the reference New Moon near J2000.

        let k = Math.floor(
            this.getLunationIndex(julianDay)
        );

        let newMoonJulianDay =
            this.calculateNewMoonJulianDay(k);

        let nextNewMoonJulianDay =
            this.calculateNewMoonJulianDay(k + 1);


        // =====================================
        // VERIFY LOWER BOUNDARY
        // =====================================
        //
        // If the estimated New Moon occurs after
        // the requested date, move backward until
        // the New Moon is on or before the date.

        while (newMoonJulianDay > julianDay) {

            k--;

            nextNewMoonJulianDay =
                newMoonJulianDay;

            newMoonJulianDay =
                this.calculateNewMoonJulianDay(k);

        }


        // =====================================
        // VERIFY UPPER BOUNDARY
        // =====================================
        //
        // If the next New Moon has already
        // occurred, move forward until the date
        // lies inside the correct lunation.

        while (nextNewMoonJulianDay <= julianDay) {

            k++;

            newMoonJulianDay =
                nextNewMoonJulianDay;

            nextNewMoonJulianDay =
                this.calculateNewMoonJulianDay(k + 1);

        }


        return {
            k,
            julianDay: newMoonJulianDay
        };

    }

    static calculateCurrentLunationBoundaries(julianDay) {

        // =====================================
        // CURRENT LUNATION BOUNDARIES
        // =====================================
        //
        // The current lunation begins at the
        // most recent New Moon and ends at the
        // following New Moon.

        const previousNewMoon = this.calculatePreviousNewMoon(julianDay);

        const nextNewMoonJulianDay =
            this.calculateNewMoonJulianDay(previousNewMoon.k + 1);

        return {
            k: previousNewMoon.k,
            start: previousNewMoon.julianDay,
            end: nextNewMoonJulianDay
        };
    }


    // =====================================
    // LUNATIONS
    // =====================================

    static createLunarEvent(type, k, julianDay) {

        return {
            type: type,
            k: k,
            julianDay: julianDay,
            date: this.julianDayToDate(julianDay)
        };

    }

    static calculateLunation(k) {

        const lunation = new Lunation();

        lunation.k = k;

        lunation.startJulianDay =
            this.calculateNewMoonJulianDay(k);

        lunation.firstQuarterJulianDay =
            this.calculateFirstQuarterJulianDay(k);

        lunation.fullMoonJulianDay =
            this.calculateFullMoonJulianDay(k);

        lunation.thirdQuarterJulianDay =
            this.calculateThirdQuarterJulianDay(k);

        lunation.endJulianDay =
            this.calculateNewMoonJulianDay(k + 1);


        lunation.startDate =
            this.julianDayToDate(
                lunation.startJulianDay
            );

        lunation.firstQuarterDate =
            this.julianDayToDate(
                lunation.firstQuarterJulianDay
            );

        lunation.fullMoonDate =
            this.julianDayToDate(
                lunation.fullMoonJulianDay
            );

        lunation.thirdQuarterDate =
            this.julianDayToDate(
                lunation.thirdQuarterJulianDay
            );

        lunation.endDate =
            this.julianDayToDate(
                lunation.endJulianDay
            );


        lunation.length =
            lunation.endJulianDay
            - lunation.startJulianDay;

        lunation.lunarEvents = [

            this.createLunarEvent(
                LUNAR_EVENT_TYPES.NEW_MOON,
                k,
                lunation.startJulianDay
            ),

            this.createLunarEvent(
                LUNAR_EVENT_TYPES.FIRST_QUARTER,
                k,
                lunation.firstQuarterJulianDay
            ),

            this.createLunarEvent(
                LUNAR_EVENT_TYPES.FULL_MOON,
                k,
                lunation.fullMoonJulianDay
            ),

            this.createLunarEvent(
                LUNAR_EVENT_TYPES.THIRD_QUARTER,
                k,
                lunation.thirdQuarterJulianDay
            )

        ];

        return lunation;
    }

    static getLunarEventsBetween(startDate, endDate) {

        const startJulianDay = this.getJulianDay(startDate);

        const endJulianDay = this.getJulianDay(endDate);

        const startBoundaries = this.calculateCurrentLunationBoundaries(startJulianDay);

        const startK = startBoundaries.k;

        const lunarEvents = [];

        let k = startK;

        while (true) {

            const lunation = this.calculateLunation(k);

            lunarEvents.push(
                ...lunation.lunarEvents
            );

            if (
                lunation.endJulianDay >= endJulianDay
            ) {

                break;

            }

            k++;

        }

        const filteredLunarEvents = lunarEvents.filter((event) => {

            return (
                event.julianDay >= startJulianDay &&
                event.julianDay < endJulianDay
            );

        });

        filteredLunarEvents.sort(
            (a, b) =>
                a.julianDay - b.julianDay
        );

        return filteredLunarEvents;

    }



    static calculateCurrentLunation(julianDay) {

        const boundaries = this.calculateCurrentLunationBoundaries(julianDay);

        const currentLunation = this.calculateLunation(boundaries.k);

        currentLunation.age = julianDay - currentLunation.startJulianDay;

        return currentLunation;

    }


    static calculateMarchEquinoxJDE0(year) {

        // =====================================
        // MARCH EQUINOX — INITIAL ESTIMATE
        // =====================================
        //
        // Meeus, Astronomical Algorithms,
        // Chapter 27.
        //
        // Uses the appropriate polynomial
        // according to the requested year.
        //
        // Earlier range:
        // -1000 through 1000
        //
        // Later range:
        // 1000 through 3000
        //
        // Returns the initial Julian Ephemeris
        // Day estimate in Terrestrial Time.

        let Y;
        let JDE0;

        // =====================================
        // YEARS -1000 TO 999
        // =====================================

        if (year < 1000) {

            Y =
                year / 1000;

            JDE0 =
                1721139.29189
                + 365242.13740 * Y
                + 0.06134 * Y ** 2
                + 0.00111 * Y ** 3
                - 0.00071 * Y ** 4;

        }

        // =====================================
        // YEARS 1000 TO 3000
        // =====================================

        else {

            Y =
                (year - 2000) / 1000;

            JDE0 =
                2451623.80984
                + 365242.37404 * Y
                + 0.05169 * Y ** 2
                - 0.00411 * Y ** 3
                - 0.00057 * Y ** 4;

        }

        return JDE0;
    }

    static calculateJuneSolsticeJDE0(year) {

        // =====================================
        // JUNE SOLSTICE — INITIAL ESTIMATE
        // =====================================
        //
        // Meeus, Astronomical Algorithms,
        // Chapter 27.
        //
        // Earlier range:
        // -1000 through 1000
        //
        // Later range:
        // 1000 through 3000
        //
        // Returns the initial Julian Ephemeris
        // Day estimate in Terrestrial Time.

        let Y;
        let JDE0;

        // =====================================
        // YEARS -1000 TO 999
        // =====================================

        if (year < 1000) {

            Y =
                year / 1000;

            JDE0 =
                1721233.25401
                + 365241.72562 * Y
                - 0.05323 * Y ** 2
                + 0.00907 * Y ** 3
                + 0.00025 * Y ** 4;

        }

        // =====================================
        // YEARS 1000 TO 3000
        // =====================================

        else {

            Y =
                (year - 2000) / 1000;

            JDE0 =
                2451716.56767
                + 365241.62603 * Y
                + 0.00325 * Y ** 2
                + 0.00888 * Y ** 3
                - 0.00030 * Y ** 4;

        }

        return JDE0;
    }


    static calculateSeptemberEquinoxJDE0(year) {

        // =====================================
        // SEPTEMBER EQUINOX — INITIAL ESTIMATE
        // =====================================
        //
        // Meeus, Astronomical Algorithms,
        // Chapter 27.
        //
        // Earlier range:
        // -1000 through 1000
        //
        // Later range:
        // 1000 through 3000
        //
        // Returns the initial Julian Ephemeris
        // Day estimate in Terrestrial Time.

        let Y;
        let JDE0;

        // =====================================
        // YEARS -1000 TO 999
        // =====================================

        if (year < 1000) {

            Y =
                year / 1000;

            JDE0 =
                1721325.70455
                + 365242.49558 * Y
                - 0.11677 * Y ** 2
                - 0.00297 * Y ** 3
                + 0.00074 * Y ** 4;

        }

        // =====================================
        // YEARS 1000 TO 3000
        // =====================================

        else {

            Y =
                (year - 2000) / 1000;

            JDE0 =
                2451810.21715
                + 365242.01767 * Y
                - 0.11575 * Y ** 2
                + 0.00337 * Y ** 3
                + 0.00078 * Y ** 4;

        }

        return JDE0;
    }


    static calculateDecemberSolsticeJDE0(year) {

        // =====================================
        // DECEMBER SOLSTICE — INITIAL ESTIMATE
        // =====================================
        //
        // Meeus, Astronomical Algorithms,
        // Chapter 27.
        //
        // Earlier range:
        // -1000 through 1000
        //
        // Later range:
        // 1000 through 3000
        //
        // Returns the initial Julian Ephemeris
        // Day estimate in Terrestrial Time.

        let Y;
        let JDE0;

        // =====================================
        // YEARS -1000 TO 999
        // =====================================

        if (year < 1000) {

            Y =
                year / 1000;

            JDE0 =
                1721414.39987
                + 365242.88257 * Y
                - 0.00769 * Y ** 2
                - 0.00933 * Y ** 3
                - 0.00006 * Y ** 4;

        }

        // =====================================
        // YEARS 1000 TO 3000
        // =====================================

        else {

            Y =
                (year - 2000) / 1000;

            JDE0 =
                2451900.05952
                + 365242.74049 * Y
                - 0.06223 * Y ** 2
                - 0.00823 * Y ** 3
                + 0.00032 * Y ** 4;

        }

        return JDE0;
    }

    static correctSeasonalEventJDE(jde0) {

        const T = (jde0 - 2451545.0) / 36525;

        const W = 35999.373 * T - 2.47;

        const deltaLambda =
            1
            + 0.0334 * Math.cos(
                this.toRadians(W)
            )
            + 0.0007 * Math.cos(
                this.toRadians(2 * W)
            );

        let S = 0;

        for (
            const [A, B, C]
            of SEASONAL_EVENT_PERIODIC_TERMS
        ) {

            S +=
                A * Math.cos(
                    this.toRadians(
                        B + C * T
                    )
                );

        }

        const JDE =
            jde0
            + (0.00001 * S)
            / deltaLambda;

        return JDE;
    }

    static convertSeasonalJDEToJulianDay(jde) {

        // =====================================
        // SEASONAL EVENT JDE → JULIAN DAY
        // =====================================
        //
        // The corrected seasonal event JDE is
        // expressed in Terrestrial Time (TT).
        //
        // Convert the JDE to an approximate Date
        // so Delta T can be evaluated near the
        // actual seasonal event.

        const approximateDate = this.julianDayToDate(jde);

        const deltaT = this.calculateDeltaT(approximateDate);

        const julianDay = jde - deltaT / 86400;

        return julianDay;
    }

    static calculateSeasonalEvent(year, type) {

        let jde0;

        switch (type) {

            case SEASONAL_EVENT_TYPES.MARCH_EQUINOX:

                jde0 = this.calculateMarchEquinoxJDE0(year);

                break;

            case SEASONAL_EVENT_TYPES.JUNE_SOLSTICE:

                jde0 = this.calculateJuneSolsticeJDE0(year);

                break;

            case SEASONAL_EVENT_TYPES.SEPTEMBER_EQUINOX:

                jde0 = this.calculateSeptemberEquinoxJDE0(year);

                break;

            case SEASONAL_EVENT_TYPES.DECEMBER_SOLSTICE:

                jde0 = this.calculateDecemberSolsticeJDE0(year);

                break;

            default:

                throw new Error(
                    `Unknown seasonal event type: ${type}`
                );

        }

        const jde = this.correctSeasonalEventJDE(jde0);

        const julianDay = this.convertSeasonalJDEToJulianDay(jde);

        return {
            type: type,
            year: year,
            julianDay: julianDay,
            date: this.julianDayToDate(
                julianDay
            )
        };
    }

    static getSeasonalEvents(year) {

        return [

            this.calculateSeasonalEvent(
                year,
                SEASONAL_EVENT_TYPES.MARCH_EQUINOX
            ),

            this.calculateSeasonalEvent(
                year,
                SEASONAL_EVENT_TYPES.JUNE_SOLSTICE
            ),

            this.calculateSeasonalEvent(
                year,
                SEASONAL_EVENT_TYPES.SEPTEMBER_EQUINOX
            ),

            this.calculateSeasonalEvent(
                year,
                SEASONAL_EVENT_TYPES.DECEMBER_SOLSTICE
            )

        ];
    }

    static getSeasonalEventsBetween(startDate, endDate) {

        const startJulianDay = this.getJulianDay(startDate);

        const endJulianDay = this.getJulianDay(endDate);

        const startYear = startDate.getUTCFullYear();

        const endYear = endDate.getUTCFullYear();

        const seasonalEvents = [];

        for (
            let year = startYear;
            year <= endYear;
            year++
        ) {

            seasonalEvents.push(
                ...this.getSeasonalEvents(
                    year
                )
            );

        }

        const filteredSeasonalEvents =
            seasonalEvents.filter(
                (event) => {

                    return (
                        event.julianDay >=
                            startJulianDay &&
                        event.julianDay <
                            endJulianDay
                    );

                }
            );

        filteredSeasonalEvents.sort(
            (a, b) =>
                a.julianDay -
                b.julianDay
        );

        return filteredSeasonalEvents;
    }

    // =====================================
    // SOLAR EVENTS
    // =====================================

    static calculateSolarEvents(time, location, sun) {

        // =====================================
        // SOLAR NOON
        // =====================================

        const solarNoonMinutes = this.calculateSolarNoon(location, sun);

        const utcMidnight = new Date(Date.UTC(
            time.date.getUTCFullYear(),
            time.date.getUTCMonth(),
            time.date.getUTCDate(),
            0, 0, 0, 0
        ));

        const solarNoonDate = new Date(utcMidnight.getTime() + solarNoonMinutes * 60 * 1000);


        // =====================================
        // SUNRISE / SUNSET
        // =====================================

        const sunriseSunset = this.calculateRefinedSunriseSunset(time, location, sun);


        // =====================================
        // SOLAR NOON EVENT
        // =====================================

        const solarNoon = new SolarEvent();

        solarNoon.name = "Solar Noon";
        solarNoon.date = solarNoonDate;
        solarNoon.julianDay = this.getJulianDay(solarNoon.date);


        // =====================================
        // POLAR DAY / POLAR NIGHT
        // =====================================

        if (sunriseSunset.condition !== "normal") {

            solarNoon.condition = sunriseSunset.condition;

            return [
                solarNoon
            ];
        }


        // =====================================
        // SUNRISE EVENT
        // =====================================

        const sunrise = new SolarEvent();

        sunrise.name = "Sunrise";
        sunrise.date = sunriseSunset.sunrise;
        sunrise.julianDay = this.getJulianDay(sunrise.date);


        // =====================================
        // SUNSET EVENT
        // =====================================

        const sunset = new SolarEvent();

        sunset.name = "Sunset";
        sunset.date = sunriseSunset.sunset;
        sunset.julianDay = this.getJulianDay(sunset.date);


        // =====================================
        // RESULT
        // =====================================

        return [
            sunrise,
            solarNoon,
            sunset
        ];

    }

    /** Return the first sunrise and sunset within [start, end), or null for either absent event. */
    static getSunriseAndSunsetBetween(start, end, location) {
        // Solar events can spill into an adjacent UTC date. Probe at a fixed
        // UTC time so a refresh within the same civil day uses the same candidates.
        const probe = new Date(start);
        probe.setUTCHours(12, 0, 0, 0);
        probe.setUTCDate(probe.getUTCDate() - 1);

        const lastProbe = new Date(+end - 1);
        lastProbe.setUTCHours(12, 0, 0, 0);
        lastProbe.setUTCDate(lastProbe.getUTCDate() + 1);

        let sunrise = null;
        let sunset = null;
        for (; probe <= lastProbe; probe.setUTCDate(probe.getUTCDate() + 1)) {
            const century = this.getJulianCenturies(this.getJulianDay(probe));
            const events = this.calculateSolarEvents({ date: probe }, location, this.calculateSun(century));

            for (const event of events) {
                if (event.date < start || event.date >= end) continue;
                if (event.name === 'Sunrise') sunrise ??= event;
                if (event.name === 'Sunset') sunset ??= event;
            }

            if (sunrise && sunset) break;
        }

        return { sunrise, sunset };
    }

    static getPreviousSunset(date, location) {

        // =====================================
        // PREVIOUS SUNSET
        // =====================================
        //
        // Finds the most recent sunset that
        // occurred at or before the requested
        // moment.
        //
        // Multiple UTC dates are checked because
        // a location's local sunset may occur on
        // a different UTC calendar date.
        //

        const candidateSunsets = [];

        const millisecondsPerDay =
            24 * 60 * 60 * 1000;

        // Check surrounding UTC dates because a calculated sunset
        // can fall on a different UTC date than its solar calculation.

        for (
            let dayOffset = -2;
            dayOffset <= 2;
            dayOffset++
        ) {

            // Fixed UTC noon makes each date's sunset independent of
            // the requested time, including exact boundary lookups.
            const candidateDate =
                new Date(
                    Date.UTC(
                        date.getUTCFullYear(),
                        date.getUTCMonth(),
                        date.getUTCDate(),
                        12
                    ) + dayOffset * millisecondsPerDay
                );

            const julianDay =
                this.getJulianDay(
                    candidateDate
                );

            const julianCentury =
                this.getJulianCenturies(
                    julianDay
                );

            const sun =
                this.calculateSun(
                    julianCentury
                );

            const time = new Time();

            time.date = candidateDate;
            time.utc = candidateDate.toUTCString();
            time.julianDay = julianDay;
            time.julianCentury = julianCentury;

            const solarEvents =
                this.calculateSolarEvents(
                    time,
                    location,
                    sun
                );

            const sunset =
                solarEvents.find(
                    (event) =>
                        event.name === "Sunset"
                );

            if (
                sunset &&
                sunset.date.getTime() <=
                    date.getTime()
            ) {

                candidateSunsets.push(
                    sunset
                );

            }

        }

        if (candidateSunsets.length === 0) {

            return null;

        }

        candidateSunsets.sort(
            (a, b) =>
                b.date.getTime() -
                a.date.getTime()
        );

        return candidateSunsets[0];

    }

    static getNextSunset(date, location) {

        const candidateSunsets = [];

        const millisecondsPerDay = 24 * 60 * 60 * 1000;

        for (
            let dayOffset = -2;
            dayOffset <= 2;
            dayOffset++
        ) {

            // Fixed UTC noon makes each date's sunset independent of
            // the requested time, including exact boundary lookups.
            const candidateDate =
                new Date(
                    Date.UTC(
                        date.getUTCFullYear(),
                        date.getUTCMonth(),
                        date.getUTCDate(),
                        12
                    ) + dayOffset * millisecondsPerDay
                );

            const julianDay = this.getJulianDay(candidateDate);

            const julianCentury = this.getJulianCenturies(julianDay);

            const sun = this.calculateSun(julianCentury);

            const time = new Time();

            time.date = candidateDate;
            time.utc = candidateDate.toUTCString();
            time.julianDay = julianDay;
            time.julianCentury = julianCentury;

            const solarEvents = this.calculateSolarEvents(time, location, sun);

            const sunset =
                solarEvents.find(
                    (event) =>
                        event.name === "Sunset"
                );

            if (
                sunset &&
                sunset.date.getTime() >=
                    date.getTime()
            ) {

                candidateSunsets.push(
                    sunset
                );

            }

        }

        if (candidateSunsets.length === 0) {

            return null;

        }

        candidateSunsets.sort(
            (a, b) =>
                a.date.getTime() -
                b.date.getTime()
        );

        return candidateSunsets[0];

    }

}

/**
 * ========================================
 * SKY
 * ========================================
 *
 * Represents the complete state of the
 * heavens at one instant in time.
 */
class Sky {

    constructor({

        time,

        location,

        sun,

        moon,

        currentLunation,

        solarEvents,

        lunarEvents

    }) {

        this.time = time;

        this.location = location;

        this.sun = sun;

        this.moon = moon;

        this.currentLunation = currentLunation;

        this.solarEvents = solarEvents;

        this.lunarEvents = lunarEvents;

    }

}

/**
 * ========================================
 * TIME
 * ========================================
 */
class Time {

    constructor() {

        this.date = null;

        this.utc = null;

        this.julianDay = null;

        this.julianCentury = null;

        // Solar Time
        this.meanSolarTime = null;

        this.apparentSolarTime = null;

    }

}

/**
 * ========================================
 * SUN
 * ========================================
 */
class Sun {

    constructor() {

        // Orbital Elements

        this.meanLongitude = null;
        this.meanAnomaly = null;
        this.equationOfCenter = null;

        // Solar Position

        this.trueLongitude = null;
        this.apparentLongitude = null;
        this.nutationLongitude = null;

        // Equatorial Coordinates

        this.meanObliquity = null;
        this.trueObliquity = null;

        this.rightAscension = null;
        this.declination = null;

        // Distance

        this.radiusVector = null;
        this.distance = null;

        // Time
        this.eccentricity = 0;
        this.equationOfTime = 0;

    }

}

/**
 * ========================================
 * MOON
 * ========================================
 */
class Moon {

    constructor() {

        // Fundamental Lunar Arguments

        this.meanLongitude = null;
        this.meanElongation = null;
        this.meanAnomaly = null;
        this.argumentOfLatitude = null;

        // Ecliptic Coordinates

        this.eclipticLongitude = null;
        this.eclipticLatitude = null;

        // Equatorial Coordinates

        this.rightAscension = null;
        this.declination = null;

        // Distance

        this.distance = null;

        // Phase

        this.phase = null;
        this.age = null;
        this.illumination = null;
        this.movement = null;
        this.cycleAngle = null;


    }

}

/**
 * ========================================
 * LUNATION
 * ========================================
 */
class Lunation {

    constructor() {

        this.startJulianDay = null;
        this.firstQuarterJulianDay = null;
        this.fullMoonJulianDay = null;
        this.thirdQuarterJulianDay = null;
        this.endJulianDay = null;

        this.k = null;

        this.startDate = null;
        this.firstQuarterDate = null;
        this.fullMoonDate = null;
        this.thirdQuarterDate = null;
        this.endDate = null;

        this.length = null;
        this.age = null;

    }

}

/**
 * ========================================
 * SOLAR EVENT
 * ========================================
 */
class SolarEvent {

    constructor() {

        this.name = null;

        this.date = null;

        this.julianDay = null;

        this.condition = "normal";

    }

}


export {
    Astronomy,
    Location,
    LUNAR_EVENT_TYPES,
    SEASONAL_EVENT_TYPES
};
