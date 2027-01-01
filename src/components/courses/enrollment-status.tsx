import {
  CheckCircle2,
  Clock3,
  CircleAlert,
} from "lucide-react";

interface EnrollmentStatusProps {
  hasAccess: boolean;
  asked?: "open" | "declined" | null;
  orderStatus?: string | null;
}

export default function EnrollmentStatus({
  hasAccess,
  asked,
  orderStatus,
}: EnrollmentStatusProps) {
  if (hasAccess) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-lg
        bg-muted p-4"
      >
        <CheckCircle2
          className="mt-0.5 size-5 shrink-0 text-foreground"
        />

        <div>
          <p className="text-sm font-semibold text-foreground">
            Enrolled
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            You can access the available lessons.
          </p>
        </div>
      </div>
    );
  }

  if (asked === "open") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-lg
        bg-amber-50 p-4"
      >
        <Clock3
          className="mt-0.5 size-5 shrink-0 text-amber-700"
        />

        <div>
          <p className="text-sm font-semibold text-amber-900">
            Request pending
          </p>

          <p className="mt-1 text-sm leading-6 text-amber-800">
            Your access request is awaiting approval.
          </p>
        </div>
      </div>
    );
  }

  if (asked === "declined") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-lg
        bg-red-50 p-4"
      >
        <CircleAlert
          className="mt-0.5 size-5 shrink-0 text-red-700"
        />

        <div>
          <p className="text-sm font-semibold text-red-800">
            Request declined
          </p>

          <p className="mt-1 text-sm leading-6 text-red-700">
            Your previous access request was declined.
          </p>
        </div>
      </div>
    );
  }

  if (orderStatus) {
    return (
      <div
        role="status"
        className="rounded-lg bg-muted/50 p-4"
      >
        <p className="text-sm text-muted-foreground">
          Last order status
        </p>

        <p
          className="mt-1 break-words text-sm
          font-medium capitalize text-foreground"
        >
          {orderStatus.replaceAll("_", " ")}
        </p>
      </div>
    );
  }

  return null;
}