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
