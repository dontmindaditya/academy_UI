import type { Metadata } from "next"

import { Info } from "lucide-react"

import PageHeader from "@/components/shared/page-header"

import BillingPortal from "@/components/staff/billing/billing-portal"
import CurrentPlan from "@/components/staff/billing/current-plan"
import PlanSelector from "@/components/staff/billing/plan-selector"
import CancelSubscription from "@/components/staff/billing/cancel-subscription"

import StripeConnect from "@/components/staff/sales/stripe-connect"

import { requireAcademy } from "@/lib/auth"

import {
  getAcademyBilling,
  getAvailablePlans,
} from "@/lib/billing"

import {
  getStripeConnection,
  getSupportedCountries,
  isStripeEnabled,
} from "@/lib/stripe"

import { connectAction } from "./actions"

export const metadata: Metadata = {
  title: "Billing",
  description: "Manage academy billing and payment settings.",
}

interface BillingPageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    payment?: string
  }>
}

export default async function BillingPage({
  params,
  searchParams,
}: BillingPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "billing")

  const { payment } = await searchParams

  const singleAcademy = Boolean(process.env.SITE_HOST)
  const stripeEnabled = isStripeEnabled()

  const [billing, plans, connection, countries] =
    await Promise.all([
      singleAcademy
        ? Promise.resolve(null)
        : getAcademyBilling(academy.id),

      singleAcademy
        ? Promise.resolve([])
        : getAvailablePlans(),

      stripeEnabled
        ? getStripeConnection(academy.id)
        : Promise.resolve({
          connected: false,
          paymentsEnabled: false,
        }),

      stripeEnabled
        ? getSupportedCountries()
        : Promise.resolve([]),
    ])

  return (
    <div className="mx-auto w-full max-w-6xl space-y-7">
      <PageHeader
        title="Billing"
        description="Manage your academy subscription and payment account."
      />

      {payment && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
        >
          <Info className="mt-0.5 size-5 shrink-0 text-foreground" />

          <p className="text-sm leading-6 text-muted-foreground">
            {payment === "cancelled"
              ? "Payment setup was cancelled."
              : "Your payment account status is shown below."}
          </p>
        </div>
      )}

      {!singleAcademy && billing && (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <CurrentPlan {...billing.currentPlanProps} />

          <BillingPortal
            paymentsEnabled={stripeEnabled}
            portalAction={async () => {
              "use server"
              return { error: "Billing portal is currently unavailable." }
            }}
          />
        </div>
      )}

      <StripeConnect
        connection={connection}
        countries={countries}
        action={connectAction.bind(null, slug)}
        canManage
        stripeEnabled={stripeEnabled}
      />

      {!singleAcademy && billing && (
        <>
          <PlanSelector
            plans={plans}
            currentPlanId={billing.planSelectorProps?.currentPlanId ?? null}
            paymentsEnabled={stripeEnabled}
            choosePlanAction={async () => {
              "use server"
              return { error: "Plan changes are currently unavailable." }
            }}
          />

          {billing.canCancel && (
            <CancelSubscription {...billing.cancelProps} />
          )}
        </>
      )}
    </div>
  )
}