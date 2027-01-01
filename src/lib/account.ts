/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
import { isDevMockAuthEnabled } from "./auth";

export async function getStudentAccount(..._args: any[]): Promise<any> {
  return {
    name: "Test User",
    email: "testing@gmail.com",
    emailVerified: true,
    twoFactorEnabled: false,
    certificates: isDevMockAuthEnabled()
      ? [
          {
            code: "DEMO-AI-2026-001",
            courseTitle: "Artificial Intelligence Fundamentals",
            studentName: "Test User",
            issuedAt: "2026-12-28T10:00:00Z",
          },
        ]
      : [],
    purchases: [],
    announcementsEnabled: true,
    newsEnabled: true,
    news: true,
  };
}
export async function getStudentDataExport(..._args: any[]): Promise<any> {
  return { exportedAt: new Date().toISOString(), user: null, enrollments: [], certificates: [], purchases: [] };
}
export async function updateStudentName(..._args: any[]): Promise<any> {
  return { error: "Backend not configured." };
}
export async function updateAnnouncementPreferences(..._args: any[]): Promise<any> {
  return { error: "Backend not configured." };
}
export async function deleteStudentAccount(..._args: any[]): Promise<any> {
  return { error: "Backend not configured." };
}
