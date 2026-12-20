import MoonDisc from "./MoonDisc";

export default function MonthDay({ day, events = [], isCurrentNight = false, isCurrentGregorianDate = false }) {

  return (
    <div
        className={`month-day
            ${isCurrentGregorianDate ? "current-gregorian" : ""}
            ${isCurrentNight ? "current-germanic" : ""}
        `}
    >

        <span
            className={`month-gregorian-date ${
                isCurrentGregorianDate ? "month-current-label" : ""
            }`}
            aria-current={isCurrentGregorianDate ? "date" : undefined}
        >

            <span className="d-none d-sm-inline">
                {day.gregorianDate}
            </span>

            <span className="d-sm-none">
                {day.gregorianShortDate}
            </span>

        </span>

      <MoonDisc
        fraction={day.moonIllumination}
        movement={day.moonMovement}
        className="month-moon"
      />

      <div className="month-day-label">

        <div
            className={`month-night-value ${
                isCurrentNight ? "month-current-label" : ""
            }`}
            aria-current={isCurrentNight ? "date" : undefined}
        >

            {events.length > 0 ? (

            events.map(event => (
                <span
                    key={event.id}
                    className="month-event-name"
                >
                    <span className="d-none d-lg-inline">
                        {event.name}
                    </span>

                    <span className="d-lg-none">
                        {event.shortName ?? event.name}
                    </span>
                </span>
            ))

            ) : (

            <span className="month-germanic-night">
                {day.germanicNight}
            </span>

            )}

        </div>
      </div>

    </div>
  );
}