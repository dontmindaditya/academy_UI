import Link from "next/link";

import {
  ArrowUpRight,
  Search,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import AcademyStatus, {
  type AcademyStatusValue,
} from "./academy-status";

export interface PlatformAcademy {
  id: string;
  name: string;
  slug: string;
  status: AcademyStatusValue;
  planName?: string | null;
  studentCount?: number;
  staffCount?: number;
  createdAt?: string;
}

interface AcademyTableProps {
  academies: PlatformAcademy[];
  query?: string;
  page?: number;
  hasNextPage?: boolean;
}

export default function AcademyTable({
  academies,
  query = "",
  page = 1,
  hasNextPage = false,
}: AcademyTableProps) {
  const currentPage = Math.max(1, page);

  function pageUrl(nextPage: number) {
    const params = new URLSearchParams();

    if (query) {
      params.set("q", query);
    }

    params.set("page", String(nextPage));

    return `/platform/academies?${params.toString()}`;
  }

  return (
    <section className="min-w-0 space-y-5">
      <form
        action="/platform/academies"
        method="get"
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative w-full max-w-md">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 size-4
            -translate-y-1/2 text-muted-foreground"
          />

          <Input
            key={query}
            name="q"
            type="search"
            aria-label="Search academies"
            defaultValue={query}
            placeholder="Search academies..."
            className="h-11 border-border
            bg-card pl-10 shadow-none"
          />
        </div>

        <Button
          type="submit"
          className="h-11 bg-primary px-5
          text-primary-foreground shadow-none hover:bg-primary"
        >
          Search
        </Button>

        {query && (
          <Link
            href="/platform/academies"
            className="text-sm font-medium text-muted-foreground
            hover:underline"
          >
            Clear
          </Link>
        )}
      </form>

      <div
        className="overflow-hidden rounded-xl
        border border-border bg-card"
      >
        {academies.length === 0 ? (
          <div
            className="flex flex-col items-center
            justify-center px-6 py-16 text-center"
          >
            <Building2 className="mb-4 size-9 text-muted-foreground" />

            <h3 className="font-semibold text-foreground">
              No academies found
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              {query
                ? "Try searching with another name."
                : "There are no academies to display."}
            </p>
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="px-5">
                      Academy
                    </TableHead>

                    <TableHead>Plan</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Staff</TableHead>
                    <TableHead>Status</TableHead>

                    <TableHead className="text-right">
                      <span className="sr-only">
                        Actions
                      </span>
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {academies.map((academy) => (
                    <TableRow
                      key={academy.id}
                      className="border-border
                      hover:bg-muted/50"
                    >
                      <TableCell className="px-5 py-5">
                        <Link
                          href={`/platform/academies/${encodeURIComponent(
                            academy.id
                          )}`}
                          className="font-medium text-foreground
                          hover:text-foreground"
                        >
                          {academy.name}
                        </Link>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {academy.slug}
                        </p>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {academy.planName ?? "—"}
                      </TableCell>

                      <TableCell className="tabular-nums">
                        {academy.studentCount ?? "—"}
                      </TableCell>

                      <TableCell className="tabular-nums">
                        {academy.staffCount ?? "—"}
                      </TableCell>

                      <TableCell>
                        <AcademyStatus
                          academyName={academy.name}
                          status={academy.status}
                        />
                      </TableCell>

                      <TableCell className="pr-5 text-right">
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                        >
                          <Link
                            href={`/platform/academies/${encodeURIComponent(
                              academy.id
                            )}`}
                            aria-label={`View ${academy.name}`}
                          >
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="divide-y divide-border md:hidden">
              {academies.map((academy) => (
                <article
                  key={academy.id}
                  className="space-y-4 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/platform/academies/${encodeURIComponent(
                          academy.id
                        )}`}
                        className="break-words font-semibold
                        text-foreground"
                      >
                        {academy.name}
                      </Link>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {academy.slug}
                      </p>
                    </div>

                    <AcademyStatus
                      academyName={academy.name}
                      status={academy.status}
                    />
                  </div>

                  <dl
                    className="grid grid-cols-3 gap-3
                    text-sm"
                  >
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Plan
                      </dt>

                      <dd className="mt-1 font-medium">
                        {academy.planName ?? "—"}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Students
                      </dt>

                      <dd className="mt-1 font-medium">
                        {academy.studentCount ?? "—"}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Staff
                      </dt>

                      <dd className="mt-1 font-medium">
                        {academy.staffCount ?? "—"}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      <nav
        aria-label="Academy pagination"
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <p className="text-sm text-muted-foreground">
          Page {currentPage}
        </p>

        <div className="flex items-center gap-2">
          {currentPage > 1 && (
            <Button asChild variant="outline">
              <Link href={pageUrl(currentPage - 1)}>
                <ChevronLeft className="size-4" />
                Previous
              </Link>
            </Button>
          )}

          {hasNextPage && (
            <Button asChild variant="outline">
              <Link href={pageUrl(currentPage + 1)}>
                Next
                <ChevronRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      </nav>
    </section>
  );
}