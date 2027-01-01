import { Eye, EyeOff } from "lucide-react"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface CourseStatusProps {
  status: "draft" | "published"
  canManage: boolean
  publishAction: () => Promise<ActionResult | void>
  unpublishAction: () => Promise<ActionResult | void>
}

export default function CourseStatus({
  status,
  canManage,
  publishAction,
  unpublishAction,
}: CourseStatusProps) {
  const published = status === "published"

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold text-foreground">
          Visibility
        </h2>

        <StatusBadge status={status} />
      </div>

      <p className="my-4 text-sm leading-6 text-muted-foreground">
        {published
          ? "This course is published and available according to its access settings."
          : "This course is currently a draft and hidden from the public catalogue."}
      </p>

      {canManage && (
        <ConfirmDialog
          title={published ? "Unpublish course?" : "Publish course?"}
          description={
            published
              ? "This will hide the course from the public catalogue."
              : "Students will be able to discover this course according to its access settings."
          }
          confirmText={published ? "Unpublish" : "Publish course"}
          pendingText={published ? "Unpublishing..." : "Publishing..."}
          destructive={false}
          confirmAction={
            published ? unpublishAction : publishAction
          }
          trigger={
            <Button
              variant={published ? "outline" : "default"}
              className={
                published
                  ? "w-full"
                  : "w-full bg-primary text-primary-foreground hover:bg-primary"
              }
            >
              {published ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}

              {published ? "Unpublish course" : "Publish course"}
            </Button>
          }
        />
      )}
    </section>
  )
}