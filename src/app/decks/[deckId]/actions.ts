"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "../../../server/cards";

export async function saveCard(deckId: string, data: FormData) {
  const front = data.get("front");
  const back = data.get("back");

  try {
    const result = await createCard(deckId, {
      front: typeof front === "string" ? front : "",
      back: typeof back === "string" ? back : "",
    });
    if (result.error) return result;
  } catch {
    return { error: "Couldn’t save the card. Try again." };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: "" };
}
