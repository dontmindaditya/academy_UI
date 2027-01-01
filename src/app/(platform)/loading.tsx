import { Skeleton } from "@/components/ui/skeleton"

export default function PlatformLoading() {
  return (
    <div
      role="status"
      aria-label="Loading workspace"
      className="min-h-dvh bg-background"
    >
      {/* Header */}

      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-lg" />

            <Skeleton className="h-5 w-36 rounded-md" />
          </div>

          <div className="flex items-center gap-4">
            <Skeleton className="hidden h-4 w-24 sm:block" />

            <Skeleton className="size-9 rounded-full" />
          </div>
        </div>
      </div>

      {/* Page content */}

      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-3">
            <Skeleton className="h-8 w-44 rounded-md" />

            <Skeleton className="h-4 w-72 max-w-full rounded-md" />
          </div>

          <Skeleton className="h-11 w-40 rounded-lg" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="size-12 rounded-xl" />

                <Skeleton className="h-6 w-20 rounded-md" />
              </div>

              <div className="mt-6 space-y-3">
                <Skeleton className="h-5 w-3/4 rounded-md" />

                <Skeleton className="h-4 w-1/2 rounded-md" />

                <Skeleton className="h-6 w-20 rounded-md" />
              </div>

              <Skeleton className="mt-7 h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="space-y-3 border-b border-border p-6">
            <Skeleton className="h-5 w-40" />

            <Skeleton className="h-4 w-64 max-w-full" />
          </div>

          <div className="divide-y divide-border">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 p-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Skeleton className="size-10 shrink-0 rounded-lg" />

                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-40 max-w-full" />

                    <Skeleton className="h-3 w-28 max-w-full" />
                  </div>
                </div>

                <Skeleton className="hidden h-4 w-24 sm:block" />

                <Skeleton className="h-6 w-20 shrink-0 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <span className="sr-only">
        Loading your workspace...
      </span>
    </div>
  )
}