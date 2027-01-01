"use client";

import { useState, useTransition } from "react";

import { unstable_rethrow } from "next/navigation";

import {
  ArrowUpRight,
  CreditCard,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type {
  RedirectAction,
} from "@/types/action-result";

interface BillingPortalProps {
  paymentsEnabled: boolean;
  portalAction: RedirectAction;
}

export default function BillingPortal({
  paymentsEnabled,
  portalAction,
}: BillingPortalProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function openPortal() {
    if (pending || !paymentsEnabled) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await portalAction();

        if (result && "error" in result) {
          setError(result.error);
        }
      } catch (error) {
        unstable_rethrow(error);

        setError(
          "Unable to open the billing portal."
        );
      }
    });
  }

  return (
    <section
      className="rounded-xl border border-border
      bg-card p-6"
    >
      <div
        className="flex flex-col justify-between
        gap-6 md:flex-row md:items-center"
      >
        <div className="flex items-start gap-4">
          <div
            className="flex size-11 shrink-0
            items-center justify-center rounded-lg
            bg-muted"
          >
            <CreditCard className="size-5 text-foreground" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Billing portal
            </h2>

            <p
              className="mt-2 max-w-lg text-sm
              leading-6 text-muted-foreground"
            >
              Manage your payment methods, billing
              information and invoices through Stripe.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={!paymentsEnabled || pending}
          onClick={openPortal}
          className="h-11 shrink-0 border-input
          bg-card shadow-none"
        >
          {pending ? "Opening..." : "Manage billing"}

          <ArrowUpRight className="size-4" />
        </Button>
      </div>

      {!paymentsEnabled && (
        <p className="mt-5 text-sm text-muted-foreground">
          Online billing is currently unavailable.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}