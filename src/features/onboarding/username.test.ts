import { expect, it } from "vitest";
import { validUsername, suggestUsernames } from "./username";
it("validates username boundaries and sanitizes suggestions", () => {
  for (const value of ["ab", "a".repeat(31), "a b", "foo!", "Éve"])
    expect(validUsername(value)).toBe(false);
  for (const value of [
    "a_1",
    ".".repeat(30),
    ...suggestUsernames("D'Arcy".repeat(20), "Le-e"),
  ])
    expect(validUsername(value)).toBe(true);
  expect(suggestUsernames("Aanya", "Kapoor")).toEqual([
    "aanya.kapoor",
    "aanya_k",
    "itsaanya",
  ]);
});
