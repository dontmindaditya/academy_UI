import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  Search,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import PageHeader from "@/components/shared/page-header"

import AcademyTable from "@/components/platform/academy-table"

import { requirePlatformAdmin } from "@/lib/auth"
import { getPlatformAcademies } from "@/lib/platform"

export const metadata: Metadata = {
  title: "Academies",
  description: "Manage academies registered on the platform.",
}

interface PlatformAcademiesPageProps {
  searchParams: Promise<{
    q?: string
    page?: string
  }>
}

const PAGE_SIZE = 25

export default async function PlatformAcademiesPage({
  searchParams,
}: PlatformAcademiesPageProps) {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const query = await searchParams

  const search =
    typeof query.q === "string"
      ? query.q.trim().slice(0, 120)
      : ""

  const requestedPage = Number(query.page)

  const page =
    Number.isSafeInteger(requestedPage) &&
      requestedPage > 0 &&
      requestedPage <= 100000
      ? requestedPage
      : 1

  const result = await getPlatformAcademies(admin, {
    q: search,
    page,
    limit: PAGE_SIZE,
  })

  const totalPages = Math.ceil(
    result.total / PAGE_SIZE
  )

  const academies = result.items.map((academy) => ({
    id: academy.id,
    name: academy.name,
    slug: academy.slug,
    status: academy.status,
    ownerEmail: academy.ownerEmail,
    planName: academy.planName,
    students: academy.students,
    courses: academy.courses,
    createdAt: academy.createdAt,
  }))

  function pageHref(nextPage: number) {
    const params = new URLSearchParams()

    params.set("page", String(nextPage))

    if (search) {
      params.set("q", search)
    }

    return `/platform/academies?${params.toString()}`
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <PageHeader
        title="Academies"
        description="Manage registered academies, subscriptions and account status."
      />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <form
          action="/platform/academies"
          method="get"
          role="search"
          className="flex w-full max-w-lg items-center gap-2"
        >
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              type="search"
              name="q"
              defaultValue={search}
              placeholder="Search academies"
              aria-label="Search academies"
              maxLength={120}
              className="h-10 bg-card pl-10"
            />
          </div>

          <Button
            type="submit"
            variant="outline"
            className="h-10 bg-card"
          >
            Search
          </Button>

          {search && (
            <Button
              asChild
              variant="ghost"
              size="icon"
            >
              <Link
                href="/platform/academies"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </Link>
            </Button>
          )}
        </form>

        <span className="w-fit rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
          {result.total.toLocaleString("en-US")} academies
        </span>
      </div>

      <AcademyTable academies={academies} />

      {(totalPages > 1 || page > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Page {page} of {Math.max(totalPages, 1)}
          </p>

          <div className="flex items-center gap-2">
            {page > 1 && (
              <Button asChild variant="outline">
                <Link href={pageHref(page - 1)}>
                  <ArrowLeft className="size-4" />

                  Previous
                </Link>
              </Button>
            )}

            {page < totalPages && (
              <Button asChild variant="outline">
                <Link href={pageHref(page + 1)}>
                  Next

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}