import { Trash2 } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface ModerationActionsProps {
  kind: "question" | "reply"
  canModerate: boolean
  action: () => Promise<ActionResult | void>
}

export default function ModerationActions({
  kind,
  canModerate,
  action,
}: ModerationActionsProps) {
  if (!canModerate) return null

  const isQuestion = kind === "question"

  return (
    <ConfirmDialog
      title={isQuestion ? "Delete question?" : "Delete reply?"}
      description={
        isQuestion
          ? "This will permanently remove the question and its associated discussion. This action cannot be undone."
          : "This reply will be permanently removed from the discussion."
      }
      confirmText={isQuestion ? "Delete question" : "Delete reply"}
      pendingText="Deleting..."
      destructive
      confirmAction={action}
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isQuestion ? "Delete question" : "Delete reply"}
          className="size-8 shrink-0 text-muted-foreground hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="size-4" />
        </Button>
      }
    />
  )
}