import { Skeleton } from "@/components/ui/skeleton"

export default function SiteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading academy"
      className="min-h-dvh bg-[var(--academy-shell,#F4F4F5)]"
    >
      {/* Navigation */}

      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-lg" />

            <Skeleton className="h-5 w-36" />
          </div>

          <div className="hidden items-center gap-7 md:flex">
            <Skeleton className="h-4 w-16" />

            <Skeleton className="h-4 w-20" />

            <Skeleton className="h-4 w-16" />

            <Skeleton className="h-4 w-12" />
          </div>

          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
      </header>

      {/* Hero */}

      <main className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Skeleton className="h-6 w-36 rounded-md" />

            <div className="space-y-4">
              <Skeleton className="h-12 w-full" />

              <Skeleton className="h-12 w-11/12" />

              <Skeleton className="h-12 w-3/4" />
            </div>

            <div className="space-y-3">
              <Skeleton className="h-5 w-full" />

              <Skeleton className="h-5 w-4/5" />

              <Skeleton className="h-5 w-2/3" />
            </div>

            <div className="flex flex-wrap gap-3">
              <Skeleton className="h-12 w-40 rounded-lg" />

              <Skeleton className="h-12 w-32 rounded-lg" />
            </div>
          </div>

          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
        </section>

        {/* Courses */}

        <section className="space-y-7">
          <div className="space-y-3">
            <Skeleton className="h-8 w-56" />

            <Skeleton className="h-4 w-80 max-w-full" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <Skeleton className="aspect-video rounded-none" />

                <div className="space-y-4 p-5">
                  <Skeleton className="h-5 w-24" />

                  <Skeleton className="h-6 w-4/5" />

                  <Skeleton className="h-4 w-full" />

                  <Skeleton className="h-4 w-3/4" />

                  <Skeleton className="h-10 w-full rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <span className="sr-only">
        Loading academy content...
      </span>
    </div>
  )
}