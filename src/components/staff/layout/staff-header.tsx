import { ExternalLink } from "lucide-react"

import ThemeToggle from "@/components/shared/theme-toggle"
import StaffMobileNav from "./staff-mobile-nav"
import StaffUserMenu from "./staff-user-menu"

import type { ComponentProps, ReactNode } from "react"

interface StaffHeaderProps {
  title: string
  academyUrl?: string
  actions?: ReactNode
  mobileNavigation: ComponentProps<typeof StaffMobileNav>
  userMenu: ComponentProps<typeof StaffUserMenu>
}

export default function StaffHeader({
  title,
  academyUrl,
  actions,
  mobileNavigation,
  userMenu,
}: StaffHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <StaffMobileNav {...mobileNavigation} />

          <h1 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {actions}

          {academyUrl && (
            <a
              href={academyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:inline-flex"
            >
              View academy
              <ExternalLink className="size-3.5" />
            </a>
          )}

          <ThemeToggle />

          <div className="hidden h-5 w-px bg-border sm:block" />

          <StaffUserMenu {...userMenu} />
        </div>
      </div>
    </header>
  )
}