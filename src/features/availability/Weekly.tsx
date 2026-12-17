import { Icon } from "@/components/ui/Icon";
import { days, label, type Hours } from "./model";
import s from "./availability.module.css";
export function Weekly({
  week,
  change,
}: {
  week: Hours[];
  change: (week: Hours[]) => void;
}) {
  function update(i: number, day: Hours) {
    change(week.map((d, index) => (index === i ? day : d)));
  }
  return (
    <section className={s.week}>
      <h2>Weekly hours</h2>
      <p>
        Set when you’re free. Fans and brands book from these hours — you
        approve every request. Brand calls follow your AI agent’s hours while
        it’s on.
      </p>
      {week.map((day, i) => (
        <div key={days[i]} className={s.day} role="group" aria-label={days[i]}>
          <label>
            <input
              className={s.check}
              type="checkbox"
              checked={day.enabled}
              onChange={() => update(i, { ...day, enabled: !day.enabled })}
            />
            {days[i]}
          </label>
          <div className={s.slots}>
            {day.enabled ? (
              <>
                {day.slots.map((slot) => (
                  <button className={s.slot} key={slot.start}>
                    {label(slot)}
                  </button>
                ))}
                <button
                  className={s.plus}
                  aria-label={"Add hours for " + days[i]}
                >
                  <Icon name="availability-add-hours" width={8} />
                </button>
              </>
            ) : (
              "Unavailable"
            )}
          </div>
          <button
            className={s.copy}
            aria-label={"Copy " + days[i] + "’s hours"}
          >
            Copy
          </button>
        </div>
      ))}
      <div className={s.note}>
        <Icon name="booking-rules-shield" width={14} />
        Changes to your hours only apply to new bookings — calls already booked
        won’t change. Every request needs your approval, and unanswered requests
        expire after 48h or 2h before the call.
      </div>
    </section>
  );
}
