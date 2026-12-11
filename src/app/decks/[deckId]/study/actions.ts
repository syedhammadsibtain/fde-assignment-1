"use server";

import { recordGrade, type GradeSubmission } from "../../../../server/grading";

export async function saveStudyGrade(submission: GradeSubmission) {
  try {
    return await recordGrade(submission);
  } catch {
    return "retry" as const;
  }
}
