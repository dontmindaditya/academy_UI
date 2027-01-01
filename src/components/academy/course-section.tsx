"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import CourseFilters from "./course-filters";
import CourseGrid from "./course-grid";

import type { CourseCardData } from "./course-card";

interface CourseSectionProps {
  courses: CourseCardData[];
}

export default function CourseSection({
  courses,
}: CourseSectionProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("__all__");
  const [level, setLevel] = useState("any");
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        courses
          .map((course) => course.category)
          .filter(Boolean)
      )
    ).sort();
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesSearch = [
        course.title,
        course.summary,
        course.category,
        course.kind,
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesCategory =
        category === "__all__" ||
        `category:${course.category}` === category;

      const matchesLevel =
        level === "any" ||
        course.level === level ||
        course.level === "all";

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel
      );
    });
  }, [courses, search, category, level]);

  const hasFilters =
    search.trim() !== "" ||
    category !== "__all__" ||
    level !== "any";

  function resetFilters() {
    setSearch("");
    setCategory("__all__");
    setLevel("any");
  }

  const visibleCourses =
    showAll || hasFilters
      ? filteredCourses
      : filteredCourses.slice(0, 6);

  return (
    <section
      id="courses"
      className="mx-auto max-w-[1440px] scroll-mt-24
      px-5 py-10 md:px-8 lg:px-12"
    >
      <div className="border-t border-border pt-8">
        <div
          className="mb-8 flex flex-wrap items-center
          justify-between gap-4"
        >
          <h2
            className="text-3xl font-bold tracking-tight
            text-foreground md:text-4xl"
          >
            {showAll || hasFilters
              ? "Explore courses"
              : "Featured courses"}
          </h2>

          {courses.length > 6 && !hasFilters && (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="flex items-center gap-2 text-sm
              font-medium text-foreground hover:text-foreground"
            >
              {showAll ? "Show less" : "View all"}
              <ArrowUpRight className="size-4" />
            </button>
          )}
        </div>

        {courses.length > 0 && (
          <div className="mb-8">
            <CourseFilters
              categories={categories}
              search={search}
              category={category}
              level={level}
              onSearchChange={setSearch}
              onCategoryChange={setCategory}
              onLevelChange={setLevel}
              onReset={resetFilters}
            />
          </div>
        )}

        <p
          role="status"
          className="sr-only"
        >
          {filteredCourses.length} results
        </p>

        <CourseGrid
          courses={visibleCourses}
          filtered={hasFilters}
        />
      </div>
    </section>
  );
}