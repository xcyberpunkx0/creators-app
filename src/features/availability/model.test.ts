import { test, expect } from "vitest";
import {
  dirty,
  initial,
  copyHours,
  targets,
  fits,
  label,
  record,
} from "./model";
test("formats time ranges and validates half-hour boundaries", () => {
  const occupied = [{ start: 600, end: 780 }];
  expect(label(occupied[0])).toBe("10:00 AM – 1:00 PM");
  expect(label({ start: 900, end: 1080 })).toBe("3:00 – 6:00 PM");
  expect(fits(occupied, { start: 780, end: 840 })).toBe(true);
  for (const [start, end] of [
    [810, 780],
    [720, 780],
    [540, 840],
    [780, 780],
    [795, 900],
  ])
    expect(fits(occupied, { start, end })).toBe(false);
});
test("copy hours preselects weekdays then other enabled days by value", () => {
  const week = initial().weekly;
  expect(targets(week, 0).selected).toEqual([1, 2, 3, 4]);
  const copied = copyHours(week, 0, [1, 2, 3, 4]);
  expect(targets(copied, 1).selected).toEqual([5]);
  copied[1].slots[0].start = 540;
  expect(copied[0].slots[0].start).toBe(600);
  expect(copyHours(week, 0, [6])[6].enabled).toBe(true);
});
test("dirty state ignores slot order and validates stored ranges", () => {
  const draft = initial();
  draft.weekly[0].slots.reverse();
  expect(dirty(initial(), draft)).toBe(false);
  draft.gap = 30;
  expect(dirty(initial(), draft)).toBe(true);
  expect(record.safeParse({ version: 2, saved: draft }).success).toBe(false);
  draft.ranges.push({ ...draft.ranges[0] });
  expect(record.safeParse({ version: 1, saved: draft }).success).toBe(false);
});
