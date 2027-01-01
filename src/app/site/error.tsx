"use client"

import Link from "next/link"

import {
  AlertCircle,
  Home,
  RefreshCw,
} from "lucide-react"

import { Button } from "@/components/ui/button"

interface SiteErrorProps {
  error: Error & {
    digest?: string
  }

  reset: () => void
}

export default function SiteError({
  error,
  reset,
}: SiteErrorProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--academy-shell,#F4F4F5)] px-4 py-10">
      <section
        role="alert"
        className="w-full max-w-lg rounded-xl border border-border bg-card p-7 text-center sm:p-10"
      >
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
          <AlertCircle
            className="size-7 text-foreground"
            strokeWidth={1.7}
          />
        </div>

        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
          Something went wrong
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          We couldn't load this page. Please try again
          or return to the academy homepage.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={reset}
            className="bg-[var(--academy-primary,#09090B)] text-white hover:opacity-90"
          >
            <RefreshCw className="size-4" />

            Try again
          </Button>

          <Button asChild variant="outline">
            <Link href="/">
              <Home className="size-4" />

              Homepage
            </Link>
          </Button>
        </div>

        {error.digest && (
          <div className="mt-7 border-t border-border pt-5">
            <p className="text-xs text-muted-foreground">
              Error reference
            </p>

            <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
              {error.digest}
            </p>
          </div>
        )}
      </section>
    </main>
  )
}