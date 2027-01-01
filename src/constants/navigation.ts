import {
    LayoutDashboard,
    BookOpen,
    Users,
    Wrench,
    MessageSquare,
    Megaphone,
    Palette,
    Globe,
    Settings,
    ScrollText,
    CreditCard,
    Wallet,
    UserRound,
    Newspaper,
    Building2,
    GraduationCap,
    ShieldCheck,
    type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
    label: string;
    href: string;
    icon?: LucideIcon;
}

export type AcademyPermission =
    | "overview"
    | "content"
    | "students"
    | "staff"
    | "questions"
    | "news"
    | "branding"
    | "domains"
    | "settings"
    | "audit"
    | "sales"
    | "billing";

export interface StaffNavigationItem
    extends NavigationItem {
    permission: AcademyPermission;
    group: string;
}

export const PUBLIC_NAVIGATION: NavigationItem[] = [
    {
        label: "Courses",
        href: "/#courses",
    },
    {
        label: "About",
        href: "/#about",
    },
    {
        label: "FAQs",
        href: "/#faq",
    },
];

export const STUDENT_NAVIGATION: NavigationItem[] = [
    {
        label: "My learning",
        href: "/learn",
        icon: GraduationCap,
    },
    {
        label: "Announcements",
        href: "/news",
        icon: Newspaper,
    },
    {
        label: "Account",
        href: "/account",
        icon: UserRound,
    },
];

export const STAFF_ACCOUNT_NAVIGATION: NavigationItem[] = [
    {
        label: "My academies",
        href: "/academies",
        icon: Building2,
    },
    {
        label: "Security",
        href: "/security",
        icon: ShieldCheck,
    },
];

export const PLATFORM_NAVIGATION: NavigationItem[] = [
    {
        label: "Overview",
        href: "/platform",
        icon: LayoutDashboard,
    },
    {
        label: "Academies",
        href: "/platform/academies",
        icon: Building2,
    },
    {
        label: "Plans",
        href: "/platform/plans",
        icon: CreditCard,
    },
    {
        label: "Audit logs",
        href: "/platform/audit",
        icon: ScrollText,
    },
];

export const LEGAL_NAVIGATION: NavigationItem[] = [
    {
        label: "Terms of service",
        href: "/terms",
    },
    {
        label: "Privacy policy",
        href: "/privacy",
    },
];

export function getStaffNavigation(
    slug: string
): StaffNavigationItem[] {
    const base = `/a/${encodeURIComponent(slug)}`;

    return [
        {
            label: "Overview",
            href: base,
            icon: LayoutDashboard,
            permission: "overview",
            group: "Workspace",
        },
        {
            label: "Courses",
            href: `${base}/courses`,
            icon: BookOpen,
            permission: "content",
            group: "Content",
        },
        {
            label: "Scripts & tools",
            href: `${base}/tools`,
            icon: Wrench,
            permission: "content",
            group: "Content",
        },
        {
            label: "Students",
            href: `${base}/people`,
            icon: Users,
            permission: "students",
            group: "Community",
        },
        {
            label: "Staff",
            href: `${base}/people?view=staff`,
            icon: UserRound,
            permission: "staff",
            group: "Community",
        },
        {
            label: "Questions",
            href: `${base}/questions`,
            icon: MessageSquare,
            permission: "questions",
            group: "Community",
        },
        {
            label: "Announcements",
            href: `${base}/announcements`,
            icon: Megaphone,
            permission: "news",
            group: "Community",
        },
        {
            label: "Sales",
            href: `${base}/sales`,
            icon: Wallet,
            permission: "sales",
            group: "Business",
        },
        {
            label: "Billing",
            href: `${base}/billing`,
            icon: CreditCard,
            permission: "billing",
            group: "Business",
        },
        {
            label: "Branding",
            href: `${base}/branding`,
            icon: Palette,
            permission: "branding",
            group: "Administration",
        },
        {
            label: "Domains",
            href: `${base}/domains`,
            icon: Globe,
            permission: "domains",
            group: "Administration",
        },
        {
            label: "Settings",
            href: `${base}/settings`,
            icon: Settings,
            permission: "settings",
            group: "Administration",
        },
        {
            label: "Audit logs",
            href: `${base}/audit`,
            icon: ScrollText,
            permission: "audit",
            group: "Administration",
        },
    ];
}

export function getPlatformNavigation(
    singleAcademy: boolean
): NavigationItem[] {
    return singleAcademy
        ? []
        : PLATFORM_NAVIGATION;
}

export function isNavigationActive(
    pathname: string,
    href: string,
    exact = false
): boolean {
    const target = href.split(/[?#]/)[0];

    if (exact || target === "/") {
        return pathname === target;
    }

    return (
        pathname === target ||
        pathname.startsWith(`${target}/`)
    );
}