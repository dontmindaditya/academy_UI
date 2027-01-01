import { Skeleton } from "@/components/ui/skeleton";

export default function AccountLoading() {
  return (
    <div
      role="status"
      aria-label="Loading account settings"
      className="mx-auto w-full max-w-6xl space-y-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="@container w-full min-w-0">
        <div className="grid grid-cols-1 gap-6 @min-[900px]:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex h-64 flex-col rounded-xl border border-border bg-card p-6"
            >
              <Skeleton className="h-5 w-40" />
              <Skeleton className="mt-2 h-4 w-64 max-w-full" />
              <div className="mt-6 flex-1 space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="mt-4 flex justify-end border-t border-border pt-4">
                <Skeleton className="h-9 w-28" />
              </div>
            </div>
          ))}

          <div className="col-span-full rounded-xl border border-border bg-card p-6">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="mt-2 h-4 w-56" />
            <Skeleton className="mt-6 h-20 w-full" />
          </div>

          <div className="col-span-full rounded-xl border border-destructive/30 bg-card p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-80 max-w-full" />
              </div>
              <Skeleton className="h-9 w-36" />
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Loading account settings...</span>
    </div>
  );
}
