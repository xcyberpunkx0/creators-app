const initial = Date.parse("2026-10-05T13:45:00+05:30");
export function controlledClock(start = initial) {
  let instant = start;
  return {
    now: () => instant,
    advance: (minutes: number) => {
      instant += minutes * 60_000;
    },
  };
}
export function liveClock(startedAt: number, realNow = Date.now) {
  return { now: () => initial + Math.max(0, realNow() - startedAt) };
}
export function sessionStart() {
  return Date.now();
}
export function minutesUntil(iso: string, now: number) {
  return Math.ceil((Date.parse(iso) - now) / 60_000);
}
export function durationLabel(minutes: number) {
  return (
    [
      Math.floor(minutes / 60) ? Math.floor(minutes / 60) + "h" : "",
      minutes % 60 ? (minutes % 60) + "m" : "",
    ]
      .filter(Boolean)
      .join(" ") || "0m"
  );
}

export const dayMs = 86400000;
export function calendarMonth(date: string, offset: number) {
  const cursor = new Date(date.slice(0, 7) + "-01T00:00:00Z");
  cursor.setUTCMonth(cursor.getUTCMonth() + offset);
  const first = cursor.getTime();
  const blanks = (cursor.getUTCDay() + 6) % 7;
  cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  return {
    first,
    blanks,
    dates: Array.from({ length: (cursor.getTime() - first) / dayMs }, (_, i) =>
      new Date(first + i * dayMs).toISOString().slice(0, 10),
    ),
  };
}
export function dateKey(t: number, zone: string) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(t);
}
