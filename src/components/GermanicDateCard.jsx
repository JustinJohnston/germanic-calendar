
export default function GermanicDateCard({ display }) {
  return (
    <section className="calendar-card h-100 rounded-3">

      <div className="row">
        <div className=" col-12 col-md-8 text-center text-md-start">
          <h2 className="card-heading">Today's Germanic Date</h2>
        </div>
        <div className="col-6 col-md-4 text-center text-md-start mx-auto mx-md-0 mb-3">
          <p className="yearStatus">{display.yearType}</p>
        </div>
      </div>
      <div className="row">
        <div className="col-12 col-md-6 text-center text-md-start">
          {display.monthName ? (
          <>
              <h3 className="month-name">{display.monthName}</h3>
              <h4>{display.monthOldEnglishName}</h4>
          </>
          ) : (
          <p>{display.night}</p>
          )}
        </div>
        
        <div className="col-12 col-md-6 text-center text-md-start">
          <p style={{ fontFamily: 'Junicode Regular, serif', lineHeight: 2}}>{display.weekday}, Night {display.nightNumber}</p>
          <hr className="mx-auto mx-md-0" style={{ margin: '0', width: '60%' }}></hr>
          <p style={{ fontFamily: 'Junicode Regular, serif', lineHeight: 2}}>{display.week}</p>   
          <p style={{ fontSize: '0.85rem', opacity: 0.75 }}>{display.weekStartWeekday && ` Week count begins on ${display.weekStartWeekday}`}</p>
        </div>
      </div>

      <hr style={{ borderTopWidth: '3px' }} />

      <div className="row gy-3">
        <div className="date-details col-12 col-md-6 d-flex justify-content-center align-items-center h-auto">
          <div className="monthNote text-center text-md-start">
            {display.monthNote && (
              <p style={{ fontSize: '1rem' }}>
                <i>"{display.monthNote}"</i>
                <br></br>
                <span className="Bede">- Bede</span>
              </p>
            )}
          </div>
        </div>
        <div className=" date-details col-12 col-md-6">
          <dl className="details text-center text-md-start">
            {display.currentHolytide ? (
              <div>
                <dt>Current Holytide:</dt>
                <dd>
                  <h3 className="month-name">{display.currentHolytide}</h3>
                </dd>
              </div>
            ) : (
              <>
                <div>
                  <dt>Upcoming Fullmoon:</dt>
                  <dd>{display.nextFullMoon}</dd>
                </div>
                <hr />
                <div>
                  <dt style={{ marginTop: '1em' }}>Next Major Holytide:</dt>
                  <dd>{display.upcomingHolytide}: {display.upcomingHolytideDate}</dd>
                </div>
              </>
            )}

            <hr />
            <div>
              <dt style={{ marginTop: '1em' }}>Nightstart:</dt>
              <dd>{display.nightStart}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}