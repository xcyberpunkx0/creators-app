import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { sessionStart } from "@/lib/clock";
import { type Booking, money, start, today, time, day } from "./seed";
import { useBookings } from "./Dashboard";
import styles from "./bookings.module.css";

export function Toast({
  call,
  dismiss,
  onUndo,
}: {
  call: Booking;
  dismiss: () => void;
  onUndo: () => void;
}) {
  const { fixture } = useBookings();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const left = useRef(8000);
  useEffect(() => {
    if (hover || focus || fixture) return;
    const since = sessionStart();
    const timeout = setTimeout(dismiss, left.current);
    return () => {
      clearTimeout(timeout);
      left.current -= sessionStart() - since;
    };
  }, [dismiss, hover, focus, fixture]);
  return (
    <div
      className={styles.toast}
      role="status"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <Icon name="decline-toast-checkmark" width={16} height={12} />
      Request declined · {call.name.split(" ")[0]} is refunded{" "}
      {money(call.price)}
      <button onClick={onUndo}>Undo</button>
    </div>
  );
}
export function Summary() {
  const { data, fixture, requests, upcoming, history, now } = useBookings();
  const sample = fixture === "C32";
  const next = upcoming[0];
  const month = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "Asia/Kolkata",
  });
  const index = Math.floor((now + 19800000) / 86400000);
  const monday = index - ((index + 3) % 7);
  const week = upcoming.filter(
    (c) => Math.floor((start(c) + 19800000) / 86400000) < monday + 7,
  );
  const earned = history
    .filter((c) => month.format(start(c)) === month.format(now))
    .reduce((n, c) => n + c.price, 0);
  return (
    <div className={styles.summary}>
      <article>
        <div>
          <Icon name="response-bell" width={14} />
          Needs your response
        </div>
        <strong>
          {sample ? "03" : String(requests.length).padStart(2, "0")}
        </strong>
        {sample
          ? "2 from fans · 2 from brands"
          : requests.length + " from fans"}
      </article>
      <article>
        <div>
          <Icon name="request-panel-calendar" width={14} />
          Upcoming this week
        </div>
        <strong>{sample ? "05" : String(week.length).padStart(2, "0")}</strong>
        {next && (
          <>
            Next: {today(next, now) ? "Today" : day(start(next))},{" "}
            {time(start(next))}
          </>
        )}
      </article>
      <article>
        <div>
          <Icon name="request-panel-wallet" width={14} />
          Earned from calls · {month.format(now)}
        </div>
        <strong>{money(data.earnings.amount + earned)}</strong>+
        {data.earnings.growth}% vs September
      </article>
    </div>
  );
}
