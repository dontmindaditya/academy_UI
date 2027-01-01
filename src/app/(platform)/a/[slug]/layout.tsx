import type { Metadata } from "next";
import type { ReactNode } from "react";

import StaffSidebar from "@/components/staff/layout/staff-sidebar";
import StaffMobileNav from "@/components/staff/layout/staff-mobile-nav";

import { requireAcademy } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { getStaffAcademies, getAcademyUrl } from "@/lib/academy";
import { logout } from "@/lib/server/auth-actions";

export const metadata: Metadata = {
  title: {
    default: "Academy workspace",
    template: "%s | ScholarOak Academy",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

interface AcademyLayoutProps {
  children: ReactNode;
  params: Promise<{
    slug: string;
  }>;
}

export default async function AcademyLayout({
  children,
  params,
}: AcademyLayoutProps) {
  const { slug } = await params;

  // Guard requires an authenticated, active staff membership and 2FA.
  const { academy, user, role } = await requireAcademy(slug, "overview");

  const singleAcademy = Boolean(process.env.SITE_HOST);

  const [academies, academyUrl] = await Promise.all([
    singleAcademy ? Promise.resolve([]) : getStaffAcademies(user.id),
    getAcademyUrl(academy.id),
  ]);

  const root = `/a/${encodeURIComponent(slug)}`;

  const navigationItems = [
    {
      label: "Overview",
      href: root,
      icon: "overview",
      permission: "overview",
      group: "Workspace",
    },
    {
      label: "Courses",
      href: `${root}/courses`,
      icon: "courses",
      permission: "content",
      group: "Workspace",
    },
    {
      label: "Scripts and tools",
      href: `${root}/tools`,
      icon: "tools",
      permission: "content",
      group: "Workspace",
    },
    {
      label: "People",
      href: `${root}/people`,
      icon: "people",
      permission: "students",
      group: "Management",
    },
    {
      label: "Questions",
      href: `${root}/questions`,
      icon: "questions",
      permission: "questions",
      group: "Management",
    },
    {
      label: "Announcements",
      href: `${root}/announcements`,
      icon: "announcements",
      permission: "news",
      group: "Management",
    },
    {
      label: "Sales",
      href: `${root}/sales`,
      icon: "sales",
      permission: "sales",
      group: "Business",
    },
    {
      label: "Billing",
      href: `${root}/billing`,
      icon: "billing",
      permission: "billing",
      group: "Business",
    },
    {
      label: "Audit logs",
      href: `${root}/audit`,
      icon: "audit",
      permission: "audit",
      group: "Administration",
    },
  ] as const;

  const navigation = navigationItems
    .filter((item) => can(role, item.permission))
    .map((item) => ({
      label: item.label,
      href: item.href,
      icon: item.icon,
      group: item.group,
    }));

  const currentAcademy = {
    id: academy.id,
    name: academy.name,
    slug: academy.slug,
  };

  const academyOptions = academies.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
  }));

  const navUser = {
    user: {
      name: user.name,
      email: user.email,
      image: user.image ?? null,
    },
    profileHref: `${root}/profile`,
    billingHref: can(role, "billing") ? `${root}/billing` : undefined,
    securityHref: "/security",
    viewAcademyHref: academyUrl || undefined,
    viewAcademyExternal: true,
    logoutAction: logout,
  };

  const sidebarProps = {
    currentAcademy,
    academies: academyOptions,
    navigation,
    navUser,
    singleAcademy,
    createHref: singleAcademy ? undefined : "/academies/new",
  };

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <StaffSidebar {...sidebarProps} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile-only navigation trigger (desktop has no top header) */}
        <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background px-4 lg:hidden">
          <StaffMobileNav {...sidebarProps} />
          <span className="truncate text-sm font-semibold text-foreground">
            {academy.name}
          </span>
        </div>

        <main
          id="main-content"
          className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
