import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  LockKeyhole,
  Mail,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import { requireSiteAcademy } from "@/lib/academy"
import { getAcademyBranding } from "@/lib/branding"
import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Access unavailable",
  description: "You do not currently have access to this resource.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
}

export const dynamic = "force-dynamic"

export default async function NoAccessPage() {
  const academy = await requireSiteAcademy()

  const [branding, user] = await Promise.all([
    getAcademyBranding(academy.id),

    getCurrentUser(),
  ])

  const supportEmail =
    typeof branding.supportEmail === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        branding.supportEmail
      )
      ? branding.supportEmail
      : null

  return (
    <main className="flex min-h-dvh flex-col bg-[var(--academy-shell,#F4F4F5)]">
      {/* Academy header */}

      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--academy-primary,#09090B)]">
              <GraduationCap
                className="size-6 text-white"
                strokeWidth={1.8}
              />
            </div>

            <span className="truncate text-base font-semibold tracking-tight text-foreground">
              {academy.name}
            </span>
          </Link>

          {!user && (
            <Button
              asChild
              variant="outline"
              size="sm"
            >
              <Link href="/login">
                Sign in
              </Link>
            </Button>
          )}
        </div>
      </header>

      {/* Access notice */}

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <section className="w-full max-w-lg rounded-xl border border-border bg-card p-6 text-center sm:p-10">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-muted">
            <LockKeyhole
              className="size-8 text-foreground"
              strokeWidth={1.6}
            />
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
            Access unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
            You don't currently have permission to view this
            resource. Your enrollment may have expired or
            access may require approval from the academy.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              asChild
              className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary"
            >
              <Link href={user ? "/learn" : "/login"}>
                <BookOpen className="size-4" />

                {user ? "My learning" : "Sign in"}
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 px-5"
            >
              <Link href="/courses">
                Explore courses
              </Link>
            </Button>
          </div>

          {supportEmail && (
            <div className="mt-8 rounded-lg bg-muted/50 p-5">
              <h2 className="text-sm font-medium text-foreground">
                Need help?
              </h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Contact your academy administrator for assistance.
              </p>

              <a
                href={`mailto:${encodeURIComponent(supportEmail)}`}
                className="mt-3 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-foreground hover:text-foreground"
              >
                <Mail className="size-4 shrink-0" />

                {supportEmail}
              </a>
            </div>
          )}

          <div className="mt-7 border-t border-border pt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />

              Back to academy
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}