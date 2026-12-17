import { test, expect } from "vitest";
import {
  seed,
  stage,
  start,
  end,
  lists,
  load,
  respond,
  overlaps,
} from "./seed";
import { controlledClock } from "../../lib/clock";
test("stage boundaries and history use the same instant", () => {
  const data = seed();
  const c = data.items[2];
  const t = start(c);
  expect(stage(c, t - 600001)).toBe("scheduled");
  expect(stage(c, t - 600000)).toBe("joinable");
  expect(stage(c, t)).toBe("live");
  expect(stage(c, end(c))).toBe("ended");
  expect(lists(data, end(c)).history[0]).toEqual(c);
  expect(lists(data, t).history).toHaveLength(3);
  expect(lists(data, t).upcoming).toHaveLength(3);
});
test("overlap and double accept are rejected, touching is allowed", () => {
  const data = seed(),
    now = controlledClock().now();
  data.items.push({ ...data.items[0], id: "competing" });
  const next = respond(data, "priya", "confirmed", now);
  expect(next).not.toBe(data);
  expect(respond(next, "priya", "confirmed", now)).toBe(next);
  expect(respond(next, "competing", "confirmed", now)).toBe(next);
  expect(
    overlaps(data.items[0], {
      ...data.items[1],
      start: "2026-10-08T16:30:00+05:30",
    }),
  ).toBe(false);
});
test("version, schema, and JSON errors restore the seed", () => {
  for (const raw of [
    "{",
    JSON.stringify({ ...seed(), version: 2 }),
    JSON.stringify({ ...seed(), items: [{}] }),
  ])
    expect(load(raw)).toEqual(seed());
  const altered = { ...seed(), responded: true };
  expect(load(JSON.stringify(altered))).toEqual(altered);
});
