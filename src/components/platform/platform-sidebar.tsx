"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Building2,
  CreditCard,
  ScrollText,
  ArrowUpRight,
} from "lucide-react";

import LogoutButton from "@/components/auth/logout-button";

const navigation = [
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

interface PlatformSidebarProps {
  platformName?: string;
  userName: string;
  userEmail: string;
  onNavigate?: () => void;
}

export default function PlatformSidebar({
  platformName = "ScholarOak",
  userName,
  userEmail,
  onNavigate,
}: PlatformSidebarProps) {
  const pathname = usePathname();

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <aside
      className="flex h-full min-h-0 w-full
      flex-col border-r border-border
      bg-card"
    >
      <div className="px-6 py-7">
        <Link
          href="/platform"
          onClick={onNavigate}
          className="block"
        >
          <p
            className="text-2xl font-bold
            tracking-tight text-foreground"
          >
            {platformName}
          </p>

          <p
            className="mt-1 text-xs font-medium
            text-muted-foreground"
          >
            Platform administration
          </p>
        </Link>
      </div>

      <nav
        aria-label="Platform navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          const active =
            item.href === "/platform"
              ? pathname === item.href
              : pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3
              rounded-lg px-4 py-3 text-sm
              font-medium ${active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
            >
              <Icon
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={1.8}
              />

              {item.label}
            </Link>
          );
        })}

        <div className="mt-6 border-t border-border pt-4">
          <Link
            href="/academies"
            onClick={onNavigate}
            className="flex items-center justify-between
            gap-3 rounded-lg px-4 py-3 text-sm
            font-medium text-muted-foreground hover:bg-muted/50"
          >
            My academies

            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </nav>

      <div className="border-t border-border p-4">
        <div className="mb-4 flex items-center gap-3 px-2">
          <div
            className="flex size-10 shrink-0
            items-center justify-center rounded-full
            bg-muted text-sm font-semibold
            text-foreground"
          >
            {initials || "A"}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {userName}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {userEmail}
            </p>
          </div>
        </div>

        <LogoutButton className="w-full" />
      </div>
    </aside>
  );
}