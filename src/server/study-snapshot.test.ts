import { afterEach, expect, test, vi } from "vitest";
import { listStudyCards } from "./cards";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("loads the selected deck in one study snapshot request", async () => {
  const deckId = "10000000-0000-0000-0000-000000000000";
  const cards = [{ id: "card", front: "Question", back: "Answer", box: 1,
    created_at: "2026-12-11T12:00:00Z", grade_revision: "revision" }];
  vi.stubEnv("SUPABASE_URL", "https://studysprint.example");
  vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(Response.json(cards));
  vi.stubGlobal("fetch", fetch);

  await expect(listStudyCards(deckId)).resolves.toEqual(cards);
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    expect.stringContaining("/rest/v1/rpc/study_card_snapshot"),
    expect.objectContaining({ body: JSON.stringify({ target_deck_id: deckId }) }),
  );
});
