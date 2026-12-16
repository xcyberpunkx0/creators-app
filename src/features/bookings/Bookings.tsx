"use client";
import styles from "./bookings.module.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { readSession } from "@/lib/session";
import {
  controlledClock,
  liveClock,
  minutesUntil,
  durationLabel,
} from "@/lib/clock";
import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { RequestCards } from "./RequestCards";
import { Upcoming } from "./Upcoming";
import { calls } from "./seed";

export function Bookings({ fixture = false }: { fixture?: boolean }) {
  const router = useRouter();
  const [now, setNow] = useState<number | null>(
    fixture ? controlledClock().now() : null,
  );
  useEffect(() => {
    if (fixture) return;
    const session = readSession(sessionStorage);
    if (!session) {
      router.replace("/auth");
      return;
    }
    const clock = liveClock(session.startedAt);
    const update = () => setNow(clock.now());
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 15000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [fixture, router]);
  if (now === null) return <main aria-busy="true" />;
  const remaining = durationLabel(
    Math.max(0, minutesUntil(calls[0].start, now)),
  );
  return (
    <div className={styles.bookings}>
      <Sidebar />
      <main className={styles.bookingMain}>
        <header className={styles.bookingHeader}>
          <div>
            <h1>Bookings</h1>
            <p>
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>
          <button disabled>
            <Icon name="manage-availability-calendar" width={12} height={13} />
            Manage availability &amp; Pricing
          </button>
        </header>
        <div className={styles.stats}>
          {[
            "Total live streams",
            "Total video calls",
            "Total audio calls",
            "Total bookings",
          ].map((label) => (
            <article key={label}>
              <div>
                <Icon name="stats-broadcast" width={19} height={19} />
                <span>
                  {label}
                  <strong>1,000</strong>
                </span>
              </div>
              <p>
                <Icon name="stats-trend-up" width={17} /> <b>+12</b> from last
                week
              </p>
            </article>
          ))}
        </div>
        <div className={styles.bookingColumns}>
          <section>
            <p className={styles.past}>
              Past calls{" "}
              <Icon name="booking-chevron-right" width={5} height={8} />
            </p>
            <RequestCards />
            <Upcoming remaining={remaining} />
          </section>
          <aside>
            <article className={styles.nextCall}>
              <div className={styles.nextMeta}>
                <span>Next call</span>in {remaining}
              </div>
              <div className={styles.nextPerson}>
                <b>K</b>
                <div>
                  <h3>Kabir Singh</h3>
                  <p>Today · 4:00 PM · Video · 30 min</p>
                </div>
              </div>
              <button disabled>Opens at 3:50 PM</button>
              <small>You can join 10 minutes before the call.</small>
            </article>
            <div className={styles.agent}>
              <Icon name="ai-agent-sparkles" width={15} />
              <span>
                Your AI agent spoke with 2 brands — Zomato and Lenskart
              </span>
              <strong>View all</strong>
              <Icon name="ai-agent-chevron-right" width={5} height={8} />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
