import { Skeleton } from "@/components/ui/skeleton"

export default function NewsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading announcements"
      className="mx-auto w-full max-w-4xl space-y-7"
    >
      <div className="space-y-3">
        <Skeleton className="h-8 w-52" />

        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <div className="space-y-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <article
            key={index}
            className="rounded-xl border border-border bg-card p-5 sm:p-6"
          >
            <div className="flex items-start gap-4">
              <Skeleton className="size-10 shrink-0 rounded-lg" />

              <div className="min-w-0 flex-1 space-y-3">
                <Skeleton className="h-5 w-3/4" />

                <Skeleton className="h-3 w-40 max-w-full" />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-11/12" />

              <Skeleton className="h-4 w-4/5" />

              <Skeleton className="h-4 w-3/5" />
            </div>
          </article>
        ))}
      </div>

      <span className="sr-only">
        Loading academy announcements...
      </span>
    </div>
  )
}