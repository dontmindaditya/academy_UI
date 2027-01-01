"use client"

import { useState } from "react"
import { Coins, Info } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

export interface CurrencyOption {
  code: string
  name: string
}

interface CurrencySelectorProps {
  currency: string
  currencies: CurrencyOption[]
  action: FormAction
  canManage: boolean
}

export default function CurrencySelector({
  currency,
  currencies,
  action,
  canManage,
}: CurrencySelectorProps) {
  const [selected, setSelected] = useState(currency)

  const available = currencies.some(
    (item) => item.code === selected
  )

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Coins className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Sales currency
          </h2>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Choose the currency used for course pricing.
          </p>
        </div>
      </div>

      <ActionForm
        action={action}
        submit="Save currency"
        pendingText="Saving..."
        disabled={
          !canManage ||
          selected === currency ||
          !available
        }
        className="space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="sales-currency">Currency</Label>

          <select
            id="sales-currency"
            name="currency"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            disabled={!canManage}
            required
            className="h-11 w-full max-w-md rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:bg-muted/50"
          >
            {!currencies.some((item) => item.code === currency) && (
              <option value={currency} disabled>
                {currency.toUpperCase()}
              </option>
            )}

            {currencies.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code.toUpperCase()} — {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

          <p className="text-sm leading-6 text-muted-foreground">
            Review your existing course prices before changing
            the currency. Currency conversion is managed by your
            billing configuration.
          </p>
        </div>

        {!canManage && (
          <p className="text-xs text-muted-foreground">
            You do not have permission to change the sales currency.
          </p>
        )}
      </ActionForm>
    </section>
  )
}