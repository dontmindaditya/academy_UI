/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
import { isDevMockAuthEnabled } from "./auth";

const DEMO_AUDIT_ENTRIES = [
  {
    id: "demo-audit-1",
    actorName: "Admin",
    actorEmail: "admin@scholaroak.example",
    action: "Created a course",
    target: "Demo Course",
    at: "2026-12-31T10:30:00",
  },
  {
    id: "demo-audit-2",
    actorName: "Instructor",
    actorEmail: "instructor@scholaroak.example",
    action: "Updated a lesson",
    target: "Lesson 1",
    at: "2026-12-31T11:15:00",
  },
  {
    id: "demo-audit-3",
    actorName: "Owner",
    actorEmail: "owner@scholaroak.example",
    action: "Removed a student",
    target: "Student enrollment",
    at: "2026-12-31T12:45:00",
  },
  {
    id: "demo-audit-4",
    actorName: "Admin",
    actorEmail: "admin@scholaroak.example",
    action: "Changed permissions",
    target: "Staff role",
    at: "2026-12-31T14:30:00",
  },
];

export async function getAcademyAuditLogs(..._args: unknown[]): Promise<{
  entries: typeof DEMO_AUDIT_ENTRIES;
  nextCursor: string | null;
}> {
  if (isDevMockAuthEnabled()) {
    return { entries: DEMO_AUDIT_ENTRIES, nextCursor: null };
  }
  return { entries: [], nextCursor: null };
}
