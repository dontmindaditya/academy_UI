"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import {
  Bell,
  CreditCard,
  ExternalLink,
  Loader2,
  LogOut,
  Settings,
  Shield,
  User,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import AppearanceMenu from "./appearance-menu";
import SidebarProfile, { type SidebarProfileUser } from "./sidebar-profile";
import { cn } from "@/lib/utils";

export interface NavUserProps {
  user: SidebarProfileUser;
  profileHref?: string;
  billingHref?: string;
  notificationsHref?: string;
  settingsHref?: string;
  securityHref?: string;
  viewAcademyHref?: string;
  viewAcademyExternal?: boolean;
  logoutAction: () => Promise<void>;
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}

export function NavUser({
  user,
  profileHref,
  billingHref,
  notificationsHref,
  settingsHref,
  securityHref,
  viewAcademyHref,
  viewAcademyExternal = false,
  logoutAction,
  collapsed = false,
  mobile = false,
  onNavigate,
}: NavUserProps) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleLogout() {
    if (pending) return;

    startTransition(async () => {
      try {
        await logoutAction();
      } catch (error) {
        unstable_rethrow(error);
      }
    });
  }

  return (
    <div className="shrink-0 border-t border-sidebar-border px-3 py-2.5">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          aria-label="Open account menu"
          className={cn(
            "w-full rounded-lg outline-none transition-colors duration-150 hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
            open && "bg-sidebar-accent"
          )}
        >
          <SidebarProfile user={user} collapsed={collapsed} />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side={mobile ? "top" : "right"}
          align="end"
          sideOffset={8}
          className="w-[244px] rounded-[10px] border border-border bg-popover p-1.5 text-popover-foreground shadow-md"
        >
          <DropdownMenuLabel className="px-2.5 py-2 font-normal">
            <p className="truncate text-sm font-medium text-foreground">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {user.email}
            </p>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="my-1.5 bg-border" />

          {profileHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              <Link href={profileHref} onClick={onNavigate}>
                <User className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>My profile</span>
              </Link>
            </DropdownMenuItem>
          )}

          {billingHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              <Link href={billingHref} onClick={onNavigate}>
                <CreditCard className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>Billing</span>
              </Link>
            </DropdownMenuItem>
          )}

          {notificationsHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              <Link href={notificationsHref} onClick={onNavigate}>
                <Bell className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>Notifications</span>
              </Link>
            </DropdownMenuItem>
          )}

          {settingsHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              <Link href={settingsHref} onClick={onNavigate}>
                <Settings className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>Account settings</span>
              </Link>
            </DropdownMenuItem>
          )}

          {securityHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              <Link href={securityHref} onClick={onNavigate}>
                <Shield className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>Security</span>
              </Link>
            </DropdownMenuItem>
          )}

          <AppearanceMenu onSelect={() => setOpen(false)} />

          {viewAcademyHref && (
            <DropdownMenuItem
              asChild
              className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
            >
              {viewAcademyExternal ? (
                <a
                  href={viewAcademyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                >
                  <ExternalLink className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                  <span>View academy</span>
                </a>
              ) : (
                <Link href={viewAcademyHref} onClick={onNavigate}>
                  <ExternalLink className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                  <span>View academy</span>
                </Link>
              )}
            </DropdownMenuItem>
          )}

          <DropdownMenuSeparator className="my-1.5 bg-border" />

          <DropdownMenuItem
            disabled={pending}
            closeOnClick={false}
            onClick={handleLogout}
            className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
          >
            {pending ? (
              <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" strokeWidth={1.75} />
            ) : (
              <LogOut className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            )}
            <span>{pending ? "Signing out..." : "Sign out"}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default NavUser;
