import { useState } from "react";
import { CopyHours } from "./CopyHours";
import { copyHours } from "./model";
import { Editor } from "./Editor";
import { useBookings } from "../bookings/Dashboard";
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
  const { fixture } = useBookings();
  const [source, setSource] = useState<number | undefined>(
    fixture === "C26" ? 0 : fixture === "C26b" ? 1 : undefined,
  );
  const [edit, setEdit] = useState<{ day: number; slot?: number } | undefined>(
    fixture === "C25" ? { day: 0 } : undefined,
  );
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
              onChange={() => {
                setEdit(undefined);
                update(i, { ...day, enabled: !day.enabled });
              }}
            />
            {days[i]}
          </label>
          <div className={s.slots}>
            {day.enabled ? (
              <>
                {day.slots.map((slot, index) => (
                  <button
                    onClick={() => setEdit({ day: i, slot: index })}
                    className={s.slot}
                    key={slot.start}
                  >
                    {label(slot)}
                  </button>
                ))}
                {edit?.day === i ? (
                  <Editor
                    key={edit.slot ?? "new"}
                    fixture={fixture === "C25"}
                    slots={day.slots}
                    index={edit.slot}
                    close={() => setEdit(undefined)}
                    save={(slots) => {
                      update(
                        i,
                        slots.length
                          ? { enabled: true, slots }
                          : { ...day, enabled: false },
                      );
                      setEdit(undefined);
                    }}
                  />
                ) : (
                  <button
                    onClick={() => setEdit({ day: i })}
                    className={s.plus}
                    aria-label={"Add hours for " + days[i]}
                  >
                    <Icon name="availability-add-hours" width={8} />
                  </button>
                )}
              </>
            ) : (
              "Unavailable"
            )}
          </div>
          <div
            className={s.anchor}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSource(undefined);
                e.currentTarget.querySelector("button")?.focus();
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setSource(undefined);
            }}
          >
            <button
              aria-expanded={source === i}
              onClick={() => {
                setEdit(undefined);
                setSource(source === i ? undefined : i);
              }}
              className={s.copy}
              aria-label={"Copy " + days[i] + "’s hours"}
            >
              Copy
            </button>
            {source === i && (
              <CopyHours
                source={i}
                week={week}
                close={() => setSource(undefined)}
                apply={(selected) => {
                  change(copyHours(week, i, selected));
                  setSource(undefined);
                }}
              />
            )}
          </div>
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
