import Link from "next/link";

import {
  History,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import EmptyState from "@/components/shared/empty-state";

import { formatDateTime } from "@/utils/format-date";

import type {
  AcademyAuditEntry,
} from "@/types/academy";

interface AuditTableProps {
  slug: string;
  entries: AcademyAuditEntry[];
  nextCursor?: string | null;
  currentCursor?: string | null;
}

function formatAction(action: string) {
  return action
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    );
}

export default function AuditTable({
  slug,
  entries,
  nextCursor,
  currentCursor,
}: AuditTableProps) {
  const basePath =
    `/a/${encodeURIComponent(slug)}/audit`;

  return (
    <section className="min-w-0 space-y-5">
      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h2
            className="text-xl font-semibold
            tracking-tight text-foreground"
          >
            Activity history
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Review changes made within your academy.
          </p>
        </div>

        {currentCursor && (
          <Button asChild variant="outline">
            <Link href={basePath}>
              <ArrowLeft className="size-4" />
              Latest activity
            </Link>
          </Button>
        )}
      </div>

      {entries.length === 0 ? (
        <EmptyState
          icon={History}
          title="No activity recorded"
          description="Academy activity will appear here."
        />
      ) : (
        <div
          className="overflow-hidden rounded-xl
          border border-border bg-card"
        >
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="px-5">
                    Date and time
                  </TableHead>

                  <TableHead>Performed by</TableHead>

                  <TableHead>Action</TableHead>

                  <TableHead>Target</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {entries.map((entry) => (
                  <TableRow
                    key={entry.id}
                    className="border-border
                    hover:bg-muted/50"
                  >
                    <TableCell
                      className="px-5 py-5 text-sm
                      tabular-nums text-muted-foreground"
                    >
                      <time dateTime={entry.at}>
                        {formatDateTime(entry.at)}
                      </time>
                    </TableCell>

                    <TableCell>
                      <p className="font-medium text-foreground">
                        {entry.actorName ??
                          entry.actorEmail ??
                          "—"}
                      </p>

                      {entry.actorName &&
                        entry.actorEmail && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {entry.actorEmail}
                          </p>
                        )}
                    </TableCell>

                    <TableCell>
                      <span
                        className="inline-block
                        whitespace-normal rounded-md
                        bg-muted px-2.5 py-1
                        text-xs font-medium text-foreground/90"
                      >
                        {formatAction(entry.action)}
                      </span>
                    </TableCell>

                    <TableCell
                      className="max-w-xs whitespace-normal
                      break-words text-sm text-muted-foreground"
                    >
                      {entry.target ?? "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="divide-y divide-border md:hidden">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="space-y-3 p-5"
              >
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {formatAction(entry.action)}
                  </h3>

                  <time
                    dateTime={entry.at}
                    className="mt-1 block text-xs text-muted-foreground"
                  >
                    {formatDateTime(entry.at)}
                  </time>
                </div>

                <dl className="space-y-3">
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Performed by
                    </dt>

                    <dd className="mt-1 break-all text-sm text-foreground">
                      {entry.actorName ??
                        entry.actorEmail ??
                        "—"}
                    </dd>
                  </div>

                  {entry.target && (
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Target
                      </dt>

                      <dd
                        className="mt-1 break-words
                        text-sm text-foreground"
                      >
                        {entry.target}
                      </dd>
                    </div>
                  )}
                </dl>
              </article>
            ))}
          </div>
        </div>
      )}

      {nextCursor && (
        <div className="flex justify-end">
          <Button asChild variant="outline">
            <Link
              href={`${basePath}?before=${encodeURIComponent(
                nextCursor
              )}`}
            >
              Older activity
              <ChevronRight className="size-4" />
            </Link>
          </Button>
        </div>
      )}
    </section>
  );
}