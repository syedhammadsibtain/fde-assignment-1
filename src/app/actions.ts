"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "../server/decks";

export type DeckFormState = { error: string };

export async function saveDeck(data: FormData): Promise<DeckFormState> {
  try {
    const input = data.get("name");
    const result = await createDeck(typeof input === "string" ? input : "");
    if ("error" in result) return result;
  } catch {
    return { error: "Couldn’t create the deck. Try again." };
  }

  revalidatePath("/");
  return { error: "" };
}
