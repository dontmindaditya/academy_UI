import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  GraduationCap,
  Home,
} from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",

  robots: {
    index: false,
    follow: false,
  },
}

export default function PlatformNotFound() {
  const workspaceHref = process.env.SITE_HOST
    ? "/a/academy"
    : "/academies"

  return (
    <main className="flex min-h-dvh flex-col bg-background">
      {/* Header */}

      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link
            href={workspaceHref}
            className="inline-flex items-center gap-3"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap
                className="size-5"
                strokeWidth={1.8}
              />
            </div>

            <span className="font-semibold tracking-tight text-foreground">
              ScholarOak Academy
            </span>
          </Link>
        </div>
      </header>

      {/* Error content */}

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <section className="w-full max-w-lg text-center">
          <p
            aria-hidden="true"
            className="text-[100px] font-semibold leading-none tracking-[-0.07em] text-foreground sm:text-[140px]"
          >
            404
          </p>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Page not found
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
            The page you're looking for may have been moved,
            removed or is currently unavailable.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary"
            >
              <Link href={workspaceHref}>
                <Home className="size-4" />

                Open workspace
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 bg-card px-5"
            >
              <Link href="/login">
                <ArrowLeft className="size-4" />

                Back to sign in
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}