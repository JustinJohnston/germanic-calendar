import { Calendar } from './Calendar.js';
import { establishedYears } from './nautical-year-sequence.js';
import { establishedMonthOpenings } from './nautical-month-openings.js';

/** Compatibility facade for the nautical policy now used by production Calendar. */
export class NauticalCalendar extends Calendar {
    static ASTRONOMICAL_DARKNESS_ALTITUDE_DEG = -12;
    static establishedYears = establishedYears;
    static establishedMonthOpenings = establishedMonthOpenings;
}
