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
      phase === "joinable" &&
      (until === undefined || (until >= 0 && until <= now))
    );
  });
  if (!call) return null;
  const key = call.id + "." + stage(call, now);
  function hide(until: number) {
    update((old) => ({
      ...old,
      reminders: { ...old.reminders, [key]: until },
    }));
  }
  return (
    <aside
      className={styles.notice}
      aria-label="Call notification"
      aria-live="polite"
    >
      <header>
        <b>{call.name[0]}</b>
        <div>
          <strong>STARTS IN {minutesUntil(call.start, now)} MIN</strong>
          <h3>Your call with {call.name.split(" ")[0]} is coming up</h3>
          <p>
            {call.name} · {call.kind} · {call.minutes} min
          </p>
        </div>
        <button aria-label="Dismiss" onClick={() => hide(-1)}>
          <Icon name="request-panel-close" width={10} />
        </button>
      </header>
      <footer>
        <button onClick={() => hide(now + 300000)}>Remind me in 5 min</button>
        <Link href={"/bookings/join/" + call.id}>Open lobby</Link>
      </footer>
    </aside>
  );
}
