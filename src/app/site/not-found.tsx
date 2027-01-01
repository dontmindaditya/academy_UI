import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  BookOpen,
} from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",

  robots: {
    index: false,
    follow: false,
  },
}

export default function SiteNotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--academy-shell,#F4F4F5)] px-4 py-12">
      <div className="w-full max-w-lg text-center">
        <p
          aria-hidden="true"
          className="text-[100px] font-semibold leading-none tracking-[-0.07em] text-[var(--academy-primary,#09090B)] sm:text-[140px]"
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
            className="h-11 bg-[var(--academy-primary,#09090B)] px-5 text-white hover:opacity-90"
          >
            <Link href="/">
              <ArrowLeft className="size-4" />

              Back to homepage
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-11 bg-card px-5"
          >
            <Link href="/learn">
              <BookOpen className="size-4" />

              My learning
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}