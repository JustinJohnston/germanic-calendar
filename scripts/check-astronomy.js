import { Astronomy, Location } from "../src/astronomy/Astronomy.js";

// Manual diagnostic output; run with: node scripts/check-astronomy.js

function runAstronomyTest() {

    const testDate = new Date();
    const testLocation = new Location();

    testLocation.latitude = 34.2257;
    testLocation.longitude = -117.1890;

    const sky = Astronomy.observe(testDate, testLocation);


    console.log("");



    console.log("======================================");
    console.log("      ASTRONOMY ENGINE TEST");
    console.log("======================================");

    console.log("");


    // =====================================
    // TIME & LOCATION
    // =====================================

    console.log("===== TIME & LOCATION =====");

    console.log("Date                :", sky.time.date);
    console.log("UTC                 :", sky.time.utc);
    console.log("Julian Day          :", sky.time.julianDay);
    console.log("Julian Century      :", sky.time.julianCentury);
    console.log("Latitude            :", sky.location.latitude);
    console.log("Longitude           :", sky.location.longitude);
    console.log("Mean Solar Time     :", sky.time.meanSolarTime);
    console.log("Apparent Solar Time :", sky.time.apparentSolarTime);

    console.log("");


    // =====================================
    // SUN
    // =====================================

    console.log("===== SUN =====");

    console.log("Mean Longitude      :", sky.sun.meanLongitude);
    console.log("Mean Anomaly        :", sky.sun.meanAnomaly);
    console.log("Equation of Center  :", sky.sun.equationOfCenter);
    console.log("True Longitude      :", sky.sun.trueLongitude);
    console.log("Apparent Longitude  :", sky.sun.apparentLongitude);
    console.log("Mean Obliquity      :", sky.sun.meanObliquity);
    console.log("True Obliquity      :", sky.sun.trueObliquity);
    console.log("Right Ascension     :", sky.sun.rightAscension);
    console.log("Declination         :", sky.sun.declination);
    console.log("Distance            :", sky.sun.distance);
    console.log("Eccentricity        :", sky.sun.eccentricity);
    console.log("Equation of Time    :", sky.sun.equationOfTime);

    console.log("");


    // =====================================
    // MOON
    // =====================================

    console.log("===== MOON =====");

    console.log("Mean Longitude      :", sky.moon.meanLongitude);
    console.log("Mean Elongation     :", sky.moon.meanElongation);
    console.log("Mean Anomaly        :", sky.moon.meanAnomaly);
    console.log("Argument of Latitude:", sky.moon.argumentOfLatitude);
    console.log("Right Ascension     :", sky.moon.rightAscension);
    console.log("Declination         :", sky.moon.declination);
    console.log("Ecliptic Longitude  :", sky.moon.eclipticLongitude);
    console.log("Ecliptic Latitude   :", sky.moon.eclipticLatitude);
    console.log("Distance            :", sky.moon.distance);
    console.log("Phase               :", sky.moon.phase);
    console.log("Age                 :", sky.moon.age);
    console.log("Illumination        :", sky.moon.illumination);
    console.log("Movement            :", sky.moon.movement);
    console.log("Cycle Angle         :", sky.moon.cycleAngle);

    console.log("");


    // =====================================
    // CURRENT LUNATION
    // =====================================

    console.log("===== CURRENT LUNATION =====");

    console.log("Lunation k          :", sky.currentLunation.k);
    console.log("Start               :", sky.currentLunation.startJulianDay);
    console.log("First Quarter       :", sky.currentLunation.firstQuarterJulianDay);
    console.log("Full Moon           :", sky.currentLunation.fullMoonJulianDay);
    console.log("Third Quarter       :", sky.currentLunation.thirdQuarterJulianDay);
    console.log("End                 :", sky.currentLunation.endJulianDay);
    console.log("Start Date          :", sky.currentLunation.startDate.toUTCString());
    console.log("First Quarter Date  :", sky.currentLunation.firstQuarterDate.toUTCString());
    console.log("Full Moon Date      :", sky.currentLunation.fullMoonDate.toUTCString());
    console.log("Third Quarter Date  :", sky.currentLunation.thirdQuarterDate.toUTCString());
    console.log("End Date            :", sky.currentLunation.endDate.toUTCString());
    console.log("Length              :", sky.currentLunation.length);
    console.log("Age                 :", sky.currentLunation.age);

    console.log("");


    // =====================================
    // EVENTS
    // =====================================

    console.log("===== EVENTS =====");

    console.log("Solar Events        :", sky.solarEvents.length);

    for (const event of sky.solarEvents) {

        console.log(
            event.name,
            ":",
            event.date?.toUTCString(),
            "| Condition:",
            event.condition
        );

    }
    console.log("Sunrise             :", sky.solarEvents[0]?.date?.toUTCString());
    console.log("Solar Noon          :", sky.solarEvents[1]?.date?.toUTCString());
    console.log("Sunset              :", sky.solarEvents[2]?.date?.toUTCString());
    console.log("Lunar Events        :", sky.lunarEvents.length);

    console.log("");

    // =====================================
    // SEASONAL EVENTS
    // =====================================

    const seasonalEvents = Astronomy.getSeasonalEvents(testDate.getUTCFullYear());

    console.log("===== SEASONAL EVENTS =====");

    for (const event of seasonalEvents) {

        console.log(
            event.type,
            "| JD:",
            event.julianDay,
            "| Date:",
            event.date.toUTCString()
        );

    }

    console.log("");

    console.log("======================================");
    console.log("         END OF OBSERVATION");
    console.log("======================================");


   console.log("");



}

runAstronomyTest();
