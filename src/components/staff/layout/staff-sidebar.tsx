"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChartNoAxesCombined,
  ChevronsUpDown,
  CircleHelp,
  ClipboardList,
  CreditCard,
  FileClock,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Palette,
  PanelLeft,
  Plus,
  Settings,
  ShieldCheck,
  TicketCheck,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import NavUser, { type NavUserProps } from "@/components/shared/nav-user";
import { cn } from "@/lib/utils";

export interface StaffNavigationItem {
  label: string;
  href: string;
  icon?: string;
  group?: string;
  badge?: number;
}

interface AcademyOption {
  id: string;
  name: string;
  slug: string;
}

interface StaffSidebarProps {
  currentAcademy: AcademyOption;
  academies: AcademyOption[];
  navigation: StaffNavigationItem[];
  navUser?: Omit<NavUserProps, "collapsed" | "mobile" | "onNavigate">;
  singleAcademy?: boolean;
  createHref?: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

const navigationIcons: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  dashboard: LayoutDashboard,
  courses: BookOpen,
  tools: Wrench,
  "scripts and tools": Wrench,
  students: GraduationCap,
  people: Users,
  staff: ShieldCheck,
  questions: MessageSquare,
  discussions: MessageSquare,
  announcements: Megaphone,
  requests: ClipboardList,
  "access requests": ClipboardList,
  certificates: TicketCheck,
  sales: Wallet,
  billing: CreditCard,
  analytics: ChartNoAxesCombined,
  branding: Palette,
  domains: Globe2,
  settings: Settings,
  audit: FileClock,
  "audit log": FileClock,
  "audit logs": FileClock,
  help: CircleHelp,
};

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export default function StaffSidebar({
  currentAcademy,
  academies,
  navigation,
  navUser,
  singleAcademy = false,
  createHref,
  mobile = false,
  onNavigate,
}: StaffSidebarProps) {
  const pathname = normalizePath(usePathname());
  const [collapsed, setCollapsed] = useState(false);
  const isCollapsed = !mobile && collapsed;

  const academyRoot = `/a/${encodeURIComponent(currentAcademy.slug)}`;

  const groups = navigation.reduce<Map<string, StaffNavigationItem[]>>(
    (result, item) => {
      const group = item.group ?? "Workspace";
      if (!result.has(group)) {
        result.set(group, []);
      }
      result.get(group)?.push(item);
      return result;
    },
    new Map()
  );

  function isActive(href: string) {
    const path = normalizePath(href);
    if (path === academyRoot) {
      return pathname === path;
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  }

  const canSwitch = !singleAcademy && (academies.length > 1 || Boolean(createHref));

  const academyIdentityContent = (
    <div
      className={cn(
        "flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition-colors duration-150",
        isCollapsed && "justify-center p-1"
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-sidebar-border bg-primary text-primary-foreground">
        <GraduationCap className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </div>

      {!isCollapsed && (
        <>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold text-foreground">
              {currentAcademy.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Staff workspace
            </p>
          </div>

          {canSwitch && (
            <ChevronsUpDown
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </>
      )}
    </div>
  );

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
            <div className={cn("min-w-0 flex-1", isCollapsed && "w-full")}>
              {canSwitch ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Switch academy"
                    className="w-full rounded-lg outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                  >
                    {academyIdentityContent}
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    side={mobile ? "bottom" : "right"}
                    align="start"
                    sideOffset={8}
                    className="w-60 rounded-[10px] border border-border bg-popover p-1.5 text-popover-foreground shadow-md"
                  >
                    <DropdownMenuLabel className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
                      Workspaces
                    </DropdownMenuLabel>

                    {academies.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        asChild
                        className="min-h-9 cursor-pointer rounded-md px-2.5 text-sm text-foreground focus:bg-accent focus:text-foreground"
                      >
                        <Link
                          href={`/a/${encodeURIComponent(item.slug)}`}
                          onClick={onNavigate}
                        >
                          <span className="truncate">{item.name}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}

                    {createHref && (
                      <>
                        <DropdownMenuSeparator className="my-1.5 bg-border" />
                        <DropdownMenuItem
                          asChild
                          className="min-h-9 cursor-pointer gap-2 rounded-md px-2.5 text-sm text-foreground focus:bg-accent focus:text-foreground"
                        >
                          <Link href={createHref} onClick={onNavigate}>
                            <Plus className="size-4 text-muted-foreground" />
                            <span>New academy</span>
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                academyIdentityContent
              )}
            </div>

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
          aria-label="Staff navigation"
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
                  const Icon =
                    navigationIcons[(item.icon ?? item.label).toLowerCase()] ??
                    navigationIcons[item.label.toLowerCase()] ??
                    LayoutDashboard;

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
