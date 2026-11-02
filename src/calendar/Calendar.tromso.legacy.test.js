// Archived pre-integration expectations for the legacy/experimental core only.
// Production policy is covered by Calendar.production.test.js.
import { beforeAll, describe, expect, it } from "vitest";
import { Astronomy } from "../astronomy/Astronomy.js";
import { CalendarCore as Calendar } from "./CalendarCore.js";

const LOCATION = {
    latitude: 69.6492,
    longitude: 18.9553,
    timeZone: "Europe/Oslo",
};
const DAY = 86400000;
const NORMAL_MONTHS = [
    "Afteryule", "Cakemonth", "Hrethemonth", "Eastermonth",
    "Threemilkmonth", "Ererlitha", "Afterlitha", "Weedmonth",
    "Holymonth", "Winterfull", "Blotemonth", "Ereryule",
];

// Independent local-midnight fixtures for Oslo's 2024–2027 DST calendar.
// On the spring transition date midnight is still CET; on the autumn
// transition date midnight is still CEST. No Calendar timezone helper is used.
const DST_DATES = {
    2024: ["2024-03-31", "2024-10-27"],
    2025: ["2025-03-30", "2025-10-26"],
    2026: ["2026-03-29", "2026-10-25"],
    2027: ["2027-03-28", "2027-10-31"],
};

function midnight(day) {
    const [spring, autumn] = DST_DATES[day.slice(0, 4)];
    const offset = day > spring && day <= autumn ? "+02:00" : "+01:00";
    return new Date(`${day}T00:00:00${offset}`);
}

const noonFor = day => new Date(`${day}T12:00:00Z`);
let days;

beforeAll(() => {
    days = [];
    // Padding includes both ends of the Germanic years under test.
    for (let time = Date.parse("2024-12-01"); time < Date.parse("2027-03-01"); time += DAY) {
        const day = new Date(time).toISOString().slice(0, 10);
        const nextDay = new Date(time + DAY).toISOString().slice(0, 10);
        const start = midnight(day);
        const end = midnight(nextDay);
        // Astronomy is the physical oracle; Calendar alone assigns priority.
        const events = Astronomy.calculateSolarEveningEvents(noonFor(day), LOCATION.latitude,
            LOCATION.longitude, -18, 225);
        const boundary = events.altitudeCrossing
            ? { name: "Astronomical Darkness", date: events.altitudeCrossing }
            : { name: "Nattmal", date: events.azimuthCrossing };
        days.push({ day, start, end, boundary });
    }
}, 30000);

describe("Tromso complete-year boundary consistency", () => {
    it.each([2025, 2026])("advances weekdays once at every boundary in %i", year => {
        const names = ["Sunnasday", "Moonsday", "Tiwsday", "Wodensday", "Thunorsday", "Frigesday", "Washday"];
        const selected = days.filter(row => row.day.startsWith(`${year}-`));
        let typeChanges = 0;
        for (const row of selected) {
            const previous = days[days.indexOf(row) - 1].boundary;
            const current = row.boundary;
            const previousName = Calendar.getGermanicWeekday(previous.date, LOCATION).name;
            const currentName = Calendar.getGermanicWeekday(current.date, LOCATION).name;
            expect(currentName, row.day).toBe(names[(names.indexOf(previousName) + 1) % 7]);
            expect(Calendar.getGermanicWeekday(new Date(current.date.getTime() - 1), LOCATION).name, row.day)
                .toBe(previousName);
            expect(Calendar.getGermanicWeekday(new Date(current.date.getTime() + 1), LOCATION).name, row.day)
                .toBe(currentName);
            if (previous.name !== current.name) typeChanges++;
        }
        // One sustained fallback season, with one departure and one return.
        expect(typeChanges).toBe(2);
    }, 120000);

    it.each([2025, 2026])("assigns and traverses every local-day boundary in %i", year => {
        const selected = days.filter(row => row.day.startsWith(`${year}-`));
        expect(selected).toHaveLength(365);

        for (const row of selected) {
            const index = days.indexOf(row);
            const previous = days[index - 1].boundary;
            const next = days[index + 1].boundary;
            const { boundary, start, end } = row;
            const noon = new Date(`${row.day}T12:00:00Z`);
            const label = `${row.day} ${boundary.name}`;

            expect(Calendar.getLocalDayBounds(noon, LOCATION), label).toEqual({ start, end });
            expect(Calendar.getGermanicDayBoundary(noon, LOCATION), label).toMatchObject(boundary);
            expect(boundary.date.getTime(), label).toBeGreaterThan(previous.date.getTime());
            expect(boundary.date.getTime(), label).toBeLessThan(next.date.getTime());
            expect(Calendar.getGermanicNightStart(new Date(boundary.date.getTime() - 1), LOCATION), label)
                .toMatchObject(previous);
            expect(Calendar.getGermanicNightStart(boundary.date, LOCATION), label).toMatchObject(boundary);
            expect(Calendar.getGermanicNightStart(new Date(boundary.date.getTime() + 1), LOCATION), label)
                .toMatchObject(boundary);
            expect(Calendar.getNextGermanicNightStart(previous.date, LOCATION), label).toMatchObject(boundary);
            expect(Calendar.getNextGermanicNightStart(boundary.date, LOCATION), label).toMatchObject(next);
        }
    }, 120000);
});

describe("Tromso complete Germanic years", () => {
    it.each([
        [2025, true, "2025-01-13T16:30:04.636Z", "2026-02-01T17:22:21.644Z"],
        [2026, false, "2026-02-01T17:22:21.644Z", "2027-01-22T16:51:41.924Z"],
    ])("checks every month and counted night in Germanic year %i", (year, leap, start, end) => {
        const probe = new Date(`${year}-06-15T12:00:00Z`);
        const boundaries = Calendar.getGermanicYearBoundaries(probe, LOCATION);
        const months = Calendar.getGermanicYearMonths(probe, LOCATION, boundaries);
        const sequence = [...NORMAL_MONTHS];
        if (leap) sequence.splice(6, 0, "Threelitha");

        expect(Calendar.isLeapYear(probe, LOCATION, boundaries)).toBe(leap);
        expect(months.map(month => month.name)).toEqual(sequence);
        expect(boundaries.startSunset.date).toEqual(new Date(start));
        expect(boundaries.endSunset.date).toEqual(new Date(end));

        for (let index = 0; index < months.length; index++) {
            const month = months[index];
            const nextStart = months[index + 1]?.start ?? boundaries.endSunset;
            const label = `${year} ${month.name}`;
            // Independently choose the closest member of the daily boundary
            // table; chronological ordering makes equal distances pick earlier.
            const expectedOpening = days.reduce((best, row) =>
                Math.abs(row.boundary.date - month.fullMoon.date) < Math.abs(best.date - month.fullMoon.date)
                    ? row.boundary : best, days[0].boundary);
            expect(month.start, label).toMatchObject(expectedOpening);

            const monthDays = days.filter(row => row.boundary.date >= month.start.date && row.boundary.date < nextStart.date);
            expect(monthDays.length, label).toBeGreaterThan(0);
            // Check every night, not only selected dates. Expected numbers
            // come from enumeration of local days, not the counting function.
            for (const [nightIndex, row] of monthDays.entries()) {
                expect(Calendar.getGermanicNightNumber(row.boundary.date, LOCATION, boundaries, months),
                    `${label} ${row.day}`).toBe(nightIndex + 1);
            }

            const lastInstant = new Date(nextStart.date.getTime() - 1);
            expect(Calendar.getGermanicMonth(lastInstant, LOCATION, boundaries, months).name, label).toBe(month.name);
            expect(Calendar.getGermanicNightNumber(lastInstant, LOCATION, boundaries, months), label).toBe(monthDays.length);
            expect(Calendar.getGermanicNightNumber(new Date(month.start.date.getTime() + 1), LOCATION, boundaries, months), label)
                .toBe(1);
        }
    }, 120000);

    it.each([
        ["2025-01-13T16:30:04.636Z", 2025],
        ["2026-02-01T17:22:21.644Z", 2026],
        ["2027-01-22T16:51:41.924Z", 2027],
    ])("changes Germanic year exactly at %s", (input, year) => {
        const opening = new Date(input);
        const before = Calendar.reckon(new Date(opening.getTime() - 1), LOCATION);
        const at = Calendar.reckon(opening, LOCATION);
        const after = Calendar.reckon(new Date(opening.getTime() + 1), LOCATION);
        const oldMonthStart = before.germanicMonth.start.date;
        const length = days.filter(row => row.boundary.date >= oldMonthStart && row.boundary.date < opening).length;

        expect(before.germanicYear).toBe(year - 1);
        expect(before.germanicMonth.name).toBe("Ereryule");
        expect(before.germanicNightNumber).toBe(length);
        expect(before.boundaries.endSunset.date).toEqual(opening);
        for (const result of [at, after]) {
            expect(result.germanicYear).toBe(year);
            expect(result.germanicMonth.name).toBe("Afteryule");
            expect(result.germanicNightNumber).toBe(1);
            expect(result.boundaries.startSunset.date).toEqual(opening);
            expect(result.adjacentHolytides.previous.name).toBe("Yule");
            expect(result.nightsSincePreviousHolytide).toBe(0);
        }
    }, 30000);
});
