import { nextBox, type Grade } from "../study/leitner";
import { getDatabase } from "./database";
import { isUuid } from "./uuid";

export type GradeSubmission = {
  deckId: string;
  cardId: string;
  expectedRevision: string;
  submissionId: string;
  grade: Grade;
};

type SavedGrade = { box: number; grade_revision: string };

export async function recordGrade({
  deckId, cardId, expectedRevision, submissionId, grade,
}: GradeSubmission): Promise<"saved" | "stale" | { currentRevision: string }> {
  if (![deckId, cardId, expectedRevision, submissionId].every(isUuid)
    || (grade !== "correct" && grade !== "missed")) {
    return "stale";
  }

  const revision = expectedRevision.toLowerCase();
  const submission = submissionId.toLowerCase();
  if (revision === submission) return "stale";

  const database = getDatabase();
  const readGrade = async () => {
    const { data, error } = await database
      .from("cards")
      .select("box, grade_revision")
      .eq("id", cardId)
      .eq("deck_id", deckId)
      .maybeSingle<SavedGrade>();

    if (error) throw new Error("Could not read the card grade");
    return data;
  };

  const current = await readGrade();
  if (!current) return "stale";
  if (current.grade_revision === submission) return "saved";
  if (current.grade_revision !== revision) return { currentRevision: current.grade_revision };

  const { data, error } = await database
    .from("cards")
    .update({ box: nextBox(current.box, grade), grade_revision: submission })
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .eq("grade_revision", revision)
    .select("id");

  if (error) throw new Error("Could not save the card grade");
  if (data.length === 1) return "saved";

  // A concurrent retry may have completed this same submission.
  const latest = await readGrade();
  if (!latest) return "stale";
  return latest.grade_revision === submission ? "saved" : { currentRevision: latest.grade_revision };
}
