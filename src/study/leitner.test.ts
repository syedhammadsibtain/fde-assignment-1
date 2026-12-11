import { expect, test } from "vitest";
import { nextBox, studyOrder } from "./leitner";

test.each([
  [2, "correct", 3],
  [5, "correct", 5],
  [4, "missed", 1],
] as const)("moves box %i on a %s answer to box %i", (box, grade, expected) => {
  expect(nextBox(box, grade)).toBe(expected);
});

test("starts with the lowest box and leaves the deck records in place", () => {
  const cards = [
    { id: "a", box: 3, created_at: "2026-12-11T12:00:00Z" },
    { id: "b", box: 1, created_at: "2026-12-11T12:00:00Z" },
    { id: "c", box: 2, created_at: "2026-12-11T12:00:00Z" },
  ];

  expect(studyOrder(cards).map((card) => card.id)).toEqual(["b", "c", "a"]);
  expect(cards.map((card) => card.id)).toEqual(["a", "b", "c"]);
});

test("uses oldest-first order within a box, then uses ID for equal timestamps", () => {
  const cards = [
    { id: "a", box: 1, created_at: "2026-12-11T12:00:00.000002Z" },
    { id: "c", box: 1, created_at: "2026-12-11T12:00:00.000001Z" },
    { id: "b", box: 1, created_at: "2026-12-11T17:00:00.000001+05:00" },
  ];

  expect(studyOrder(cards).map((card) => card.id)).toEqual(["b", "c", "a"]);
});
