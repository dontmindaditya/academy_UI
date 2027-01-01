"use client"

import { useState } from "react"
import { Target } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import type { FormAction } from "@/types/action-result"

interface PassMarkFormProps {
  passPercent: number
  action: FormAction
  disabled?: boolean
}

export default function PassMarkForm({
  passPercent,
  action,
  disabled = false,
}: PassMarkFormProps) {
  const [pass, setPass] = useState(String(passPercent))

  const value = Number(pass)

  const isValid =
    Number.isInteger(value) && value >= 1 && value <= 100

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Target className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Passing score
          </h2>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Set the minimum score required to pass this quiz.
          </p>
        </div>
      </div>

      <ActionForm
        action={action}
        submit="Save passing score"
        pendingText="Saving..."
        disabled={disabled || !isValid || value === passPercent}
        className="space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="quiz-pass">Minimum percentage</Label>

          <div className="relative max-w-44">
            <Input
              id="quiz-pass"
              name="pass"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              step={1}
              value={pass}
              disabled={disabled}
              onChange={(event) => setPass(event.target.value)}
              className="pr-10"
              required
            />

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              %
            </span>
          </div>

          {!isValid && pass !== "" && (
            <p role="alert" className="text-xs text-red-600">
              Enter a whole number between 1 and 100.
            </p>
          )}
        </div>

        {isValid && (
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm leading-6 text-muted-foreground">
              Students must score at least{" "}
              <span className="font-semibold text-foreground">
                {value}%
              </span>{" "}
              to pass this quiz.
            </p>
          </div>
        )}
      </ActionForm>
    </section>
  )
}