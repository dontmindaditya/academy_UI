import { UserMinus } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface RevokeAccessDialogProps {
  studentName: string
  courseTitle: string
  action: () => Promise<ActionResult | void>
}

export default function RevokeAccessDialog({
  studentName,
  courseTitle,
  action,
}: RevokeAccessDialogProps) {
  return (
    <ConfirmDialog
      title="Revoke course access?"
      description={`${studentName} will lose access to “${courseTitle}”. You can grant access again later.`}
      confirmText="Revoke access"
      pendingText="Revoking..."
      destructive
      confirmAction={action}
      trigger={
        <Button
          variant="outline"
          size="sm"
          className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <UserMinus className="size-4" />
          Revoke access
        </Button>
      }
    />
  )
}