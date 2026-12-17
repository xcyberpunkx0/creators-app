import { useLayoutEffect, useRef, useState } from "react";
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
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const pop = panel.current!;
    const anchor = pop.parentElement!;
    function position() {
      pop.style.removeProperty("top");
      if (getComputedStyle(pop).position !== "absolute") return;
      const rect = pop.getBoundingClientRect();
      if (rect.bottom <= innerHeight - 12) return;
      const above = anchor.getBoundingClientRect().top - rect.height - 8;
      pop.style.top =
        (above >= 12
          ? -rect.height - 8
          : innerHeight -
            12 -
            rect.height -
            anchor.getBoundingClientRect().top) + "px";
    }
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, []);
  const { same, selected } = targets(week, source);
  const [picks, set] = useState(selected);
  const matches = days
    .filter((_, i) => i !== source && same[i])
    .map((d) => d.slice(0, 3));
  const summary =
    matches.length > 1
      ? matches.slice(0, -1).join(", ") + " and " + matches.at(-1)
      : matches[0];
  const title = "Copy " + days[source] + "’s hours to";
  return (
    <div ref={panel} role="dialog" aria-label={title} className={s.pop}>
      <h2>{title}</h2>
      <p>
        {week[source].enabled
          ? week[source].slots.map(label).join(", ")
          : "Unavailable"}
      </p>
      {week[source].enabled && summary && (
        <div className={s.matches}>
          {summary} already {matches.length === 1 ? "has" : "have"} these hours
          — nothing to copy there.
        </div>
      )}
      {week.map((d, i) =>
        i === source ? null : (
          <label key={days[i]}>
            <input
              className={s.check}
              type="checkbox"
              aria-label={days[i]}
              checked={(week[source].enabled && same[i]) || picks.includes(i)}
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
              {!week[source].enabled
                ? d.enabled
                  ? "Turns it off"
                  : "Unavailable"
                : same[i]
                  ? "Same hours"
                  : !d.enabled
                    ? "Turns it on"
                    : ""}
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
