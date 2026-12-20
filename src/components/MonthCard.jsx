import MonthGrid from "./MonthGrid";
import "../styles/MonthCard.css";
import EventList from "./EventList";
import GermanicCalendarUI from "../ui/GermanicCalendarUI.js";


const events = [
  {
    id: "first-crescent",
    name: "First Crescent",
    shortName: "New",
    type: "lunar",
    germanicNight: 1
  },
  {
    id: "waxing-halfmoon",
    name: "Waxing Halfmoon",
    shortName: "Half",
    type: "lunar",
    germanicNight: 7
  },
  {
    id: "winter-solstice",
    name: "Winter Sunstead",
    shortName: "Sun",
    type: "solar",
    germanicNight: 12
  },
  {
    id: "fullmoon",
    name: "Fullmoon",
    shortName: "Full",
    type: "lunar",
    germanicNight: 14
  },
  {
    id: "waning-halfmoon",
    name: "Waning Halfmoon",
    shortName: "Half",
    type: "lunar",
    germanicNight: 21
  },
  {
    id: "darkmoon",
    name: "Darkmoon",
    shortName: "Dark",
    type: "lunar",
    germanicNight: 29
  }
];

export default function MonthCard({ display }) {

    const month = GermanicCalendarUI.getMonthDisplay(display);

    if (!month) {
        return (
            <section className="calendar-card rounded-3">
                <p>Month information unavailable.</p>
            </section>
        );
    }

    const {
        monthName,
        startWeekday,
        startDate,
        endDate,
        days
    } = month;

    const currentNight = display.nightNumber;

  return (
    <section className="calendar-card month-card h-100 rounded-3">

        <div className="row">
            <div className="col-12">
                <h2 className="month-name text-center">
                    {monthName}
                </h2>
            </div>

            <div className="col-12">
                <p className="details text-center">
                    {startDate} – {endDate}
                </p>
            </div>
        </div>
        <hr />

        <div className="row">
            <div className="col-12 col-md-7">
                <MonthGrid
                days={days}
                startWeekday={startWeekday}
                events={events}
                currentNight={currentNight}
                currentGregorianDate={display.gregorianDateKey}
                />
            </div>
            <div className="col-12 col-md-5 mt-3 mb-3">
                <EventList
                events={events}
                days={days}
                monthName={monthName}
                />
            </div>
        </div>

    </section>
  );
}