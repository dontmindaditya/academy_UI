import { ReceiptText } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import EmptyState from "@/components/shared/empty-state"
import StatusBadge from "@/components/shared/status-badge"

import RefundDialog from "./refund-dialog"

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/utils"

import type { SalesOrder } from "@/types/billing"
import type { ActionResult } from "@/types/action-result"

interface SalesTableProps {
  orders: SalesOrder[]
  canRefund: boolean
  paymentsEnabled?: boolean
  refundableOrderIds?: string[]

  refundAction: (
    orderId: string
  ) => Promise<ActionResult | void>
}

export default function SalesTable({
  orders,
  canRefund,
  paymentsEnabled = false,
  refundableOrderIds = [],
  refundAction,
}: SalesTableProps) {
  const refundableIds = new Set(refundableOrderIds)

  const showActions = canRefund && paymentsEnabled

  if (!orders.length) {
    return (
      <EmptyState
        icon={ReceiptText}
        title="No sales yet"
        description="Course purchases and payment details will appear here."
      />
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
        <div>
          <h2 className="font-semibold text-foreground">
            Transactions
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Review course purchases and payment status.
          </p>
        </div>

        <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
          {orders.length} orders
        </span>
      </div>

      {/* Desktop */}

      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="pl-5">Course</TableHead>

              <TableHead>Customer</TableHead>

              <TableHead>Amount</TableHead>

              <TableHead>Status</TableHead>

              <TableHead className="hidden lg:table-cell">
                Date
              </TableHead>

              {showActions && (
                <TableHead className="text-right">
                  Actions
                </TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {orders.map((order) => (
              <TableRow
                key={order.id}
                className="hover:bg-muted"
              >
                <TableCell className="py-4 pl-5">
                  <div className="max-w-56">
                    <p className="whitespace-normal break-words text-sm font-medium text-foreground">
                      {order.courseTitle}
                    </p>

                    <p
                      title={order.id}
                      className="mt-1 truncate font-mono text-xs text-muted-foreground"
                    >
                      {order.id}
                    </p>
                  </div>
                </TableCell>

                <TableCell>
                  <div className="max-w-48">
                    <p className="truncate text-sm text-foreground">
                      {order.studentName || "—"}
                    </p>

                    {order.studentEmail && (
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {order.studentEmail}
                      </p>
                    )}
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap text-sm font-medium tabular-nums text-foreground">
                  {formatCurrency(
                    order.amountCents,
                    order.currency
                  )}
                </TableCell>

                <TableCell>
                  <StatusBadge status={order.status} />
                </TableCell>

                <TableCell className="hidden whitespace-nowrap text-sm text-muted-foreground lg:table-cell">
                  {formatDateTime(order.createdAt)}
                </TableCell>

                {showActions && (
                  <TableCell className="text-right">
                    {refundableIds.has(order.id) ? (
                      <RefundDialog
                        orderId={order.id}
                        courseTitle={order.courseTitle}
                        studentName={order.studentName}
                        amountCents={order.amountCents}
                        currency={order.currency}
                        refundable
                        action={refundAction.bind(null, order.id)}
                      />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-border md:hidden">
        {orders.map((order) => (
          <article key={order.id} className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="break-words text-sm font-semibold text-foreground">
                  {order.courseTitle}
                </h3>

                <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
                  {order.id}
                </p>
              </div>

              <StatusBadge status={order.status} />
            </div>

            <div>
              <p className="text-sm text-foreground/90">
                {order.studentName || "—"}
              </p>

              {order.studentEmail && (
                <p className="mt-1 break-all text-xs text-muted-foreground">
                  {order.studentEmail}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-foreground">
                  {formatCurrency(
                    order.amountCents,
                    order.currency
                  )}
                </p>

                <time
                  dateTime={order.createdAt}
                  className="mt-1 block text-xs text-muted-foreground"
                >
                  {formatDateTime(order.createdAt)}
                </time>
              </div>

              {showActions && refundableIds.has(order.id) && (
                <RefundDialog
                  orderId={order.id}
                  courseTitle={order.courseTitle}
                  studentName={order.studentName}
                  amountCents={order.amountCents}
                  currency={order.currency}
                  refundable
                  action={refundAction.bind(null, order.id)}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}