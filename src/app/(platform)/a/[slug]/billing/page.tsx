import type { Metadata } from "next";
import { Info } from "lucide-react";

import CurrentPlan from "@/components/staff/billing/current-plan";
import BillingPortal from "@/components/staff/billing/billing-portal";
import PlanSelector from "@/components/staff/billing/plan-selector";
import CancelSubscription from "@/components/staff/billing/cancel-subscription";
import StripeConnect from "@/components/staff/sales/stripe-connect";

import { requireAcademy } from "@/lib/auth";
import { getAcademyBilling, getAvailablePlans } from "@/lib/billing";
import {
  getStripeConnection,
  getSupportedCountries,
  isStripeEnabled,
} from "@/lib/stripe";

import { connectAction } from "./actions";

export const metadata: Metadata = {
  title: "Billing",
  description: "Manage your academy subscription and payment account.",
};

interface BillingPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    payment?: string;
  }>;
}

export default async function BillingPage({
  params,
  searchParams,
}: BillingPageProps) {
  const { slug } = await params;
  const { academy } = await requireAcademy(slug, "billing");
  const { payment } = await searchParams;

  const singleAcademy = Boolean(process.env.SITE_HOST);
  const stripeEnabled = isStripeEnabled();

  const [billing, plans, connection, countries] = await Promise.all([
    singleAcademy ? Promise.resolve(null) : getAcademyBilling(academy.id),
    singleAcademy ? Promise.resolve([]) : getAvailablePlans(),
    stripeEnabled
      ? getStripeConnection(academy.id)
      : Promise.resolve({
          connected: false,
          paymentsEnabled: false,
        }),
    stripeEnabled ? getSupportedCountries() : Promise.resolve([]),
  ]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-foreground">
          Billing
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Manage your academy subscription and payment account.
        </p>
      </div>

      {payment && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5"
        >
          <Info
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="break-normal text-sm text-muted-foreground">
            {payment === "cancelled"
              ? "Payment setup was cancelled."
              : "Your payment account status is shown below."}
          </p>
        </div>
      )}

      <div className="@container w-full min-w-0">
        <div className="grid grid-cols-1 gap-6 @min-[900px]:grid-cols-2">
          {!singleAcademy && billing && (
            <>
              <CurrentPlan
                {...billing.currentPlanProps}
                hasPlans={plans.length > 0}
              />

              <BillingPortal
                paymentsEnabled={stripeEnabled}
                portalAction={async () => {
                  "use server";
                  return { error: "Billing portal is currently unavailable." };
                }}
              />
            </>
          )}

          <div className="col-span-full min-w-0">
            <StripeConnect
              connection={connection}
              countries={countries}
              action={connectAction.bind(null, slug)}
              canManage
              stripeEnabled={stripeEnabled}
            />
          </div>

          {!singleAcademy && billing && (
            <div id="available-plans" className="col-span-full min-w-0 scroll-mt-8">
              <PlanSelector
                plans={plans}
                currentPlanId={billing.planSelectorProps?.currentPlanId ?? null}
                paymentsEnabled={stripeEnabled}
                choosePlanAction={async () => {
                  "use server";
                  return { error: "Plan changes are currently unavailable." };
                }}
              />
            </div>
          )}

          {!singleAcademy && billing && billing.canCancel && (
            <div className="col-span-full min-w-0">
              <CancelSubscription {...billing.cancelProps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
