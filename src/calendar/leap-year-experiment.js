import { Calendar } from "./Calendar.js";
import { Astronomy } from "../astronomy/Astronomy.js";
import assert from "node:assert/strict";

const location = {
    latitude: 34.2257,
    longitude: -117.1890,
    timeZone: "America/Los_Angeles",
};

function checkLeapYear(germanicYear, yuleK) {

    const solsticeYear = germanicYear - 1;


    const winterSolstice = Calendar.getWinterSolstice(solsticeYear);

    const searchEnd = new Date(Date.UTC(germanicYear, 2, 1));

    const lunarEvents = Astronomy.getLunarEventsBetween(
        winterSolstice.date,
        searchEnd
    );

    const yuleNewMoon = lunarEvents.find(
        (event) =>
            event.type === "newMoon" &&
            event.k === yuleK
    );

    if (!yuleNewMoon) {
        throw new Error(
            `Lunation ${yuleK} was not found in the search window for ${germanicYear}.`
        );
    }



    const firstBoundary = Calendar.getNextGermanicNightStart(
        winterSolstice.date,
        location
    );

    let boundary = firstBoundary;

    for (let night = 2; night <= 11; night++) {
        boundary = Calendar.getNextGermanicNightStart(
            boundary.date,
            location
        );
    }

    const yuleMoonStart = Calendar.getGermanicMonthStart(
        yuleNewMoon,
        location
    );

    const proposedLeapYear =
        yuleMoonStart.date.getTime() > winterSolstice.date.getTime() &&
        yuleMoonStart.date.getTime() <= boundary.date.getTime();

    return {
            germanicYear,
            winterSolstice: winterSolstice.date.toISOString(),
            yuleK,
            nextYuleK: yuleK + (proposedLeapYear ? 13 : 12),
            yuleMoonStart: yuleMoonStart.date.toISOString(),
            yuleNewMoon: yuleNewMoon.date.toISOString(),
            eleventhBoundary: boundary.date.toISOString(),
            proposedLeapYear,
        };
}

const results = [];

let yuleK = Calendar.getYulemoonLunation(2024).k;

for (let year = 2024; year <= 2044; year++) {
    const result = checkLeapYear(year, yuleK);

    results.push(result);
    yuleK = result.nextYuleK;
}

const comparison = results.map((result) => {
    const date = new Date(Date.UTC(result.germanicYear, 6, 1));

    const boundaries = Calendar.getGermanicYearBoundaries(
        date,
        location
    );

    const currentLeapYear = Calendar.isLeapYear(
        date,
        location,
        boundaries
    );

    return {
        year: result.germanicYear,
        currentLeapYear,
        proposedLeapYear: result.proposedLeapYear,
        currentYuleK: boundaries.start.k,
        proposedYuleK: result.yuleK,
        currentNextYuleK: boundaries.end.k,
        proposedNextYuleK: result.nextYuleK,
    };
});

const differences = comparison.filter(
(row) =>
    row.currentLeapYear !== row.proposedLeapYear ||
    row.currentYuleK !== row.proposedYuleK ||
    row.currentNextYuleK !== row.proposedNextYuleK
);

console.log("Years with differences:", differences.length);

if (differences.length > 0) {
    console.table(differences);
}


console.table(comparison);

const year2033 = results.find(
    (result) => result.germanicYear === 2033
);

const year2034 = results.find(
    (result) => result.germanicYear === 2034
);

// A Yulemoon assigned exactly to boundary 11 qualifies.
assert.equal(year2033.yuleMoonStart, year2033.eleventhBoundary);
assert.equal(year2033.proposedLeapYear, true);

// Thirteen lunations starting at 408 include 408 through 420.
// The following Yulemoon is therefore 421.
assert.equal(year2034.yuleK, 421);
assert.equal(year2034.proposedLeapYear, false);

console.log("2033–2034 checks passed.");

console.table(results);

const leapYears = results
    .filter((result) => result.proposedLeapYear)
    .map((result) => result.germanicYear);

console.log("Proposed leap years:", leapYears.join(", "));

const yule2033 = Calendar.getYulemoonLunation(2033);
const nominalYule2034 = Calendar.getYulemoonLunation(2034);

console.log("2033 Yulemoon k:", yule2033.k);
console.log("Nominal 2034 Yulemoon k:", nominalYule2034.k);
console.log(
    "Lunations between:",
    nominalYule2034.k - yule2033.k
);
console.log(
    "2034 Yulemoon k if 2033 has 13 months:",
    yule2033.k + 13
);