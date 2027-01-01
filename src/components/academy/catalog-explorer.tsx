"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock3,
  Layers3,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface CatalogCourse {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  level: "all" | "beginner" | "intermediate" | "advanced";
  instructor: string;
  lessons: number;
  seconds: number;
  price: string | null;
  priceCents: number | null;
  cover: string | null;
  updatedAt: string;
  enrollments: number;
  enrolled: boolean;
}

interface CatalogExplorerProps {
  courses: CatalogCourse[];
}

const PAGE_SIZE = 9;
const DEFAULT_COVER = "/images/courses/default-cover.webp";

function formatDuration(seconds: number): string {
  const minutes = Math.ceil(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (hours === 0) return `${minutes} min`;
  return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
}

function formatLevel(level: CatalogCourse["level"]): string {
  if (level === "beginner") return "Beginner";
  if (level === "intermediate") return "Intermediate";
  if (level === "advanced") return "Advanced";
  return "All levels";
}

export default function CatalogExplorer({ courses }: CatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [pricing, setPricing] = useState("all");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () =>
      Array.from(new Set(courses.map((c) => c.category).filter(Boolean))).sort(),
    [courses]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = courses.filter((course) => {
      if (category !== "all" && course.category !== category) return false;
      if (level !== "all" && course.level !== level) return false;
      if (pricing === "free" && course.priceCents !== null) return false;
      if (pricing === "paid" && course.priceCents === null) return false;
      if (q) {
        const hay = `${course.title} ${course.summary} ${course.category} ${course.instructor}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "newest") {
      return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }
    if (sort === "title") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => b.enrollments - a.enrollments);
  }, [courses, query, category, level, pricing, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setLevel("all");
    setPricing("all");
    setSort("popular");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search courses..."
            aria-label="Search courses"
            className="h-10 bg-background pl-9"
          />
        </div>

        <Select
          value={category}
          onValueChange={(v) => {
            if (v !== null) {
              setCategory(v);
              setPage(1);
            }
          }}
        >
          <SelectTrigger aria-label="Filter by category" className="h-10 w-full md:w-44">
            <SelectValue>
              {category === "all" ? "All categories" : category}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={level}
          onValueChange={(v) => {
            if (v !== null) {
              setLevel(v);
              setPage(1);
            }
          }}
        >
          <SelectTrigger aria-label="Filter by difficulty" className="h-10 w-full md:w-36">
            <SelectValue>
              {level === "all" ? "All levels" : formatLevel(level as CatalogCourse["level"])}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={pricing}
          onValueChange={(v) => {
            if (v !== null) {
              setPricing(v);
              setPage(1);
            }
          }}
        >
          <SelectTrigger aria-label="Filter by price" className="h-10 w-full md:w-32">
            <SelectValue>
              {pricing === "all" ? "All prices" : pricing === "free" ? "Free" : "Paid"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All prices</SelectItem>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(v) => {
            if (v !== null) {
              setSort(v);
              setPage(1);
            }
          }}
        >
          <SelectTrigger aria-label="Sort courses" className="h-10 w-full md:w-36">
            <SelectValue>
              {sort === "newest" ? "Newest" : sort === "title" ? "A–Z" : "Most popular"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most popular</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="title">A–Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="tabular-nums">
          Showing {visible.length} of {filtered.length}{" "}
          {filtered.length === 1 ? "course" : "courses"}
        </p>
        {(query || category !== "all" || level !== "all" || pricing !== "all") && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-75"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid or empty */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <BookOpen className="size-8 text-muted-foreground" strokeWidth={1.6} />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No matching courses found
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            Try adjusting your search query or clearing your active filters.
          </p>
          <Button variant="outline" onClick={resetFilters} className="mt-5">
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((course) => {
            const detailHref = `/courses/${encodeURIComponent(course.slug)}`;
            const coverSrc =
              course.cover && course.cover.startsWith("/")
                ? course.cover
                : DEFAULT_COVER;

            return (
              <article
                key={course.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-150 hover:border-foreground/25"
              >
                <Link href={detailHref} className="relative block aspect-video overflow-hidden bg-muted">
                  <Image
                    src={coverSrc}
                    alt={course.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-foreground">
                      {course.category}
                    </span>
                    <span className="shrink-0 font-mono text-muted-foreground">
                      {course.price ?? "Free"}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-semibold leading-snug tracking-tight text-foreground">
                    <Link href={detailHref} className="hover:underline underline-offset-4">
                      {course.title}
                    </Link>
                  </h2>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {course.summary}
                  </p>

                  <p className="mt-3 text-xs text-muted-foreground">
                    {course.instructor} · {formatLevel(course.level)}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-3 border-t border-border pt-3.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Layers3 className="size-3.5" aria-hidden="true" />
                        {course.lessons} lessons
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock3 className="size-3.5" aria-hidden="true" />
                        {formatDuration(course.seconds)}
                      </span>
                    </div>

                    <Button
                      asChild
                      variant={course.enrolled ? "default" : "outline"}
                      className="mt-3.5 h-9 w-full"
                    >
                      <Link href={detailHref}>
                        {course.enrolled ? "Continue learning" : "View course"}
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-xs text-muted-foreground tabular-nums">
            Page {safePage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ArrowLeft className="size-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
