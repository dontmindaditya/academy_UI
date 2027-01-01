import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
  align?: "left" | "center";
  id?: string;
}

export default function SectionHeading({
  title,
  description,
  eyebrow,
  actions,
  className,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p
            className="mb-3 text-xs font-semibold
            uppercase tracking-[0.18em]
            text-foreground"
          >
            {eyebrow}
          </p>
        )}

        <h2
          id={id}
          className="break-words text-2xl font-semibold
          tracking-tight text-foreground
          md:text-3xl"
        >
          {title}
        </h2>

        {description && (
          <p
            className="mt-3 max-w-2xl text-sm
            leading-6 text-muted-foreground md:text-base"
          >
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}