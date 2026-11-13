import { Astronomy } from "../astronomy/Astronomy.js";
import { establishedYears } from "./nautical-year-sequence.js";
import { establishedLocation } from "./established-year-sequence.js";
import { assignAstronomicalEvent } from "./Night.js";
import { getLunarNightNumber } from "./Month.js";

export const NORMAL_MONTHS = [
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
    
export const LEAP_MONTHS = [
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

export const HOLYTIDES = [
    { name: "Yule", month: "Afteryule" },
    { name: "Easter", month: "Eastermonth" },
    { name: "Midsummer", month: "Afterlitha" },
    { name: "Winter Nights", month: "Winterfull" }
];

export const NORMAL_MOON_NAMES = [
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

export const LEAP_MOON_NAMES = [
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


export function getWinterSolstice(year) {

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

// Intercalation Rule checks where the solstice falls, 
// if on night 19 of Ereryule or later next year is a leap year.
export function classifySolstice(month, night) {
    if (!Number.isInteger(night) || night < 1 || night > 30) throw new RangeError('INVALID_NIGHT');
    return { leap: month === 'Afteryule' || (month === 'Ereryule' && night >= 19),
        diagnostic: ['Ereryule', 'Afteryule'].includes(month) ? null : 'UNUSUAL_SOLSTICE_MONTH' };
}


export function getEstablishedYear(year, location) {
    const diagnostic = reason =>
        Object.assign(new Error(reason), { code: reason });

    if (Object.keys(establishedLocation).some(
        key => location[key] !== establishedLocation[key]
    )) {
        throw diagnostic("ESTABLISHED_YEAR_NAMING_REQUIRED");
    }

    const row = establishedYears.find(
        row => row.year === year
    );

    if (!row) {
        throw diagnostic("ESTABLISHED_YEAR_NAMING_REQUIRED");
    }

    return row;
}


export function getYulemoonLunation(
        year,
        location = establishedLocation
    ) {
        const row = getEstablishedYear(year, location);

        return Astronomy.calculateLunation(row.startK);
}


export function getAfteryuleFullMoon(
        solsticeYear,
        location,
        getObservedMonth
    ) {
        const row = getEstablishedYear(solsticeYear + 1, location);

        return getObservedMonth(row.startK, location).fullMoon;
}


export function getGermanicYearBoundaries(
        date,
        location,
        getObservedMonth
    ) {
        const hint = date.getUTCFullYear();

            for (const year of [hint, hint - 1, hint + 1]) {
                if (!establishedYears.some(row => row.year === year)) {
                    continue;
                }

                const row = getEstablishedYear(year, location);

                if (!row) continue;

            const first = getObservedMonth(row.startK, location);
            const last = getObservedMonth(row.endK - 1, location);

            if (first.start.date <= date && date < last.end.date) {
                const end = Astronomy.createLunarEvent(
                    "fullMoon",
                    row.endK,
                    Astronomy.calculateFullMoonJulianDay(row.endK)
                );

                return {
                    year: row.year,
                    start: first.fullMoon,
                    end,
                    startSunset: first.start,
                    endSunset: last.end,
                    observational: true
                };
            }
        }

        throw Object.assign(
            new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"),
            { code: "ESTABLISHED_YEAR_NAMING_REQUIRED" }
        );
}

//Runs a check to verify that the calendar is correctly labeling years as leap or not as a safeguard
export function isLeapYear(
    date,
    location,
    getObservedMonth,
    boundaries = null
) {
    boundaries ??= getGermanicYearBoundaries(
        date,
        location,
        getObservedMonth
    );

    const row = getEstablishedYear(boundaries.year, location);
    const solstice = getWinterSolstice(row.year - 1);

    const opening = assignAstronomicalEvent(
        solstice,
        location
    ).opening;

    const month = getObservedMonth(
        Math.floor(
            Astronomy.getLunationIndex(
                Astronomy.getJulianDay(solstice.date)
            )
        ),
        location
    );

    const candidates = [month];

    if (opening.date < month.start.date) {
        candidates.push(
            getObservedMonth(month.k - 1, location)
        );
    }

    if (opening.date >= month.end.date) {
        candidates.push(
            getObservedMonth(month.k + 1, location)
        );
    }

    const owning = candidates.find(
        m => m.start.date <= opening.date &&
             opening.date < m.end.date
    );

    if (!owning) {
        throw Object.assign(
            new Error("DATE_RECONSTRUCTION_AMBIGUOUS"),
            { code: "DATE_RECONSTRUCTION_AMBIGUOUS" }
        );
    }

    const context = establishedYears.find(
        y => owning.k >= y.startK && owning.k < y.endK
    );

    const name = owning.k === -1238
        ? "Ereryule"
        : context
            ? (context.leap ? LEAP_MONTHS : NORMAL_MONTHS)[
                owning.k - context.startK
              ].name
            : null;

    if (!name) {
        throw Object.assign(
            new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"),
            { code: "ESTABLISHED_YEAR_NAMING_REQUIRED" }
        );
    }

    const night = getLunarNightNumber(
        opening.date,
        owning
    );

    const result = classifySolstice(name, night);

    if (
        result.leap !== row.leap ||
        name !== row.solsticeMonth ||
        night !== row.solsticeNight
    ) {
        throw Object.assign(
            new Error("ESTABLISHED_YEAR_SEQUENCE_CONFLICT"),
            { code: "ESTABLISHED_YEAR_SEQUENCE_CONFLICT" }
        );
    }

    return result.leap;
}


export function getNamedYearMonths(
    year,
    location,
    getObservedMonth
) {
    const row = getEstablishedYear(year, location);

    const names = row.leap ? LEAP_MONTHS : NORMAL_MONTHS;

    const months = names.map((name, index) => ({
        ...getObservedMonth(row.startK + index, location),
        ...name,
        ownerYear: year,
        experimental: false
    }));

    for (let index = 1; index < months.length; index++) {
        if (
            +months[index - 1].end.date !==
            +months[index].start.date
        ) {
            throw Object.assign(
                new Error("ADJACENT_MONTH_RECONSTRUCTION_REQUIRED"),
                { code: "ADJACENT_MONTH_RECONSTRUCTION_REQUIRED" }
            );
        }
    }

    return months;
}


export function getGermanicYearMonths(
    date,
    location,
    getObservedMonth,
    boundaries = null
) {
    boundaries ??= getGermanicYearBoundaries(
        date,
        location,
        getObservedMonth
    );

    return getNamedYearMonths(
        boundaries.year,
        location,
        getObservedMonth
    );
}


export function getGermanicYearFullMoons(
    date,
    location,
    getObservedMonth,
    boundaries = null
) {
    return getGermanicYearMonths(
        date,
        location,
        getObservedMonth,
        boundaries
    ).map(month => month.fullMoon);
}


export function getGermanicYearHolytides(
    date,
    location,
    getObservedMonth,
    boundaries = null,
    months = null
) {
    months ??= getGermanicYearMonths(
        date,
        location,
        getObservedMonth,
        boundaries
    );

    return HOLYTIDES.map(holy => {
        const month = months.find(
            month => month.name === holy.month
        );

        return {
            name: holy.name,
            month: month.name,
            fullMoon: month.fullMoon,
            start: assignAstronomicalEvent(
                month.fullMoon,
                location
            ).opening
        };
    });
}



export function getAdjacentHolytides(
    date,
    location,
    getObservedMonth,
    boundaries = null,
    months = null
) {
    boundaries ??= getGermanicYearBoundaries(
        date,
        location,
        getObservedMonth
    );

    const events = getGermanicYearHolytides(
        date,
        location,
        getObservedMonth,
        boundaries,
        months
    );

    if (
        date < events[0].start.date &&
        establishedYears.some(
            row => row.year === boundaries.year - 1
        )
    ) {
        events.unshift(
            ...getGermanicYearHolytides(
                date,
                location,
                getObservedMonth,
                { year: boundaries.year - 1 }
            )
        );
    }

    if (date >= events.at(-1).start.date) {
        const row = getEstablishedYear(
            boundaries.year,
            location
        );

        const moon = getObservedMonth(
            row.endK,
            location
        ).fullMoon;

        events.push({
            name: "Yule",
            month: "Afteryule",
            fullMoon: moon,
            start: assignAstronomicalEvent(
                moon,
                location
            ).opening
        });
    }

    return {
        previous: events
            .filter(event => event.start.date <= date)
            .at(-1),

        next: events.find(
            event => event.start.date > date
        )
    };
}


export function getMoonName(
    lunation,
    year,
    boundaries = null
) {
    const row = establishedYears.find(
        row => row.year === (boundaries?.year ?? year)
    );

    if (!row) {
        throw Object.assign(
            new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"),
            { code: "ESTABLISHED_YEAR_NAMING_REQUIRED" }
        );
    }

    const names = row.leap
        ? LEAP_MOON_NAMES
        : NORMAL_MOON_NAMES;

    const index = lunation.k - row.startK;

    if (index === -1) {
        return { ...names.at(-1) };
    }

    if (index === names.length) {
        return { ...names[0] };
    }

    if (!names[index]) {
        throw Object.assign(
            new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"),
            { code: "ESTABLISHED_YEAR_NAMING_REQUIRED" }
        );
    }

    return { ...names[index] };
}
