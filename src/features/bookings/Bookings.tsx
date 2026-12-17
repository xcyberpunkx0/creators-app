"use client";
import styles from "./bookings.module.css";
import { useState } from "react";
import Link from "next/link";
import { durationLabel, minutesUntil } from "@/lib/clock";
import { useBookings } from "./Dashboard";
import { demoEmail } from "../auth/auth-state";
import { Intro } from "./Intro";
import { Summary, Toast } from "./Response";
import { Decline } from "./Decline";
import { Details } from "./Details";
import {
  totals,
  day,
  start,
  today,
  time,
  respond,
  NOTIFY_BEFORE_MIN,
  stage,
  type Booking,
} from "./seed";
import { Icon } from "@/components/ui/Icon";
import { RequestCards } from "./RequestCards";
import { Upcoming } from "./Upcoming";

export function Bookings({ history = false }: { history?: boolean }) {
  const { saved, identity, fixture, now, data, update, requests, upcoming } =
    useBookings();
  const [detail, setDetail] = useState<Booking | undefined>(() =>
    fixture === "C23" ? requests[0] : undefined,
  );
  const classic = fixture === "C23" || fixture === "C36";
  const [target, setTarget] = useState<Booking | undefined>(
    fixture === "C36" ? requests[0] : undefined,
  );
  const [undo, setUndo] = useState<Booking | undefined>(
    fixture === "C32" ? data.items[0] : undefined,
  );
  function accept(c: Booking) {
    update((old) => respond(old, c.id, "confirmed", now));
    setDetail(undefined);
  }
  function decline(c: Booking) {
    setTarget(c);
    setDetail(undefined);
  }
  if (
    !history &&
    (fixture === "C0" || (!fixture && !saved && identity !== demoEmail))
  )
    return <Intro />;
  const next = upcoming[0];
  const phase = next && stage(next, now);
  const remaining = next
    ? durationLabel(Math.max(0, minutesUntil(next.start, now)))
    : "";
  const values = totals(data);
  return (
    <>
      <main data-frame={fixture} className={styles.bookingMain}>
        {history ? (
          <>
            <h1>Booking history</h1>
            <Upcoming history onDetails={setDetail} />
          </>
        ) : (
          <>
            <header className={styles.bookingHeader}>
              <div>
                <h1>Bookings</h1>
                <p>
                  Manage 1:1 call requests from fans and brands, and your
                  upcoming calls.
                </p>
              </div>
              <Link href="/bookings/availability">
                <Icon
                  name="manage-availability-calendar"
                  width={12}
                  height={13}
                />
                Manage availability &amp; Pricing
              </Link>
              {classic && (
                <button className={styles.schedule}>
                  <Icon name="brands-handshake-white" width={16} />
                  Schedule a brand call
                </button>
              )}
            </header>
            {classic ? (
              <div className={styles.tabs}>
                <span>Brands</span>
                <b>Fans</b>
              </div>
            ) : (
              fixture !== "C49" && (
                <div className={styles.stats}>
                  {[
                    "Total live streams",
                    "Total video calls",
                    "Total audio calls",
                    "Total bookings",
                  ].map((label, index) => (
                    <article key={label}>
                      <div>
                        <Icon name="stats-broadcast" width={19} height={19} />
                        <span>
                          {label}
                          <strong>
                            {values[index].total.toLocaleString("en-IN")}
                          </strong>
                        </span>
                      </div>
                      <p>
                        <Icon name="stats-trend-up" width={17} />{" "}
                        <b>+{values[index].trend}</b> from last week
                      </p>
                    </article>
                  ))}
                </div>
              )
            )}
            <div className={styles.bookingColumns}>
              <section>
                {!classic && (
                  <Link href="/bookings/history" className={styles.past}>
                    Past calls{" "}
                    <Icon name="booking-chevron-right" width={5} height={8} />
                  </Link>
                )}
                <RequestCards
                  selected={detail?.id}
                  onDetails={setDetail}
                  onAccept={accept}
                  onDecline={decline}
                />
                <Upcoming onDetails={setDetail} />
              </section>
              <aside>
                {data.responded && <Summary />}
                {next && (
                  <article className={styles.nextCall}>
                    <div className={styles.nextMeta}>
                      {phase === "live" ? (
                        <>
                          <span>Live now</span>Started{" "}
                          {-minutesUntil(next.start, now)} min ago
                        </>
                      ) : (
                        <>
                          <span>Next call</span>in{" "}
                          {phase === "joinable"
                            ? minutesUntil(next.start, now) + " min"
                            : remaining}
                        </>
                      )}
                    </div>
                    <div className={styles.nextPerson}>
                      <b>{next.name[0]}</b>
                      <div>
                        <h3>{next.name}</h3>
                        <p>
                          {today(next, now) ? "Today" : day(start(next))} ·{" "}
                          {time(start(next))} · {next.kind} · {next.minutes} min
                        </p>
                      </div>
                    </div>
                    {phase === "live" ? (
                      <>
                        <Link
                          className={styles.join}
                          data-live
                          href={"/bookings/join/" + next.id}
                        >
                          Join now
                        </Link>
                        <small>
                          {next.name.split(" ")[0]} is waiting for you.
                        </small>
                      </>
                    ) : phase === "joinable" ? (
                      <>
                        <Link
                          className={styles.join}
                          href={"/bookings/join/" + next.id}
                        >
                          Join call
                        </Link>
                        <small>
                          Check your camera and mic in the lobby before{" "}
                          {next.name.split(" ")[0]} joins.
                        </small>
                      </>
                    ) : (
                      <>
                        <button disabled>
                          Opens at{" "}
                          {time(start(next) - NOTIFY_BEFORE_MIN * 60000)}
                        </button>
                        <small>You can join 10 minutes before the call.</small>
                      </>
                    )}
                  </article>
                )}
                <div className={styles.agent}>
                  <Icon name="ai-agent-sparkles" width={15} />
                  <span>
                    Your AI agent spoke with 2 brands — Zomato and Lenskart
                  </span>
                  <Link href="/brands">
                    <strong>View all</strong>
                  </Link>
                  <Icon name="ai-agent-chevron-right" width={5} height={8} />
                </div>
                {classic && (
                  <article className={styles.bookingLink}>
                    <h3>Your booking link</h3>
                    <p>
                      One link for everyone — bio, stories, emails, media kit.
                      Fans and brands book from the same hours and tell us who
                      they are when booking.
                    </p>
                    <div>
                      <Icon name="decline-booking-link" width={12} />
                      creator.link/aisha<span>Copy</span>
                    </div>
                    <small>
                      <Icon name="decline-open-link" width={7} />
                      Preview booking page
                    </small>
                  </article>
                )}
              </aside>
            </div>
          </>
        )}
      </main>
      {undo && (
        <Toast
          key={undo.id}
          call={undo}
          dismiss={() => setUndo(undefined)}
          onUndo={() => {
            update((old) => ({
              ...old,
              items: old.items.map((c) =>
                c.id === undo.id && c.status === "declined"
                  ? { ...c, status: "pending", decline: undefined }
                  : c,
              ),
            }));
            setUndo(undefined);
          }}
        />
      )}
      {target && (
        <Decline
          call={target}
          onClose={() => setTarget(undefined)}
          confirm={(details) => {
            setUndo(target);
            update((old) => respond(old, target.id, "declined", now, details));
            setTarget(undefined);
          }}
        />
      )}
      {detail && (
        <Details
          call={detail}
          onClose={() => setDetail(undefined)}
          onAccept={accept}
          onDecline={decline}
        />
      )}
    </>
  );
}
