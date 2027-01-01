import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import PageHeader from "@/components/shared/page-header"

import PlatformAuditTable from "@/components/platform/platform-audit-table"

import { requirePlatformAdmin } from "@/lib/auth"
import { getPlatformAuditLogs } from "@/lib/platform"

export const metadata: Metadata = {
  title: "Platform audit",
  description: "Review administrative activity across the platform.",
}

interface PlatformAuditPageProps {
  searchParams: Promise<{
    before?: string
  }>
}

export default async function PlatformAuditPage({
  searchParams,
}: PlatformAuditPageProps) {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const query = await searchParams

  const before =
    typeof query.before === "string" &&
      query.before.length > 0 &&
      query.before.length <= 256
      ? query.before
      : undefined

  const result = await getPlatformAuditLogs(admin, {
    before,
    limit: 50,
  })

  const entries = result.entries.map((entry) => ({
    id: entry.id,
    action: entry.action,
    actorName: entry.actorName,
    actorEmail: entry.actorEmail,
    academyName: entry.academyName,
    target: entry.target,
    at: entry.at,
  }))

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <PageHeader
        title="Platform audit"
        description="Review administrative actions and changes across all academies."
      />

      <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
        <div className="rounded-lg bg-muted p-2.5">
          <ShieldCheck
            className="size-5 text-foreground"
            strokeWidth={1.8}
          />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Administrative activity
          </h2>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Review recorded changes to academy settings,
            subscriptions and platform management.
          </p>
        </div>
      </div>

      <PlatformAuditTable entries={entries} />

      {(before || result.nextCursor) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {before ? (
            <Button asChild variant="outline">
              <Link href="/platform/audit">
                <ArrowLeft className="size-4" />

                Latest activity
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {result.nextCursor && (
            <Button asChild variant="outline">
              <Link
                href={`/platform/audit?before=${encodeURIComponent(result.nextCursor)}`}
              >
                Older activity

                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      )}
    </div>
  )
}