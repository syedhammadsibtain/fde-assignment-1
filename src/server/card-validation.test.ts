import { expect, test } from "vitest";
import { validateCard } from "./card-validation";

test.each(["", " \n\t "])("requires a card front when given %j", (front) => {
  expect(validateCard({ front, back: "An answer" })).toEqual({
    error: "Front is required",
  });
});

test.each(["", " \n\t "])("requires a card back when given %j", (back) => {
  expect(validateCard({ front: "A question", back })).toEqual({
    error: "Back is required",
  });
});

test.each([
  ["front", "Front must be 200 characters or fewer"],
  ["back", "Back must be 200 characters or fewer"],
])("rejects a 201-character %s", (field, error) => {
  const card = { front: "A question", back: "An answer", [field]: "😀".repeat(201) };
  expect(validateCard(card)).toEqual({ error });
});

test("accepts exactly 200 characters on each side", () => {
  const card = { front: "😀".repeat(200), back: "x".repeat(200) };
  expect(validateCard(card)).toEqual({ card });
});

test.each(["front", "back"])("counts surrounding whitespace toward the %s limit", (field) => {
  const card = { front: "A question", back: "An answer", [field]: "x".repeat(200) + " " };
  const label = field === "front" ? "Front" : "Back";
  expect(validateCard(card)).toEqual({ error: label + " must be 200 characters or fewer" });
});
