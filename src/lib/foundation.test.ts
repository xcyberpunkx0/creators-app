import { expect, test } from "vitest";
import {
  controlledClock,
  liveClock,
  durationLabel,
  minutesUntil,
} from "./clock";
import { beginSession, readSession } from "./session";

test("controlled clock starts 135 minutes before Kabir's call", () => {
  const clock = controlledClock();
  const remaining = () =>
    minutesUntil("2026-10-05T16:00:00+05:30", clock.now());
  expect(durationLabel(remaining())).toBe("2h 15m");
  clock.advance(125);
  expect(remaining()).toBe(10);
});
test("live clock accounts for elapsed time after refresh", () => {
  expect(liveClock(100, () => 1100).now()).toBe(controlledClock().now() + 1000);
});
test("versioned session round trips and rejects corrupt data", () => {
  let raw = "";
  const storage = {
    setItem: (_key: string, value: string) => {
      raw = value;
    },
    getItem: () => raw,
  };
  beginSession("aanya@example.com", storage);
  expect(readSession(storage)?.email).toBe("aanya@example.com");
  raw = "{";
  expect(readSession(storage)).toBeNull();
  raw = '{"version":0}';
  expect(readSession(storage)).toBeNull();
});
