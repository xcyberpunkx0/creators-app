"use client";
import Link from "next/link";
import { beginSession } from "@/lib/session";
import { demoEmail } from "@/features/auth/auth-state";
export function DemoTimes() {
  return (
    <section>
      <h2>Kabir’s call · live demo</h2>
      {(["2h 15m before", "8 min before", "2 min after"] as const).map(
        (label, index) => (
          <p key={label}>
            <Link
              href="/bookings"
              onClick={() =>
                beginSession(demoEmail, sessionStorage, [0, 127, 137][index])
              }
            >
              {label}
            </Link>
          </p>
        ),
      )}
    </section>
  );
}
