import { Skeleton } from "@/components/ui/skeleton"

export default function PeopleLoading() {
  return (
    <div
      role="status"
      aria-label="Loading people"
      className="mx-auto w-full max-w-7xl space-y-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-8 w-36" />

          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>

      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-10 w-28 rounded-lg"
          />
        ))}
      </div>

      <Skeleton className="h-10 w-full max-w-md rounded-lg" />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-5">
          <Skeleton className="h-5 w-32" />

          <Skeleton className="mt-3 h-4 w-52" />
        </div>

        <div className="divide-y divide-border">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-5 p-5"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-full" />

                <div className="space-y-2">
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-3 w-36" />
                </div>
              </div>

              <Skeleton className="hidden h-4 w-20 sm:block" />

              <Skeleton className="hidden h-4 w-24 lg:block" />

              <Skeleton className="h-6 w-16 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading academy members...</span>
    </div>
  )
}