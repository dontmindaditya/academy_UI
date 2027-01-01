"use client"

import { useState } from "react"
import { Award } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

interface CertificateSettingsProps {
  enabled: boolean
  action: FormAction
}

export default function CertificateSettings({
  enabled,
  action,
}: CertificateSettingsProps) {
  const [checked, setChecked] = useState(enabled)

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Award className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Course certificate
          </h2>

          <p className="text-sm text-muted-foreground">
            Manage completion certificates.
          </p>
        </div>
      </div>

      <ActionForm
        action={action}
        submit="Save changes"
        pendingText="Saving..."
        disabled={checked === enabled}
        className="space-y-5"
      >
        <div className="flex items-start justify-between gap-5">
          <div className="space-y-1">
            <Label htmlFor="certificate">
              Enable certificates
            </Label>

            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Students can receive a certificate after meeting
              the course completion requirements.
            </p>
          </div>

          <Switch
            id="certificate"
            name="certificate"
            value="on"
            checked={checked}
            onCheckedChange={setChecked}
            className="data-[state=checked]:bg-primary"
          />
        </div>
      </ActionForm>
    </section>
  )
}