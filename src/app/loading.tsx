import { Skeleton } from "@/components/ui/skeleton"

export default function RootLoading() {
  return (
    <div
      role="status"
      aria-label="Loading application"
      className="min-h-dvh bg-background"
    >
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-lg" />

            <Skeleton className="h-5 w-36 rounded-md" />
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <Skeleton className="h-4 w-20" />

            <Skeleton className="h-4 w-20" />

            <Skeleton className="h-4 w-16" />
          </div>

          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <Skeleton className="h-5 w-32" />

          <Skeleton className="h-9 w-72 max-w-full" />

          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid md:grid-cols-2">
            <div className="space-y-6 p-6 sm:p-8">
              <Skeleton className="h-6 w-28" />

              <Skeleton className="h-9 w-full" />

              <Skeleton className="h-9 w-3/4" />

              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />

                <Skeleton className="h-4 w-11/12" />

                <Skeleton className="h-4 w-3/4" />
              </div>

              <Skeleton className="h-11 w-40 rounded-lg" />
            </div>

            <Skeleton className="min-h-56 rounded-none md:min-h-80" />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Skeleton className="size-11 rounded-lg" />

              <Skeleton className="mt-5 h-6 w-40 max-w-full" />

              <Skeleton className="mt-4 h-4 w-full" />

              <Skeleton className="mt-3 h-4 w-4/5" />

              <Skeleton className="mt-6 h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </main>

      <span className="sr-only">
        Loading ScholarOak Academy...
      </span>
    </div>
  )
}