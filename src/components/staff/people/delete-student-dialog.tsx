import { Trash2 } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface DeleteStudentDialogProps {
  studentName: string
  studentEmail: string
  action: () => Promise<ActionResult | void>
  compact?: boolean
}

export default function DeleteStudentDialog({
  studentName,
  studentEmail,
  action,
  compact = false,
}: DeleteStudentDialogProps) {
  const dialog = (
    <ConfirmDialog
      title="Permanently delete student?"
      description={`You are about to delete ${studentName} (${studentEmail}) from this academy. This action cannot be undone. Review their enrollments and records before continuing.`}
      confirmText="Delete student"
      pendingText="Deleting..."
      destructive
      confirmAction={action}
      trigger={
        <Button
          variant="outline"
          size={compact ? "icon" : "default"}
          aria-label={`Delete ${studentName}`}
          className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="size-4" />

          {!compact && "Delete student"}
        </Button>
      }
    />
  )

  if (compact) return dialog

  return (
    <section className="rounded-xl border border-red-200 bg-card p-5 sm:p-6">
      <h2 className="font-semibold text-foreground">
        Delete student
      </h2>

      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
        Permanently remove this student from your academy.
        If you only need to prevent access temporarily,
        use the membership settings to block the student.
      </p>

      <div className="mt-5">{dialog}</div>
    </section>
  )
}