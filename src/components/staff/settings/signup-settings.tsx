"use client"

import {
  UserPlus,
  LockKeyhole,
  Users,
} from "lucide-react"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

import { cn } from "@/lib/utils"

interface SignupSettingsProps {
  enabled: boolean
  disabled?: boolean
  onChange: (enabled: boolean) => void
}

export default function SignupSettings({
  enabled,
  disabled = false,
  onChange,
}: SignupSettingsProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <UserPlus className="size-5 text-foreground" />
        </div>

        <div>
          <h3 className="font-semibold text-foreground">
            Student registration
          </h3>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Control whether new students can register directly
            through your academy website.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border p-4 sm:p-5">
        <div className="flex items-start justify-between gap-5">
          <div className="space-y-1.5">
            <Label
              htmlFor="signups-open"
              className="text-sm font-medium text-foreground"
            >
              Allow public registration
            </Label>

            <p className="max-w-lg text-sm leading-6 text-muted-foreground">
              Students can create an account using the public
              registration page.
            </p>
          </div>

          <Switch
            id="signups-open"
            name="signupsOpen"
            value="on"
            checked={enabled}
            disabled={disabled}
            onCheckedChange={onChange}
            className="shrink-0 data-[state=checked]:bg-primary"
          />
        </div>
      </div>

      <div
        className={cn(
          "flex items-start gap-3 rounded-lg p-4",
          enabled ? "bg-muted" : "bg-muted/50"
        )}
      >
        {enabled ? (
          <Users className="mt-0.5 size-5 shrink-0 text-foreground" />
        ) : (
          <LockKeyhole className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        )}

        <div>
          <p
            className={cn(
              "text-sm font-medium",
              enabled ? "text-foreground" : "text-foreground"
            )}
          >
            {enabled
              ? "Registration open"
              : "Registration closed"}
          </p>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {enabled
              ? "New students can register independently. Course enrollment remains subject to individual course access settings."
              : "Public registration is disabled. Existing students can still sign in, and authorized staff can manage memberships."}
          </p>
        </div>
      </div>
    </div>
  )
}