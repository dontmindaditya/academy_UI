import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import { Plus, X, Layers3 } from "lucide-react"

import { Button } from "@/components/ui/button"

import PageHeader from "@/components/shared/page-header"
import EmptyState from "@/components/shared/empty-state"

import PlanEditor from "@/components/platform/plan-editor"
import PlanTable from "@/components/platform/plan-table"

import { requirePlatformAdmin } from "@/lib/auth"
import { getPlatformPlans } from "@/lib/platform"

import { savePlan } from "../actions"

export const metadata: Metadata = {
  title: "Subscription plans",
  description: "Manage subscription plans and academy limits.",
}

interface PlatformPlansPageProps {
  searchParams: Promise<{
    create?: string
    edit?: string
  }>
}

export default async function PlatformPlansPage({
  searchParams,
}: PlatformPlansPageProps) {
  const admin = await requirePlatformAdmin()

  if (process.env.SITE_HOST) {
    notFound()
  }

  const query = await searchParams

  const plans = await getPlatformPlans(admin)

  const creating = query.create === "1"

  const editId =
    typeof query.edit === "string" &&
      query.edit.length <= 128
      ? query.edit
      : undefined

  const selectedPlan = editId
    ? plans.find((plan) => plan.id === editId)
    : undefined

  if (editId && !selectedPlan) {
    notFound()
  }

  const showEditor = creating || Boolean(selectedPlan)

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        title="Subscription plans"
        description="Configure available plans and resource limits for academies."
        actions={
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link
              href={
                showEditor
                  ? "/platform/plans"
                  : "/platform/plans?create=1"
              }
            >
              {showEditor ? (
                <X className="size-4" />
              ) : (
                <Plus className="size-4" />
              )}

              {showEditor ? "Cancel" : "Create plan"}
            </Link>
          </Button>
        }
      />

      {showEditor && (
        <PlanEditor
          key={selectedPlan?.id ?? "new"}
          plan={selectedPlan}
          action={savePlan.bind(
            null,
            selectedPlan?.id ?? null
          )}
        />
      )}

      {plans.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={Layers3}
            title="No subscription plans"
            description="Create your first subscription plan to define academy limits."
          />
        </div>
      ) : (
        <PlanTable plans={plans} />
      )}
    </div>
  )
}