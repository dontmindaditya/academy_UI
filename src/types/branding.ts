import type {
    BrandFont,
    BrandCorners,
    BrandImageKind,
} from "@/constants/branding";

export type {
    BrandFont,
    BrandCorners,
    BrandImageKind,
} from "@/constants/branding";

export interface FAQItem {
    question: string;
    answer: string;
}

export interface AcademyBranding {
    primaryColor: string;
    shellColor: string;

    font: BrandFont;
    corners: BrandCorners;

    tagline: string;

    heroTitle: string;
    heroBody: string;

    aboutTitle: string;
    aboutBody: string;

    loginMessage: string;

    footerText: string;

    supportEmail: string;
    emailSenderName: string;

    showPlatformCredit: boolean;

    faq: FAQItem[];
}

export interface AcademyImages {
    logo?: string | null;
    icon?: string | null;
    cover?: string | null;
    about?: string | null;
}

export interface BrandImage {
    id: string;
    kind: BrandImageKind;
}

export interface BrandImageUpload {
    kind: BrandImageKind;
    file: File;
}

export interface BrandingPalette {
    id: string;
    name: string;
    primaryColor: string;
    shellColor: string;
}

export interface AcademyTheme {
    primaryColor: string;
    shellColor: string;
    font: BrandFont;
    corners: BrandCorners;
}

export interface BrandingPreview {
    academyName: string;
    branding: AcademyBranding;
    images: AcademyImages;
}