import { getDatabase } from "./database";

export type Deck = { id: string; name: string };

type CreateDeckResult = { deck: Deck } | { error: string };

export async function createDeck(input: string): Promise<CreateDeckResult> {
  const name = input.trim();
  if (!name) return { error: "Deck name is required." };
  if (Array.from(name).length > 80) return { error: "Deck name must be 80 characters or fewer." };
  const { data, error } = await getDatabase()
    .from("decks")
    .insert({ name })
    .select("id, name")
    .single<Deck>();

  if (error?.code === "23505") return { error: "A deck with this name already exists" };
  if (error) throw new Error("Could not create deck");
  return { deck: data };
}


export async function listDecks(): Promise<Deck[]> {
  const database = getDatabase();
  const decks: Deck[] = [];
  const pageSize = 250;

  for (;;) {
    const { data, error } = await database
      .from("decks")
      .select("id, name")
      .order("created_at")
      .order("id")
      .range(decks.length, decks.length + pageSize - 1)
      .overrideTypes<Deck[], { merge: false }>();

    if (error) throw new Error("Could not load decks");
    if (data.length === 0) return decks;
    decks.push(...data);
  }
}

export async function getDeck(id: string): Promise<Deck | null> {
  if (!isDeckId(id)) return null;

  const { data, error } = await getDatabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle<Deck>();

  if (error) throw new Error("Could not load deck");
  return data;
}

export function isDeckId(id: string): boolean {
  return /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id);
}
