export type Grade = "correct" | "missed";

export function nextBox(box: number, grade: Grade): number {
  return grade === "correct" ? Math.min(box + 1, 5) : 1;
}

type StudyCardOrder = { id: string; box: number; created_at: string };

function creationTime(timestamp: string): number {
  // Postgres preserves microseconds that Date.parse truncates.
  const fraction = timestamp.match(/\.(\d+)/)?.[1] ?? "";
  const subMilliseconds = Number(fraction.padEnd(6, "0").slice(3, 6));
  return Date.parse(timestamp) * 1_000 + subMilliseconds;
}

export function studyOrder<Card extends StudyCardOrder>(cards: readonly Card[]): Card[] {
  return [...cards].sort((first, second) =>
    first.box - second.box
    || creationTime(first.created_at) - creationTime(second.created_at)
    || first.id.localeCompare(second.id),
  );
}
