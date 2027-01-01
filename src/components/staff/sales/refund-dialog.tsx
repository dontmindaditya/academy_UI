import { RotateCcw } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import { formatCurrency } from "@/lib/utils"

import type { ActionResult } from "@/types/action-result"

interface RefundDialogProps {
  orderId: string
  courseTitle: string
  studentName?: string | null
  amountCents: number
  currency: string
  refundable: boolean
  action: () => Promise<ActionResult | void>
}

export default function RefundDialog({
  orderId,
  courseTitle,
  studentName,
  amountCents,
  currency,
  refundable,
  action,
}: RefundDialogProps) {
  if (!refundable || amountCents <= 0) return null

  const amount = formatCurrency(amountCents, currency)

  return (
    <ConfirmDialog
      title={`Refund ${amount}?`}
      description={`Issue a full refund for “${courseTitle}”${studentName ? ` to ${studentName}` : ""}? Order ${orderId}. Review the payment details carefully before confirming.`}
      confirmText={`Refund ${amount}`}
      pendingText="Processing refund..."
      destructive
      confirmAction={action}
      trigger={
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-border text-muted-foreground hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <RotateCcw className="size-3.5" />
          Refund
        </Button>
      }
    />
  )
}