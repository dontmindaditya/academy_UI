/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
import { isDevMockAuthEnabled } from "./auth";
import { DEMO_QUESTIONS } from "../../scripts/demo-data";

export async function getStaffQuestions(_academyId?: string, opts?: any): Promise<any> {
  if (!isDevMockAuthEnabled()) {
    return { items: [], total: 0, page: 1, totalPages: 1 };
  }
  const includeAnswered = Boolean(opts?.includeAnswered);
  const items = includeAnswered
    ? DEMO_QUESTIONS
    : DEMO_QUESTIONS.filter((q) => !q.answered);
  return { items, total: items.length, page: 1, totalPages: 1 };
}
