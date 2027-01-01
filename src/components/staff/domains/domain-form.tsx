"use client"

import { useState } from "react"
import { Globe2 } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

interface DomainFormProps {
  action: FormAction
  disabled?: boolean
}

export default function DomainForm({
  action,
  disabled = false,
}: DomainFormProps) {
  const [hostname, setHostname] = useState("")

  const submitAction: FormAction = async (previous, data) => {
    data.set("hostname", hostname.trim().toLowerCase())

    const result = await action(previous, data)

    if (result && "ok" in result) {
      setHostname("")
    }

    return result
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Globe2 className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Connect a domain
          </h2>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Use your own domain for your academy website.
          </p>
        </div>
      </div>

      <ActionForm
        action={submitAction}
        submit="Add domain"
        pendingText="Adding domain..."
        disabled={disabled || !hostname.trim()}
        className="mt-6 space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="hostname">Domain name</Label>

          <Input
            id="hostname"
            name="hostname"
            value={hostname}
            onChange={(event) =>
              setHostname(event.target.value.toLowerCase())
            }
            placeholder="learn.example.com"
            maxLength={253}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            disabled={disabled}
            pattern="([a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}"
            title="Enter a valid domain without a protocol or path"
            required
          />

          <p className="text-xs leading-5 text-muted-foreground">
            Enter the hostname without https:// or a page path.
          </p>
        </div>
      </ActionForm>
    </section>
  )
}