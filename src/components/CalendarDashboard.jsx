import GermanicDateCard from './GermanicDateCard';
import MoonCard from './MoonCard';

export default function CalendarDashboard({ display }) {
  return (
    <div className="container py-4 mt-4">
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <GermanicDateCard display={display}/>
        </div>

        <div className="col-12 col-lg-6">
          <MoonCard display={display}/>
        </div>
      </div>
    </div>
  );
}