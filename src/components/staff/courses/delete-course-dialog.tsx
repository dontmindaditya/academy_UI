import { Trash2 } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface DeleteCourseDialogProps {
  title: string
  action: () => Promise<ActionResult | void>
}

export default function DeleteCourseDialog({
  title,
  action,
}: DeleteCourseDialogProps) {
  return (
    <section className="rounded-xl border border-red-200 bg-card p-5 sm:p-6">
      <h2 className="font-semibold text-foreground">
        Delete course
      </h2>

      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
        Permanently remove this course. Review its lessons,
        resources and student access before continuing.
      </p>

      <div className="mt-5">
        <ConfirmDialog
          title="Delete this course?"
          description={`You are about to permanently delete “${title}”. This action cannot be undone.`}
          confirmText="Delete permanently"
          pendingText="Deleting..."
          destructive
          confirmAction={action}
          trigger={
            <Button
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="size-4" />
              Delete course
            </Button>
          }
        />
      </div>
    </section>
  )
}