export type CardText = { front: string; back: string };

export function validateCard(input: CardText): { card: CardText } | { error: string } {
  const front = input.front.trim();
  if (!front) return { error: "Front is required" };

  const back = input.back.trim();
  if (!back) return { error: "Back is required" };

  if (Array.from(input.front).length > 200) return { error: "Front must be 200 characters or fewer" };
  if (Array.from(input.back).length > 200) return { error: "Back must be 200 characters or fewer" };

  return { card: { front, back } };
}
