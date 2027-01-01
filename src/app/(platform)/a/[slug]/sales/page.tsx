import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  ArrowRight,
  ReceiptText,
  RotateCcw,
  Wallet,
  Info,
} from "lucide-react"

import PageHeader from "@/components/shared/page-header"

import SalesTable from "@/components/staff/sales/sales-table"
import CurrencySelector from "@/components/staff/sales/currency-selector"

import { Button } from "@/components/ui/button"

import { requireAcademy } from "@/lib/auth"

import {
  getAcademyOrders,
  getSalesSummary,
  getSupportedCurrencies,
} from "@/lib/sales"

import { isStripeEnabled } from "@/lib/stripe"

import { formatCurrency, cn } from "@/lib/utils"

import {
  saveCurrency,
  refundAction,
} from "./actions"

export const metadata: Metadata = {
  title: "Sales",
  description: "Manage transactions, sales and course pricing.",
}

interface SalesPageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    before?: string
  }>
}

export default async function SalesPage({
  params,
  searchParams,
}: SalesPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "sales")

  const query = await searchParams

  const before =
    typeof query.before === "string" &&
      query.before.length <= 256
      ? query.before
      : undefined

  const stripeEnabled = isStripeEnabled()

  const [orders, summary, currencies] = await Promise.all([
    getAcademyOrders(academy.id, {
      before,
      limit: 25,
    }),

    getSalesSummary(academy.id),

    getSupportedCurrencies(),
  ])

  const orderItems = orders.items.map((order) => ({
    id: order.id,
    courseTitle: order.courseTitle,
    studentName: order.studentName ?? undefined,
    studentEmail: order.studentEmail ?? undefined,
    amountCents: order.amountCents,
    currency: order.currency,
    status: order.status,
    createdAt: order.createdAt,
  }))

  const refundableOrderIds = stripeEnabled
    ? orders.items
      .filter((order) => order.refundable)
      .map((order) => order.id)
    : []

  const statistics = [
    {
      label: "Total revenue",
      value: formatCurrency(
        summary.totalRevenueCents,
        summary.currency
      ),
      icon: Wallet,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Total orders",
      value: summary.totalOrders.toLocaleString("en-US"),
      icon: ReceiptText,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Total refunds",
      value: formatCurrency(
        summary.totalRefundsCents,
        summary.currency
      ),
      icon: RotateCcw,
      background: "bg-muted",
      color: "text-foreground",
    },
  ]

  const basePath = `/a/${encodeURIComponent(slug)}/sales`

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        title="Sales"
        description="Review course purchases, revenue and payment activity."
      />

      {!stripeEnabled && (
        <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
          <Info className="mt-0.5 size-5 shrink-0 text-foreground" />

          <div>
            <p className="text-sm font-medium text-foreground">
              Payments are currently disabled
            </p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              You can configure your sales currency while payment
              processing remains unavailable.
            </p>
          </div>
        </div>
      )}

      <section className="grid gap-5 sm:grid-cols-3">
        {statistics.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-card p-5 sm:p-6"
            >
              <div
                className={cn(
                  "inline-flex rounded-lg p-2.5",
                  item.background
                )}
              >
                <Icon
                  className={cn("size-5", item.color)}
                  strokeWidth={1.8}
                />
              </div>

              <p className="mt-5 text-sm text-muted-foreground">
                {item.label}
              </p>

              <p className="mt-1.5 break-words text-2xl font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
            </div>
          )
        })}
      </section>

      <SalesTable
        orders={orderItems}
        canRefund={stripeEnabled}
        paymentsEnabled={stripeEnabled}
        refundableOrderIds={refundableOrderIds}
        refundAction={refundAction.bind(null, slug)}
      />

      {(before || orders.nextCursor) && (
        <div className="flex items-center justify-between gap-3">
          {before ? (
            <Button asChild variant="outline">
              <Link href={basePath}>
                <ArrowLeft className="size-4" />

                Latest orders
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {orders.nextCursor && (
            <Button asChild variant="outline">
              <Link
                href={`${basePath}?before=${encodeURIComponent(orders.nextCursor)}`}
              >
                Older orders

                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      )}

      <CurrencySelector
        currency={academy.currency}
        currencies={currencies}
        canManage
        action={saveCurrency.bind(null, slug)}
      />
    </div>
  )
}
