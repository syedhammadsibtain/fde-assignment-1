import { validateCard, type CardText } from "./card-validation";
import { getDatabase } from "./database";
import { isUuid } from "./uuid";

type Card = {
  id: string;
  front: string;
  back: string;
};

export type StudyCard = Card & {
  box: number;
  created_at: string;
  grade_revision: string;
};

export async function createCard(deckId: string, input: CardText) {
  const result = validateCard(input);
  if ("error" in result) return result;
  if (!isUuid(deckId)) return { error: "Deck not found" };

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

export async function listStudyCards(deckId: string): Promise<StudyCard[]> {
  const { data, error } = await getDatabase()
    .rpc("study_card_snapshot", { target_deck_id: deckId });

  if (error || !Array.isArray(data)) throw new Error("Could not load the study session");
  return data;
}
