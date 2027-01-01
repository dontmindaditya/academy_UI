import type { ReactNode } from "react";

import {
  FolderOpen,
  type LucideIcon,
} from "lucide-react";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  title,
  description,
  icon: Icon = FolderOpen,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex min-h-64 flex-col
      items-center justify-center rounded-xl
      border border-border bg-card
      px-6 py-14 text-center ${className}`}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className="mb-5 size-10 text-muted-foreground"
      />

      <h3
        className="text-lg font-semibold
        tracking-tight text-foreground"
      >
        {title}
      </h3>

      {description && (
        <p
          className="mt-2 max-w-sm text-sm
          leading-6 text-muted-foreground"
        >
          {description}
        </p>
      )}

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}