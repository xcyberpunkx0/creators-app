import styles from "./bookings.module.css";
import { Portrait } from "./RequestCards";
import { Icon } from "@/components/ui/Icon";
import { money, start, today, day, range, type Booking } from "./seed";
import { durationLabel, minutesUntil } from "@/lib/clock";
import { useBookings } from "./Dashboard";
export function Upcoming({
  history = false,
  onDetails,
}: {
  history?: boolean;
  onDetails: (c: Booking) => void;
}) {
  const store = useBookings();
  const { now } = store;
  const calls = history ? store.history : store.upcoming;

  return (
    <>
      <div className={styles.listTitle}>
        <strong>
          {history ? "PAST CALLS" : "UPCOMING"} <b>{calls.length}</b>
        </strong>
      </div>
      <div className={styles.callList}>
        {calls.map((call, index) => (
          <div className={styles.callRow} key={call.id}>
            <div
              className={[styles.dateTile, today(call, now) && styles.today]
                .filter(Boolean)
                .join(" ")}
            >
              <small>
                {today(call, now)
                  ? "TODAY"
                  : day(start(call)).slice(0, 3).toUpperCase()}
              </small>
              <strong>{day(start(call)).split(" ").at(-1)}</strong>
            </div>
            <Portrait call={call} />
            <div>
              <h3>{call.name}</h3>
              <p>
                <Icon
                  name={
                    call.kind === "Video"
                      ? "upcoming-video-camera"
                      : "upcoming-phone"
                  }
                  width={12}
                  height={9}
                />
                {range(call)} · {call.kind} · {call.minutes} min ·{" "}
                {money(call.price)}
              </p>
            </div>
            <div className={styles.callAction}>
              {!history && index === 0 ? (
                <>
                  <Icon name="upcoming-clock" width={10} />
                  Starts in {durationLabel(minutesUntil(call.start, now))}
                </>
              ) : (
                <button onClick={() => onDetails(call)}>Details</button>
              )}
            </div>
            {!history && (
              <Icon name="upcoming-more-horizontal" width={17} height={16} />
            )}
          </div>
        ))}
      </div>
    </>
  );
}
