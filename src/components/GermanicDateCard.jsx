import sunriseIcon from "../assets/sunrise.svg";
import sunsetIcon from "../assets/sunset.svg";
import nightStartIcon from "../assets/moon-star.svg";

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
        <div className="col-12 col-md-7 text-center text-md-start">
          {display.monthName ? (
          <>
              <h3 className="month-name">{display.monthName}</h3>
              <h4>{display.monthOldEnglishName}</h4>
          </>
          ) : (
          <p>{display.night}</p>
          )}
        </div>
        
        <div className="col-12 col-md-5 text-center text-md-start">
          <p style={{ fontFamily: 'Junicode Regular, serif', lineHeight: 2}}>{display.weekday}, Night {display.nightNumber}</p>
          <hr className="mx-auto mx-md-0" style={{ margin: '0', width: '60%' }}></hr>
          <p style={{ fontFamily: 'Junicode Regular, serif', lineHeight: 2}}>{display.week}</p>         
        </div>
      </div>

      <hr style={{ borderTopWidth: '3px' }} />

      <div className="row gy-3">
        <div className="date-details col-12 col-md-7 d-flex justify-content-center align-items-center h-auto">
          <div className="monthNote text-center text-md-start">
            {display.monthNote && (
              <p style={{ fontSize: '1rem' }}>
                <i>"{display.monthNote}"</i>
              </p>
            )}
          </div>
        </div>
        <div className=" date-details col-12 col-md-5 d-flex justify-content-center align-items-center h-auto">
          <dl className="details text-center text-md-start">
            <div>
              <dt><img src={sunriseIcon} alt="Sunrise" width={24} style={{ marginBottom: '5px'}} /> Sunrise</dt>
              <dd>{display.sunrise}</dd>
            </div>
            <hr></hr>
            <div>
              <dt><img src={sunsetIcon} alt="Sunset" width={24} style={{ marginBottom: '5px'}} /> Sunset</dt>
              <dd>{display.sunset}</dd>
            </div>
            <hr></hr>
            <div>
              <dt><img src={nightStartIcon} alt="Moon and Star" width={18} style={{ marginBottom: '5px'}} /> Nightstart</dt>
              <dd>{display.nightStart}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}