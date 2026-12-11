import { afterEach, expect, test, vi } from "vitest";
import { createDeck, listDecks } from "./decks";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("saves the trimmed deck name with its original capitalization", async () => {
  vi.stubEnv("SUPABASE_URL", "https://studysprint.example");
  vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(
    Response.json({ id: "40d73933-31fc-4c62-b767-4482b3487f37", name: "Biology" }, { status: 201 }),
  );
  vi.stubGlobal("fetch", fetch);

  await expect(createDeck(" Biology ")).resolves.toEqual({
    deck: { id: "40d73933-31fc-4c62-b767-4482b3487f37", name: "Biology" },
  });
  expect(fetch).toHaveBeenCalledWith(
    expect.stringMatching(/\/rest\/v1\/decks\?/),
    expect.objectContaining({ method: "POST", body: '{"name":"Biology"}' }),
  );
});

test("reports a duplicate name when Postgres rejects the insert", async () => {
  vi.stubEnv("SUPABASE_URL", "https://studysprint.example");
  vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  vi.stubGlobal("fetch", vi.fn<typeof globalThis.fetch>().mockResolvedValue(
    Response.json({ code: "23505", message: "duplicate key value violates unique constraint" }, { status: 409 }),
  ));

  await expect(createDeck("biology")).resolves.toEqual({
    error: "A deck with this name already exists",
  });
});

test.each([
  ["   ", "Deck name is required."],
  ["a".repeat(81), "Deck name must be 80 characters or fewer."],
])("rejects invalid deck names before contacting Supabase", async (name, error) => {
  await expect(createDeck(name)).resolves.toEqual({ error });
});

test("lists saved decks beyond the database API row limit", async () => {
  vi.stubEnv("SUPABASE_URL", "https://studysprint.example");
  vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  const firstDeck = { id: "deck-1", name: "Biology" };
  const secondDeck = { id: "deck-2", name: "Physics" };
  const fetch = vi.fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(Response.json([firstDeck]))
    .mockResolvedValueOnce(Response.json([secondDeck]))
    .mockResolvedValueOnce(Response.json([]));
  vi.stubGlobal("fetch", fetch);

  await expect(listDecks()).resolves.toEqual([firstDeck, secondDeck]);
  expect(fetch.mock.calls.map(([input]) => new URL(String(input)).searchParams.get("offset")))
    .toEqual(["0", "1", "2"]);
});
