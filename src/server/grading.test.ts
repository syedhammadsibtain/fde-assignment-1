import { afterEach, expect, test, vi } from "vitest";
import { recordGrade } from "./grading";

const deckId = "10000000-0000-0000-0000-000000000000";
const cardId = "20000000-0000-0000-0000-000000000000";
const revision = "30000000-0000-0000-0000-000000000000";
const submission = "40000000-0000-0000-0000-000000000000";

const grade = {
  deckId, cardId, expectedRevision: revision, submissionId: submission, grade: "correct",
} as const;

function mockSupabase() {
  vi.stubEnv("SUPABASE_URL", "https://studysprint.example");
  vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  const fetch = vi.fn<typeof globalThis.fetch>();
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("saves the new box and recognizes a replay without writing it twice", async () => {
  const fetch = mockSupabase()
    .mockResolvedValueOnce(Response.json([{ box: 2, grade_revision: revision }]))
    .mockResolvedValueOnce(Response.json([{ id: cardId }]))
    .mockResolvedValueOnce(Response.json([{ box: 3, grade_revision: submission }]));

  await expect(recordGrade(grade)).resolves.toBe("saved");
  await expect(recordGrade(grade)).resolves.toBe("saved");

  const writes = fetch.mock.calls.filter(([, init]) => init?.method === "PATCH");
  expect(writes).toHaveLength(1);
  const [request, init] = writes[0];
  const query = new URL(String(request)).searchParams;
  expect(query.get("deck_id")).toBe("eq." + deckId);
  expect(query.get("id")).toBe("eq." + cardId);
  expect(query.get("grade_revision")).toBe("eq." + revision);
  expect(JSON.parse(String(init?.body))).toEqual({ box: 3, grade_revision: submission });
});

test("leaves a newer grade untouched when the session is stale", async () => {
  const fetch = mockSupabase().mockResolvedValueOnce(Response.json([{
    box: 4, grade_revision: "50000000-0000-0000-0000-000000000000",
  }]));
  await expect(recordGrade(grade)).resolves.toEqual({ currentRevision: "50000000-0000-0000-0000-000000000000" });
  expect(fetch).toHaveBeenCalledTimes(1);
});

test("acknowledges a concurrently completed replay when the update matches no rows", async () => {
  mockSupabase()
    .mockResolvedValueOnce(Response.json([{ box: 2, grade_revision: revision }]))
    .mockResolvedValueOnce(Response.json([]))
    .mockResolvedValueOnce(Response.json([{ box: 3, grade_revision: submission }]));

  await expect(recordGrade(grade)).resolves.toBe("saved");
});

test("matches a previously saved submission even when its UUID is uppercase", async () => {
  const submissionId = "abcdef00-0000-0000-0000-000000000000";
  const fetch = mockSupabase().mockResolvedValueOnce(Response.json([{
    box: 3, grade_revision: submissionId,
  }]));

  await expect(recordGrade({ ...grade, submissionId: submissionId.toUpperCase() }))
    .resolves.toBe("saved");
  expect(fetch).toHaveBeenCalledTimes(1);
});
