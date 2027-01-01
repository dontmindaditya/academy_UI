"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  Home,
  LayoutDashboard,
  Megaphone,
  PanelLeft,
  Settings,
  UserRound,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import NavUser, { type NavUserProps } from "@/components/shared/nav-user";
import { cn } from "@/lib/utils";

const navigationIcons = {
  dashboard: LayoutDashboard,
  learning: GraduationCap,
  courses: BookOpen,
  explore: Compass,
  announcements: Megaphone,
  certificates: Award,
  account: UserRound,
  settings: Settings,
  home: Home,
};

export interface StudentNavigationItem {
  label: string;
  href: string;
  icon: keyof typeof navigationIcons;
  group?: string;
  badge?: number;
}

interface StudentSidebarProps {
  academy: {
    name: string;
    logo?: string | null;
  };
  navigation?: StudentNavigationItem[];
  navUser?: Omit<NavUserProps, "collapsed" | "mobile" | "onNavigate">;
  mobile?: boolean;
  onNavigate?: () => void;
}

const defaultNavigation: StudentNavigationItem[] = [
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

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export default function StudentSidebar({
  academy,
  navigation = defaultNavigation,
  navUser,
  mobile = false,
  onNavigate,
}: StudentSidebarProps) {
  const pathname = normalizePath(usePathname());
  const [collapsed, setCollapsed] = useState(false);
  const isCollapsed = !mobile && collapsed;

  const groups = navigation.reduce<Map<string, StudentNavigationItem[]>>(
    (result, item) => {
      const group = item.group ?? "Learning";
      if (!result.has(group)) {
        result.set(group, []);
      }
      result.get(group)?.push(item);
      return result;
    },
    new Map()
  );

  function isActive(href: string) {
    if (href.includes("#")) {
      return false;
    }
    const path = normalizePath(href);
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  }

  return (
    <TooltipProvider delay={150}>
      <aside
        className={cn(
          "flex flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-150",
          mobile
            ? "h-full w-full"
            : cn(
                "sticky top-0 hidden h-dvh shrink-0 lg:flex",
                isCollapsed ? "w-16" : "w-[264px]"
              )
        )}
      >
        {/* Top Academy Identity + Collapse Button (no separator underneath) */}
        <div
          className={cn(
            "shrink-0 px-3 pt-3 pb-2",
            mobile && "pr-12"
          )}
        >
          <div
            className={cn(
              "flex items-center gap-1",
              isCollapsed && "flex-col gap-2"
            )}
          >
            <Link
              href="/"
              onClick={onNavigate}
              className={cn(
                "flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1.5 transition-colors duration-150 hover:bg-sidebar-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                isCollapsed && "w-full justify-center p-1"
              )}
            >
              {academy.logo ? (
                <Image
                  src={academy.logo}
                  alt={`${academy.name} logo`}
                  width={40}
                  height={40}
                  unoptimized
                  className="size-10 shrink-0 rounded-lg border border-sidebar-border object-contain"
                />
              ) : (
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-sidebar-border bg-primary text-primary-foreground">
                  <GraduationCap
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              )}

              {!isCollapsed && (
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {academy.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    Student portal
                  </p>
                </div>
              )}
            </Link>

            {!mobile && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      onClick={() => setCollapsed((prev) => !prev)}
                      aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-sidebar-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                    >
                      <PanelLeft className="size-4" strokeWidth={1.75} />
                    </button>
                  }
                />
                <TooltipContent side="right" sideOffset={8}>
                  {isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>

        {/* Scrollable Navigation */}
        <nav
          aria-label="Student navigation"
          className="flex-1 space-y-5 overflow-y-auto px-3 py-3"
        >
          {Array.from(groups.entries()).map(([group, items]) => (
            <div key={group}>
              {!isCollapsed && (
                <p className="mb-1.5 px-3 text-[13px] font-medium text-muted-foreground">
                  {group}
                </p>
              )}

              <ul className="space-y-0.5">
                {items.map((item) => {
                  const active = isActive(item.href);
                  const Icon = navigationIcons[item.icon];

                  const linkNode = (
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                        isCollapsed && "justify-center px-0",
                        active
                          ? "bg-sidebar-accent font-medium text-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/70 hover:text-foreground"
                      )}
                    >
                      <Icon
                        className="size-[18px] shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />

                      {!isCollapsed && (
                        <span className="min-w-0 flex-1 truncate">
                          {item.label}
                        </span>
                      )}

                      {!isCollapsed &&
                        typeof item.badge === "number" &&
                        item.badge > 0 && (
                          <span className="ml-auto rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground tabular-nums">
                            {item.badge > 99 ? "99+" : item.badge}
                          </span>
                        )}
                    </Link>
                  );

                  return (
                    <li key={item.href}>
                      {isCollapsed ? (
                        <Tooltip>
                          <TooltipTrigger render={linkNode} />
                          <TooltipContent side="right" sideOffset={8}>
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        linkNode
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Stationary Bottom Profile Section */}
        {navUser && (
          <NavUser
            {...navUser}
            collapsed={isCollapsed}
            mobile={mobile}
            onNavigate={onNavigate}
          />
        )}
      </aside>
    </TooltipProvider>
  );
}
