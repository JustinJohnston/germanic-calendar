import { getGermanicNightStart,
         getAdjacentLunarNightBoundary,
         WEEKDAYS
} from "./Night.js";

export function getGermanicWeekday(date, location, nightStart = null) {

    nightStart ??= getGermanicNightStart(date, location);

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

export function getCurrentGermanicWeek(
    date,
    location,
    adjacentHolytides,
    nightsSince,
    nightStart = null
    ) {

        const previousHolytide = adjacentHolytides.previous;

        const completeWeeks = Math.floor(nightsSince / 7);

        const nightsIntoWeek = nightsSince % 7;

        nightStart ??= getGermanicNightStart(date, location);

        let weekStart = nightStart;

        for (let count = 0; count < nightsIntoWeek; count++) {
            weekStart = getAdjacentLunarNightBoundary(
                weekStart,
                location,
                -1
            );
        }

        return {
            anchorHolytide: previousHolytide,
            completeWeeks: completeWeeks,
            nightsIntoWeek: nightsIntoWeek,
            start: weekStart,
            startWeekday: getGermanicWeekday(weekStart.date, location, weekStart)
        };

}

export function getGermanicWeekPhase(
        date,
        location,
        adjacentHolytides,
        nightsSince,
        nightsUntil,
        currentWeek = null
    ) {

        const previousHolytide = adjacentHolytides.previous;
        const nextHolytide = adjacentHolytides.next;

        currentWeek ??= getCurrentGermanicWeek(
            date,
            location,
            adjacentHolytides,
            nightsSince
        );

        const weekNumber = Math.floor(nightsSince / 7) + 1;

        if (weekNumber <= 8) {

            const reckoningAnchor =
                getGermanicWeekPhaseAnchor(previousHolytide);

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
        const reckoningAnchor = getGermanicWeekPhaseAnchor(nextHolytide);

        return {
            phase: "countdown",
            anchor: nextHolytide,
            reckoningAnchor: reckoningAnchor,
            weeksUntil: weeksUntil,
            remainingNights: remainingNights,
            weekStart: currentWeek.start
        };

}

export function getGermanicWeekPhaseAnchor(holytide) {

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

export function getNightsSincePreviousHolytide(date, location, previousHolytide, nightStart = null) {

    nightStart ??= getGermanicNightStart(date, location);

    let nightCount = 0;

    let boundary = nightStart;

    while (
        boundary.date.getTime() >
        previousHolytide.start.date.getTime()
    ) {

        boundary = getAdjacentLunarNightBoundary(
            boundary,
            location,
            -1
        );

        nightCount++;
    }

    return nightCount;
}

export function getNightsUntilNextHolytide(date, location, nextHolytide, nightStart = null) {

    nightStart ??= getGermanicNightStart(date, location);

    let nightCount = 0;

    let boundary = nightStart;

    while (
        boundary.date.getTime() <
        nextHolytide.start.date.getTime()
    ) {

        boundary = getAdjacentLunarNightBoundary(
            boundary,
            location,
            1
        );

        nightCount++;

    }

    return nightCount;
}