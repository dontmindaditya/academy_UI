import Link from "next/link"

import {
  ShieldCheck,
  ShieldAlert,
  ChevronRight,
  Mail,
  X,
  Users,
} from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"
import EmptyState from "@/components/shared/empty-state"

import { getInitials, formatDate } from "@/lib/utils"

import type {
  StaffMember,
  StaffInvitation,
} from "@/types/staff"

import type { ActionResult } from "@/types/action-result"

interface StaffTableProps {
  slug: string
  members: StaffMember[]
  invitations?: StaffInvitation[]
  canManage: boolean

  cancelInviteAction: (
    inviteId: string
  ) => Promise<ActionResult | void>
}

export default function StaffTable({
  slug,
  members,
  invitations = [],
  canManage,
  cancelInviteAction,
}: StaffTableProps) {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4">
          <h2 className="font-semibold text-foreground">
            Staff members
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {members.length} team members
          </p>
        </div>

        {!members.length ? (
          <EmptyState
            icon={Users}
            title="No staff members"
            description="Invite your team to manage the academy."
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="pl-5">Member</TableHead>
                <TableHead>Role</TableHead>

                <TableHead className="hidden md:table-cell">
                  Security
                </TableHead>

                <TableHead className="hidden lg:table-cell">
                  Joined
                </TableHead>

                <TableHead>Status</TableHead>

                <TableHead className="w-12">
                  <span className="sr-only">Open member</span>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {members.map((member) => {
                const href = `/a/${encodeURIComponent(slug)}/people/${encodeURIComponent(member.id)}`

                return (
                  <TableRow
                    key={member.id}
                    className="hover:bg-muted"
                  >
                    <TableCell className="py-4 pl-5">
                      <Link
                        href={href}
                        className="flex items-center gap-3"
                      >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground">
                          {getInitials(member.name || member.email)}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-44 truncate text-sm font-medium text-foreground">
                            {member.name}
                          </p>

                          <p className="mt-1 max-w-48 truncate text-xs text-muted-foreground">
                            {member.email}
                          </p>
                        </div>
                      </Link>
                    </TableCell>

                    <TableCell>
                      <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">
                        {member.role}
                      </span>
                    </TableCell>

                    <TableCell className="hidden md:table-cell">
                      {member.twoFactorEnabled === undefined ? (
                        <span className="text-muted-foreground">—</span>
                      ) : member.twoFactorEnabled ? (
                        <span className="flex items-center gap-1.5 text-xs text-foreground">
                          <ShieldCheck className="size-4" />
                          2FA enabled
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-amber-700">
                          <ShieldAlert className="size-4" />
                          Setup required
                        </span>
                      )}
                    </TableCell>

                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                      {member.joinedAt
                        ? formatDate(member.joinedAt)
                        : "—"}
                    </TableCell>

                    <TableCell>
                      <StatusBadge status={member.status} />
                    </TableCell>

                    <TableCell>
                      <Link
                        href={href}
                        aria-label={`View ${member.name}`}
                        className="inline-flex rounded-md p-2 text-muted-foreground hover:bg-muted"
                      >
                        <ChevronRight className="size-4" />
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </section>

      {canManage && invitations.length > 0 && (
        <section className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-semibold text-foreground">
              Pending invitations
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Invitations waiting for acceptance.
            </p>
          </div>

          <div className="divide-y divide-border">
            {invitations.map((invitation) => (
              <div
                key={invitation.id}
                className="flex items-center justify-between gap-4 p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-muted/50 p-2.5">
                    <Mail className="size-5 text-muted-foreground" />
                  </div>

                  <div className="min-w-0">
                    <p className="break-all text-sm font-medium text-foreground">
                      {invitation.email}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="capitalize">
                        {invitation.role}
                      </span>

                      {invitation.expiresAt && (
                        <span>
                          Expires {formatDate(invitation.expiresAt)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <ConfirmDialog
                  title="Cancel invitation?"
                  description={`Cancel the invitation sent to ${invitation.email}?`}
                  confirmText="Cancel invitation"
                  pendingText="Cancelling..."
                  destructive
                  confirmAction={cancelInviteAction.bind(
                    null,
                    invitation.id
                  )}
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Cancel invitation"
                      className="shrink-0 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      <X className="size-4" />
                    </Button>
                  }
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}