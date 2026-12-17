import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { minutesUntil } from "@/lib/clock";
import { useBookings } from "./Dashboard";
import { stage } from "./seed";
import styles from "./home.module.css";
export function Notification() {
  const { now, upcoming, data, update } = useBookings();
  const call = upcoming.find((c) => {
    const phase = stage(c, now);
    const until = data.reminders[c.id + "." + phase];
    return (
      (phase === "joinable" || phase === "live") &&
      (until === undefined || (until >= 0 && until <= now))
    );
  });
  if (!call) return null;
  const live = stage(call, now) === "live";
  const key = call.id + "." + stage(call, now);
  function hide(until: number) {
    update((old) => ({
      ...old,
      reminders: { ...old.reminders, [key]: until },
    }));
  }
  return (
    <aside
      data-live={live}
      className={styles.notice}
      aria-label="Call notification"
      aria-live="polite"
    >
      <header>
        <b>{call.name[0]}</b>
        <div>
          {live ? (
            <>
              <strong>LIVE NOW</strong>
              <h3>
                {call.name.split(" ")[0]} is waiting — your call has started
              </h3>
            </>
          ) : (
            <>
              <strong>STARTS IN {minutesUntil(call.start, now)} MIN</strong>
              <h3>Your call with {call.name.split(" ")[0]} is coming up</h3>
            </>
          )}
          <p>
            {call.name} · {call.kind} · {call.minutes} min
          </p>
        </div>
        <button
          aria-label={live ? "Close" : "Dismiss"}
          onClick={() => hide(-1)}
        >
          <Icon name="request-panel-close" width={10} />
        </button>
      </header>
      <footer>
        {live ? (
          <button onClick={() => hide(-1)}>Dismiss</button>
        ) : (
          <button onClick={() => hide(now + 300000)}>Remind me in 5 min</button>
        )}
        <Link href={"/bookings/join/" + call.id}>
          <Icon name="join-camera" width={13} height={8} />
          {live ? "Join now" : "Open lobby"}
        </Link>
      </footer>
    </aside>
  );
}
