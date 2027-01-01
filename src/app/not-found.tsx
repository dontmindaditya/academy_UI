import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  GraduationCap,
} from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",

  robots: {
    index: false,
    follow: false,
  },
}

export default function RootNotFound() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap
                className="size-5"
                strokeWidth={1.8}
              />
            </div>

            <span className="text-base font-semibold tracking-tight text-foreground">
              ScholarOak Academy
            </span>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <section className="w-full max-w-lg text-center">
          <p
            aria-hidden="true"
            className="text-[100px] font-semibold leading-none tracking-[-0.07em] text-foreground sm:text-[140px]"
          >
            404
          </p>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            We couldn't find that page
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
            The address may be incorrect, or the page may
            have been moved or removed.
          </p>

          <Button
            asChild
            className="mt-8 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary"
          >
            <Link href="/">
              <ArrowLeft className="size-4" />

              Back to homepage
            </Link>
          </Button>
        </section>
      </div>

      <footer className="border-t border-border bg-card px-4 py-5 text-center">
        <p className="text-xs text-muted-foreground">
          © 2026 ScholarOak Academy
        </p>
      </footer>
    </main>
  )
}