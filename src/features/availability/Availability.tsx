"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useBookings } from "../bookings/Dashboard";
import { copyHours, initial, dirty, zones, type Schedule } from "./model";
import { Weekly } from "./Weekly";
import { Cards, BookingLink } from "./Cards";
import s from "./availability.module.css";

export function Availability({ tabs = false }: { tabs?: boolean }) {
  const { saved, fixture } = useBookings();
  const [base] = useState(() => saved ?? initial());
  const [draft, setDraft] = useState<Schedule>(() =>
    fixture === "C26b"
      ? { ...base, weekly: copyHours(base.weekly, 0, [1, 2, 3, 4]) }
      : base,
  );
  function patch(changes: Partial<Schedule>) {
    setDraft((old) => ({ ...old, ...changes }));
  }
  const changed =
    fixture === "C27" ||
    fixture === "C25" ||
    fixture === "C26" ||
    dirty(saved ?? base, draft);
  return (
    <main className={s.main} data-frame={fixture}>
      <Link className={s.back} href="/bookings">
        <Icon name="availability-arrow-left" width={12} height={10} />
        Bookings
      </Link>
      <header className={s.head}>
        <div>
          <h1>{tabs ? "Availability & pricing" : "Availability"}</h1>
          <p>Set when people can book you, and what your calls cost.</p>
        </div>
        <label className={s.zone}>
          <Icon name="timezone-globe" width={12} />
          <select
            aria-label="Timezone"
            value={draft.zone}
            onChange={(e) => patch({ zone: e.target.value })}
          >
            {Object.entries(zones).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <Icon name="timezone-chevron-down" width={8} height={5} />
        </label>
        <button className={s.primary} disabled={!changed}>
          Save availability
        </button>
      </header>
      {tabs && (
        <nav className={s.tabs}>
          <button aria-pressed>
            <Icon name="availability-calendar-white" width={14} />
            Availability
          </button>
          <button>
            <Icon name="pricing-circle-dollar" width={14} />
            Pricing
          </button>
        </nav>
      )}
      <div className={s.columns}>
        <Weekly week={draft.weekly} change={(weekly) => patch({ weekly })} />
        <Cards draft={draft} patch={patch} />
      </div>
      <BookingLink />
    </main>
  );
}
