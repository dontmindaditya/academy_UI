import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  CirclePause,
  GraduationCap,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import PageHeader from "@/components/shared/page-header"

import AcademyTable from "@/components/platform/academy-table"
import PlatformAuditTable from "@/components/platform/platform-audit-table"

import { requirePlatformAdmin } from "@/lib/auth"

import {
  getPlatformOverview,
  getPlatformAcademies,
  getPlatformAuditLogs,
} from "@/lib/platform"

import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Platform overview",
  description: "Monitor academies and platform activity.",
}

export default async function PlatformOverviewPage() {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const [overview, academies, audit] = await Promise.all([
    getPlatformOverview(admin),

    getPlatformAcademies(admin, {
      page: 1,
      limit: 5,
      q: "",
    }),

    getPlatformAuditLogs(admin, {
      limit: 5,
    }),
  ])

  const statistics = [
    {
      label: "Total academies",
      value: overview.totalAcademies,
      icon: Building2,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Active academies",
      value: overview.activeAcademies,
      icon: CheckCircle2,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Suspended academies",
      value: overview.suspendedAcademies,
      icon: CirclePause,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Total students",
      value: overview.totalStudents,
      icon: Users,
      background: "bg-muted",
      color: "text-muted-foreground",
    },
  ]

  const shortcuts = [
    {
      title: "Manage academies",
      description: "Review academy accounts and access.",
      href: "/platform/academies",
      icon: GraduationCap,
    },
    {
      title: "Subscription plans",
      description: "Manage plans and resource limits.",
      href: "/platform/plans",
      icon: Layers3,
    },
    {
      title: "Audit log",
      description: "Review administrative activity.",
      href: "/platform/audit",
      icon: ShieldCheck,
    },
  ]

  const recentAcademies = academies.items.map((academy) => ({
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

  const recentAudit = audit.entries.map((entry) => ({
    id: entry.id,
    action: entry.action,
    actorName: entry.actorName,
    actorEmail: entry.actorEmail,
    academyName: entry.academyName,
    target: entry.target,
    at: entry.at,
  }))

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        title="Platform overview"
        description="Monitor academy registrations, account status and administrative activity."
        actions={
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link href="/platform/academies">
              Manage academies

              <ArrowRight className="size-4" />
            </Link>
          </Button>
        }
      />

      {/* Platform statistics */}

      <section
        aria-label="Platform statistics"
        className="grid grid-cols-2 gap-4 xl:grid-cols-4"
      >
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <article
              key={stat.label}
              className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-6"
            >
              <div
                className={cn(
                  "inline-flex rounded-lg p-2.5",
                  stat.background
                )}
              >
                <Icon
                  className={cn("size-5", stat.color)}
                  strokeWidth={1.8}
                />
              </div>

              <p className="mt-5 text-xs leading-5 text-muted-foreground sm:text-sm">
                {stat.label}
              </p>

              <p className="mt-1.5 break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {stat.value.toLocaleString("en-US")}
              </p>
            </article>
          )
        })}
      </section>

      {/* Management shortcuts */}

      <section className="grid gap-4 md:grid-cols-3">
        {shortcuts.map((shortcut) => {
          const Icon = shortcut.icon

          return (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 hover:border-border"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="rounded-lg bg-muted p-2.5">
                  <Icon
                    className="size-5 text-foreground"
                    strokeWidth={1.8}
                  />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {shortcut.title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {shortcut.description}
                  </p>
                </div>
              </div>

              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          )
        })}
      </section>

      {/* Recent academies */}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Recent academies
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Recently registered academy workspaces.
            </p>
          </div>

          <Link
            href="/platform/academies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground"
          >
            View all

            <ArrowRight className="size-4" />
          </Link>
        </div>

        <AcademyTable academies={recentAcademies} />
      </section>

      {/* Recent administrative activity */}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Recent activity
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Latest recorded platform changes.
            </p>
          </div>

          <Link
            href="/platform/audit"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground"
          >
            View audit log

            <ArrowRight className="size-4" />
          </Link>
        </div>

        <PlatformAuditTable entries={recentAudit} />
      </section>
    </div>
  )
}