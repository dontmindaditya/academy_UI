/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
import { isDevMockAuthEnabled } from "./auth";
import { DEMO_ANNOUNCEMENTS } from "../../scripts/demo-data";

export async function getAnnouncements(..._args: any[]): Promise<any[]> {
  return isDevMockAuthEnabled() ? DEMO_ANNOUNCEMENTS : [];
}
export async function getStudentAnnouncements(..._args: any[]): Promise<any[]> {
  return isDevMockAuthEnabled() ? DEMO_ANNOUNCEMENTS : [];
}
