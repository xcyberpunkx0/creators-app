import { z } from "zod";
export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export const zones = {
  "Asia/Kolkata": "Asia/Kolkata (IST)",
  "Europe/London": "Europe/London",
  "America/New_York": "America/New York",
  "Asia/Dubai": "Asia/Dubai",
};
export const defaults = { gap: 15, notice: 1440, horizon: 43200 };
export const rules = [
  {
    key: "gap",
    label: "Break between calls",
    options: [0, 15, 30, 60],
    factor: 1,
    unit: "min",
  },
  {
    key: "notice",
    label: "Notice before a booking",
    options: [60, 120, 360, 720, 1440, 2880],
    factor: 60,
    unit: "hours",
  },
  {
    key: "horizon",
    label: "Book up to",
    options: [10080, 20160, 43200, 86400, 129600],
    factor: 1440,
    unit: "days ahead",
  },
] as const;
const minute = z.number().int().min(0).max(1440).multipleOf(30);
const slot = z
  .object({ start: minute, end: minute })
  .refine((s) => s.start < s.end);
export type Slot = z.infer<typeof slot>;
export function sorted(slots: Slot[]) {
  return [...slots].sort((a, b) => a.start - b.start);
}
export function fits(slots: Slot[], s: Slot) {
  return (
    slot.safeParse(s).success &&
    slots.every((other) => s.end <= other.start || s.start >= other.end)
  );
}
const hours = z
  .object({ enabled: z.boolean(), slots: z.array(slot) })
  .refine(
    (d) =>
      (!d.enabled || d.slots.length > 0) &&
      sorted(d.slots).every((s, i, arr) => !i || arr[i - 1].end <= s.start),
  );
export type Hours = z.infer<typeof hours>;
const dates = z
  .object({ start: z.iso.date(), end: z.iso.date(), note: z.string() })
  .refine((r) => r.start <= r.end);
export type Dates = z.infer<typeof dates>;
const schedule = z
  .object({
    weekly: z.array(hours).length(7),
    ranges: z
      .array(dates)
      .refine((rs) =>
        rs.every((r, i) =>
          rs.slice(0, i).every((o) => o.end < r.start || o.start > r.end),
        ),
      ),
    zone: z.string().refine((zone) => Object.hasOwn(zones, zone)),
    gap: z.number(),
    notice: z.number(),
    horizon: z.number(),
  })
  .refine((v) => rules.every((r) => r.options.some((n) => n === v[r.key])));
export type Schedule = z.infer<typeof schedule>;
export const record = z.object({ version: z.literal(1), saved: schedule });
export function initial(): Schedule {
  const times = [
    [
      [600, 780],
      [900, 1080],
    ],
    [
      [600, 780],
      [840, 1080],
    ],
    [[600, 1080]],
    [
      [660, 780],
      [840, 1080],
    ],
    [[600, 960]],
    [[660, 840]],
    [[600, 1080]],
  ];
  return {
    weekly: times.map((slots, i) => ({
      enabled: i !== 6,
      slots: slots.map(([start, end]) => ({ start, end })),
    })),
    ranges: [{ start: "2026-10-15", end: "2026-10-18", note: "Travelling" }],
    zone: "Asia/Kolkata",
    ...defaults,
  };
}
export function key(identity: string) {
  return "creators.availability." + identity;
}
export function loadSchedule(identity: string) {
  try {
    return record.parse(
      JSON.parse(localStorage.getItem(key(identity)) ?? "null"),
    ).saved;
  } catch {
    return undefined;
  }
}
export function canonical(s: Schedule) {
  return schedule.parse({
    ...s,
    weekly: s.weekly.map((d) => ({ ...d, slots: sorted(d.slots) })),
    ranges: [...s.ranges].sort((a, b) => a.start.localeCompare(b.start)),
  });
}
export function dirty(saved: Schedule, draft: Schedule) {
  return JSON.stringify(canonical(saved)) !== JSON.stringify(canonical(draft));
}
export function clockLabel(m: number) {
  return (
    (Math.floor(m / 60) % 12 || 12) +
    ":" +
    String(m % 60).padStart(2, "0") +
    (m >= 720 && m < 1440 ? " PM" : " AM")
  );
}
export function label({ start, end }: Slot) {
  const a = clockLabel(start),
    b = clockLabel(end);
  return (a.slice(-2) === b.slice(-2) ? a.slice(0, -3) : a) + " – " + b;
}

export function targets(week: Hours[], source: number) {
  const from = week[source];
  const same = week.map(
    (d) =>
      d.enabled === from.enabled &&
      (!from.enabled ||
        JSON.stringify(sorted(d.slots)) === JSON.stringify(sorted(from.slots))),
  );
  if (!from.enabled) return { same, selected: [] };
  const candidates = week
    .map((_, i) => i)
    .filter((i) => i !== source && !same[i]);
  const weekdays = candidates.filter((i) => i < 5);
  return {
    same,
    selected: weekdays.length
      ? weekdays
      : candidates.filter((i) => week[i].enabled),
  };
}
export function copyHours(week: Hours[], source: number, selected: number[]) {
  return week.map((day, i) =>
    selected.includes(i)
      ? {
          enabled: week[source].enabled,
          slots: week[source].slots.map((slot) => ({ ...slot })),
        }
      : day,
  );
}

export function revised() {
  const sample = initial();
  sample.weekly[2].slots[0].end = 840;
  sample.weekly[3].slots.pop();
  return sample;
}
export async function saveSchedule(
  identity: string,
  draft: Schedule,
  preview: boolean,
) {
  const result = record.parse({ version: 1, saved: canonical(draft) });
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (!preview) {
    if (!navigator.onLine) throw Error("Offline");
    localStorage.setItem(key(identity), JSON.stringify(result));
  }
  return result.saved;
}
