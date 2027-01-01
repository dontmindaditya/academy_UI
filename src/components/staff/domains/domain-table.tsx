import { Globe2, Trash2 } from "lucide-react"

import EmptyState from "@/components/shared/empty-state"
import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import { Button } from "@/components/ui/button"

import DomainVerification from "./domain-verification"

import type { AcademyDomain } from "@/types/academy"
import type { ActionResult } from "@/types/action-result"

interface DomainTableProps {
  domains: AcademyDomain[]
  canManage: boolean
  verifyAction: (
    domainId: string
  ) => Promise<ActionResult | void>
  removeAction: (
    domainId: string
  ) => Promise<ActionResult | void>
  records?: Record<
    string,
    Array<{
      type: string
      name: string
      value: string
    }>
  >
}

export default function DomainTable({
  domains,
  canManage,
  verifyAction,
  removeAction,
  records = {},
}: DomainTableProps) {
  if (!domains.length) {
    return (
      <EmptyState
        icon={Globe2}
        title="No custom domains"
        description="Connect a domain to make your academy available at your own web address."
      />
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="font-semibold text-foreground">
          Connected domains
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          {domains.length} {domains.length === 1 ? "domain" : "domains"}
        </p>
      </div>

      <div className="divide-y divide-border">
        {domains.map((domain) => (
          <div key={domain.id} className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Globe2 className="size-5 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="break-all text-sm font-medium text-foreground">
                    {domain.hostname}
                  </p>

                  <div className="mt-1.5">
                    <StatusBadge
                      status={domain.verified ? "verified" : "pending"}
                      label={
                        domain.verified
                          ? "Verified"
                          : "Verification pending"
                      }
                    />
                  </div>
                </div>
              </div>

              {canManage && (
                <ConfirmDialog
                  title="Remove domain?"
                  description={`Removing ${domain.hostname} will disconnect this domain from your academy.`}
                  confirmText="Remove domain"
                  pendingText="Removing..."
                  destructive
                  confirmAction={removeAction.bind(null, domain.id)}
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${domain.hostname}`}
                      className="text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  }
                />
              )}
            </div>

            {!domain.verified && canManage && (
              <DomainVerification
                records={records[domain.id] ?? []}
                action={verifyAction.bind(null, domain.id)}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}