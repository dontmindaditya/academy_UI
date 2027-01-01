"use client";

import { useState } from "react";

import {
  Plus,
  Pencil,
  Check,
  Minus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import PlanEditor, {
  type PlatformPlan,
  type SavePlanAction,
} from "./plan-editor";

interface PlanTableProps {
  plans: PlatformPlan[];

  savePlanAction: (
    existingId: string | null,
    ...args: Parameters<SavePlanAction>
  ) => ReturnType<SavePlanAction>;
}

function formatPlanPrice(
  price: string,
  currency: string
) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) {
    return `${price} ${currency}`;
  }

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(amount);
  } catch {
    return `${price} ${currency}`;
  }
}

export default function PlanTable({
  plans,
  savePlanAction,
}: PlanTableProps) {
  const [open, setOpen] = useState(false);

  const [selectedPlan, setSelectedPlan] =
    useState<PlatformPlan | null>(null);

  function createPlan() {
    setSelectedPlan(null);
    setOpen(true);
  }

  function editPlan(plan: PlatformPlan) {
    setSelectedPlan(plan);
    setOpen(true);
  }

  const orderedPlans = [...plans].sort(
    (a, b) => a.sort - b.sort
  );

  return (
    <section className="min-w-0 space-y-6">
      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h2
            className="text-xl font-semibold
            tracking-tight text-foreground"
          >
            Subscription plans
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {plans.length}{" "}
            {plans.length === 1 ? "plan" : "plans"}
          </p>
        </div>

        <Button
          type="button"
          onClick={createPlan}
          className="h-11 bg-primary px-5
          text-primary-foreground shadow-none hover:bg-primary"
        >
          <Plus className="size-4" />
          Create plan
        </Button>
      </div>

      {orderedPlans.length === 0 ? (
        <div
          className="rounded-xl border border-dashed
          border-input bg-card px-5
          py-16 text-center"
        >
          <h3 className="font-semibold text-foreground">
            No subscription plans
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Create your first subscription plan.
          </p>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-xl
          border border-border bg-card"
        >
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="px-5">
                  Plan
                </TableHead>

                <TableHead>Price</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Staff</TableHead>
                <TableHead>Videos</TableHead>
                <TableHead>Video storage</TableHead>
                <TableHead>File storage</TableHead>
                <TableHead>Custom domain</TableHead>
                <TableHead>Status</TableHead>

                <TableHead className="text-right">
                  <span className="sr-only">
                    Edit plan
                  </span>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {orderedPlans.map((plan) => (
                <TableRow
                  key={plan.id}
                  className="border-border
                  hover:bg-muted/50"
                >
                  <TableCell className="px-5 py-5">
                    <p className="font-semibold text-foreground">
                      {plan.name}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {plan.id}
                    </p>
                  </TableCell>

                  <TableCell className="font-medium">
                    {formatPlanPrice(
                      plan.price,
                      plan.currency
                    )}
                  </TableCell>

                  <TableCell>
                    {plan.fee}%
                  </TableCell>

                  <TableCell>
                    {plan.maxStudents}
                  </TableCell>

                  <TableCell>
                    {plan.maxStaff}
                  </TableCell>

                  <TableCell>
                    {plan.maxVideos}
                  </TableCell>

                  <TableCell>
                    {plan.maxVideoGb} GB
                  </TableCell>

                  <TableCell>
                    {plan.maxStorageMb} MB
                  </TableCell>

                  <TableCell>
                    {plan.customDomain ? (
                      <Check
                        aria-label="Included"
                        className="size-4 text-foreground"
                      />
                    ) : (
                      <Minus
                        aria-label="Unavailable"
                        className="size-4 text-muted-foreground"
                      />
                    )}
                  </TableCell>

                  <TableCell>
                    <span
                      className={`rounded-md px-2.5
                      py-1 text-xs font-medium ${plan.active
                          ? "bg-muted text-foreground"
                          : "bg-muted text-muted-foreground"
                        }`}
                    >
                      {plan.active ? "Active" : "Inactive"}
                    </span>
                  </TableCell>

                  <TableCell className="pr-5 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Edit ${plan.name}`}
                      onClick={() => editPlan(plan)}
                      className="size-9"
                    >
                      <Pencil className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-h-[90dvh] overflow-y-auto
          rounded-xl bg-card p-6 sm:max-w-2xl
          md:p-8"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>
              {selectedPlan
                ? "Edit subscription plan"
                : "Create subscription plan"}
            </DialogTitle>

            <DialogDescription>
              Configure subscription pricing and limits.
            </DialogDescription>
          </DialogHeader>

          {open && (
            <PlanEditor
              key={selectedPlan?.id ?? "new-plan"}
              plan={selectedPlan}
              savePlanAction={savePlanAction.bind(
                null,
                selectedPlan?.id ?? null
              )}
              onCancel={() => setOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}