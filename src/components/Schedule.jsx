import schedule from "../data/schedule.js";

function Schedule() {
    return (
        <section className="schedule-section">
            <h1>Event Schedule</h1>
            <p className="schedule-note">January 23–24, 2027 · Pacific Time · Schedule subject to change.</p>
            <div className="schedule-days">
                {schedule.map(({ day, events }) => (
                    <div className="schedule-day" key={day}>
                        <h2>{day}</h2>
                        <ul>
                            {events.map(([time, event]) => (
                                <li key={time + event}>
                                    <span className="schedule-time">{time}</span>
                                    <span>{event}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Schedule;
