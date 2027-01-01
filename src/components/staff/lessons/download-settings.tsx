"use client"

import { useState, useTransition } from "react"
import { useRouter, unstable_rethrow } from "next/navigation"
import { Download, Info, Loader2 } from "lucide-react"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

import type { ActionResult } from "@/types/action-result"

interface DownloadSettingsProps {
  fileId: string
  enabled: boolean
  disabled?: boolean
  action: (enabled: boolean) => Promise<ActionResult | void>
}

export default function DownloadSettings({
  fileId,
  enabled,
  disabled = false,
  action,
}: DownloadSettingsProps) {
  const router = useRouter()

  const [pending, startTransition] = useTransition()
  const [error, setError] = useState("")

  function handleChange(checked: boolean) {
    if (pending || disabled) return

    setError("")

    startTransition(async () => {
      try {
        const result = await action(checked)

        if (result && "error" in result) {
          setError(result.error)
          return
        }

        router.refresh()
      } catch (error) {
        unstable_rethrow(error)
        setError("Unable to update download settings.")
      }
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <Label
          htmlFor={`download-${fileId}`}
          className="flex items-center gap-2 text-sm text-foreground/90"
        >
          <Download className="size-4 text-muted-foreground" />
          Allow downloads
        </Label>

        <div className="flex items-center gap-2">
          {pending && (
            <Loader2 className="size-4 animate-spin text-muted-foreground" />
          )}

          <Switch
            id={`download-${fileId}`}
            checked={enabled}
            disabled={disabled || pending}
            onCheckedChange={handleChange}
            className="data-[state=checked]:bg-primary"
          />
        </div>
      </div>

      {enabled && (
        <div className="flex gap-2 rounded-lg bg-amber-50 p-3">
          <Info className="mt-0.5 size-4 shrink-0 text-amber-700" />

          <p className="text-xs leading-5 text-amber-800">
            Downloaded files can be copied and shared outside
            your academy. Disabling downloads later cannot revoke
            existing copies.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}