import { cn } from "@/lib/utils";

const statusStyles = {
  active: "bg-muted text-foreground",
  published: "bg-muted text-foreground",
  ready: "bg-muted text-foreground",
  completed: "bg-muted text-foreground",
  approved: "bg-muted text-foreground",
  passed: "bg-muted text-foreground",
  paid: "bg-muted text-foreground",
  verified: "bg-muted text-foreground",
  succeeded: "bg-muted text-foreground",

  pending: "bg-amber-50 text-amber-800",
  open: "bg-amber-50 text-amber-800",
  checking: "bg-amber-50 text-amber-800",
  processing: "bg-amber-50 text-amber-800",
  uploading: "bg-sky-50 text-sky-800",

  suspended: "bg-red-50 text-red-700",
  blocked: "bg-red-50 text-red-700",
  failed: "bg-red-50 text-red-700",
  declined: "bg-red-50 text-red-700",
  rejected: "bg-red-50 text-red-700",

  draft: "bg-muted text-muted-foreground",
  inactive: "bg-muted text-muted-foreground",
  expired: "bg-muted text-muted-foreground",
  cancelled: "bg-muted text-muted-foreground",
  canceled: "bg-muted text-muted-foreground",

  refunded: "bg-sky-50 text-sky-800",
  partially_refunded: "bg-sky-50 text-sky-800",
} as const;

interface StatusBadgeProps {
  status: string;
  label?: string;
  showDot?: boolean;
  className?: string;
}

export default function StatusBadge({
  status,
  label,
  showDot = true,
  className,
}: StatusBadgeProps) {
  const normalized = status.trim().toLowerCase();

  const style = Object.hasOwn(statusStyles, normalized)
    ? statusStyles[normalized as keyof typeof statusStyles]
    : "bg-muted text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        "rounded-md px-2.5 py-1",
        "text-xs font-medium capitalize",
        style,
        className
      )}
    >
      {showDot && (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0
          rounded-full bg-current"
        />
      )}

      {label ?? normalized.replaceAll("_", " ")}
    </span>
  );
}