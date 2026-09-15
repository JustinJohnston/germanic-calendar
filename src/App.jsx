import { Astronomy } from "./astronomy/Astronomy.js";
import { Calendar } from "./calendar/Calendar.js";
import GermanicCalendarUI from "./ui/GermanicCalendarUI.js";


function App() {

    const date = new Date();

    const location = {
        latitude: 34.25,
        longitude: -117.19
    };


    /*====================================
    // TEMPORARY TESTING AREA START
    ====================================*/

console.clear();

function runCalendarReckonTest() {

    console.clear();

    console.log("===== CALENDAR RECKON TEST =====");

    const testDate = new Date();

    const testLocation = {
        latitude: 34.2257,
        longitude: -117.1890,
        timeZone: "America/Los_Angeles"
    };

    const reckoning = Calendar.reckon(testDate, testLocation);


    console.log("");
    console.log("===== CURRENT DATE =====");

    console.log(
        "Date:",
        reckoning.date.toUTCString()
    );


    console.log("");
    console.log("===== GERMANIC YEAR =====");

    console.log(
        "Germanic Year:",
        reckoning.germanicYear
    );

    console.log(
        "Year Start Full Moon:",
        reckoning.boundaries.start.date.toUTCString()
    );

    console.log(
        "Year Start Sunset:",
        reckoning.boundaries.startSunset.date.toUTCString()
    );

    console.log(
        "Year End Full Moon:",
        reckoning.boundaries.end.date.toUTCString()
    );

    console.log(
        "Year End Sunset:",
        reckoning.boundaries.endSunset.date.toUTCString()
    );


    console.log("");
    console.log("===== GERMANIC MONTH =====");

    console.log(
        "Month:",
        reckoning.germanicMonth.name
    );


    console.log("");
    console.log("===== MOON =====");

    console.log(
        "Moon Name:",
        reckoning.moonName
    );

    console.log(
        "Moon Illumination:",
        reckoning.moon.illumination
    );


    console.log("");
    console.log("===== WEEK RECKONING =====");

    const weekPhase = reckoning.germanicWeekPhase;

    console.log(
        "Phase:",
        weekPhase.phase
    );

    console.log(
        "Anchor:",
        weekPhase.reckoningAnchor.name
    );

    console.log(
    "Anchor Date:",
    weekPhase.anchor.start.date.toUTCString()
);


    if (weekPhase.phase === "forward") {

        const nightsSince =
            reckoning.nightsSincePreviousHolytide;

        const completeWeeks =
            Math.floor(nightsSince / 7);

        const remainingNights =
            nightsSince % 7;

        console.log(
            "Week Counter:",
            `${completeWeeks} weeks and ${remainingNights} Nights since ${weekPhase.reckoningAnchor.name}`
        );

    }


    if (weekPhase.phase === "countdown") {

        console.log(
            "Week Counter:",
            `${weekPhase.weeksUntil} weeks and ${weekPhase.remainingNights} Nights until ${weekPhase.reckoningAnchor.name}`
        );

    }


    console.log("");
    console.log("===== FULL RECKONING OBJECT =====");

    console.log(reckoning);
}


runCalendarReckonTest();

    /*====================================
    // TEMPORARY TESTING AREA END
    ====================================*/


    return (
        <main>

            <h1>
                Germanic Calendar Test
            </h1>

            <h2>
                Winter Solstice for 2026
            </h2>

            <p>
            </p>

            <h2>
                Year End
            </h2>

            <p>
            </p>

        </main>
    );

}

export default App;