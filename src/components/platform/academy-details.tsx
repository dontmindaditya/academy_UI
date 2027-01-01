"use client";

import { useActionState, useState } from "react";

import {
  Building2,
  Users,
  GraduationCap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import AcademyStatus, {
  type AcademyStatusAction,
} from "./academy-status";

import type {
  PlatformAcademy,
} from "./academy-table";

type ActionResult =
  | { ok: string }
  | { error: string };

interface AcademyDetailsProps {
  academy: PlatformAcademy & {
    planId?: string | null;
    supportEmail?: string | null;
  };

  plans: {
    id: string;
    name: string;
  }[];

  statusAction: AcademyStatusAction;

  setPlanAction: (
    previous: ActionResult | null,
    formData: FormData
  ) => Promise<ActionResult>;
}

export default function AcademyDetails({
  academy,
  plans,
  statusAction,
  setPlanAction,
}: AcademyDetailsProps) {
  const [planId, setPlanId] = useState(
    academy.planId ?? ""
  );

  const [state, formAction, pending] = useActionState(
    setPlanAction,
    null
  );

  return (
    <div className="space-y-6">
      <section
        className="rounded-xl border border-border
        bg-card p-6 md:p-8"
      >
        <div
          className="flex flex-col justify-between
          gap-5 md:flex-row md:items-center"
        >
          <div className="flex min-w-0 items-center gap-4">
            <div
              className="flex size-12 shrink-0
              items-center justify-center
              rounded-lg bg-muted"
            >
              <Building2 className="size-6 text-foreground" />
            </div>

            <div className="min-w-0">
              <h2
                className="break-words text-2xl
                font-semibold tracking-tight
                text-foreground"
              >
                {academy.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {academy.slug}
              </p>
            </div>
          </div>

          <AcademyStatus
            academyName={academy.name}
            status={academy.status}
            statusAction={statusAction}
            editable
          />
        </div>

        <dl
          className="mt-8 grid gap-6 border-t
          border-border pt-6 sm:grid-cols-2"
        >
          <div>
            <dt className="text-sm text-muted-foreground">
              Academy ID
            </dt>

            <dd
              className="mt-2 break-all font-mono
              text-sm text-foreground"
            >
              {academy.id}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Current plan
            </dt>

            <dd className="mt-2 text-sm font-medium text-foreground">
              {academy.planName ?? "Unassigned"}
            </dd>
          </div>

          {academy.supportEmail && (
            <div>
              <dt className="text-sm text-muted-foreground">
                Support email
              </dt>

              <dd className="mt-2 break-all text-sm text-foreground">
                {academy.supportEmail}
              </dd>
            </div>
          )}

          {academy.createdAt && (
            <div>
              <dt className="text-sm text-muted-foreground">
                Created
              </dt>

              <dd className="mt-2 text-sm text-foreground">
                <time dateTime={academy.createdAt}>
                  {new Date(
                    academy.createdAt
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </dd>
            </div>
          )}
        </dl>
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <section
          className="rounded-xl border
          border-border bg-card p-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Students
            </p>

            <GraduationCap className="size-5 text-foreground" />
          </div>

          <p
            className="mt-4 text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {academy.studentCount ?? "—"}
          </p>
        </section>

        <section
          className="rounded-xl border
          border-border bg-card p-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Staff members
            </p>

            <Users className="size-5 text-foreground" />
          </div>

          <p
            className="mt-4 text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {academy.staffCount ?? "—"}
          </p>
        </section>
      </div>

      <section
        className="rounded-xl border border-border
        bg-card p-6 md:p-8"
      >
        <h2 className="text-xl font-semibold text-foreground">
          Subscription plan
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Assign a subscription plan to this academy.
        </p>

        <form
          action={formAction}
          className="mt-6 max-w-lg space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="academy-plan">
              Select plan
            </Label>

            <Select
              value={planId}
              onValueChange={(value) => {
                if (value !== null) setPlanId(value);
              }}
              disabled={pending}
            >
              <SelectTrigger
                id="academy-plan"
                className="h-11 w-full"
              >
                <SelectValue placeholder="Choose a plan" />
              </SelectTrigger>

              <SelectContent>
                {plans.map((plan) => (
                  <SelectItem
                    key={plan.id}
                    value={plan.id}
                  >
                    {plan.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <input
              type="hidden"
              name="planId"
              value={planId}
            />
          </div>

          {state && "error" in state && (
            <p role="alert" className="text-sm text-red-700">
              {state.error}
            </p>
          )}

          {state && "ok" in state && (
            <p role="status" className="text-sm text-foreground">
              {state.ok}
            </p>
          )}

          <Button
            type="submit"
            disabled={
              pending ||
              !planId ||
              planId === academy.planId
            }
            className="h-11 bg-primary px-6
            text-primary-foreground shadow-none hover:bg-primary"
          >
            {pending ? "Updating..." : "Update plan"}
          </Button>
        </form>
      </section>
    </div>
  );
}