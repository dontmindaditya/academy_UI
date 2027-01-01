"use client"

import { useState } from "react"
import { Info } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import type { FormAction } from "@/types/action-result"

interface CoursePriceFormProps {
  price?: string | null
  currency: string
  canManage: boolean
  action: FormAction
}

export default function CoursePriceForm({
  price,
  currency,
  canManage,
  action,
}: CoursePriceFormProps) {
  const [forSale, setForSale] = useState(Boolean(price))
  const [amount, setAmount] = useState(price ?? "")

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h2 className="font-semibold text-foreground">
        Course pricing
      </h2>

      <p className="mt-1 text-sm text-muted-foreground">
        Set the purchase price for this course.
      </p>

      <ActionForm
        action={action}
        submit="Save price"
        pendingText="Saving..."
        disabled={!canManage}
        className="mt-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="for-sale">Available for purchase</Label>

          <Switch
            id="for-sale"
            checked={forSale}
            onCheckedChange={setForSale}
            disabled={!canManage}
            className="data-[state=checked]:bg-primary"
          />
        </div>

        {forSale ? (
          <div className="space-y-2">
            <Label htmlFor="price">Price</Label>

            <div className="flex max-w-sm overflow-hidden rounded-md border border-border focus-within:border-border">
              <span className="flex items-center bg-muted/50 px-4 text-sm font-medium text-muted-foreground">
                {currency.toUpperCase()}
              </span>

              <input
                id="price"
                name="price"
                type="number"
                inputMode="decimal"
                min="1"
                step="0.01"
                placeholder="49.90"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={!canManage}
                required
                className="h-11 min-w-0 flex-1 px-3 text-sm outline-none"
              />
            </div>

            <p className="text-xs text-muted-foreground">
              Minimum price is 1 {currency.toUpperCase()}.
            </p>
          </div>
        ) : (
          <input type="hidden" name="price" value="" />
        )}

        <div className="flex gap-2 rounded-lg bg-muted/50 p-3">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

          <p className="text-sm leading-6 text-muted-foreground">
            Disabling purchases removes the sale price.
            Enrollment access is managed separately.
          </p>
        </div>
      </ActionForm>
    </section>
  )
}