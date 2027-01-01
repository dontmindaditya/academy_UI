import { Skeleton } from "@/components/ui/skeleton"

export default function LearningLoading() {
  return (
    <div
      role="status"
      aria-label="Loading your learning dashboard"
      className="mx-auto w-full max-w-7xl space-y-8"
    >
      {/* Welcome section */}

      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="space-y-3">
          <Skeleton className="h-4 w-36" />

          <Skeleton className="h-9 w-64 max-w-full" />

          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        <Skeleton className="h-11 w-40 rounded-lg" />
      </div>

      {/* Continue learning */}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid md:grid-cols-[minmax(0,1fr)_42%]">
            <div className="order-2 space-y-5 p-6 sm:p-8 md:order-1">
              <Skeleton className="h-4 w-36" />

              <Skeleton className="h-8 w-full" />

              <Skeleton className="h-8 w-3/4" />

              <div className="space-y-3">
                <Skeleton className="h-3 w-24" />

                <Skeleton className="h-5 w-4/5" />
              </div>

              <Skeleton className="h-2 w-full rounded-full" />

              <Skeleton className="h-11 w-44 rounded-lg" />
            </div>

            <Skeleton className="order-1 min-h-48 rounded-none md:order-2 md:min-h-80" />
          </div>
        </div>

        {/* Activity calendar */}

        <div className="rounded-xl border border-border bg-card p-5">
          <Skeleton className="h-5 w-36" />

          <Skeleton className="mt-3 h-4 w-44" />

          <div className="mt-6 grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, index) => (
              <Skeleton
                key={index}
                className="aspect-square rounded-md"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-5"
          >
            <Skeleton className="size-10 rounded-lg" />

            <Skeleton className="mt-5 h-7 w-20" />

            <Skeleton className="mt-3 h-4 w-28 max-w-full" />
          </div>
        ))}
      </div>

      {/* Enrolled courses */}

      <div className="space-y-5">
        <Skeleton className="h-6 w-36" />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <Skeleton className="aspect-video w-full rounded-none" />

              <div className="space-y-4 p-5">
                <Skeleton className="h-5 w-24" />

                <Skeleton className="h-6 w-4/5" />

                <Skeleton className="h-4 w-1/2" />

                <Skeleton className="h-2 w-full rounded-full" />

                <Skeleton className="h-10 w-full rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">
        Loading your courses and progress...
      </span>
    </div>
  )
}