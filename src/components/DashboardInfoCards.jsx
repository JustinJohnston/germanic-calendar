import { useState, useEffect, useRef } from "react";
import nightStartIcon from "../assets/moon-star.svg";
import weekStartIcon from "../assets/calendar-weeks.svg";
import monthStartIcon from "../assets/calendar-range.svg";
import yearStartIcon from "../assets/sun-moon.svg";

export default function DashboardInfoCards () {
    const [openCards, setOpenCards] = useState({});
    const dashboardRef = useRef(null);
    const hasOpenCard = Object.values(openCards).some(Boolean);

    function toggleCard(cardId) {
        setOpenCards(prev => (prev[cardId] ? {} : { [cardId]: true }));
    }

    useEffect(() => {
        if (!hasOpenCard) return;

        function handleOutsideClick(event) {
            const dashboard = dashboardRef.current;

            if (dashboard && !dashboard.contains(event.target)) {
                setOpenCards({});
            }
        }

        document.addEventListener("click", handleOutsideClick);
        return () => document.removeEventListener("click", handleOutsideClick);
    }, [hasOpenCard]);

    return (
        <section className="info-card-dashboard container py-3" ref={dashboardRef}>
            <div className="row gy-3 gx-3">
                <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="info-card rounded-3">

                        <button
                            type="button"
                            className="info-card-header"
                            onClick={() => toggleCard("night")}
                            aria-expanded={!!openCards.night}
                            aria-controls="night-reckoning-content"
                        >
                            <img
                                src={nightStartIcon}
                                alt=""
                                width={24}
                            />

                            <div className="info-card-heading">
                                <h3>Night Reckoning</h3>
                                <span>What is a Germanic Night?</span>
                            </div>

                            <span className="info-card-chevron">
                                {openCards.night ? "−" : "+"}
                            </span>
                        </button>

                        <div
                            id="night-reckoning-content"
                            className="info-card-content"
                            hidden={!openCards.night}
                        >
                            <p>
                                "They reckon not by the number of days, as we do, 
                                but by nights. Thus they fix their appointments, 
                                thus they make their agreements: the night is 
                                regarded as leading the day."
                                <br></br>
                                - Tacitus, Germania
                                <br></br>
                                <br></br>
                                This calendar uses night reckoning that starts 
                                from first darkness after sunset to the darkness after
                                sunset the next day rather than midnight to midnight. 
                                Thus, Tuesday would begin at
                                the first darkness of Monday night. The specific
                                darkness boundary is calculated based on the astronomical
                                "nautical twilight" for the location selected. For locations
                                where the Sun does not set below the horizon, the night boundary 
                                is determined by "nattmal" rule based on traditional Icelandic reckoning.
                            </p>
                        </div>

                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="info-card rounded-3">

                        <button
                            type="button"
                            className="info-card-header"
                            onClick={() => toggleCard("week")}
                            aria-expanded={!!openCards.week}
                            aria-controls="week-reckoning-content"
                        >
                            <img
                                src={weekStartIcon}
                                alt=""
                                width={24}
                            />

                            <div className="info-card-heading">
                                <h3>Week Reckoning</h3>
                                <span>The Germanic Week System</span>
                            </div>

                            <span className="info-card-chevron">
                                {openCards.week ? "−" : "+"}
                            </span>
                        </button>

                        <div
                            id="week-reckoning-content"
                            className="info-card-content"
                            hidden={!openCards.week}
                        >
                            <p>
                                This calendar uses modern 
                                Anglicized spelling for weekday 
                                names following West Germanic tradition.
                                <br></br>
                                <br></br>
                                The week reckoning of this calendar counts 
                                to and from significant lunar events (Yuleblote, Easterblote, 
                                Midsummersblote, and Winter Nights Blote) in 
                                terms of weeks (7 nights)
                                similar to Icelandic reckoning. Thus, you will notice
                                that the night that starts a week count changes rather than
                                always starting with Moonsday or another fixed day. The week itself can
                                be considered to start on Moonsday or Sunnasday always, but the count
                                displayed depends on the night that held the event it counts from
                                or towards. This is experimental and based off the Icelandic system
                                but in lunar time. 
                            </p>
                        </div>

                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="info-card rounded-3">

                        <button
                            type="button"
                            className="info-card-header"
                            onClick={() => toggleCard("month")}
                            aria-expanded={!!openCards.month}
                            aria-controls="month-reckoning-content"
                        >
                            <img
                                src={monthStartIcon}
                                alt=""
                                width={24}
                            />

                            <div className="info-card-heading">
                                <h3>Month Reckoning</h3>
                                <span>Monthly Night Counting</span>
                            </div>

                            <span className="info-card-chevron">
                                {openCards.month ? "−" : "+"}
                            </span>
                        </button>

                        <div
                            id="month-reckoning-content"
                            className="info-card-content"
                            hidden={!openCards.month}
                        >
                            <p>
                                Names are modern Anglicized versions of the Old English 
                                month names. Old English names are below the modern version.
                                <br></br>
                                <br></br>
                                The night count is a medieval-styled system reckoning 
                                the age of the moon in order to present a lunar month 
                                based on the course of the moon. Night 1 is the young 
                                waxing crescent while night 29/30 is the darkmoon. This allows
                                one to be able to reckon when the darkmoon and fullmoon occur.
                                The fullmoon will fall on either night 14 or 15 and the length of the
                                month depends on which night the fullmoon falls on. If night 14, then the month
                                is 29 nights long. If night 15, then the month is 30 nights long.
                            </p>
                        </div>

                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="info-card rounded-3">

                        <button
                            type="button"
                            className="info-card-header"
                            onClick={() => toggleCard("year")}
                            aria-expanded={!!openCards.year}
                            aria-controls="year-reckoning-content"
                        >
                            <img
                                src={yearStartIcon}
                                alt=""
                                width={24}
                            />

                            <div className="info-card-heading">
                                <h3>Leap Years</h3>
                                <span>Calculating Leap Years</span>
                            </div>

                            <span className="info-card-chevron">
                                {openCards.year ? "−" : "+"}
                            </span>
                        </button>

                        <div
                            id="year-reckoning-content"
                            className="info-card-content"
                            hidden={!openCards.year}
                        >
                            <p>
                                Leap years are determined by rules discerned from 
                                traditional, observational reckoning, where the 
                                moon's phase is observed at the winter solstice 
                                to determine if the calendar needs an added month 
                                the following summer to stay aligned with the solar 
                                year. Using the month night reckoning system to 
                                calculate the moon's age, the calendar checks if 
                                the solstice falls on Ereryule night 19 or later. 
                                If so, then the following year will need an added 
                                month in summer. Without such reckoning, the calendar 
                                could not correctly keep with seasonal changes.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
