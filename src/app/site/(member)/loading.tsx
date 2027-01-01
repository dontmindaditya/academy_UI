import { Skeleton } from "@/components/ui/skeleton"

export default function MemberLoading() {
  return (
    <div
      role="status"
      aria-label="Loading student portal"
      className="mx-auto w-full max-w-7xl space-y-8"
    >
      {/* Page heading */}

      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="space-y-3">
          <Skeleton className="h-4 w-36 rounded-md" />

          <Skeleton className="h-8 w-60 max-w-full rounded-md" />

          <Skeleton className="h-4 w-80 max-w-full rounded-md" />
        </div>

        <Skeleton className="h-11 w-40 rounded-lg" />
      </div>

      {/* Main content */}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]">
        <div className="min-w-0 space-y-6">
          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="grid md:grid-cols-2">
              <div className="space-y-5 p-6 sm:p-8">
                <Skeleton className="h-4 w-36" />

                <Skeleton className="h-8 w-full" />

                <Skeleton className="h-8 w-3/4" />

                <Skeleton className="h-4 w-full" />

                <Skeleton className="h-4 w-4/5" />

                <Skeleton className="h-2 w-full rounded-full" />

                <Skeleton className="h-11 w-40 rounded-lg" />
              </div>

              <Skeleton className="min-h-52 rounded-none md:min-h-80" />
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-lg" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-44" />

                <Skeleton className="h-3 w-28" />
              </div>
            </div>

            <Skeleton className="h-4 w-full" />

            <Skeleton className="h-4 w-4/5" />

            <Skeleton className="h-4 w-3/5" />
          </section>
        </div>

        {/* Sidebar content */}

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <Skeleton className="h-5 w-36" />

            <Skeleton className="mt-3 h-4 w-48 max-w-full" />

            <div className="mt-6 grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="aspect-square rounded-md"
                />
              ))}
            </div>

            <Skeleton className="mt-6 h-20 w-full rounded-lg" />
          </div>
        </aside>
      </div>

      {/* Learning cards */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <section
            key={index}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <Skeleton className="aspect-video w-full rounded-none" />

            <div className="space-y-4 p-5">
              <Skeleton className="h-5 w-24" />

              <Skeleton className="h-6 w-4/5" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-2/3" />

              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </section>
        ))}
      </div>

      <span className="sr-only">
        Loading your student portal...
      </span>
    </div>
  )
}