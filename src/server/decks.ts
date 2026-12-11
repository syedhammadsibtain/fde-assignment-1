import { createClient } from "@supabase/supabase-js";

export type Deck = { id: string; name: string };

type CreateDeckResult = { deck: Deck } | { error: string };

function getDatabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) throw new Error("Supabase environment variables are missing");

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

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
