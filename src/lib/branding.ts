/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
import { DEMO_ACADEMY } from "./academy";

export async function getAcademyBranding(_academyId?: string): Promise<any> {
  return {
    primaryColor: DEMO_ACADEMY.primaryColor,
    shellColor: DEMO_ACADEMY.shellColor,
    font: DEMO_ACADEMY.font,
    corners: DEMO_ACADEMY.corners,
    tagline: DEMO_ACADEMY.tagline,
    heroTitle: DEMO_ACADEMY.heroTitle,
    heroBody: DEMO_ACADEMY.heroBody,
    aboutTitle: DEMO_ACADEMY.aboutTitle,
    aboutBody: DEMO_ACADEMY.aboutBody,
    loginMessage: DEMO_ACADEMY.loginMessage,
    footerText: DEMO_ACADEMY.footerText,
    supportEmail: DEMO_ACADEMY.supportEmail,
    emailSenderName: DEMO_ACADEMY.emailSenderName,
    showPlatformCredit: DEMO_ACADEMY.showPlatformCredit,
    faq: DEMO_ACADEMY.faq,
    images: {
      logo: DEMO_ACADEMY.logo,
      icon: DEMO_ACADEMY.icon,
      cover: DEMO_ACADEMY.cover,
      about: DEMO_ACADEMY.aboutImage,
    },
  };
}
