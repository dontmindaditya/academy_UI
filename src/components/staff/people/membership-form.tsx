"use client"

import { useState } from "react"
import { ShieldCheck, AlertTriangle } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

interface MembershipFormProps {
  role: string
  status: "active" | "blocked"
  allowedRoles?: string[]
  canManage: boolean
  action: FormAction
}

const selectClassName =
  "h-10 w-full rounded-md border border-border bg-card px-3 text-sm capitalize text-foreground outline-none focus:border-border focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:bg-muted/50 disabled:text-muted-foreground"

export default function MembershipForm({
  role,
  status,
  allowedRoles = [],
  canManage,
  action,
}: MembershipFormProps) {
  const [selectedRole, setSelectedRole] = useState(role)

  const [selectedStatus, setSelectedStatus] = useState<
    "active" | "blocked"
  >(status)

  const changed =
    selectedRole !== role || selectedStatus !== status

  const updateAction: FormAction = async (previous, data) => {
    if (!canManage) {
      return { error: "You cannot modify this membership." }
    }

    if (selectedRole === role) {
      data.delete("role")
    } else if (!allowedRoles.includes(selectedRole)) {
      return { error: "This role is unavailable." }
    }

    if (selectedStatus === status) {
      data.delete("status")
    }

    return action(previous, data)
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <ShieldCheck className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Membership settings
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage this member's role and academy access.
          </p>
        </div>
      </div>

      <ActionForm
        action={updateAction}
        submit="Save membership"
        pendingText="Updating..."
        disabled={!canManage || !changed}
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="member-role">Role</Label>

            <select
              id="member-role"
              name="role"
              value={selectedRole}
              onChange={(event) =>
                setSelectedRole(event.target.value)
              }
              disabled={!canManage || !allowedRoles.length}
              className={selectClassName}
            >
              {Array.from(new Set([role, ...allowedRoles])).map(
                (item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="member-status">Account status</Label>

            <select
              id="member-status"
              name="status"
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(
                  event.target.value as "active" | "blocked"
                )
              }
              disabled={!canManage}
              className={selectClassName}
            >
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>

        {selectedStatus === "blocked" && (
          <div className="flex gap-3 rounded-lg bg-amber-50 p-4">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" />

            <p className="text-sm leading-6 text-amber-800">
              A blocked member cannot access this academy until
              their membership is reactivated.
            </p>
          </div>
        )}

        {!canManage && (
          <p className="text-xs text-muted-foreground">
            You do not have permission to modify this membership.
          </p>
        )}
      </ActionForm>
    </section>
  )
}