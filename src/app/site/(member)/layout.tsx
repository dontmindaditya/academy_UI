import type { ReactNode } from "react";

import StudentSidebar, {
  type StudentNavigationItem,
} from "@/components/student/student-sidebar";
import StudentMobileNav from "@/components/student/student-mobile-nav";

import { requireSiteAcademy } from "@/lib/academy";
import { getAcademyBranding } from "@/lib/branding";
import { requireStudent } from "@/lib/auth";
import { logout } from "@/lib/server/auth-actions";

interface MemberLayoutProps {
  children: ReactNode;
}

export default async function MemberLayout({ children }: MemberLayoutProps) {
  const academy = await requireSiteAcademy();
  const [context, branding] = await Promise.all([
    requireStudent(academy.id),
    getAcademyBranding(academy.id),
  ]);

  const logo = branding.images.logo
    ? `/brand/${encodeURIComponent(branding.images.logo)}`
    : null;

  const academyData = {
    name: academy.name,
    logo,
  };

  const navigation: StudentNavigationItem[] = [
    {
      label: "My learning",
      href: "/learn",
      icon: "learning",
      group: "Learning",
    },
    {
      label: "Explore courses",
      href: "/courses",
      icon: "explore",
      group: "Learning",
    },
    {
      label: "Announcements",
      href: "/news",
      icon: "announcements",
      group: "Learning",
    },
    {
      label: "My account",
      href: "/account",
      icon: "account",
      group: "Account",
    },
    {
      label: "My certificates",
      href: "/certificates",
      icon: "certificates",
      group: "Account",
    },
  ];

  const navUser = {
    user: {
      name: context.user.name,
      email: context.user.email,
      image: context.user.image ?? null,
    },
    viewAcademyHref: "/",
    viewAcademyExternal: false,
    logoutAction: logout,
  };

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <StudentSidebar
        academy={academyData}
        navigation={navigation}
        navUser={navUser}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile-only navigation trigger (desktop has no top header) */}
        <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background px-4 lg:hidden">
          <StudentMobileNav
            academy={academyData}
            navigation={navigation}
            navUser={navUser}
          />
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

        <footer className="border-t border-border bg-background px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs leading-5 text-muted-foreground">
              © 2026 {academy.name}
            </p>

            <nav
              aria-label="Legal information"
              className="flex flex-wrap items-center gap-5"
            >
              <a
                href="/terms"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Terms of service
              </a>
              <a
                href="/privacy"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Privacy policy
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
