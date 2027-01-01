import { LoaderCircle } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

interface LoadingStateProps {
  variant?: "page" | "card" | "table" | "inline";
  message?: string;
  count?: number;
}

export default function LoadingState({
  variant = "page",
  message = "Loading...",
  count = 3,
}: LoadingStateProps) {
  const rows = Array.from({
    length: Math.max(1, count),
  });

  if (variant === "inline") {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-2
        text-sm text-muted-foreground"
      >
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin
          motion-reduce:animate-none"
        />

        {message}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        role="status"
        className="grid gap-6 sm:grid-cols-2
        lg:grid-cols-3"
      >
        <span className="sr-only">{message}</span>

        {rows.map((_, index) => (
          <div
            key={index}
            className="space-y-4"
          >
            <Skeleton
              className="aspect-video w-full
              rounded-lg bg-muted"
            />

            <Skeleton
              className="h-6 w-3/4 bg-muted"
            />

            <Skeleton
              className="h-4 w-full bg-muted"
            />

            <Skeleton
              className="h-4 w-1/2 bg-muted"
            />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div
        role="status"
        className="overflow-hidden rounded-xl
        border border-border bg-card"
      >
        <span className="sr-only">{message}</span>

        <div
          className="grid grid-cols-3 gap-6
          bg-muted/50 p-5 md:grid-cols-4"
        >
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="hidden h-4 w-20 md:block" />
        </div>

        <div className="divide-y divide-border">
          {rows.map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-3 items-center
              gap-6 p-5 md:grid-cols-4"
            >
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-4 w-3/5" />
              <Skeleton className="h-5 w-16" />

              <Skeleton
                className="hidden h-4 w-3/5 md:block"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="mx-auto max-w-[1440px]
      space-y-8 px-5 py-8 md:px-8"
    >
      <span className="sr-only">{message}</span>

      <div className="space-y-4">
        <Skeleton className="h-9 w-3/5 max-w-md" />
        <Skeleton className="h-4 w-4/5 max-w-lg" />
      </div>

      <Skeleton
        className="h-64 w-full rounded-xl
        bg-muted"
      />

      <LoadingState
        variant="card"
        count={count}
        message={message}
      />
    </div>
  );
}