import { useState, useRef } from "react";
import { Dialog } from "./Details";
import styles from "./bookings.module.css";
import { Portrait } from "./RequestCards";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { stage, money, start, today, day, range, type Booking } from "./seed";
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
  const { now, fixture, update } = store;
  const [menu, setMenu] = useState<string | undefined>(
    fixture === "C49" ? "meera" : undefined,
  );
  const [confirm, setConfirm] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function cancelAll() {
    update((old) => ({
      ...old,
      items: old.items.map((c) =>
        c.status === "confirmed" && stage(c, now) !== "ended"
          ? { ...c, status: "cancelled" }
          : c,
      ),
    }));
    setConfirm(false);
  }
  const calls = history ? store.history : store.upcoming;

  return (
    <>
      <div className={styles.listTitle}>
        <h2>
          {history ? "PAST CALLS" : "UPCOMING"} <b>{calls.length}</b>
        </h2>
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
              {stage(call, now) === "live" ? (
                <>
                  <span className={styles.live}>Live</span>
                  <Link
                    data-live
                    className={styles.join}
                    href={"/bookings/join/" + call.id}
                  >
                    <Icon name="join-camera" width={13} height={8} />
                    Join now
                  </Link>
                </>
              ) : stage(call, now) === "joinable" ? (
                <>
                  <span className={styles.starts}>
                    <Icon name="starts-clock" width={10} />
                    Starts in {minutesUntil(call.start, now)} min
                  </span>
                  <Link
                    className={styles.join}
                    href={"/bookings/join/" + call.id}
                  >
                    <Icon name="join-camera" width={13} height={8} />
                    Join
                  </Link>
                </>
              ) : !history && index === 0 ? (
                <>
                  <Icon name="upcoming-clock" width={10} />
                  Starts in {durationLabel(minutesUntil(call.start, now))}
                </>
              ) : (
                <button onClick={() => onDetails(call)}>Details</button>
              )}
            </div>
            {!history && (
              <div
                className={styles.more}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setMenu(undefined);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setMenu(undefined);
                    trigger.current?.focus();
                  }
                }}
              >
                <button
                  aria-label={"More for " + call.name}
                  aria-expanded={call.id === menu}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setMenu(call.id === menu ? undefined : call.id);
                  }}
                >
                  <Icon
                    name="upcoming-more-horizontal"
                    width={17}
                    height={16}
                  />
                </button>
                {menu === call.id && (
                  <button
                    className={styles.popover}
                    onClick={() => {
                      trigger.current?.focus();
                      setMenu(undefined);
                      setConfirm(true);
                    }}
                  >
                    Cancel all upcoming calls
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {confirm && (
        <Dialog
          onClose={() => {
            setConfirm(false);
            trigger.current?.focus();
          }}
        >
          <h2 id="booking-title">Cancel all upcoming calls?</h2>
          <footer>
            <button onClick={() => setConfirm(false)}>Keep calls</button>
            <button onClick={cancelAll}>Cancel all upcoming calls</button>
          </footer>
        </Dialog>
      )}
    </>
  );
}
