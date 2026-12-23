export default function EventList({
  events,
  days,
  monthName
}) {

  return (
    <section className="event-list">

      

      <ul className="event-list-items">

        {events.map(event => {

          const day = days.find(
            day => day.germanicNight === event.germanicNight
          );

          if (!day) return null;

          return (
            <li
              key={event.id}
              className="event-list-item"
            >

              <div className="event-row">

                <span className="event-date">
                    {event.gregorianDate ?? day.gregorianDate}
                </span>

                <div className="event-info">

                  <span className="event-name">
                    {event.name}
                  </span>

                  <span className="event-germanic-date">
                    {event.germanicDate ??
                        `${event.germanicNight} ${monthName}`}
                  </span>

                </div>

              </div>

            </li>
          );
        })}

      </ul>

    </section>
  );
}