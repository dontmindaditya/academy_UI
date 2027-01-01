import Link from "next/link";

import {
  History,
  ChevronRight,
  ArrowLeft,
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

export interface PlatformAuditEntry {
  id: string;
  action: string;
  at: string;
  actorName?: string | null;
  actorEmail?: string | null;
  academyName?: string | null;
  academyId?: string | null;
  target?: string | null;
}

interface PlatformAuditTableProps {
  entries: PlatformAuditEntry[];
  nextCursor?: string | null;
  currentCursor?: string | null;
}

function formatAuditDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(date);
}

function formatAction(action: string) {
  return action
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    );
}

export default function PlatformAuditTable({
  entries,
  nextCursor,
  currentCursor,
}: PlatformAuditTableProps) {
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
            Administrative activity across academies.
          </p>
        </div>

        {currentCursor && (
          <Button asChild variant="outline">
            <Link href="/platform/audit">
              <ArrowLeft className="size-4" />
              Latest activity
            </Link>
          </Button>
        )}
      </div>

      <div
        className="overflow-hidden rounded-xl
        border border-border bg-card"
      >
        {entries.length === 0 ? (
          <div
            className="flex min-h-72 flex-col
            items-center justify-center
            px-6 text-center"
          >
            <History
              aria-hidden="true"
              className="mb-4 size-9 text-muted-foreground"
            />

            <h3 className="font-semibold text-foreground">
              No activity recorded
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Administrative activity will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="px-5">
                      Date and time
                    </TableHead>

                    <TableHead>Actor</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Academy</TableHead>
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
                        className="px-5 py-5 text-xs
                        tabular-nums text-muted-foreground"
                      >
                        <time dateTime={entry.at}>
                          {formatAuditDate(entry.at)}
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
                            <p
                              className="mt-1 text-xs
                              text-muted-foreground"
                            >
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

                      <TableCell>
                        {entry.academyId &&
                          entry.academyName ? (
                          <Link
                            href={`/platform/academies/${encodeURIComponent(
                              entry.academyId
                            )}`}
                            className="font-medium text-foreground
                            hover:underline"
                          >
                            {entry.academyName}
                          </Link>
                        ) : (
                          entry.academyName ?? "—"
                        )}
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
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-foreground">
                      {formatAction(entry.action)}
                    </h3>

                    <time
                      dateTime={entry.at}
                      className="block text-xs text-muted-foreground"
                    >
                      {formatAuditDate(entry.at)}
                    </time>
                  </div>

                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Actor
                      </dt>

                      <dd className="mt-1 break-all text-foreground">
                        {entry.actorName ??
                          entry.actorEmail ??
                          "—"}
                      </dd>
                    </div>

                    {entry.academyName && (
                      <div>
                        <dt className="text-xs text-muted-foreground">
                          Academy
                        </dt>

                        <dd className="mt-1">
                          {entry.academyId ? (
                            <Link
                              href={`/platform/academies/${encodeURIComponent(
                                entry.academyId
                              )}`}
                              className="font-medium text-foreground"
                            >
                              {entry.academyName}
                            </Link>
                          ) : (
                            entry.academyName
                          )}
                        </dd>
                      </div>
                    )}

                    {entry.target && (
                      <div>
                        <dt className="text-xs text-muted-foreground">
                          Target
                        </dt>

                        <dd className="mt-1 break-words text-foreground/90">
                          {entry.target}
                        </dd>
                      </div>
                    )}
                  </dl>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      {nextCursor && (
        <div className="flex justify-end">
          <Button
            asChild
            variant="outline"
            className="border-border bg-card"
          >
            <Link
              href={`/platform/audit?before=${encodeURIComponent(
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