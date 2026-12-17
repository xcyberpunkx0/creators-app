import { useState, useLayoutEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { clockLabel, fits, sorted, type Slot } from "./model";
import s from "./availability.module.css";
function Times({
  value,
  end,
  select,
  used,
}: {
  value: number;
  end: boolean;
  select: (v: number) => void;
  used: (v: number) => boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current!.dataset.ready = "true";
    ref.current!.scrollTop = (value / 30 - 2 - Number(end)) * 33;
  }, [value, end]);
  return (
    <div className={s.times}>
      <div ref={ref}>
        {Array.from({ length: 48 }, (_, i) => (i + Number(end)) * 30).map(
          (v) => (
            <button
              key={v}
              aria-pressed={value === v}
              disabled={used(v)}
              onClick={() => select(v)}
            >
              {clockLabel(v)}
              {used(v) ? (
                <small>In use</small>
              ) : (
                v === value && (
                  <Icon
                    name="availability-checkbox-checkmark"
                    width={10}
                    height={8}
                  />
                )
              )}
            </button>
          ),
        )}
      </div>
      <p>Times already in your hours are greyed out.</p>
    </div>
  );
}
export function Editor({
  slots,
  index,
  close,
  save,
  fixture,
}: {
  slots: Slot[];
  index?: number;
  close: () => void;
  save: (slots: Slot[]) => void;
  fixture: boolean;
}) {
  const others = slots.filter((_, i) => i !== index);
  const from = Math.min(1320, slots[slots.length - 1].end + 60);
  const [slot, set] = useState<Slot>(
    index === undefined ? { start: from, end: from + 120 } : slots[index],
  );
  const [open, toggle] = useState<keyof Slot | undefined>(
    fixture ? "start" : undefined,
  );
  const valid = fits(others, slot);
  return (
    <div className={s.editLine}>
      <div
        className={s.editor}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (open) {
              e.currentTarget
                .querySelector<HTMLButtonElement>("button[aria-expanded=true]")
                ?.focus();
              toggle(undefined);
            } else close();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(undefined);
        }}
      >
        {(["start", "end"] as const).map((k) => (
          <div className={s.choice} key={k}>
            <button
              aria-label={
                (k === "start" ? "Start time" : "End time") +
                " " +
                clockLabel(slot[k])
              }
              aria-expanded={open === k}
              onClick={() => toggle(open === k ? undefined : k)}
            >
              {clockLabel(slot[k])}
              <Icon name="booking-rule-chevron-down" width={8} height={5} />
            </button>
            {open === k && (
              <Times
                value={slot[k]}
                end={k === "end"}
                used={(v) =>
                  others.some((o) =>
                    k === "start"
                      ? v >= o.start && (v < o.end || (fixture && v === o.end))
                      : v > o.start && v <= o.end,
                  )
                }
                select={(v) => {
                  set({ ...slot, [k]: v });
                  toggle(undefined);
                }}
              />
            )}
          </div>
        ))}
        <button
          aria-label="Confirm hours"
          className={s.confirm}
          disabled={!valid}
          onClick={() => save(sorted([...others, slot]))}
        >
          <Icon name="accept-checkmark" width={12} height={9} />
        </button>
        <button aria-label="Cancel hours" onClick={close}>
          <Icon name="unavailable-remove" width={10} />
        </button>
      </div>
      {index !== undefined && (
        <button onClick={() => save(others)}>Remove</button>
      )}
      {!valid && (
        <small role="alert">
          {slot.end <= slot.start
            ? "End time must be after start time."
            : "In use"}
        </small>
      )}
    </div>
  );
}
