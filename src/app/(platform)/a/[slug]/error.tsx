"use client"

import Link from "next/link"
import { useParams } from "next/navigation"

import {
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react"

import { Button } from "@/components/ui/button"

interface AcademyErrorProps {
  error: Error & {
    digest?: string
  }

  reset: () => void
}

export default function AcademyError({
  error,
  reset,
}: AcademyErrorProps) {
  const params = useParams<{ slug: string }>()

  const overviewHref =
    `/a/${encodeURIComponent(params.slug)}`

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-10">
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

        <h1 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
          We couldn't load this page
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          Something went wrong while loading your academy
          workspace. Please try again.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={reset}
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <RefreshCw className="size-4" />

            Try again
          </Button>

          <Button asChild variant="outline">
            <Link href={overviewHref}>
              <ArrowLeft className="size-4" />

              Back to overview
            </Link>
          </Button>
        </div>

        {error.digest && (
          <p className="mt-7 break-all font-mono text-xs text-muted-foreground">
            Reference {error.digest}
          </p>
        )}
      </section>
    </div>
  )
}