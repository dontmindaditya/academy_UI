/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
import { isDevMockAuthEnabled } from "./auth";
import { DEMO_COURSES, DEMO_STAFF, DEMO_STUDENTS } from "../../scripts/demo-data";

export async function getAcademyMember(..._args: any[]): Promise<any> { return null; }
export async function getAcademyStaff(..._args: any[]): Promise<any[]> {
  return isDevMockAuthEnabled() ? DEMO_STAFF : [];
}
export async function getAcademyStudents(_academyId?: string, opts?: any): Promise<any> {
  if (!isDevMockAuthEnabled()) {
    return { items: [], total: 0, page: 1, totalPages: 1 };
  }
  const q = String(opts?.q ?? "").trim().toLowerCase();
  const page = Math.max(1, Number(opts?.page ?? 1));
  const limit = Math.max(1, Number(opts?.limit ?? 25));
  const filtered = q
    ? DEMO_STUDENTS.filter(
        (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
      )
    : DEMO_STUDENTS;
  const start = (page - 1) * limit;
  return {
    items: filtered.slice(start, start + limit),
    total: filtered.length,
    page,
    totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
  };
}
export async function getAccessRequests(..._args: any[]): Promise<any[]> { return []; }
export async function getAvailableStudentCourses(..._args: any[]): Promise<any[]> {
  return isDevMockAuthEnabled()
    ? DEMO_COURSES.filter((c) => c.status === "published").map((c) => ({ id: c.id, title: c.title }))
    : [];
}
export async function getMemberManagement(..._args: any[]): Promise<any> { return null; }
export async function getStaffInvitations(..._args: any[]): Promise<any[]> { return []; }
export async function getStudentDetails(..._args: any[]): Promise<any> { return null; }
