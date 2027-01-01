/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
import { isDevMockAuthEnabled } from "./auth";

export const DEMO_ACADEMY = {
  id: "demo",
  slug: "demo",
  name: "ScholarOak Academy",
  role: "owner" as const,
  status: "active",
  currency: "USD",
  signupsOpen: true,
  primaryColor: "#09090B",
  shellColor: "#FAFAFA",
  font: "geist",
  corners: "soft" as const,
  tagline: "Modern learning for ambitious minds",
  heroTitle: "Learn today. Lead tomorrow.",
  heroBody: "Practical courses crafted by experienced practitioners to help you build lasting skills.",
  aboutTitle: "Designed for focused learning",
  aboutBody: "ScholarOak Academy combines structured curricula, hands-on projects, and clear progress tracking.",
  loginMessage: "Sign in to access your courses and progress.",
  footerText: "© ScholarOak Academy. All rights reserved.",
  supportEmail: "support@scholaroak.example",
  emailSenderName: "ScholarOak Academy",
  showPlatformCredit: false,
  faq: [] as Array<{ question: string; answer: string }>,
  logo: null as string | null,
  icon: null as string | null,
  cover: null as string | null,
  aboutImage: null as string | null,
};

export async function requireSiteAcademy(): Promise<any> {
  return DEMO_ACADEMY;
}

export async function getStaffAcademies(_userId?: string): Promise<any[]> {
  if (isDevMockAuthEnabled()) {
    return [DEMO_ACADEMY];
  }
  return [];
}

export async function getAcademyLegalSettings(_academyId?: string): Promise<any> {
  return { terms: "", privacy: "", startName: DEMO_ACADEMY.name, startContact: DEMO_ACADEMY.supportEmail };
}

export function getAcademyUrl(academyOrSlug: any, path = "/"): string {
  const slug = typeof academyOrSlug === "string" ? academyOrSlug : academyOrSlug?.slug ?? "demo";
  const host = process.env.ACADEMY_HOSTS?.split(",")[0]?.trim() || `${slug}.localhost:3400`;
  return `http://${host}${path.startsWith("/") ? path : `/${path}`}`;
}
