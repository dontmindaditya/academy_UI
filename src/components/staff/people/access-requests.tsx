import { Check, X, Inbox } from "lucide-react"

import { Button } from "@/components/ui/button"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import EmptyState from "@/components/shared/empty-state"
import StatusBadge from "@/components/shared/status-badge"

import { formatDateTime, getInitials } from "@/lib/utils"

import type { AccessRequest } from "@/types/staff"
import type { ActionResult } from "@/types/action-result"

interface AccessRequestsProps {
  requests: AccessRequest[]
  canManage: boolean

  answerAction: (
    userId: string,
    courseId: string,
    approved: boolean
  ) => Promise<ActionResult | void>
}

export default function AccessRequests({
  requests,
  canManage,
  answerAction,
}: AccessRequestsProps) {
  if (!requests.length) {
    return (
      <EmptyState
        icon={Inbox}
        title="No access requests"
        description="Student requests for course access will appear here."
      />
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="font-semibold text-foreground">
          Access requests
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Review student requests for restricted courses.
        </p>
      </div>

      <div className="divide-y divide-border">
        {requests.map((request) => (
          <article
            key={`${request.userId}-${request.courseId}`}
            className="space-y-4 p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                  {getInitials(
                    request.studentName || request.studentEmail
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="break-words text-sm font-semibold text-foreground">
                    {request.studentName}
                  </h3>

                  <p className="mt-1 break-all text-xs text-muted-foreground">
                    {request.studentEmail}
                  </p>
                </div>
              </div>

              <StatusBadge
                status={
                  request.status === "open"
                    ? "pending"
                    : "declined"
                }
              />
            </div>

            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-xs text-muted-foreground">
                Requested course
              </p>

              <p className="mt-1 text-sm font-medium text-foreground">
                {request.courseTitle}
              </p>

              {request.note && (
                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">
                  {request.note}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <time
                dateTime={request.at}
                className="text-xs text-muted-foreground"
              >
                {formatDateTime(request.at)}
              </time>

              {canManage && request.status === "open" && (
                <div className="flex gap-2">
                  <ConfirmDialog
                    title="Decline request?"
                    description={`Decline ${request.studentName}'s request for ${request.courseTitle}?`}
                    confirmText="Decline request"
                    pendingText="Declining..."
                    destructive
                    confirmAction={answerAction.bind(
                      null,
                      request.userId,
                      request.courseId,
                      false
                    )}
                    trigger={
                      <Button variant="outline" size="sm">
                        <X className="size-4" />
                        Decline
                      </Button>
                    }
                  />

                  <ConfirmDialog
                    title="Approve access?"
                    description={`Grant ${request.studentName} access to ${request.courseTitle}?`}
                    confirmText="Approve access"
                    pendingText="Approving..."
                    destructive={false}
                    confirmAction={answerAction.bind(
                      null,
                      request.userId,
                      request.courseId,
                      true
                    )}
                    trigger={
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary"
                      >
                        <Check className="size-4" />
                        Approve
                      </Button>
                    }
                  />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}