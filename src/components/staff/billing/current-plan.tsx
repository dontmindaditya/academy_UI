import StatusBadge from "@/components/shared/status-badge";

import {
  formatPrice,
  formatPercentage,
} from "@/utils/format-currency";

import { formatLongDate } from "@/utils/format-date";

import type {
  AcademyBilling,
  PlanUsage,
} from "@/types/billing";

interface CurrentPlanProps {
  billing: AcademyBilling;
  usage?: PlanUsage;
}

interface UsageItemProps {
  label: string;
  used: number;
  limit: number;
  unit?: string;
}

function UsageItem({
  label,
  used,
  limit,
  unit = "",
}: UsageItemProps) {
  const percentage =
    limit > 0
      ? Math.min(
        100,
        Math.max(0, (used / limit) * 100)
      )
      : 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-foreground/90">
          {label}
        </p>

        <p className="text-sm tabular-nums text-muted-foreground">
          {used.toLocaleString("en-US")}
          {unit} / {limit.toLocaleString("en-US")}
          {unit}
        </p>
      </div>

      <progress
        aria-label={label}
        value={percentage}
        max={100}
        className="block h-1.5 w-full overflow-hidden
        rounded-full border-0 bg-muted
        accent-[#09090B]
        [&::-webkit-progress-bar]:bg-muted
        [&::-webkit-progress-value]:rounded-full
        [&::-webkit-progress-value]:bg-primary
        [&::-moz-progress-bar]:bg-primary"
      />
    </div>
  );
}

export default function CurrentPlan({
  billing,
  usage,
}: CurrentPlanProps) {
  const { plan } = billing;

  if (!plan) {
    return (
      <section
        className="rounded-xl border border-border
        bg-card p-6"
      >
        <h2 className="text-xl font-semibold text-foreground">
          Current plan
        </h2>

        <p className="mt-3 text-sm text-muted-foreground">
          No subscription plan is currently assigned
          to this academy.
        </p>
      </section>
    );
  }

  return (
    <section
      className="rounded-xl border border-border
      bg-card p-6 md:p-8"
    >
      <div
        className="flex flex-col justify-between
        gap-6 sm:flex-row sm:items-start"
      >
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Current plan
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2
              className="text-3xl font-semibold
              tracking-tight text-foreground"
            >
              {plan.name}
            </h2>

            {billing.subscriptionStatus && (
              <StatusBadge
                status={billing.subscriptionStatus}
              />
            )}
          </div>

          {billing.currentPeriodEnd && (
            <p className="mt-3 text-sm text-muted-foreground">
              {billing.cancelAtPeriodEnd
                ? "Subscription ends"
                : "Current billing period ends"}{" "}
              {formatLongDate(
                billing.currentPeriodEnd
              )}
            </p>
          )}
        </div>

        <div className="sm:text-right">
          <p
            className="text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {formatPrice(Number(plan.price), {
              currency: plan.currency,
            })}
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Platform fee {formatPercentage(plan.fee, 2)}
          </p>
        </div>
      </div>

      {usage && (
        <div className="mt-8 border-t border-border pt-7">
          <h3 className="mb-6 font-semibold text-foreground">
            Plan usage
          </h3>

          <div className="grid gap-7 md:grid-cols-2">
            <UsageItem
              label="Students"
              used={usage.students}
              limit={plan.maxStudents}
            />

            <UsageItem
              label="Staff members"
              used={usage.staff}
              limit={plan.maxStaff}
            />

            <UsageItem
              label="Videos"
              used={usage.videos}
              limit={plan.maxVideos}
            />

            <UsageItem
              label="Video storage"
              used={usage.videoGb}
              limit={plan.maxVideoGb}
              unit=" GB"
            />

            <UsageItem
              label="File storage"
              used={usage.storageMb}
              limit={plan.maxStorageMb}
              unit=" MB"
            />
          </div>
        </div>
      )}

      <div
        className="mt-8 flex flex-wrap items-center
        justify-between gap-3 border-t
        border-border pt-5"
      >
        <span className="text-sm text-muted-foreground">
          Custom domains
        </span>

        <span className="text-sm font-medium text-foreground">
          {plan.customDomain
            ? "Included"
            : "Unavailable"}
        </span>
      </div>
    </section>
  );
}