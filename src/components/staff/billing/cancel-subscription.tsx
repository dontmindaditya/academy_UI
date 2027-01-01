import { Button } from "@/components/ui/button";

import ConfirmDialog from "@/components/shared/confirm-dialog";

import { formatLongDate } from "@/utils/format-date";

import type {
  ActionResult,
} from "@/types/action-result";

interface CancelSubscriptionProps {
  paymentsEnabled: boolean;

  cancelAtPeriodEnd: boolean;

  currentPeriodEnd?: string | null;

  cancelAction: (
    cancel: boolean
  ) => Promise<ActionResult | void>;
}

export default function CancelSubscription({
  paymentsEnabled,
  cancelAtPeriodEnd,
  currentPeriodEnd,
  cancelAction,
}: CancelSubscriptionProps) {
  if (!paymentsEnabled) return null;

  const cancellationDate = currentPeriodEnd
    ? formatLongDate(currentPeriodEnd)
    : null;

  return (
    <section
      className="rounded-xl border border-border
      bg-card p-6"
    >
      <div
        className="flex flex-col justify-between
        gap-6 md:flex-row md:items-center"
      >
        <div>
          <h2
            className="text-lg font-semibold
            tracking-tight text-foreground"
          >
            {cancelAtPeriodEnd
              ? "Cancellation scheduled"
              : "Cancel subscription"}
          </h2>

          <p
            className="mt-2 max-w-lg text-sm
            leading-6 text-muted-foreground"
          >
            {cancelAtPeriodEnd
              ? cancellationDate
                ? `Your subscription is scheduled to end on ${cancellationDate}.`
                : "Your subscription is scheduled for cancellation."
              : "You can cancel your academy subscription from here."}
          </p>
        </div>

        <ConfirmDialog
          title={
            cancelAtPeriodEnd
              ? "Keep your subscription?"
              : "Cancel subscription?"
          }
          description={
            cancelAtPeriodEnd
              ? "Your scheduled cancellation will be removed and subscription renewal will continue."
              : cancellationDate
                ? `Your subscription will be scheduled to end on ${cancellationDate}.`
                : "Your subscription will be scheduled for cancellation."
          }
          confirmText={
            cancelAtPeriodEnd
              ? "Keep subscription"
              : "Confirm cancellation"
          }
          pendingText="Updating..."
          destructive={!cancelAtPeriodEnd}
          confirmAction={cancelAction.bind(
            null,
            !cancelAtPeriodEnd
          )}
          trigger={
            <Button
              type="button"
              variant="outline"
              className={`h-11 shrink-0 shadow-none ${cancelAtPeriodEnd
                  ? "border-border text-foreground hover:bg-muted"
                  : "border-red-200 text-red-700 hover:bg-red-50"
                }`}
            >
              {cancelAtPeriodEnd
                ? "Keep subscription"
                : "Cancel subscription"}
            </Button>
          }
        />
      </div>
    </section>
  );
}