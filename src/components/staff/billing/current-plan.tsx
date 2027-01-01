import { ArrowDown } from "lucide-react";

import StatusBadge from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { formatPrice, formatPercentage } from "@/utils/format-currency";
import { formatLongDate } from "@/utils/format-date";

import type { AcademyBilling, PlanUsage } from "@/types/billing";

interface CurrentPlanProps {
  billing: AcademyBilling;
  usage?: PlanUsage;
  hasPlans?: boolean;
}

interface UsageItemProps {
  label: string;
  used: number;
  limit: number;
  unit?: string;
}

function UsageItem({ label, used, limit, unit = "" }: UsageItemProps) {
  const percentage =
    limit > 0 ? Math.min(100, Math.max(0, (used / limit) * 100)) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-4 text-xs">
        <span className="font-medium text-foreground">{label}</span>
        <span className="font-mono text-muted-foreground tabular-nums">
          {used.toLocaleString("en-US")}
          {unit} / {limit.toLocaleString("en-US")}
          {unit}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function CurrentPlan({
  billing,
  usage,
  hasPlans = false,
}: CurrentPlanProps) {
  const { plan } = billing;

  if (!plan) {
    return (
      <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
        <CardHeader className="p-6 pb-4">
          <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
            Current plan
          </CardTitle>
          <CardDescription className="break-normal text-[13px] text-muted-foreground">
            Your academy subscription details and usage limits.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 px-6 pb-6">
          <p className="text-sm font-medium text-foreground">
            No active subscription
          </p>
          <p className="mt-1.5 break-normal text-sm leading-6 text-muted-foreground">
            Choose a plan to get started with your academy subscription.
          </p>
        </CardContent>

        <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
          <Button
            asChild
            variant="outline"
            disabled={!hasPlans}
            className="h-9 shrink-0 px-4"
          >
            <a href="#available-plans">
              <span>View plans</span>
              <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
      <CardHeader className="p-6 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
              {plan.name}
            </CardTitle>
            <CardDescription className="mt-1 break-normal text-[13px] text-muted-foreground">
              {billing.currentPeriodEnd
                ? `${billing.cancelAtPeriodEnd ? "Subscription ends" : "Renews"} ${formatLongDate(billing.currentPeriodEnd)}`
                : "Active academy subscription plan."}
            </CardDescription>
          </div>
          {billing.subscriptionStatus && (
            <StatusBadge status={billing.subscriptionStatus} />
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-5 px-6 pb-6">
        <div className="flex flex-wrap items-baseline gap-2">
          <p className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {formatPrice(plan.priceCents, plan.currency)}
          </p>
          <span className="text-xs text-muted-foreground">
            / month · {formatPercentage(plan.fee)} platform fee
          </span>
        </div>

        {usage && (
          <div className="space-y-3 border-t border-border pt-4">
            <UsageItem
              label="Students"
              used={usage.students}
              limit={plan.maxStudents}
            />
            <UsageItem
              label="Staff"
              used={usage.staff}
              limit={plan.maxStaff}
            />
            <UsageItem
              label="Video storage"
              used={usage.videoGb}
              limit={plan.maxVideoGb}
              unit=" GB"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
        <Button asChild variant="outline" className="h-9 shrink-0 px-4">
          <a href="#available-plans">Change plan</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
