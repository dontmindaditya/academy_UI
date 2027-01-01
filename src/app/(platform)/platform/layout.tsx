import type { Metadata } from "next"
import type { ReactNode } from "react"

import { notFound } from "next/navigation"

import PlatformHeader from "@/components/platform/platform-header"
import PlatformSidebar from "@/components/platform/platform-sidebar"

import { requirePlatformAdmin } from "@/lib/auth"

import { logout } from "@/lib/server/auth-actions"

export const metadata: Metadata = {
  title: {
    default: "Platform administration",
    template: "%s | ScholarOak Platform",
  },

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "same-origin",
}

export const dynamic = "force-dynamic"

interface PlatformLayoutProps {
  children: ReactNode
}

export default async function PlatformLayout({
  children,
}: PlatformLayoutProps) {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const user = {
    name: admin.name,
    email: admin.email,
    image: admin.image ?? null,
  }

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <PlatformSidebar
        userName={user.name}
        userEmail={user.email}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <PlatformHeader
          title="Overview"
          userName={user.name}
          userEmail={user.email}
        />

        <main
          id="main-content"
          className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9"
        >
          {children}
        </main>

        <footer className="border-t border-border bg-card px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              ScholarOak Academy
            </p>

            <p className="text-xs text-muted-foreground">
              Platform administration
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}