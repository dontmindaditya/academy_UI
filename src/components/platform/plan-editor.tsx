"use client";

import {
  useActionState,
  useState,
} from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export interface PlatformPlan {
  id: string;
  name: string;
  price: string;
  currency: string;
  fee: number;
  maxStudents: number;
  maxStaff: number;
  maxVideos: number;
  maxVideoGb: number;
  maxStorageMb: number;
  sort: number;
  customDomain: boolean;
  active: boolean;
}

export type PlanActionResult =
  | { ok: string }
  | { error: string };

export type SavePlanAction = (
  previous: PlanActionResult | null,
  formData: FormData
) => Promise<PlanActionResult>;

interface PlanEditorProps {
  plan?: PlatformPlan | null;
  savePlanAction: SavePlanAction;
  onCancel?: () => void;
}

const limitFields = [
  {
    name: "maxStudents",
    label: "Maximum students",
  },
  {
    name: "maxStaff",
    label: "Maximum staff members",
  },
  {
    name: "maxVideos",
    label: "Maximum videos",
  },
  {
    name: "maxVideoGb",
    label: "Video storage (GB)",
  },
  {
    name: "maxStorageMb",
    label: "File storage (MB)",
  },
] as const;

export default function PlanEditor({
  plan,
  savePlanAction,
  onCancel,
}: PlanEditorProps) {
  const [customDomain, setCustomDomain] = useState(
    plan?.customDomain ?? false
  );

  const [active, setActive] = useState(
    plan?.active ?? false
  );

  const [values, setValues] = useState<
    Record<string, string>
  >({
    id: plan?.id ?? "",
    name: plan?.name ?? "",
    price: plan?.price ?? "",
    currency: plan?.currency ?? "",
    fee: String(plan?.fee ?? 0),
    maxStudents: String(plan?.maxStudents ?? ""),
    maxStaff: String(plan?.maxStaff ?? ""),
    maxVideos: String(plan?.maxVideos ?? ""),
    maxVideoGb: String(plan?.maxVideoGb ?? ""),
    maxStorageMb: String(plan?.maxStorageMb ?? ""),
    sort: String(plan?.sort ?? 0),
  });

  const [state, formAction, pending] = useActionState(
    savePlanAction,
    null
  );

  function updateField(name: string, value: string) {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  return (
    <form
      action={formAction}
      className="space-y-8"
    >
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {plan ? "Edit plan" : "Create plan"}
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Configure pricing, usage limits and plan availability.
          </p>
        </div>

        {!plan && (
          <div className="space-y-2">
            <Label htmlFor="plan-id">Plan ID</Label>

            <Input
              id="plan-id"
              name="id"
              value={values.id}
              onChange={(event) =>
                updateField("id", event.target.value)
              }
              placeholder="professional"
              required
              readOnly={pending}
              className="h-11 shadow-none"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="plan-name">Plan name</Label>

          <Input
            id="plan-name"
            name="name"
            value={values.name}
            onChange={(event) =>
              updateField("name", event.target.value)
            }
            placeholder="Professional"
            required
            readOnly={pending}
            className="h-11 shadow-none"
          />
        </div>
      </section>

      <section className="space-y-5 border-t border-border pt-6">
        <h3 className="font-semibold text-foreground">
          Pricing
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-price">
              Price
            </Label>

            <Input
              id="plan-price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={values.price}
              onChange={(event) =>
                updateField("price", event.target.value)
              }
              placeholder="0.00"
              required
              readOnly={pending}
              className="h-11 shadow-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan-currency">
              Currency
            </Label>

            <Input
              id="plan-currency"
              name="currency"
              value={values.currency}
              onChange={(event) =>
                updateField(
                  "currency",
                  event.target.value.toUpperCase()
                )
              }
              placeholder="USD"
              maxLength={3}
              required
              readOnly={pending}
              className="h-11 uppercase shadow-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan-fee">
              Platform fee (%)
            </Label>

            <Input
              id="plan-fee"
              name="fee"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={values.fee}
              onChange={(event) =>
                updateField("fee", event.target.value)
              }
              required
              readOnly={pending}
              className="h-11 shadow-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan-sort">
              Display order
            </Label>

            <Input
              id="plan-sort"
              name="sort"
              type="number"
              step="1"
              value={values.sort}
              onChange={(event) =>
                updateField("sort", event.target.value)
              }
              required
              readOnly={pending}
              className="h-11 shadow-none"
            />
          </div>
        </div>
      </section>

      <section className="space-y-5 border-t border-border pt-6">
        <h3 className="font-semibold text-foreground">
          Usage limits
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          {limitFields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={`plan-${field.name}`}>
                {field.label}
              </Label>

              <Input
                id={`plan-${field.name}`}
                name={field.name}
                type="number"
                min="0"
                step={
                  field.name === "maxVideoGb"
                    ? "any"
                    : "1"
                }
                value={values[field.name]}
                onChange={(event) =>
                  updateField(
                    field.name,
                    event.target.value
                  )
                }
                required
                readOnly={pending}
                className="h-11 shadow-none"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5 border-t border-border pt-6">
        <h3 className="font-semibold text-foreground">
          Plan settings
        </h3>

        <div className="flex items-center justify-between gap-6">
          <div>
            <Label htmlFor="plan-domain">
              Custom domains
            </Label>

            <p className="mt-1 text-sm text-muted-foreground">
              Allow academies to connect their own domain.
            </p>
          </div>

          <Switch
            id="plan-domain"
            checked={customDomain}
            onCheckedChange={setCustomDomain}
            disabled={pending}
            className="data-[state=checked]:bg-primary"
          />

          {customDomain && (
            <input
              type="hidden"
              name="customDomain"
              value="on"
            />
          )}
        </div>

        <div className="flex items-center justify-between gap-6">
          <div>
            <Label htmlFor="plan-active">
              Active plan
            </Label>

            <p className="mt-1 text-sm text-muted-foreground">
              Make this plan available for selection.
            </p>
          </div>

          <Switch
            id="plan-active"
            checked={active}
            onCheckedChange={setActive}
            disabled={pending}
            className="data-[state=checked]:bg-primary"
          />

          {active && (
            <input
              type="hidden"
              name="active"
              value="on"
            />
          )}
        </div>
      </section>

      {state && "error" in state && (
        <p
          role="alert"
          className="rounded-lg bg-red-50
          p-4 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      {state && "ok" in state && (
        <p
          role="status"
          className="rounded-lg bg-muted
          p-4 text-sm text-foreground"
        >
          {state.ok}
        </p>
      )}

      <div
        className="flex flex-wrap justify-end
        gap-3 border-t border-border pt-6"
      >
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="h-11 bg-primary px-6
          text-primary-foreground shadow-none hover:bg-primary"
        >
          {pending
            ? "Saving..."
            : plan
              ? "Save changes"
              : "Create plan"}
        </Button>
      </div>
    </form>
  );
}