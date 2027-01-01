"use client";

import { useState, type ReactNode } from "react";

import Link from "next/link";

import {
  Menu,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import ThemeToggle from "@/components/shared/theme-toggle";
import PlatformSidebar from "./platform-sidebar";

interface PlatformHeaderProps {
  title: string;
  description?: string;
  userName: string;
  userEmail: string;
  platformName?: string;
  actions?: ReactNode;
}

export default function PlatformHeader({
  title,
  description,
  userName,
  userEmail,
  platformName = "ScholarOak",
  actions,
}: PlatformHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div
        className="flex min-h-14 items-center
        justify-between gap-4 px-4 sm:min-h-16 sm:px-6
        md:px-8"
      >
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            aria-label="Open platform navigation"
            onClick={() => setOpen(true)}
            className="shrink-0 lg:hidden"
          >
            <Menu className="size-5" />
          </Button>

          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center
            gap-2 text-sm"
          >
            <Link
              href="/platform"
              className="shrink-0 text-muted-foreground
              transition-colors hover:text-foreground"
            >
              Platform
            </Link>

            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />

            <span
              aria-current="page"
              className="truncate font-medium text-foreground"
            >
              {title}
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <div
            className="hidden items-center gap-3
            sm:flex"
          >
            <span className="text-sm text-muted-foreground">
              {userName}
            </span>

            <span
              className="rounded-md border border-border bg-muted
              px-2.5 py-1 text-xs font-medium
              text-foreground"
            >
              Platform admin
            </span>
          </div>
        </div>
      </div>

      <div
        className="flex flex-col justify-between
        gap-5 px-5 pb-7 pt-5 md:flex-row
        md:items-center md:px-8"
      >
        <div className="min-w-0">
          <h1
            className="break-words text-2xl
            font-semibold tracking-tight
            text-foreground md:text-3xl"
          >
            {title}
          </h1>

          {description && (
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-3">
            {actions}
          </div>
        )}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className="w-[85vw] max-w-[290px]
          bg-card p-0"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>
              Platform navigation
            </SheetTitle>
          </SheetHeader>

          <PlatformSidebar
            platformName={platformName}
            userName={userName}
            userEmail={userEmail}
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </header>
  );
}