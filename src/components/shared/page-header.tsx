import type { ReactNode } from "react";
import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({
  title,
  description,
  backHref,
  backLabel = "Back",
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col justify-between gap-5",
        "sm:flex-row sm:items-end",
        className
      )}
    >
      <div className="min-w-0">
        {backHref && (
          <Link
            href={backHref}
            className="mb-4 inline-flex items-center
            gap-2 text-sm font-medium text-muted-foreground
            hover:text-foreground"
          >
            <ArrowLeft className="size-4" />

            {backLabel}
          </Link>
        )}

        <h1
          className="break-words text-2xl
          font-semibold tracking-tight
          text-foreground md:text-3xl"
        >
          {title}
        </h1>

        {description && (
          <p
            className="mt-2 max-w-2xl text-sm
            leading-6 text-muted-foreground"
          >
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div
          className="flex shrink-0 flex-wrap
          items-center gap-3"
        >
          {actions}
        </div>
      )}
    </header>
  );
}