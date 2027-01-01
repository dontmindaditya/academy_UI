import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  CirclePause,
  GraduationCap,
  Layers3,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

import ActionForm from "@/components/shared/action-form"
import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import PlatformAuditTable from "@/components/platform/platform-audit-table"

import { requirePlatformAdmin } from "@/lib/auth"

import {
  getPlatformAcademy,
  getPlatformPlans,
  getPlatformAuditLogs,
} from "@/lib/platform"

import {
  cn,
  formatDate,
  getInitials,
} from "@/lib/utils"

import {
  setAcademyStatus,
  setAcademyPlan,
} from "../../actions"

export const metadata: Metadata = {
  title: "Academy details",
  description: "Manage academy information, subscription and status.",

  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = "force-dynamic"

interface PlatformAcademyPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function PlatformAcademyPage({
  params,
}: PlatformAcademyPageProps) {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const { id } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
    notFound()
  }

  // Assumes the platform backend exposes academy detail
  // queries and academy-scoped audit filtering.

  const academy = await getPlatformAcademy(admin, id)

  if (!academy) {
    notFound()
  }

  const [plans, audit] = await Promise.all([
    getPlatformPlans(admin),

    getPlatformAuditLogs(admin, {
      academyId: academy.id,
      limit: 10,
    }),
  ])

  const isActive = academy.status === "active"
  const isSuspended = academy.status === "suspended"

  const currentPlan = plans.find(
    (plan) => plan.id === academy.planId
  )

  const statistics = [
    {
      label: "Total students",
      value: academy.students,
      icon: Users,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Total courses",
      value: academy.courses,
      icon: BookOpen,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Staff members",
      value: academy.staffCount,
      icon: ShieldCheck,
      background: "bg-muted",
      color: "text-muted-foreground",
    },
    {
      label: "Enrollments",
      value: academy.enrollments,
      icon: GraduationCap,
      background: "bg-muted",
      color: "text-foreground",
    },
  ]

  const auditEntries = audit.entries.map((entry) => ({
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
      {/* Page header */}

      <div className="space-y-5">
        <Link
          href="/platform/academies"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to academies
        </Link>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted text-xl font-semibold text-foreground">
              {getInitials(academy.name)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {academy.name}
                </h1>

                <StatusBadge status={academy.status} />
              </div>

              <p className="mt-2 break-all text-sm text-muted-foreground">
                {academy.slug}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isActive && (
              <ConfirmDialog
                title="Suspend academy?"
                description={`Suspend ${academy.name}? This will restrict access to the academy until it is reactivated.`}
                confirmText="Suspend academy"
                pendingText="Suspending..."
                destructive
                confirmAction={setAcademyStatus.bind(
                  null,
                  academy.id,
                  "suspended"
                )}
                trigger={
                  <Button
                    variant="outline"
                    className="border-red-200 bg-card text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <CirclePause className="size-4" />

                    Suspend academy
                  </Button>
                }
              />
            )}

            {isSuspended && (
              <ConfirmDialog
                title="Activate academy?"
                description={`Restore access to ${academy.name}?`}
                confirmText="Activate academy"
                pendingText="Activating..."
                destructive={false}
                confirmAction={setAcademyStatus.bind(
                  null,
                  academy.id,
                  "active"
                )}
                trigger={
                  <Button className="bg-primary text-primary-foreground hover:bg-primary">
                    <CheckCircle2 className="size-4" />

                    Activate academy
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* Suspension notice */}

      {isSuspended && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5"
        >
          <CirclePause className="mt-0.5 size-5 shrink-0 text-amber-700" />

          <div>
            <h2 className="text-sm font-semibold text-amber-900">
              Academy suspended
            </h2>

            <p className="mt-1 text-sm leading-6 text-amber-800">
              Access to this academy is currently restricted.
              Reactivate the academy to restore access.
            </p>
          </div>
        </div>
      )}

      {/* Academy statistics */}

      <section
        aria-label="Academy statistics"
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

              <p className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {stat.value?.toLocaleString("en-US") ?? "—"}
              </p>
            </article>
          )
        })}
      </section>

      {/* Academy management */}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-6">
          {/* Academy information */}

          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-start gap-3 border-b border-border p-5 sm:p-6">
              <div className="rounded-lg bg-muted p-2.5">
                <Building2
                  className="size-5 text-foreground"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <h2 className="font-semibold text-foreground">
                  Academy information
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Registration and workspace details.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-border px-5 sm:px-6">
              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Academy name
                </dt>

                <dd className="break-words text-sm font-medium text-foreground">
                  {academy.name}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Academy ID
                </dt>

                <dd className="break-all font-mono text-xs leading-6 text-foreground/90">
                  {academy.id}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Academy identifier
                </dt>

                <dd className="break-all text-sm font-medium text-foreground">
                  {academy.slug}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Account status
                </dt>

                <dd>
                  <StatusBadge status={academy.status} />
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Current plan
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {currentPlan?.name ??
                    academy.planName ??
                    "No plan assigned"}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Registration
                </dt>

                <dd>
                  <span
                    className={cn(
                      "inline-flex rounded-md px-2.5 py-1 text-xs font-medium",
                      academy.signupsOpen
                        ? "bg-muted text-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {academy.signupsOpen
                      ? "Open"
                      : "Closed"}
                  </span>
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Currency
                </dt>

                <dd className="text-sm font-medium uppercase text-foreground">
                  {academy.currency ?? "—"}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">
                  Created on
                </dt>

                <dd className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CalendarDays className="size-4 text-muted-foreground" />

                  {formatDate(academy.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Owner information */}

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-6">
              <h2 className="font-semibold text-foreground">
                Academy owner
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Primary account responsible for this academy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-base font-semibold text-foreground">
                {getInitials(
                  academy.ownerName ||
                  academy.ownerEmail ||
                  "Owner"
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="break-words text-sm font-semibold text-foreground">
                    {academy.ownerName || "Academy owner"}
                  </p>

                  <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                    Owner
                  </span>
                </div>

                {academy.ownerEmail && (
                  <div className="mt-2 flex items-center gap-2">
                    <Mail className="size-4 shrink-0 text-muted-foreground" />

                    <span className="break-all text-sm text-muted-foreground">
                      {academy.ownerEmail}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right sidebar */}

        <aside className="min-w-0 space-y-6">
          {/* Subscription management */}

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-muted p-2.5">
                <Layers3
                  className="size-5 text-foreground"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <h2 className="font-semibold text-foreground">
                  Subscription plan
                </h2>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Manage the academy's assigned subscription.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-border bg-muted p-4">
              <p className="text-xs font-medium text-foreground">
                Current plan
              </p>

              <p className="mt-2 text-lg font-semibold text-foreground">
                {currentPlan?.name ??
                  academy.planName ??
                  "Unassigned"}
              </p>
            </div>

            {plans.length > 0 ? (
              <ActionForm
                action={setAcademyPlan.bind(
                  null,
                  academy.id
                )}
                submit="Update plan"
                pendingText="Updating plan..."
                className="mt-6 space-y-5"
                buttonClassName="w-full bg-primary text-primary-foreground hover:bg-primary"
              >
                <div className="space-y-2">
                  <Label htmlFor="academy-plan">
                    Assign plan
                  </Label>

                  <select
                    id="academy-plan"
                    name="planId"
                    defaultValue={academy.planId ?? ""}
                    required
                    className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-border focus:ring-2 focus:ring-ring"
                  >
                    <option value="" disabled>
                      Select a plan
                    </option>

                    {plans.map((plan) => (
                      <option
                        key={plan.id}
                        value={plan.id}
                      >
                        {plan.name}
                      </option>
                    ))}
                  </select>

                  <p className="text-xs leading-5 text-muted-foreground">
                    Review the subscription limits before assigning
                    a different plan.
                  </p>
                </div>
              </ActionForm>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-6 text-muted-foreground">
                  No subscription plans are available.
                </p>

                <Button
                  asChild
                  variant="outline"
                  className="w-full"
                >
                  <Link href="/platform/plans?create=1">
                    Create plan
                  </Link>
                </Button>
              </div>
            )}

            <div className="mt-5 border-t border-border pt-4">
              <Link
                href="/platform/plans"
                className="text-sm font-medium text-foreground hover:text-foreground"
              >
                Manage subscription plans
              </Link>
            </div>
          </section>

          {/* Academy status */}

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold text-foreground">
                Account status
              </h2>

              <StatusBadge status={academy.status} />
            </div>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {isActive
                ? "This academy is active and available to authorized staff and students."
                : isSuspended
                  ? "This academy is suspended. Access is restricted until reactivation."
                  : "Review the current academy status before making changes."}
            </p>

            {isActive && (
              <div className="mt-5 rounded-lg bg-muted p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-foreground" />

                  <p className="text-sm font-medium text-foreground">
                    Academy active
                  </p>
                </div>
              </div>
            )}

            {isSuspended && (
              <div className="mt-5 rounded-lg bg-amber-50 p-4">
                <div className="flex items-center gap-2">
                  <CirclePause className="size-4 text-amber-700" />

                  <p className="text-sm font-medium text-amber-800">
                    Access restricted
                  </p>
                </div>
              </div>
            )}
          </section>
        </aside>
      </div>

      {/* Academy audit log */}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Recent administrative activity
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Latest recorded changes for this academy.
            </p>
          </div>

          <Button asChild variant="outline">
            <Link href="/platform/audit">
              Platform audit log
            </Link>
          </Button>
        </div>

        <PlatformAuditTable entries={auditEntries} />
      </section>
    </div>
  )
}