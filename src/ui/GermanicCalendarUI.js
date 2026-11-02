import { Calendar } from "../calendar/Calendar.js";


class GermanicCalendarUI {

    static getDisplay(date, location, calendar = Calendar) {
        const result = calendar.reckon(date, location);
        const formatDate = (value) => new Intl.DateTimeFormat("en-US", {
            timeZone: location.timeZone, dateStyle: "medium", timeStyle: "short",
        }).format(value);
        const formatEvent = (event) => event ? formatDate(event.date) : "No event on this local date";

        if (result.namingDiagnostic || !result.valid) {
            return {
                date: formatDate(result.date),
                weekday: result.germanicWeekday.name,
                night: result.germanicNightNumber
                    ? `Night ${result.germanicNightNumber} (month name undetermined)`
                    : 'Night reconstruction unresolved',
                year: 'Named year undetermined',
                yearType: 'Year type undetermined',
                week: 'Named calendar context unavailable',
                moon: 'Moon name undetermined',
                illumination: `${Math.round(result.moon.illumination * 100)}% illuminated`,
                nightStart: `${result.germanicNightStart.name} · ${formatEvent(result.germanicNightStart)}`,
                sunrise: formatEvent(result.sunrise),
                sunset: formatEvent(result.sunset),
                diagnostic: result.namingDiagnostic ?? result.reason,
            };
        }

        return {
            date: formatDate(result.date),
            weekday: result.germanicWeekday.name,
            night: `Night ${result.germanicNightNumber} of ${result.germanicMonth.name}`,
            year: `Germanic year ${result.germanicYear}`,
            yearType: result.leapYear ? "Leap year · 13 months" : "Normal year · 12 months",
            week: this.formatWeekPhase(result.germanicWeekPhase),
            moon: result.moonName.name,
            illumination: `${Math.round(result.moon.illumination * 100)}% illuminated`,
            nightStart: `${result.germanicNightStart.name} · ${formatEvent(result.germanicNightStart)}`,
            sunrise: formatEvent(result.sunrise),
            sunset: formatEvent(result.sunset),
        };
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
