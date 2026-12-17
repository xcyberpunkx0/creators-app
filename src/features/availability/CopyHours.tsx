import { useState } from "react";
import { targets, days, label, type Hours } from "./model";
import s from "./availability.module.css";
export function CopyHours({
  week,
  source,
  close,
  apply,
}: {
  week: Hours[];
  source: number;
  close: () => void;
  apply: (selected: number[]) => void;
}) {
  const { same, selected } = targets(week, source);
  const [picks, set] = useState(selected);
  const title = "Copy " + days[source] + "’s hours to";
  return (
    <div role="dialog" aria-label={title} className={s.pop}>
      <h2>{title}</h2>
      <p>
        {week[source].enabled
          ? week[source].slots.map(label).join(", ")
          : "Unavailable"}
      </p>
      {week.map((d, i) =>
        i === source ? null : (
          <label key={days[i]}>
            <input
              className={s.check}
              type="checkbox"
              aria-label={days[i]}
              checked={same[i] || picks.includes(i)}
              disabled={same[i]}
              onChange={(e) =>
                set(
                  e.target.checked
                    ? [...picks, i]
                    : picks.filter((n) => n !== i),
                )
              }
            />
            {days[i]}
            <small>
              {same[i] ? "Same hours" : !d.enabled ? "Turns it on" : ""}
            </small>
          </label>
        ),
      )}
      <small>Replaces the hours on the days you pick.</small>
      <footer>
        <button onClick={close}>Cancel</button>
        <button disabled={!picks.length} onClick={() => apply(picks)}>
          Copy to {picks.length === 1 ? days[picks[0]] : picks.length + " days"}
        </button>
      </footer>
    </div>
  );
}
