import moonPhoto from "../assets/moon.png";
import moonriseIcon from "../assets/moonrise.svg";
import moonsetIcon from "../assets/moonset.svg";


export default function MoonCard({ display }) {


  const fraction = display.moonIllumination;
  const litSide = display.moonMovement === "waxing" ? 1 : 0;
  const disc = "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z";
  const curveWidth = 50 * Math.abs(2 * fraction - 1);
  const curveDirection = fraction >= 0.5 ? litSide : 1 - litSide;

  const litArea = `
    M 50 0
    A 50 50 0 0 ${litSide} 50 100
    A ${curveWidth} 50 0 0 ${curveDirection} 50 0
    Z
  `;

  return (
    <section className="calendar-card h-100 rounded-3">
      <div className="row">
        <div className="col-6 text-center">
          <h2 className="card-heading">The Moon</h2>
          <svg className="moon-disc mx-auto" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <filter id="moon-shadow-soften" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
            </defs>
            <image href={moonPhoto} width="100" height="100" />
            <path
              d={`${disc} ${litArea}`}
              fill="#000"
              fillOpacity={0.88}
              fillRule="evenodd"
              filter="url(#moon-shadow-soften)"
            />
          </svg>

          <h3 className="month-name">{display.moon}</h3>
          {display.moonOtherNames && <h4>Also called the: <i>"{display.moonOtherNames}"</i></h4>}
          <p className="details text-center">{display.illumination}</p>
        </div>
        <div className="col-6 text-center d-flex flex-column justify-content-center align-items-center gap-3" style={{ borderInlineStart: '3px solid var(--calendar-border)' }}>
          <div className="moonQuote">
            <p style={{ fontSize: '1rem' }}><i>"Moon it is called among men,<br></br> Mylinn among the gods,<br></br> the turning wheel in Hel,<br></br> the hastener among giants,<br></br> the shining one among dwarves,<br></br> and the elves call it the year-counter."</i></p>
          </div>
          {/*
          <dl className="details text-center">
            <div>
              <dt><img src={moonriseIcon} alt="Moonrise" width={24} style={{ marginBottom: '5px'}} /> Moonrise</dt>
              <dt><img src={moonsetIcon} alt="Moonset" width={24} style={{ marginBottom: '5px'}} /> Moonset</dt>
            </div>
          </dl>
          */}
        </div>
      </div>
    </section>
  );
}