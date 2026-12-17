"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { requestExit } from "@/lib/navigation-guard";
import { usePathname, useRouter } from "next/navigation";
import { Notification } from "./Notification";
import {
  loadSchedule,
  key as availabilityKey,
  type Schedule,
} from "../availability/model";
import { Sidebar } from "@/components/layout/Sidebar";
import { readSession, beginSession } from "@/lib/session";
import { controlledClock, liveClock } from "@/lib/clock";
import { lists, load, seed, type Store } from "./seed";
import styles from "./bookings.module.css";

type Session = { key: string; startedAt: number; identity: string };
type Context = ReturnType<typeof lists> & {
  data: Store;
  update: Dispatch<SetStateAction<Store>>;
  now: number;
  fixture?: string;
  identity: string;
  saved?: Schedule;
  setSaved: Dispatch<SetStateAction<Schedule | undefined>>;
};
const BookingsContext = createContext<Context | null>(null);
export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw Error("Missing dashboard");
  return ctx;
}
export function Dashboard({
  fixture,
  children,
}: {
  fixture?: string;
  children: ReactNode;
}) {
  const path = usePathname();
  const router = useRouter();
  const [savedHours, setSaved] = useState<Schedule>();
  const [session, setSession] = useState<Session>();
  const [data, update] = useState(() => seed(fixture));
  const [now, setNow] = useState(
    () =>
      controlledClock().now() +
      (fixture === "C51"
        ? 125
        : fixture === "C48"
          ? 127
          : fixture === "C50" || fixture === "C51b"
            ? 137
            : 0) *
        60000,
  );
  useEffect(() => {
    if (fixture) return;
    const saved = readSession(sessionStorage);
    if (!saved) {
      if (
        location.pathname.startsWith("/bookings") ||
        location.pathname === "/dashboard"
      ) {
        sessionStorage.setItem("creators.return", location.pathname);
        router.replace("/auth");
      }
      return;
    }
    if (session) return;
    const identity = saved.email ?? saved.phone!;
    const key = "creators.bookings." + identity;
    const timer = setTimeout(() => {
      setSaved(loadSchedule(identity));
      update(load(localStorage.getItem(key)));
      setSession({ identity, key, startedAt: saved.startedAt });
      setNow(liveClock(saved.startedAt).now());
    }, 0);
    return () => clearTimeout(timer);
  }, [fixture, router, path, session]);
  useEffect(() => {
    if (!session) return;
    const clock = liveClock(session.startedAt);
    const timer = setInterval(() => setNow(clock.now()), 1000);
    return () => clearInterval(timer);
  }, [session]);
  useEffect(() => {
    if (session) localStorage.setItem(session.key, JSON.stringify(data));
  }, [data, session]);
  function reset() {
    if (!session) return;
    beginSession(session.identity, sessionStorage);
    localStorage.removeItem(session.key);
    const startedAt = readSession(sessionStorage)!.startedAt;
    setSession({ ...session, startedAt });
    localStorage.removeItem(availabilityKey(session.identity));
    setSaved(undefined);
    update(seed());
    setNow(liveClock(startedAt).now());
    router.replace("/bookings");
  }
  function logout() {
    sessionStorage.removeItem("creators.session");
    sessionStorage.removeItem("creators.pendingProfile");
    router.replace("/auth");
  }
  if (
    !fixture &&
    !session &&
    (path.startsWith("/bookings") || path === "/dashboard")
  )
    return <main aria-busy="true" />;
  return (
    <BookingsContext
      value={{
        ...lists(data, now),
        saved: savedHours,
        setSaved,
        identity: session?.identity ?? "",
        data,
        update,
        now,
        fixture,
      }}
    >
      <div
        key={session?.startedAt}
        data-preview={fixture}
        className={styles.bookings}
      >
        <Sidebar
          compact={fixture === "C40" || fixture === "C40b"}
          warm={["C25", "C26", "C26b"].includes(fixture ?? "")}
          current={fixture ? "bookings" : path.split("/")[1]}
          onReset={session ? () => requestExit(reset) : undefined}
          onLogout={session ? () => requestExit(logout) : undefined}
        />
        {children}
        {(!fixture || fixture === "C51" || fixture === "C51b") && (
          <Notification />
        )}
      </div>
    </BookingsContext>
  );
}
