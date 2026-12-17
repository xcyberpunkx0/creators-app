"use client";
import Link from "next/link";
import { beginSession } from "@/lib/session";
import { demoEmail } from "@/features/auth/auth-state";
import s from "./gallery.module.css";
const times = [
  ["2h 15m before", 0, "Review requests while Kabir’s call is scheduled."],
  ["8 min before", 127, "Open the lobby or set a reminder."],
  ["2 min after", 137, "Join Kabir’s call while it’s live."],
] as const;
export function DemoTimes() {
  return (
    <section className={s.demo}>
      <h2>Try it live</h2>
      <div>
        {times.map(([label, offset, hint]) => (
          <div key={label}>
            <Link
              href="/bookings"
              onClick={() => beginSession(demoEmail, sessionStorage, offset)}
            >
              {label}
            </Link>
            <p>{hint}</p>
          </div>
        ))}
      </div>
      <p>
        Sign in with <b>{demoEmail}</b> and <b>Creator@123</b>, or use any
        10-digit mobile number with OTP <b>482916</b>.
      </p>
    </section>
  );
}
