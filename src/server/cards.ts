import { validateCard } from "./card-validation";
import { getDatabase } from "./database";
import { isDeckId } from "./decks";

export type Card = { id: string; front: string; back: string };

export async function createCard(deckId: string, input: { front: string; back: string }) {
  const result = validateCard(input);
  if ("error" in result) return result;
  if (!isDeckId(deckId)) return { error: "Deck not found" };

  const { error } = await getDatabase()
    .from("cards")
    .insert({ deck_id: deckId, ...result.card });

  if (error?.code === "23503") return { error: "Deck not found" };
  if (error) throw new Error("Could not save card");
  return { error: "" };
}

export async function listCards(deckId: string): Promise<Card[]> {
  const database = getDatabase();
  const cards: Card[] = [];
  const pageSize = 250;

  for (;;) {
    const { data, error } = await database
      .from("cards")
      .select("id, front, back")
      .eq("deck_id", deckId)
      .order("created_at")
      .order("id")
      .range(cards.length, cards.length + pageSize - 1)
      .overrideTypes<Card[], { merge: false }>();

    if (error) throw new Error("Could not load cards");
    if (data.length === 0) return cards;
    cards.push(...data);
  }
}
