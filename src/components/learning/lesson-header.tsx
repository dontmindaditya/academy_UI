import Link from "next/link";
import type { ReactNode } from "react";

import {
  ArrowLeft,
  ChevronRight,
  List,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface LessonHeaderProps {
  courseTitle: string;
  lessonTitle: string;
  mobileSidebar?: ReactNode;
}

export default function LessonHeader({
  courseTitle,
  lessonTitle,
  mobileSidebar,
}: LessonHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b
      border-border bg-background/95 backdrop-blur-md"
    >
      <div
        className="mx-auto flex min-h-16
        max-w-[1800px] items-center
        justify-between gap-4 px-4
        md:px-8"
      >
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href="/learn"
            className="inline-flex shrink-0 items-center
            gap-2 text-sm font-medium text-muted-foreground
            hover:text-foreground"
          >
            <ArrowLeft className="size-4" />

            <span className="hidden sm:inline">
              My learning
            </span>

            <span className="sr-only sm:hidden">
              Back to my learning
            </span>
          </Link>

          <div
            aria-hidden="true"
            className="h-5 w-px shrink-0 bg-slate-200"
          />

          <nav
            aria-label="Lesson breadcrumb"
            className="flex min-w-0 items-center gap-3"
          >
            <span
              className="max-w-[280px] truncate
              text-sm font-medium text-foreground"
            >
              {courseTitle}
            </span>

            <ChevronRight
              className="hidden size-4 shrink-0
              text-muted-foreground md:block"
            />

            <span
              aria-current="page"
              className="hidden truncate text-sm
              text-muted-foreground md:block"
            >
              {lessonTitle}
            </span>
          </nav>
        </div>

        {mobileSidebar && (
          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Open course content"
                className="shrink-0 lg:hidden"
              >
                <List className="size-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[90vw] overflow-y-auto
              bg-card p-0 sm:max-w-md"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>
                  Course content
                </SheetTitle>
              </SheetHeader>

              {mobileSidebar}
            </SheetContent>
          </Sheet>
        )}
      </div>
    </header>
  );
}