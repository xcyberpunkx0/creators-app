import { z } from "zod";
import { minutesUntil } from "../../lib/clock";
const iso = z.iso.datetime({ offset: true });
const booking = z.object({
  id: z.string().min(1),
  name: z.string(),
  avatar: z.string(),
  handle: z.string(),
  previous: z.number().int().nonnegative(),
  kind: z.enum(["Video", "Voice"]),
  minutes: z.number().int().positive(),
  price: z.number().nonnegative(),
  start: iso,
  competing: z.number().int().nonnegative().optional(),
  deadline: iso.optional(),
  decline: z
    .object({
      reason: z.string(),
      message: z.string().max(300),
      sendLink: z.boolean(),
    })
    .optional(),
  status: z.enum(["pending", "confirmed", "declined", "cancelled"]),
});
export type Booking = z.infer<typeof booking>;
export const schema = z
  .object({
    version: z.literal(1),
    items: z.array(booking),
    reminders: z.record(z.string(), z.number()),
    earnings: z.object({ amount: z.number(), growth: z.number() }),
    base: z.object({ total: z.number(), trend: z.number() }),
    responded: z.boolean(),
  })
  .refine(({ items }) => new Set(items.map((i) => i.id)).size === items.length);
export type Store = z.infer<typeof schema>;
export function seed(fixture?: string): Store {
  const items: Booking[] = [
    {
      id: "priya",
      competing: fixture === "C48" || fixture === "C50" ? 0 : 1,
      name: "Priya Sharma",
      avatar: "priya-sharma",
      handle: "priya.wellness",
      previous: 0,
      kind: "Video",
      minutes: 30,
      price: 1500,
      start: "2026-10-08T16:00:00+05:30",
      deadline: "2026-10-06T11:45:00+05:30",
      status: "pending",
    },
    {
      id: "rohan",
      name: "Rohan Mehta",
      avatar: "rohan-mehta",
      handle: "rohan.lifts",
      previous: 2,
      kind: "Voice",
      minutes: 15,
      price: 800,
      start: "2026-10-09T11:00:00+05:30",
      deadline: "2026-10-07T05:45:00+05:30",
      status: "pending",
    },
    {
      id: "kabir",
      name: "Kabir Singh",
      avatar: "kabir-singh",
      handle: "kabir",
      previous: 0,
      kind: "Video",
      minutes: 30,
      price: 1500,
      start: "2026-10-05T16:00:00+05:30",
      status: "confirmed",
    },
    {
      id: "ananya",
      name: "Ananya Rao",
      avatar: "ananya-rao",
      handle: "ananya",
      previous: 0,
      kind: "Voice",
      minutes: 15,
      price: 800,
      start: "2026-10-07T18:00:00+05:30",
      status: "confirmed",
    },
    {
      id: "meera",
      name: "Meera Iyer",
      avatar: "meera-iyer",
      handle: "meera",
      previous: 0,
      kind: "Video",
      minutes: 30,
      price: 1500,
      start: "2026-10-10T12:00:00+05:30",
      status: "confirmed",
    },
  ];
  items.push(
    { ...items[3], id: "ananya-oct21", start: "2026-10-21T18:00:00+05:30" },
    {
      ...items[2],
      id: "mamaearth",
      name: "Mamaearth",
      avatar: "",
      handle: "mamaearth",
      start: "2026-10-22T14:00:00+05:30",
    },
  );
  items.push(
    ...[2, 3, 4].map((index, i) => ({
      ...items[index],
      id: "past-" + index,
      start: "2026-09-" + (27 + i) + "T16:00:00+05:30",
    })),
  );
  if (fixture === "C48" || fixture === "C50") {
    items[0].deadline = "2026-10-06T13:52:00+05:30";
    items[1].deadline = "2026-10-07T07:52:00+05:30";
  }
  if (fixture === "C32") items[0].status = "declined";
  return {
    version: 1,
    items,
    reminders: {},
    earnings: { amount: 24300, growth: 18 },
    base: { total: 1000, trend: 12 },
    responded: fixture === "C32",
  };
}
export function load(raw: string | null) {
  try {
    return schema.parse(JSON.parse(raw ?? "null"));
  } catch {
    return seed();
  }
}
export const NOTIFY_BEFORE_MIN = 10;
export const start = (c: Booking) => Date.parse(c.start);
export const end = (c: Booking) => start(c) + c.minutes * 60000;
export function stage(c: Booking, now: number) {
  if (now >= end(c)) return "ended";
  if (now >= start(c)) return "live";
  return minutesUntil(c.start, now) <= NOTIFY_BEFORE_MIN
    ? "joinable"
    : "scheduled";
}
export function overlaps(a: Booking, b: Booking) {
  return a.id !== b.id && start(a) < end(b) && start(b) < end(a);
}
export function blocked(items: Booking[], c: Booking) {
  return items.some(
    (other) => other.status === "confirmed" && overlaps(c, other),
  );
}
export function respond(
  data: Store,
  id: string,
  status: "confirmed" | "declined",
  now: number,
  decline?: Booking["decline"],
) {
  const c = data.items.find((i) => i.id === id);
  if (
    !c ||
    c.status !== "pending" ||
    expired(c, now) ||
    (status === "confirmed" && blocked(data.items, c))
  )
    return data;
  return {
    ...data,
    responded: true,
    items: data.items.map((i) => (i.id === id ? { ...i, status, decline } : i)),
  };
}
export function expired(c: Booking, now: number) {
  return (
    now >=
    Math.min(start(c) - 7200000, c.deadline ? Date.parse(c.deadline) : Infinity)
  );
}
export function lists(data: Store, now: number) {
  const requests = data.items.filter(
    (c) => c.status === "pending" && !expired(c, now),
  );
  const calls = data.items
    .filter((c) => c.status === "confirmed")
    .sort((a, b) => start(a) - start(b));
  return {
    requests,
    calls,
    upcoming: calls.filter(
      (c) => stage(c, now) !== "ended" && start(c) < now + 7 * 86400000,
    ),
    history: calls.filter((c) => stage(c, now) === "ended").reverse(),
  };
}
export const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
function format(time: number, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    ...options,
  }).format(time);
}
export const time = (t: number) =>
  format(t, { hour: "numeric", minute: "2-digit", hour12: true });
export const day = (t: number) =>
  format(t, { weekday: "short", month: "short", day: "numeric" });
export const today = (c: Booking, now: number) => day(start(c)) === day(now);
export const historyLabel = (c: Booking) =>
  c.previous ? "Booked " + c.previous + " calls before" : "First-time booking";
export const hours = (c: Booking, now: number) =>
  Math.ceil(minutesUntil(c.deadline ?? c.start, now) / 60);
export function range(c: Booking) {
  const a = time(start(c)),
    b = time(end(c));
  return (a.slice(-2) === b.slice(-2) ? a.slice(0, -3) : a) + " – " + b;
}

export function totals(data: Store) {
  const changes = data.items.map((c) => ({
    kind: c.kind,
    delta: c.deadline
      ? Number(c.status === "confirmed")
      : c.status === "cancelled"
        ? -1
        : 0,
  }));
  return ["Streams", "Video", "Voice", "All"].map((kind) => {
    const delta = changes.reduce(
      (n, c) => n + (kind === "All" || kind === c.kind ? c.delta : 0),
      0,
    );
    return { total: data.base.total + delta, trend: data.base.trend + delta };
  });
}
