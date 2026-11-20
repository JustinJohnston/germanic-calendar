import { Astronomy } from "../astronomy/Astronomy.js";
import { establishedLocation } from "./established-year-sequence.js";
import { assignAstronomicalEvent } from "./Night.js";
import { buildObservedMonth, getLunarNightNumber, reconstructObservedMonth } from "./Month.js";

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


// Ereryule is the reference month. Its local end opens the first complete year.
const EPOCH_YEAR = 2024;
const EPOCH_LUNATION = 308;

export function getReferenceEreryule(location) {
    const reconstruction = reconstructObservedMonth(EPOCH_LUNATION, location);

    if (!reconstruction.valid) {
        throw Object.assign(new Error(reconstruction.reason), { code: reconstruction.reason });
    }

    return { ...reconstruction.candidates[0], name: "Ereryule" };
}


const localYearCache = new Map();

function buildNextLocalYear(previousYear, location) {
    const year = previousYear.year + 1;
    const previousMonths = previousYear.months;
    const lastMonth = previousMonths.at(-1);
    const startK = lastMonth.k + 1;
    const months = [];

    function getLocalMonth(k) {
        if (k < startK) {
            const month = previousMonths[k - previousMonths[0].k];
            if (month) return month;
            throw Object.assign(new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"), {
                code: "ESTABLISHED_YEAR_NAMING_REQUIRED"
            });
        }

        while (startK + months.length <= k) {
            const previousMonth = months.at(-1) ?? lastMonth;
            const month = buildObservedMonth(previousMonth.end, previousMonth.k + 1, location, { previousMonth });
            if (!month.valid) throw Object.assign(new Error(month.reason), { code: month.reason });
            months.push(month);
        }

        return months[k - startK];
    }

    const placement = getSolsticePlacement(year - 1, location, getLocalMonth, k =>
        k === startK ? NORMAL_MONTHS[0].name : getLocalMonth(k).name
    );
    const names = placement.leap ? LEAP_MONTHS : NORMAL_MONTHS;
    const endK = startK + names.length;
    const namedMonths = names.map((name, index) => ({
        ...getLocalMonth(startK + index),
        ...name,
        ownerYear: year,
        experimental: false
    }));

    return {
        year,
        ...placement,
        ownerYear: placement.solsticeMonth === NORMAL_MONTHS[0].name ? year : previousYear.year,
        startK,
        endK,
        months: namedMonths,
        start: namedMonths[0].start,
        end: namedMonths.at(-1).end
    };
}


export function getEstablishedYear(year, location) {
    if (!Number.isInteger(year) || year <= EPOCH_YEAR || year > 2199) {
        throw Object.assign(new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"), {
            code: "ESTABLISHED_YEAR_NAMING_REQUIRED"
        });
    }

    const key = JSON.stringify([location.latitude, location.longitude, location.timeZone]);
    let context = localYearCache.get(key);
    if (!context) {
        context = {
            years: new Map(),
            latest: { year: EPOCH_YEAR, months: [getReferenceEreryule(location)] }
        };
        if (localYearCache.size >= 4) localYearCache.delete(localYearCache.keys().next().value);
        localYearCache.set(key, context);
    }

    while (context.latest.year < year) {
        const next = buildNextLocalYear(context.latest, location);
        context.years.set(next.year, next);
        context.latest = next;
    }

    return structuredClone(context.years.get(year));
}


export function getYulemoonLunation(
        year,
        location = establishedLocation
    ) {
        const row = getEstablishedYear(year, location);

        return Astronomy.calculateLunation(row.startK);
}


export function getAfteryuleFullMoon(solsticeYear, location) {
    const year = getEstablishedYear(solsticeYear + 1, location);
    return year.months[0].fullMoon;
}


export function getGermanicYearBoundaries(date, location) {
    const hint = date.getUTCFullYear();

    for (const year of [hint, hint - 1, hint + 1]) {
        if (year <= EPOCH_YEAR || year > 2199) {
            continue;
        }

        const row = getEstablishedYear(year, location);

        if (row.start.date <= date && date < row.end.date) {
            return {
                year: row.year,
                start: row.months[0].fullMoon,
                end: Astronomy.createLunarEvent(
                    "fullMoon",
                    row.endK,
                    Astronomy.calculateFullMoonJulianDay(row.endK)
                ),
                startSunset: row.start,
                endSunset: row.end,
                observational: true
            };
        }
    }

    throw Object.assign(
        new Error("ESTABLISHED_YEAR_NAMING_REQUIRED"),
        { code: "ESTABLISHED_YEAR_NAMING_REQUIRED" }
    );
}

export function getSolsticePlacement(solsticeYear, location, getObservedMonth, getMonthName) {
    const solstice = getWinterSolstice(solsticeYear);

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

    const name = getMonthName(owning.k);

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

    return { solsticeMonth: name, solsticeNight: night, leap: result.leap };
}


export function isLeapYear(date, location, boundaries = null) {
    boundaries ??= getGermanicYearBoundaries(date, location);

    return getEstablishedYear(boundaries.year, location).leap;
}


export function getNamedYearMonths(year, location) {
    return getEstablishedYear(year, location).months;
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
            start: month.fullMoon.assignedOpening ?? assignAstronomicalEvent(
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
    boundaries ??= getGermanicYearBoundaries(date, location);

    const events = getGermanicYearHolytides(
        date,
        location,
        getObservedMonth,
        boundaries,
        months
    );

    const previousYear = boundaries.year - 1;

    if (date < events[0].start.date && previousYear > EPOCH_YEAR) {
        events.unshift(
            ...getGermanicYearHolytides(
                date,
                location,
                getObservedMonth,
                { year: previousYear }
            )
        );
    }

    if (date >= events.at(-1).start.date) {
        const year = getEstablishedYear(boundaries.year, location);
        const previousMonth = year.months.at(-1);
        const afteryule = buildObservedMonth(
            year.end,
            year.endK,
            location,
            { previousMonth }
        );

        if (!afteryule.valid) {
            throw Object.assign(new Error(afteryule.reason), {
                code: afteryule.reason
            });
        }

        events.push({
            name: "Yule",
            month: "Afteryule",
            fullMoon: afteryule.fullMoon,
            start: afteryule.fullMoon.assignedOpening
        });
    }

    return {
        previous: events.filter(event => event.start.date <= date).at(-1),
        next: events.find(event => event.start.date > date)
    };
}


export function getMoonName(
    lunation,
    year,
    boundaries = null,
    location = establishedLocation
) {
    const row = getEstablishedYear(boundaries?.year ?? year, location);
    const names = row.leap ? LEAP_MOON_NAMES : NORMAL_MOON_NAMES;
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
