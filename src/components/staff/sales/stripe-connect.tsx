"use client"

import { useActionState, useState } from "react"
import { unstable_rethrow } from "next/navigation"

import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
} from "lucide-react"

import SubmitButton from "@/components/shared/submit-button"
import StatusBadge from "@/components/shared/status-badge"

import { Label } from "@/components/ui/label"

import type { StripeConnection } from "@/types/billing"
import type { RedirectFormAction } from "@/types/action-result"

interface StripeConnectProps {
  connection: StripeConnection

  countries: {
    code: string
    name: string
  }[]

  action: RedirectFormAction

  canManage: boolean
  stripeEnabled?: boolean
}

export default function StripeConnect({
  connection,
  countries,
  action,
  canManage,
  stripeEnabled = false,
}: StripeConnectProps) {
  const [country, setCountry] = useState(
    connection.country ?? ""
  )

  const [state, formAction, pending] = useActionState(
    async (
      previous: { error: string } | null,
      data: FormData
    ) => {
      if (!stripeEnabled || !canManage) {
        return {
          error: "Payment onboarding is unavailable.",
        }
      }

      if (!countries.some((item) => item.code === country)) {
        return {
          error: "Select a supported country.",
        }
      }

      data.set("country", country)

      try {
        const result = await action(previous, data)

        return result ?? null
      } catch (error) {
        unstable_rethrow(error)

        return {
          error: "Unable to start payment onboarding.",
        }
      }
    },
    null
  )

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-muted p-2.5">
            <CreditCard className="size-5 text-foreground" />
          </div>

          <div>
            <h2 className="font-semibold text-foreground">
              Stripe Connect
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage your academy's payment account.
            </p>
          </div>
        </div>

        <StatusBadge
          status={
            !stripeEnabled
              ? "disabled"
              : connection.paymentsEnabled
                ? "active"
                : connection.connected
                  ? "pending"
                  : "inactive"
          }
          label={
            !stripeEnabled
              ? "Unavailable"
              : connection.paymentsEnabled
                ? "Payments enabled"
                : connection.connected
                  ? "Setup incomplete"
                  : "Not connected"
          }
        />
      </div>

      {!stripeEnabled ? (
        <div className="mt-6 flex gap-3 rounded-lg bg-muted/50 p-4">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

          <div>
            <h3 className="text-sm font-medium text-foreground">
              Payments are currently disabled
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Payment onboarding is unavailable for this
              installation. You can still configure your sales currency.
            </p>
          </div>
        </div>
      ) : connection.paymentsEnabled ? (
        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-foreground" />

            <div>
              <h3 className="text-sm font-medium text-foreground">
                Payment account connected
              </h3>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Your academy is enabled to accept payments.
              </p>
            </div>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <dt className="text-xs text-muted-foreground">
                Account country
              </dt>

              <dd className="mt-1 text-sm font-medium text-foreground">
                {connection.country?.toUpperCase() ?? "—"}
              </dd>
            </div>

            <div className="rounded-lg border border-border p-4">
              <dt className="text-xs text-muted-foreground">
                Currency
              </dt>

              <dd className="mt-1 text-sm font-medium text-foreground">
                {connection.currency?.toUpperCase() ?? "—"}
              </dd>
            </div>
          </dl>
        </div>
      ) : canManage ? (
        <form action={formAction} className="mt-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="stripe-country">
              Business country
            </Label>

            <select
              id="stripe-country"
              name="country"
              value={country}
              onChange={(event) =>
                setCountry(event.target.value)
              }
              required
              disabled={
                pending ||
                Boolean(connection.connected && connection.country)
              }
              className="h-11 w-full max-w-md rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-border focus:ring-2 focus:ring-ring disabled:bg-muted/50"
            >
              <option value="">Select your country</option>

              {countries.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>

            <p className="text-xs leading-5 text-muted-foreground">
              Select the country where your business is registered.
            </p>
          </div>

          <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-foreground" />

            <p className="text-sm leading-6 text-muted-foreground">
              You will be redirected to Stripe to complete
              identity verification and payment account setup.
            </p>
          </div>

          {state?.error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {state.error}
            </p>
          )}

          <SubmitButton
            disabled={
              pending ||
              !countries.some((item) => item.code === country)
            }
            pendingText="Connecting..."
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            {connection.connected
              ? "Continue setup"
              : "Connect Stripe"}

            <ExternalLink className="size-4" />
          </SubmitButton>
        </form>
      ) : (
        <p className="mt-6 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
          Only the academy owner can manage payment onboarding.
        </p>
      )}
    </section>
  )
}