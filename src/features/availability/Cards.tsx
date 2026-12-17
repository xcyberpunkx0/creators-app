import { Calendar } from "./Calendar";
import { useBookings } from "../bookings/Dashboard";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { type Schedule, rules, defaults } from "./model";
import s from "./availability.module.css";
const month = (date: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(
    Date.parse(date),
  );
export function Cards({
  draft,
  patch,
}: {
  draft: Schedule;
  patch: (value: Partial<Schedule>) => void;
}) {
  const { fixture } = useBookings();
  const [open, setOpen] = useState(fixture === "C27");
  return (
    <aside className={s.cards}>
      <section>
        <h2>Unavailable days</h2>
        <p>
          No one can book you on these days. If your AI agent is on, it still
          takes brand calls.
        </p>
        {draft.ranges.map((r) => (
          <div key={r.start} className={s.range}>
            <b>
              <small>{month(r.start)}</small>
              {Number(r.start.slice(-2))}
              {r.start !== r.end &&
                "–" +
                  (month(r.end) !== month(r.start) ? month(r.end) + " " : "") +
                  Number(r.end.slice(-2))}
            </b>
            <div>
              <strong>{r.note}</strong>Unavailable all day
            </div>
            <button
              aria-label={"Remove " + (r.note || r.start)}
              onClick={() =>
                patch({ ranges: draft.ranges.filter((item) => item !== r) })
              }
            >
              <Icon name="unavailable-remove" width={10} />
            </button>
          </div>
        ))}
        {open && (
          <Calendar
            draft={draft}
            close={() => setOpen(false)}
            add={(range) => {
              patch({
                ranges: [...draft.ranges, range].sort((a, b) =>
                  a.start.localeCompare(b.start),
                ),
              });
              setOpen(false);
            }}
          />
        )}
        <button onClick={() => setOpen(true)} className={s.add}>
          Add unavailable days
        </button>
      </section>
      <section className={s.rules}>
        <h2>Booking rules</h2>
        <p>Recommended settings — most creators keep these.</p>
        {rules.map((r) => (
          <label key={r.key}>
            {r.label}
            <select
              aria-label={r.label}
              value={draft[r.key]}
              onChange={(e) => patch({ [r.key]: Number(e.target.value) })}
            >
              {r.options.map((n) => (
                <option key={n} value={n}>
                  {n / r.factor}{" "}
                  {n === 60 && r.key === "notice" ? "hour" : r.unit}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button onClick={() => patch(defaults)}>
          {fixture === "C26b" ? "Reset" : "Reset to recommended"}
        </button>
      </section>
      <section className={s.barter}>
        <h2>Barter collaborations</h2>
        <p>
          Whether brands can offer you a product-exchange deal instead of a paid
          one — based on your Instagram follower count.
        </p>
        <strong>Available to you — under 10,000 Instagram followers</strong>
        <p>
          AI never takes a barter call, even if your AI agent is on. You’ll
          handle those yourself.
        </p>
      </section>
    </aside>
  );
}
const address = "https://creator.link/aisha";
export function BookingLink() {
  const [status, setStatus] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus("Copy"), 2000);
  }
  return (
    <div className={s.pill}>
      <Icon name="booking-link-globe" width={14} />
      <div>
        Your booking page<strong>creator.link/aisha</strong>
      </div>
      <button onClick={copy}>{status}</button>
      <a target="_blank" rel="noreferrer" href={address}>
        <Icon name="booking-link-open-white" width={8} />
        Open
      </a>
    </div>
  );
}
