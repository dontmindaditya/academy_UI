import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/shared/page-header";
import AuditTable from "@/components/staff/audit/audit-table";

import { requireAcademy } from "@/lib/auth";
import { getAcademyAuditLogs } from "@/lib/audit";

export const metadata: Metadata = {
  title: "Audit logs",
  description:
    "Maintains a history of administrative activities for security and accountability.",
};

interface AuditPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    before?: string;
  }>;
}

export default async function AuditPage({
  params,
  searchParams,
}: AuditPageProps) {
  const { slug } = await params;

  const { academy } = await requireAcademy(slug, "audit");

  const query = await searchParams;

  const before =
    typeof query.before === "string" &&
    query.before.length > 0 &&
    query.before.length <= 256
      ? query.before
      : undefined;

  const { entries, nextCursor } = await getAcademyAuditLogs(academy.id, {
    before,
    limit: 30,
  });

  const auditEntries = entries.map((entry) => ({
    id: entry.id,
    action: entry.action,
    actorName: entry.actorName,
    actorEmail: entry.actorEmail,
    target: entry.target,
    at: entry.at,
  }));

  const basePath = `/a/${encodeURIComponent(slug)}/audit`;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <PageHeader
        title="Audit logs"
        description="Maintains a history of administrative activities for security and accountability."
      />

      <AuditTable
        slug={slug}
        entries={auditEntries}
        nextCursor={nextCursor}
        currentCursor={before ?? null}
      />

      {(before || nextCursor) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {before ? (
            <Button asChild variant="outline">
              <Link href={basePath}>
                <ArrowLeft className="size-4" />
                Latest activity
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {nextCursor && (
            <Button asChild variant="outline">
              <Link
                href={`${basePath}?before=${encodeURIComponent(nextCursor)}`}
              >
                Older activity
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
