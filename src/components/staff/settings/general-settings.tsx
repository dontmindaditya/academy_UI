"use client"

import { useState } from "react"
import { GraduationCap, Globe2 } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import SignupSettings from "./signup-settings"

import type { Academy } from "@/types/academy"
import type { FormAction } from "@/types/action-result"

interface GeneralSettingsProps {
  academy: Pick<Academy, "name" | "slug" | "signupsOpen">
  academyUrl?: string
  action: FormAction
  canManage: boolean
}

export default function GeneralSettings({
  academy,
  academyUrl,
  action,
  canManage,
}: GeneralSettingsProps) {
  const [name, setName] = useState(academy.name)

  const [signupsOpen, setSignupsOpen] = useState(
    academy.signupsOpen
  )

  const hasChanges =
    name.trim() !== academy.name ||
    signupsOpen !== academy.signupsOpen

  const validName =
    name.trim().length >= 2 &&
    name.trim().length <= 80

  const saveSettings: FormAction = async (previous, data) => {
    if (!canManage) {
      return {
        error: "You do not have permission to update settings.",
      }
    }

    if (!validName) {
      return {
        error: "Academy name must contain 2 to 80 characters.",
      }
    }

    data.set("name", name.trim())

    if (signupsOpen) {
      data.set("signupsOpen", "on")
    } else {
      data.delete("signupsOpen")
    }

    return action(previous, data)
  }

  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-muted p-2.5">
            <GraduationCap className="size-5 text-foreground" />
          </div>

          <div>
            <h2 className="font-semibold text-foreground">
              General settings
            </h2>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Manage your academy identity and student registration.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <ActionForm
          action={saveSettings}
          submit="Save changes"
          pendingText="Saving changes..."
          disabled={!canManage || !hasChanges || !validName}
          className="space-y-6"
          buttonClassName="bg-primary text-primary-foreground hover:bg-primary"
        >
          <div className="space-y-2">
            <Label htmlFor="academy-name">
              Academy name
            </Label>

            <Input
              id="academy-name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="ScholarOak Academy"
              minLength={2}
              maxLength={80}
              disabled={!canManage}
              required
              className="max-w-xl"
            />

            <div className="flex max-w-xl justify-between gap-3 text-xs text-muted-foreground">
              <span>
                Displayed throughout your academy.
              </span>

              <span>{name.length}/80</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="academy-slug">
              Academy identifier
            </Label>

            <Input
              id="academy-slug"
              value={academy.slug}
              readOnly
              className="max-w-xl cursor-default bg-muted/50 text-muted-foreground"
            />

            <p className="text-xs leading-5 text-muted-foreground">
              This identifier is managed by the platform.
            </p>
          </div>

          {academyUrl && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                Academy website
              </p>

              <div className="flex max-w-xl items-center gap-3 rounded-lg border border-border bg-muted/50 px-4 py-3">
                <Globe2 className="size-4 shrink-0 text-muted-foreground" />

                <span className="break-all text-sm text-muted-foreground">
                  {academyUrl}
                </span>
              </div>
            </div>
          )}

          <div className="border-t border-border pt-6">
            <SignupSettings
              enabled={signupsOpen}
              onChange={setSignupsOpen}
              disabled={!canManage}
            />
          </div>

          {!canManage && (
            <p className="text-sm text-muted-foreground">
              You have read-only access to these settings.
            </p>
          )}
        </ActionForm>
      </div>
    </section>
  )
}