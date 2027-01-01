"use client"

import { useState } from "react"
import { MailPlus, ShieldCheck } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

type InviteRole = "admin" | "instructor" | "support"

interface InviteStaffFormProps {
  action: FormAction
  allowedRoles?: InviteRole[]
}

const roleDescriptions: Record<InviteRole, string> = {
  admin:
    "Manage academy operations, content, students and settings, excluding owner-only billing permissions.",

  instructor:
    "Manage learning content and respond to student questions.",

  support:
    "Manage student access and respond to student questions.",
}

export default function InviteStaffForm({
  action,
  allowedRoles = ["admin", "instructor", "support"],
}: InviteStaffFormProps) {
  const [email, setEmail] = useState("")

  const [role, setRole] = useState<InviteRole>(
    allowedRoles.includes("instructor")
      ? "instructor"
      : allowedRoles[0] ?? "support"
  )

  const inviteAction: FormAction = async (previous, data) => {
    if (!allowedRoles.includes(role)) {
      return { error: "Select an available staff role." }
    }

    data.set("email", email.trim())

    const result = await action(previous, data)

    if (result && "ok" in result) {
      setEmail("")
    }

    return result
  }

  if (!allowedRoles.length) return null

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <MailPlus className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Invite staff member
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Give a team member access to your academy workspace.
          </p>
        </div>
      </div>

      <ActionForm
        action={inviteAction}
        submit="Send invitation"
        pendingText="Sending invitation..."
        disabled={!email.trim()}
        className="space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="staff-email">Email address</Label>

          <Input
            id="staff-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="instructor@example.com"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="staff-role">Staff role</Label>

          <select
            id="staff-role"
            name="role"
            value={role}
            onChange={(event) =>
              setRole(event.target.value as InviteRole)
            }
            className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm capitalize outline-none focus:border-border focus:ring-2 focus:ring-ring"
            required
          >
            {allowedRoles.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-foreground" />

          <div>
            <p className="text-sm font-medium capitalize text-foreground">
              {role} permissions
            </p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {roleDescriptions[role]}
            </p>
          </div>
        </div>
      </ActionForm>
    </section>
  )
}