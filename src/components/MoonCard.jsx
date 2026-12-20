import MoonDisc from "./MoonDisc";

export default function MoonCard({ display }) {

  return (
    <section className="calendar-card h-100 rounded-3">
      <div className="row gy-3">
        <div className="col-12 col-sm-6 text-center">
          <h2 className="card-heading">Moon</h2>
          <MoonDisc
            fraction={display.moonIllumination}
            movement={display.moonMovement}
            className="moon-disc mx-auto"
          />
          <p className="details text-center" style={{ opacity: 0.75 }}>{display.illumination}</p>
        </div>
        <div className="col-12 col-sm-6 text-center d-flex justify-content-center align-items-center h-auto">
          <div>
            <h3 className="month-name">{display.moon}</h3>
            {display.moonOtherNames && <h4>Also called the: <i>"{display.moonOtherNames}"</i></h4>}
            <hr></hr>
            <dl style={{ margin: '0' }}>
              <div>
                <dt>Moon Phase</dt>
                <dd className="details text-center" style={{ color: 'var(--calendar-text)', fontSize: '1.25rem' }}>{display.moonPhase}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      <hr />
      <div className="row gy-3">
        <div className="col-12 text-center">
          <div className="moonQuote">
            <p style={{ fontSize: '1rem' }}><i>"Moon it is called among men,
              crescent among the gods,
              the turning wheel in Hel,
              the hastener among giants,
              the shining one among dwarves,
              and the elves call it year-counter."</i>
              <br></br><br></br>- Alvíssmál</p>
          </div>
        </div>
      </div>
    </section>
  );
}
