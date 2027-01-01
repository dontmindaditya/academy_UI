"use client"

import { useState } from "react"
import { LockKeyhole, Users } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

interface CourseAccessSettingsProps {
  open: boolean
  canManage: boolean
  action: FormAction
}

export default function CourseAccessSettings({
  open,
  canManage,
  action,
}: CourseAccessSettingsProps) {
  const [isOpen, setIsOpen] = useState(open)

  const Icon = isOpen ? Users : LockKeyhole

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="font-semibold text-foreground">
          Course access
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose how students can join this course.
        </p>
      </div>

      <ActionForm
        action={action}
        submit="Save access settings"
        pendingText="Saving..."
        disabled={!canManage || isOpen === open}
        className="space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="open" className="text-sm">
            Allow students to join directly
          </Label>

          <Switch
            id="open"
            name="open"
            value="on"
            checked={isOpen}
            disabled={!canManage}
            onCheckedChange={setIsOpen}
            className="data-[state=checked]:bg-primary"
          />
        </div>

        <div className="flex gap-3 rounded-lg bg-muted p-4">
          <Icon className="mt-0.5 size-4 shrink-0 text-foreground" />

          <div>
            <p className="text-sm font-medium text-foreground">
              {isOpen ? "Open enrollment" : "Restricted enrollment"}
            </p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {isOpen
                ? "Students can join directly, subject to the course pricing and availability."
                : "Direct enrollment is disabled. Access must be granted through an available enrollment method."}
            </p>
          </div>
        </div>

        {!canManage && (
          <p className="text-xs text-muted-foreground">
            You do not have permission to change enrollment settings.
          </p>
        )}
      </ActionForm>
    </section>
  )
}