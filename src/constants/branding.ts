export const BRAND_NAME = "ScholarOak Academy";

export const BRAND_TAGLINE = "Sharpen your practice.";

export const BRAND_COLORS = {
  background: "#FFFFFF",
  backgroundSecondary: "#FAFAFA",
  backgroundDark: "#000000",

  surface: "#FFFFFF",
  surfaceMuted: "#F4F4F5",

  foreground: "#09090B",
  textPrimary: "#09090B",
  textSecondary: "#475569",
  textMuted: "#64748B",

  primary: "#09090B",
  primaryButton: "#09090B",
  primaryHover: "#27272A",
  primaryDark: "#09090B",
  primaryForeground: "#FFFFFF",

  border: "#E4E4E7",
  divider: "#CBD5E1",

  success: "#09090B",
  warning: "#B45309",
  destructive: "#DC2626",

  glassLight: "rgba(255, 255, 255, 0.85)",
  glassDark: "rgba(9, 9, 11, 0.72)",
  glassBorder: "rgba(228, 228, 231, 0.8)",
} as const;

export const BRAND_FONTS = [
  { value: "geist", label: "Geist" },
  { value: "figtree", label: "Figtree" },
  { value: "grotesk", label: "Grotesk" },
  { value: "nunito", label: "Nunito" },
  { value: "serif", label: "Serif" },
] as const;

export const CORNER_OPTIONS = [
  { value: "square", label: "Square", radius: "0px" },
  { value: "soft", label: "Soft", radius: "8px" },
  { value: "round", label: "Round", radius: "16px" },
] as const;

export type BrandFont = (typeof BRAND_FONTS)[number]["value"];
export type BrandCorners = (typeof CORNER_OPTIONS)[number]["value"];

export const DEFAULT_BRANDING = {
  name: BRAND_NAME,
  primaryColor: BRAND_COLORS.primaryButton,
  shellColor: BRAND_COLORS.backgroundSecondary,
  font: "geist" as BrandFont,
  corners: "soft" as BrandCorners,
  tagline: BRAND_TAGLINE,
  heroTitle: "Sharpen your practice.",
  heroBody:
    "Explore in-depth courses and develop practical skills at your own pace.",
  aboutTitle: "About the academy",
  aboutBody: "",
  loginMessage: "",
  footerText: "",
  supportEmail: "",
  emailSenderName: BRAND_NAME,
  showPlatformCredit: false,
  faq: [] as { question: string; answer: string }[],
};

export const BRAND_IMAGE_KINDS = ["logo", "icon", "cover", "about"] as const;
export type BrandImageKind = (typeof BRAND_IMAGE_KINDS)[number];

export const MAX_FAQ_ITEMS = 8;

export const BRAND_LAYOUT = {
  maxWidth: 1280,
  mobileHeaderHeight: 56,
  desktopHeaderHeight: 64,
  minimumScreenWidth: 360,
  defaultRadius: 8,
  glassBlur: 12,
} as const;

export function isValidBrandColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

export function getCornerRadius(corners: BrandCorners): string {
  return (
    CORNER_OPTIONS.find((option) => option.value === corners)?.radius ?? "8px"
  );
}
