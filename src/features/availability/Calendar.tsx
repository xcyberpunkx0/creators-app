import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { calendarMonth, dayMs, dateKey } from "@/lib/clock";
import { useBookings } from "../bookings/Dashboard";
import { start, end } from "../bookings/seed";
import { type Dates, type Schedule } from "./model";
import { Dialog } from "./Dialog";
import s from "./availability.module.css";
const format = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(Date.parse(date));
export function Calendar({
  draft,
  close,
  add,
}: {
  draft: Schedule;
  close: () => void;
  add: (r: Dates) => void;
}) {
  const { calls, now, fixture } = useBookings();
  const sample = fixture === "C27";
  const today = dateKey(sample ? now + 7 * dayMs : now, draft.zone);
  const [offset, move] = useState(0);
  const [from, setFrom] = useState(sample ? "2026-10-20" : "");
  const [to, setTo] = useState(sample ? "2026-10-22" : "");
  const [note, setNote] = useState(sample ? "Goa shoot" : "");
  const { first, blanks, dates } = calendarMonth(today, offset);
  const last = to || from;
  const count = (Date.parse(last) - Date.parse(from)) / dayMs + 1;
  const clash = (a: string, b: string) =>
    draft.ranges.some((r) => r.start <= b && r.end >= a);
  const valid = !!from && from >= today && !clash(from, last);
  const affected = calls.filter((c) => {
    const day = dateKey(start(c), draft.zone);
    return end(c) > now && day >= from && day <= last;
  });
  function pick(value: string) {
    if (to || !from) {
      setFrom(value);
      setTo("");
    } else {
      setFrom(value < from ? value : from);
      setTo(value < from ? from : value);
    }
  }
  return (
    <Dialog calendar close={close}>
      <header>
        <div>
          <h2 tabIndex={-1} id="availability-title">
            Add unavailable days
          </h2>
          <p>
            Pick the days you’re not available. No one can book you on these
            days.
          </p>
        </div>
        <button aria-label="Close" onClick={close}>
          <Icon name="unavailable-modal-close" width={12} />
        </button>
      </header>
      <section className={s.month}>
        <header>
          <button
            aria-label="Previous month"
            disabled={offset === 0}
            onClick={() => move(offset - 1)}
          >
            <Icon name="calendar-month-chevron-left" width={6} height={10} />
          </button>
          {new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }).format(first)}
          <button aria-label="Next month" onClick={() => move(offset + 1)}>
            <Icon name="calendar-month-chevron-right" width={6} height={10} />
          </button>
        </header>
        <div className={s.grid}>
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
            <span key={day}>{day}</span>
          ))}
          {dates.map((v, i) => (
            <button
              key={v}
              style={!i ? { gridColumnStart: blanks + 1 } : undefined}
              disabled={v < today || clash(v, v)}
              data-old={v < today}
              aria-label={format(v)}
              aria-pressed={v >= from && v <= last}
              data-start={v === from}
              data-end={v === last}
              onClick={() => pick(v)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        {draft.ranges
          .filter(
            (r) => r.start <= dates[dates.length - 1] && r.end >= dates[0],
          )
          .map((r) => (
            <small key={r.start}>
              {format(r.start).slice(5)}
              {r.end !== r.start &&
                "–" +
                  (r.start.slice(0, 7) === r.end.slice(0, 7)
                    ? Number(r.end.slice(-2))
                    : format(r.end).slice(5))}{" "}
              is already unavailable{r.note && " (" + r.note + ")"}
            </small>
          ))}
      </section>
      {from && (
        <div className={s.selection}>
          <Icon name="unavailable-date-calendar" width={12} />
          {format(from)}
          {from !== last && " – " + format(last)} · {count}{" "}
          {count === 1 ? "day" : "days"} unavailable
        </div>
      )}
      {from && !valid && (
        <p role="alert">This range includes unavailable days.</p>
      )}
      <label>
        Note for yourself (optional)
        <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      {affected.length > 0 && (
        <section className={s.warning}>
          <strong>
            <Icon name="booked-calls-warning" width={14} />
            {affected.length} booked{" "}
            {affected.length === 1 ? "call falls" : "calls fall"} on these days
          </strong>
          {affected.map((c) => (
            <div key={c.id}>
              <b>{c.name}</b>
              {format(dateKey(start(c), draft.zone))} ·{" "}
              {new Intl.DateTimeFormat("en-US", {
                timeZone: draft.zone,
                hour: "numeric",
                minute: "2-digit",
              }).format(start(c))}{" "}
              · {c.kind}
            </div>
          ))}
          <p>
            These calls stay booked. If you can’t make one, cancel it from
            Upcoming — they’ll get your booking link to pick another time.
          </p>
        </section>
      )}
      <footer>
        <button onClick={close}>Cancel</button>
        <button
          className={s.primary}
          disabled={!valid}
          onClick={() => add({ start: from, end: last, note: note.trim() })}
        >
          Add unavailable days
        </button>
      </footer>
    </Dialog>
  );
}
