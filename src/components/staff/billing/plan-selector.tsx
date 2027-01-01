"use client";

import { useState, useTransition } from "react";

import { unstable_rethrow, useRouter } from "next/navigation";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { formatPrice } from "@/utils/format-currency";

import type { PlatformPlan } from "@/types/billing";

import type { ActionResult } from "@/types/action-result";

interface PlanSelectorProps {
  plans: PlatformPlan[];

  currentPlanId?: string | null;

  paymentsEnabled: boolean;

  choosePlanAction: (
    planId: string
  ) => Promise<ActionResult | void>;
}

export default function PlanSelector({
  plans,
  currentPlanId,
  paymentsEnabled,
  choosePlanAction,
}: PlanSelectorProps) {
  const router = useRouter();

  const [selectedPlan, setSelectedPlan] =
    useState<PlatformPlan | null>(null);

  const [pending, startTransition] = useTransition();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const availablePlans = plans
    .filter((plan) => plan.active)
    .sort((a, b) => a.sort - b.sort);

  function handleSelectPlan() {
    if (
      !selectedPlan ||
      pending ||
      !paymentsEnabled
    ) {
      return;
    }

    setError("");
    setSuccess("");

    startTransition(async () => {
      try {
        const result = await choosePlanAction(
          selectedPlan.id
        );

        if (result && "error" in result) {
          setError(result.error);
          return;
        }

        if (result && "ok" in result) {
          setSuccess(result.ok);
        }

        setSelectedPlan(null);

        router.refresh();
      } catch (error) {
        unstable_rethrow(error);

        setError(
          "Unable to update your subscription plan."
        );
      }
    });
  }

  return (
    <section className="space-y-6">
      <div>
        <h2
          className="text-xl font-semibold
          tracking-tight text-foreground"
        >
          Available plans
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Compare subscription limits and pricing.
        </p>
      </div>

      {!paymentsEnabled && (
        <p
          className="rounded-lg bg-muted
          px-4 py-3 text-sm text-muted-foreground"
        >
          Subscription changes are currently unavailable.
        </p>
      )}

      {success && (
        <p role="status" className="text-sm text-foreground">
          {success}
        </p>
      )}

      {availablePlans.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No subscription plans are available.
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {availablePlans.map((plan) => {
          const current = currentPlanId === plan.id;

          const features = [
            `${plan.maxStudents} students`,
            `${plan.maxStaff} staff members`,
            `${plan.maxVideos} videos`,
            `${plan.maxVideoGb} GB video storage`,
            `${plan.maxStorageMb} MB file storage`,
            `${plan.fee}% platform fee`,
            ...(plan.customDomain
              ? ["Custom domain"]
              : []),
          ];

          return (
            <article
              key={plan.id}
              className={`flex flex-col rounded-xl
              border bg-card p-6 ${current
                  ? "border-border"
                  : "border-border"
                }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>

                {current && (
                  <span
                    className="rounded-md bg-muted
                    px-2.5 py-1 text-xs font-medium
                    text-foreground"
                  >
                    Current plan
                  </span>
                )}
              </div>

              <p
                className="mt-6 text-3xl font-semibold
                tracking-tight text-foreground"
              >
                {formatPrice(Number(plan.price), {
                  currency: plan.currency,
                })}
              </p>

              <ul className="my-7 flex-1 space-y-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3
                    text-sm text-muted-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4
                      shrink-0 text-foreground"
                    />

                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                disabled={
                  current ||
                  pending ||
                  !paymentsEnabled
                }
                onClick={() => {
                  setError("");
                  setSelectedPlan(plan);
                }}
                variant={current ? "outline" : "default"}
                className={
                  current
                    ? "h-11 shadow-none"
                    : "h-11 bg-primary text-primary-foreground shadow-none hover:bg-primary/90"
                }
              >
                {current ? "Current plan" : "Select plan"}
              </Button>
            </article>
          );
        })}
      </div>

      <AlertDialog
        open={Boolean(selectedPlan)}
        onOpenChange={(value) => {
          if (!value && !pending) {
            setSelectedPlan(null);
            setError("");
          }
        }}
      >
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Change subscription plan?
            </AlertDialogTitle>

            <AlertDialogDescription>
              {selectedPlan && (
                <>
                  Select the {selectedPlan.name} plan
                  priced at{" "}
                  {formatPrice(
                    Number(selectedPlan.price),
                    {
                      currency: selectedPlan.currency,
                    }
                  )}
                  .
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          <AlertDialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => setSelectedPlan(null)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              disabled={pending}
              onClick={handleSelectPlan}
              className="bg-primary text-primary-foreground"
            >
              {pending ? "Processing..." : "Confirm plan"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}