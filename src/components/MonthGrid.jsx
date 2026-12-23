import MonthDay from "./MonthDay";

const weekdays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat"
];

export default function MonthGrid({ days, startWeekday, events, currentNight, currentGregorianDate }) {
  return (
    <div className="month-grid">

      {weekdays.map(weekday => (
        <div
          key={weekday}
          className="month-weekday"
        >
          {weekday}
        </div>
      ))}

      {Array.from({ length: startWeekday }, (_, index) => (
        <div
          key={`empty-${index}`}
          className="month-empty"
          aria-hidden="true"
        />
      ))}

      {days.map(day => {

        const dayEvents = events.filter(event => {

            const start = event.germanicNight;

            const end = event.endNight ?? start;

            return day.germanicNight >= start
                && day.germanicNight <= end;

        });

        return (
            <MonthDay
            key={day.germanicNight}
            day={day}
            events={dayEvents}
            isCurrentNight={day.germanicNight === currentNight}
            isCurrentGregorianDate={day.gregorianDateKey === currentGregorianDate}
            />
        );
        })}

    </div>
  );
}