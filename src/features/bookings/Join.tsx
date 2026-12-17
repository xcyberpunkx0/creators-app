"use client";
import Link from "next/link";
import { useBookings } from "./Dashboard";
import { stage } from "./seed";
import styles from "./bookings.module.css";
export function Join({ id }: { id: string }) {
  const { upcoming, now } = useBookings();
  const call = upcoming.find(
    (c) => c.id === id && stage(c, now) !== "scheduled",
  );
  return (
    <main className={styles.bookingMain}>
      <h1>{call ? call.kind + " call · " + call.name : "Call unavailable"}</h1>
      <p>Demo only</p>
      <Link href="/bookings">Back to Bookings</Link>
    </main>
  );
}
