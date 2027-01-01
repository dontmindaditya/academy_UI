import Link from "next/link"

import {
  Bell,
  ChevronDown,
  LogOut,
  UserRound,
  GraduationCap,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import ThemeToggle from "@/components/shared/theme-toggle"
import StudentMobileNav from "./student-mobile-nav"

import { getInitials } from "@/lib/utils"

import type { StudentNavigationItem } from "./student-sidebar"

interface StudentHeaderProps {
  title: string

  academy: {
    name: string
    logo?: string | null
  }

  user: {
    name: string
    email: string
    image?: string | null
  }

  navigation?: StudentNavigationItem[]
  unreadAnnouncements?: number

  logoutAction: (formData: FormData) => Promise<void>
}

export default function StudentHeader({
  title,
  academy,
  user,
  navigation,
  unreadAnnouncements = 0,
  logoutAction,
}: StudentHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <StudentMobileNav
            academy={academy}
            navigation={navigation}
          />

          <h1 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/news"
            aria-label={
              unreadAnnouncements > 0
                ? `${unreadAnnouncements} unread announcements`
                : "Announcements"
            }
            className="relative flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Bell className="size-4" strokeWidth={1.75} />

            {unreadAnnouncements > 0 && (
              <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                {unreadAnnouncements > 99
                  ? "99+"
                  : unreadAnnouncements}
              </span>
            )}
          </Link>

          <ThemeToggle />

          <div className="hidden h-5 w-px bg-border sm:block" />

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Open account menu"
              className="flex items-center gap-2.5 rounded-lg p-1.5 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar className="size-9 border border-border">
                {user.image && (
                  <AvatarImage
                    src={user.image}
                    alt={user.name}
                  />
                )}

                <AvatarFallback className="bg-muted text-xs font-semibold text-foreground">
                  {getInitials(user.name || user.email)}
                </AvatarFallback>
              </Avatar>

              <div className="hidden max-w-36 text-left md:block">
                <p className="truncate text-sm font-medium text-foreground">
                  {user.name}
                </p>

                <p className="mt-0.5 text-xs text-muted-foreground">
                  Student
                </p>
              </div>

              <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-64 rounded-xl border-border bg-card p-1.5"
            >
              <DropdownMenuLabel className="px-3 py-3 font-normal">
                <p className="truncate text-sm font-semibold text-foreground">
                  {user.name}
                </p>

                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuItem asChild>
                <Link
                  href="/learn"
                  className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-foreground/90"
                >
                  <GraduationCap className="size-4 text-muted-foreground" />

                  My learning
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href="/account"
                  className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-foreground/90"
                >
                  <UserRound className="size-4 text-muted-foreground" />

                  My account
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href="/news"
                  className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-foreground/90"
                >
                  <Bell className="size-4 text-muted-foreground" />

                  Announcements
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm text-red-600 outline-none hover:bg-red-50 focus-visible:bg-red-50"
                >
                  <LogOut className="size-4" />

                  Sign out
                </button>
              </form>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}