"use client";
import { money } from "../bookings/seed";
import { requestExit, useNavigationGuard } from "@/lib/navigation-guard";
import { Leave } from "./Leave";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useBookings } from "../bookings/Dashboard";
import {
  saveSchedule,
  revised,
  copyHours,
  initial,
  dirty,
  zones,
  type Schedule,
} from "./model";
import { Weekly } from "./Weekly";
import { Cards, BookingLink } from "./Cards";
import s from "./availability.module.css";

export function Availability({ tabs = false }: { tabs?: boolean }) {
  const [pricing, setPricing] = useState(false);
  const { saved, fixture, identity, setSaved, data } = useBookings();
  const [base] = useState(
    () => saved ?? (fixture === "C40b" ? revised() : initial()),
  );
  const [draft, setDraft] = useState<Schedule>(() =>
    fixture === "C40"
      ? revised()
      : fixture === "C26b"
        ? { ...base, weekly: copyHours(base.weekly, 0, [1, 2, 3, 4]) }
        : base,
  );
  const [saving, setSaving] = useState(fixture === "C40");
  const busy = useRef(false);
  const [feedback, notify] = useState<"saved" | "failed" | undefined>(
    fixture === "C40b" ? "saved" : undefined,
  );
  useEffect(() => {
    if (!feedback || fixture) return;
    const timer = setTimeout(() => notify(undefined), 4000);
    return () => clearTimeout(timer);
  }, [feedback, fixture]);
  async function save() {
    if (busy.current || saving) return false;
    busy.current = true;
    setSaving(true);
    notify(undefined);
    try {
      const value = await saveSchedule(identity, draft, !!fixture);
      setSaved(value);
      notify("saved");
      return true;
    } catch {
      notify("failed");
      return false;
    } finally {
      setSaving(false);
      busy.current = false;
    }
  }
  function patch(changes: Partial<Schedule>) {
    notify(undefined);
    setDraft((old) => ({ ...old, ...changes }));
  }
  const changed =
    fixture === "C42" ||
    fixture === "C41" ||
    fixture === "C27" ||
    fixture === "C25" ||
    fixture === "C26" ||
    dirty(saved ?? base, draft);
  const { pending, stay, proceed } = useNavigationGuard(
    !fixture && changed,
    fixture === "C42"
      ? { run: () => setPricing(true), tab: true }
      : fixture === "C41"
        ? { run: () => {} }
        : undefined,
  );
  async function leave(persist: boolean) {
    if (saving) return;
    if (persist && !(await save())) {
      stay();
      return;
    }
    if (!persist) setDraft(saved ?? base);
    notify(undefined);
    proceed();
  }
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
        <label className={s.zone} inert={saving}>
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
        <button
          className={s.primary}
          onClick={() => void save()}
          aria-busy={saving}
          disabled={!changed || saving}
        >
          {saving ? "Saving…" : "Save availability"}
        </button>
      </header>
      {tabs && (
        <nav className={s.tabs}>
          <button aria-pressed={!pricing} onClick={() => setPricing(false)}>
            <Icon name="availability-calendar-white" width={14} />
            Availability
          </button>
          <button
            aria-pressed={pricing}
            onClick={() => requestExit(() => setPricing(true), true)}
          >
            <Icon name="pricing-circle-dollar" width={14} />
            Pricing
          </button>
        </nav>
      )}
      {pricing ? (
        <section className={s.week}>
          <h2>Pricing</h2>
          {["Video", "Voice"].map((kind) => {
            const example = data.items.find((item) => item.kind === kind);
            return (
              example && (
                <p key={kind}>
                  {kind} · {example.minutes} min · {money(example.price)}
                </p>
              )
            );
          })}
        </section>
      ) : (
        <div className={s.columns} inert={saving}>
          <Weekly week={draft.weekly} change={(weekly) => patch({ weekly })} />
          <Cards draft={draft} patch={patch} />
        </div>
      )}
      {fixture !== "C40b" && <BookingLink />}
      {pending && (
        <Leave tab={pending.tab} stay={stay} saving={saving} leave={leave} />
      )}
      {feedback === "saved" && (
        <div role="status" className={s.success}>
          <Icon name="decline-toast-checkmark" width={16} height={12} />
          Availability saved · Your booked calls stay as they are
        </div>
      )}
      {feedback === "failed" && (
        <div className={s.error} role="alert">
          Couldn’t save availability. Try again.
        </div>
      )}
    </main>
  );
}
