import type { Metadata } from "next"

import Link from "next/link"
import { redirect } from "next/navigation"

import {
  ArrowRight,
  GraduationCap,
  Plus,
  ShieldCheck,
  Building2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import EmptyState from "@/components/shared/empty-state"
import StatusBadge from "@/components/shared/status-badge"

import { requireUser } from "@/lib/auth"
import { getStaffAcademies } from "@/lib/academy"

import { getInitials } from "@/lib/utils"

export const metadata: Metadata = {
  title: "My academies",
  description: "Access and manage your academy workspaces.",
}

interface AcademiesPageProps {
  searchParams: Promise<{
    required?: string
  }>
}

export default async function AcademiesPage({
  searchParams,
}: AcademiesPageProps) {
  const user = await requireUser()

  const { required } = await searchParams

  const academies = await getStaffAcademies(user.id)

  if (process.env.SITE_HOST) {
    const academy = academies.find(
      (item) => item.slug === "academy"
    )

    if (academy) {
      redirect("/a/academy")
    }

    redirect("/security")
  }

  return (
    <main className="min-h-dvh bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/academies"
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="size-5" strokeWidth={1.8} />
            </div>

            <span className="truncate font-semibold tracking-tight text-foreground">
              ScholarOak Academy
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/security"
              className="hidden items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              <ShieldCheck className="size-4" />

              Security
            </Link>

            <Link
              href="/security"
              aria-label="Account security"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground"
            >
              {getInitials(user.name || user.email)}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Your academies
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Select a workspace to manage your academy.
            </p>
          </div>

          <Button
            asChild
            className="w-fit bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link href="/academies/new">
              <Plus className="size-4" />

              Create academy
            </Link>
          </Button>
        </div>

        {required === "1" && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-amber-700" />

            <div>
              <p className="text-sm font-medium text-amber-900">
                Additional security required
              </p>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                Complete your security setup before accessing
                your academy workspace.
              </p>

              <Link
                href="/security?required=1"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-amber-900 underline underline-offset-4"
              >
                Open security settings

                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        )}

        {academies.length === 0 ? (
          <div className="rounded-xl border border-border bg-card">
            <EmptyState
              icon={Building2}
              title="No academies yet"
              description="Create your first academy or accept an invitation from another academy."
              action={
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary"
                >
                  <Link href="/academies/new">
                    <Plus className="size-4" />

                    Create academy
                  </Link>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {academies.map((academy) => (
              <article
                key={academy.id}
                className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-lg font-semibold text-foreground">
                    {getInitials(academy.name)}
                  </div>

                  <StatusBadge status={academy.status} />
                </div>

                <div className="mt-5">
                  <h2 className="break-words text-lg font-semibold tracking-tight text-foreground">
                    {academy.name}
                  </h2>

                  <p className="mt-1 break-all text-sm text-muted-foreground">
                    {academy.slug}
                  </p>

                  <span className="mt-4 inline-flex rounded-md bg-muted px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">
                    {academy.role}
                  </span>
                </div>

                <div className="mt-auto pt-6">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-between hover:bg-muted hover:text-foreground"
                  >
                    <Link
                      href={`/a/${encodeURIComponent(academy.slug)}`}
                    >
                      Open workspace

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}