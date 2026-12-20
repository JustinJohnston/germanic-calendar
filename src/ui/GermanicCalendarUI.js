import { Calendar } from "../calendar/Calendar.js";


class GermanicCalendarUI {

    static getDisplay(date, location, calendar = Calendar) {
        const result = calendar.reckon(date, location);
        const formatDate = (value) => new Intl.DateTimeFormat("en-US", {
            timeZone: location.timeZone, dateStyle: "medium", timeStyle: "short",
        }).format(value);
        const formatEvent = (event) => event ? formatDate(event.date) : "No event on this local date";

        const monthNotes = {
            Afteryule: "The months of Ġiuli derive their name from the day when the Sun turns back [and begins] to increase, because one of [these months] precedes [this day] and the other follows.",
            Cakemonth: "Solmōnaþ can be called ‘month of cakes’, which they offered to their Gods in that month.",
            Hrethemonth: "Hrēþmōnaþ is named for their Goddess Hrēþa, to whom they sacrificed at this time.",
            Eastermonth: "Ēostremōnaþ has a name which is now translated ‘Paschal month’, and which was once called after a Goddess of theirs named Ēostre, in whose honour feasts were celebrated in that month. Now they designate that Paschal season by her name, calling the joys of the new rite by the time-honoured name of the old observance.",
            Threemilkmonth: "Þrimilcemōnaþ was so called because in that month the cattle were milked three times a day.",
            Ererlitha: "Līþa means ‘gentle’ or ‘navigable’, because in both these months the calm breezes are gentle, and they were wont to sail upon the smooth sea.",
            Threelitha: "When an embolismic year occurred (that is, one of 13 lunar months) they assigned the extra month to summer, so that three months, together bore the name ‘Līþa’; hence they called [the embolismic] year Þrilīþi.",
            Afterlitha: "Līþa means ‘gentle’ or ‘navigable’, because in both these months the calm breezes are gentle, and they were wont to sail upon the smooth sea.",
            Weedmonth: "Ƿēodmōnaþ means ‘month of weeds’, for they are very plentiful then.",
            Holymonth: "Hāligmōnaþ means ‘month of sacred rites’.",
            Winterfull: "Hence they called the month in which the winter season began 'Ƿinterfylleþ', a name made up from ‘winter’ and ‘full Moon’, because winter began on the full Moon of that month.",
            Blotemonth: "Blōtmōnaþ is ‘month of blotes', for then the cattle which were to be slaughtered [for winter] were consecrated to their Gods.",
            Ereryule: "The months of Ġiuli derive their name from the day when the Sun turns back [and begins] to increase, because one of [these months] precedes [this day] and the other follows."
        }
        const gregorianDateKey = new Intl.DateTimeFormat("en-US", {
            timeZone: location.timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(result.date);

        const { illumination, movement } = result.moon;
        const hasValidIllumination =
            Number.isFinite(illumination) && illumination >= 0 && illumination <= 1;
        const moonIllumination = hasValidIllumination ? illumination : null;
        const illuminationLabel = hasValidIllumination
            ? `${Math.round(illumination * 100)}% illuminated`
            : 'Illumination unavailable';
        const moonPhase = this.formatCulturalMoonPhase(moonIllumination, movement);
        const nextFullMoon = result.nextFullMoon
            ? new Intl.DateTimeFormat("en-US", {
                calendar: "gregory",
                timeZone: location.timeZone,
                dateStyle: "long",
            }).format(result.nextFullMoon.assignedOpening.date)
            : "Unavailable";
        const holytideStart = result.adjacentHolytides?.next?.start?.date;
        const upcomingHolytideDate = holytideStart
            ? new Intl.DateTimeFormat("en-US", {
                calendar: "gregory",
                timeZone: location.timeZone,
                dateStyle: "long",
            }).format(holytideStart)
            : null;

        const nightsSince = result.nightsSincePreviousHolytide;
        const currentHolytide = nightsSince != null && nightsSince < 3
            ? result.adjacentHolytides?.previous?.name ?? null
            : null;


        if (result.namingDiagnostic || !result.valid) {
            const observedMonth = result.germanicMonth;
            return {
                date: formatDate(result.date),
                weekday: result.germanicWeekday.name,
                weekStartWeekday: null,
                upcomingHolytide: null,
                upcomingHolytideDate: null,
                currentHolytide: null,
                night: result.germanicNightNumber
                    ? `Night ${result.germanicNightNumber} (month name undetermined)`
                    : 'Night reconstruction unresolved',
                nightNumber: result.germanicNightNumber ?? null,
                monthName: null,
                monthOldEnglishName: null,
                monthNightStarts: observedMonth?.nightStarts ?? [],
                monthStart: observedMonth?.start?.date ?? null,
                monthEnd: observedMonth?.end?.date ?? null,
                timeZone: location.timeZone,
                monthNote: null,
                gregorianDateKey,
                year: 'Named year undetermined',
                yearType: 'Year type undetermined',
                week: 'Named calendar context unavailable',
                moon: 'Moon name undetermined',
                moonOtherNames: null,
                illumination: illuminationLabel,
                moonIllumination,
                moonPhase,
                moonMovement: movement,
                nextFullMoon,
                nightStart: `${result.germanicNightStart.name} · ${formatEvent(result.germanicNightStart)}`,
                sunrise: formatEvent(result.sunrise),
                sunset: formatEvent(result.sunset),
                diagnostic: result.namingDiagnostic ?? result.reason,
                reason: result.reason ?? null,
            };
        }

        return {
            date: formatDate(result.date),
            weekday: result.germanicWeekday.name,
            weekStartWeekday: result.germanicWeek?.startWeekday?.name ?? null,
            upcomingHolytide: result.adjacentHolytides?.next?.name ?? null,
            upcomingHolytideDate,
            currentHolytide,
            night: `Night ${result.germanicNightNumber} of ${result.germanicMonth.name}`,
            nightNumber: result.germanicNightNumber,
            monthName: result.germanicMonth.name,
            monthOldEnglishName: result.germanicMonth.oldEnglishName,
            monthNightStarts: result.germanicMonth.nightStarts,
            monthStart: result.germanicMonth.start.date,
            monthEnd: result.germanicMonth.end.date,
            timeZone: location.timeZone,
            monthNote: monthNotes[result.germanicMonth.name] ?? null,
            gregorianDateKey,
            year: `Germanic year ${result.germanicYear}`,
            yearType: result.leapYear ? "Leap year · 13 months" : "Normal year · 12 months",
            week: this.formatWeekPhase(result.germanicWeekPhase),
            moon: result.moonName.name,
            moonOtherNames: result.moonName.otherNames,
            illumination: illuminationLabel,
            moonPhase,
            moonIllumination,
            moonMovement: movement,
            nextFullMoon,
            nightStart: `${result.germanicNightStart.name} · ${formatEvent(result.germanicNightStart)}`,
            sunrise: formatEvent(result.sunrise),
            sunset: formatEvent(result.sunset),
        };
    }
    
    // =====================================
    // MONTH DISPLAY
    // =====================================

    static getMonthDisplay(display) {

        const {
            monthName,
            monthNightStarts,
            timeZone
        } = display;

        if (!monthName || !monthNightStarts?.length) {
            return null;
        }

        const monthLength = monthNightStarts.length;

        // Gregorian date formatters

        const dateFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            month: "short",
            day: "numeric"
        });

        const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            month: "numeric",
            day: "numeric"
        });

        const dateKeyFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        });

        const rangeFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            month: "short",
            day: "numeric",
            year: "numeric"
        });

        const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            weekday: "short"
        });

        const weekdays = [
            "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
        ];

        // Determine first weekday

        const firstNight = monthNightStarts[0].date;

        const lastNight = monthNightStarts[monthLength - 1].date;

        const startWeekday = weekdays.indexOf(
            weekdayFormatter.format(firstNight)
        );

        // Generate monthly display data

        const days = monthNightStarts.map((night, index) => {

            const date = night.date;

            const germanicNight = index + 1;

            const moon = Calendar.getMoonPhase(date);

            return {
                gregorianDate: dateFormatter.format(date),
                gregorianShortDate: shortDateFormatter.format(date),
                gregorianDateKey: dateKeyFormatter.format(date),

                germanicNight,
                nightStart: date,

                moonIllumination: moon.illumination,
                moonMovement: moon.movement
            };

        });

        console.table(
    days.map(day => ({
        date: day.gregorianDate,
        night: day.germanicNight,
        illumination:
            (day.moonIllumination * 100).toFixed(2) + "%",
        movement: day.moonMovement
    }))
);

        return {
            monthName,
            monthLength,
            startWeekday,
            startDate: rangeFormatter.format(firstNight),
            endDate: rangeFormatter.format(lastNight),
            days
        };
    }

    static formatCulturalMoonPhase(illumination, movement) {
        if (!Number.isFinite(illumination) || illumination < 0 || illumination > 1) {
            return 'Moon phase unavailable';
        }

        if (illumination < 0.02) return 'Darkmoon, Nithmoon';
        if (illumination >= 0.98) return 'Fullmoon, Newlight';
        if (illumination >= 0.45 && illumination < 0.55) return 'Halfmoon';

        if (movement !== 'waxing' && movement !== 'waning') {
            return 'Moon phase unavailable';
        }

        if (illumination < 0.26) {
            return movement === 'waxing' ? 'Young moon, Newkindling' : 'Old moon';
        }

        return movement === 'waxing' ? 'Waxing moon' : 'Waning moon';
    }


    static formatWeekPhase(weekPhase) {

        if (!weekPhase) return 'Earlier week context unavailable';
        const reckoningAnchor = weekPhase.reckoningAnchor;

        if (weekPhase.phase === "forward") {

            if (reckoningAnchor.type === "season") {

                return this.formatSeasonWeek(weekPhase);

            }

            return this.formatHolytideWeek(weekPhase);

        }

        return this.formatCountdown(weekPhase);
    }


    static formatSeasonWeek(weekPhase) {

        return `${this.getOrdinal(
            weekPhase.weekNumber
        )} week of ${
            weekPhase.reckoningAnchor.name
        }`;

    }


    static formatHolytideWeek(weekPhase) {

        return `${
            weekPhase.weekNumber
        } ${
            weekPhase.weekNumber === 1
                ? "week"
                : "weeks"
        } since ${
            weekPhase.reckoningAnchor.name
        }`;

    }


    static formatCountdown(weekPhase) {

        const weeks = weekPhase.weeksUntil;

        const nights = weekPhase.remainingNights;

        const name = weekPhase.reckoningAnchor.name;

        if (weeks === 0) {

            return `${nights} ${
                nights === 1
                    ? "night"
                    : "nights"
            } until ${name}`;

        }

        if (nights === 0) {

            return `${weeks} ${
                weeks === 1
                    ? "week"
                    : "weeks"
            } until ${name}`;

        }

        return `${weeks} ${
            weeks === 1
                ? "week"
                : "weeks"
        }, ${nights} ${
            nights === 1
                ? "night"
                : "nights"
        } until ${name}`;
    }


    static getOrdinal(number) {

        const remainder100 = number % 100;

        if (
            remainder100 >= 11 &&
            remainder100 <= 13
        ) {
            return `${number}th`;
        }

        switch (number % 10) {

            case 1:
                return `${number}st`;

            case 2:
                return `${number}nd`;

            case 3:
                return `${number}rd`;

            default:
                return `${number}th`;

        }
    }

}

export default GermanicCalendarUI;
