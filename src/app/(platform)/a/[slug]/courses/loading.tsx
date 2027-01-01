import { Skeleton } from "@/components/ui/skeleton"

export default function CoursesLoading() {
  return (
    <div
      role="status"
      aria-label="Loading courses"
      className="mx-auto w-full max-w-7xl space-y-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="space-y-3">
          <Skeleton className="h-8 w-36 rounded-md" />

          <Skeleton className="h-4 w-64 max-w-full rounded-md" />
        </div>

        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-border bg-card p-5"
          >
            <Skeleton className="size-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />

              <Skeleton className="h-7 w-16" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Skeleton className="h-10 w-full max-w-sm rounded-lg" />

        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/50 px-5 py-4">
          <Skeleton className="h-4 w-28" />

          <Skeleton className="hidden h-4 w-20 sm:block" />

          <Skeleton className="hidden h-4 w-16 md:block" />

          <Skeleton className="h-4 w-20" />
        </div>

        <div className="divide-y divide-border">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 px-5 py-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <Skeleton className="hidden h-12 w-20 shrink-0 rounded-lg sm:block" />

                <div className="min-w-0 space-y-2">
                  <Skeleton className="h-4 w-36 max-w-full" />

                  <Skeleton className="h-3 w-24 max-w-full" />
                </div>
              </div>

              <Skeleton className="hidden h-4 w-20 sm:block" />

              <Skeleton className="hidden h-4 w-12 md:block" />

              <Skeleton className="h-6 w-20 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading course information...</span>
    </div>
  )
}