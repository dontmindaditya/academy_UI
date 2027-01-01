"use client";

import { useState, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { CircleAlert, CreditCard, ExternalLink, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { RedirectAction } from "@/types/action-result";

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
      } catch (err) {
        unstable_rethrow(err);
        setError("Unable to open the billing portal. Please try again.");
      }
    });
  }

  return (
    <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
      <CardHeader className="p-6 pb-4">
        <div className="flex items-center gap-2.5">
          <CreditCard
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
            Billing portal
          </CardTitle>
        </div>
        <CardDescription className="break-normal text-[13px] text-muted-foreground">
          Manage your payment methods, billing information and invoices through
          Stripe.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 px-6 pb-6">
        {!paymentsEnabled && (
          <p className="break-normal rounded-lg border border-border bg-muted/40 px-3.5 py-2.5 text-[13px] leading-5 text-muted-foreground">
            Billing portal is unavailable until Stripe payments are enabled for
            this installation.
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-center gap-2 text-sm text-destructive"
          >
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
            <span className="break-normal">{error}</span>
          </p>
        )}
      </CardContent>

      <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
        <Button
          type="button"
          variant="outline"
          disabled={!paymentsEnabled || pending}
          onClick={openPortal}
          className="h-9 shrink-0 px-4"
        >
          {pending ? (
            <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
          ) : (
            <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
          )}
          <span>{pending ? "Opening..." : "Manage billing"}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
