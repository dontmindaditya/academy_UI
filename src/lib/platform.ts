/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getPlatformOverview(..._args: any[]): Promise<any> {
  return {
    totalAcademies: 1,
    activeAcademies: 1,
    suspendedAcademies: 0,
    totalStudents: 0,
  };
}
export async function getPlatformAcademies(..._args: any[]): Promise<any> {
  return { items: [], total: 0, page: 1, totalPages: 1 };
}
export async function getPlatformAcademy(..._args: any[]): Promise<any> { return null; }
export async function getPlatformAuditLogs(..._args: any[]): Promise<any> {
  return { items: [], nextCursor: null };
}
export async function getPlatformPlans(..._args: any[]): Promise<any[]> { return []; }
