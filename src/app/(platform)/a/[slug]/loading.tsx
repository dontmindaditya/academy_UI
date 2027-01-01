import { Skeleton } from "@/components/ui/skeleton";

export default function AcademyLoading() {
  return (
    <div
      role="status"
      aria-label="Loading academy workspace"
      className="mx-auto w-full max-w-7xl space-y-6"
    >
      {/* Welcome header */}
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-36 rounded-md" />
        <Skeleton className="h-8 w-56 rounded-md" />
        <Skeleton className="h-4 w-80 max-w-full rounded-md" />
      </div>

      {/* Overview stat cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-5"
          >
            <Skeleton className="size-10 rounded-lg" />
            <Skeleton className="mt-5 h-4 w-24" />
            <Skeleton className="mt-3 h-7 w-16" />
          </div>
        ))}
      </div>

      {/* Row 2: Recent Activity (60%) + Student Engagement (40%) */}
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rounded-xl border border-border bg-card">
          <div className="space-y-2 border-b border-border px-5 py-4 sm:px-6">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-52" />
          </div>

          <div className="divide-y divide-border">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-start gap-4 p-5">
                <Skeleton className="size-10 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-2.5">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-52 max-w-full" />
            </div>
            <Skeleton className="h-9 w-[140px] shrink-0 rounded-lg" />
          </div>

          <div className="mt-5 space-y-2">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-3.5 w-44" />
          </div>

          <div className="mt-5 flex h-[196px] items-end gap-2.5 pt-4">
            {[42, 68, 54, 86, 62, 92, 74].map((height, index) => (
              <Skeleton
                key={index}
                className="flex-1 rounded-t-md"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-3.5 w-28" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Top Performing Courses */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-60 max-w-full" />
          </div>
          <Skeleton className="h-4 w-28" />
        </div>

        <div className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 px-5 py-3.5 sm:px-6">
              <Skeleton className="h-4 w-5 shrink-0" />
              <Skeleton className="h-[42px] w-16 shrink-0 rounded-[6px]" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-48 max-w-full" />
                <Skeleton className="h-3 w-28" />
              </div>
              <Skeleton className="hidden h-4 w-12 md:block" />
              <Skeleton className="hidden h-4 w-12 md:block" />
              <Skeleton className="hidden h-2 w-40 rounded-full md:block" />
              <Skeleton className="size-8 rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading academy information...</span>
    </div>
  );
}
