import { Skeleton } from "@/components/ui/skeleton"

export default function CourseLoading() {
  return (
    <main
      role="status"
      aria-label="Loading course information"
      className="min-h-dvh bg-[var(--academy-shell,#F4F4F5)]"
    >
      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <Skeleton className="h-4 w-36 rounded-md" />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-7">
            {/* Course header */}

            <div className="space-y-5">
              <Skeleton className="h-6 w-28 rounded-md" />

              <Skeleton className="h-10 w-full" />

              <Skeleton className="h-10 w-3/4" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-4/5" />

              <div className="flex flex-wrap gap-4">
                <Skeleton className="h-4 w-24" />

                <Skeleton className="h-4 w-28" />

                <Skeleton className="h-4 w-20" />
              </div>
            </div>

            {/* Course description */}

            <div className="space-y-5 rounded-xl border border-border bg-card p-6">
              <Skeleton className="h-6 w-44" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-11/12" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-3/4" />
            </div>

            {/* Curriculum */}

            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="space-y-3 border-b border-border p-6">
                <Skeleton className="h-6 w-40" />

                <Skeleton className="h-4 w-52" />
              </div>

              <div className="divide-y divide-border">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 p-5"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <Skeleton className="size-8 shrink-0 rounded-md" />

                      <Skeleton className="h-4 w-3/4" />
                    </div>

                    <Skeleton className="h-4 w-16" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enrollment card */}

          <aside className="overflow-hidden rounded-xl border border-border bg-card">
            <Skeleton className="aspect-video w-full rounded-none" />

            <div className="space-y-5 p-6">
              <Skeleton className="h-8 w-32" />

              <Skeleton className="h-11 w-full rounded-lg" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-4/5" />

              <div className="space-y-4 border-t border-border pt-5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <Skeleton className="size-5 rounded-md" />

                    <Skeleton className="h-4 w-36" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <span className="sr-only">
        Loading course details...
      </span>
    </main>
  )
}