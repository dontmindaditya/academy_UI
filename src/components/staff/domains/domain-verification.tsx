"use client"

import { useState, useTransition } from "react"
import { useRouter, unstable_rethrow } from "next/navigation"

import {
  Check,
  Copy,
  Loader2,
  RefreshCw,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import type { ActionResult } from "@/types/action-result"

interface DNSRecord {
  type: string
  name: string
  value: string
}

interface DomainVerificationProps {
  records: DNSRecord[]
  action: () => Promise<ActionResult | void>
}

export default function DomainVerification({
  records,
  action,
}: DomainVerificationProps) {
  const router = useRouter()

  const [pending, startTransition] = useTransition()

  const [copied, setCopied] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  async function copyValue(value: string, index: number) {
    try {
      await navigator.clipboard.writeText(value)

      setCopied(index)
      setError("")

      window.setTimeout(() => {
        setCopied((current) =>
          current === index ? null : current
        )
      }, 1800)
    } catch {
      setError("Unable to copy. Please copy the value manually.")
    }
  }

  function verify() {
    if (pending) return

    setError("")
    setMessage("")

    startTransition(async () => {
      try {
        const result = await action()

        if (result && "error" in result) {
          setError(result.error)
          return
        }

        if (result && "ok" in result) {
          setMessage(result.ok)
        }

        router.refresh()
      } catch (error) {
        unstable_rethrow(error)
        setError("Unable to check verification. Please try again.")
      }
    })
  }

  return (
    <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-4">
      <div>
        <h3 className="text-sm font-medium text-foreground">
          DNS verification
        </h3>

        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Add the required DNS records at your domain provider,
          then check verification.
        </p>
      </div>

      {records.length > 0 ? (
        <div className="space-y-3">
          {records.map((record, index) => (
            <div
              key={`${record.type}-${record.name}-${index}`}
              className="space-y-3 rounded-lg border border-border bg-card p-4"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>

                  <code className="mt-1 block text-sm text-foreground">
                    {record.type}
                  </code>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs text-muted-foreground">Name</p>

                  <code className="mt-1 block break-all text-sm text-foreground">
                    {record.name}
                  </code>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Value</p>

                <div className="mt-1 flex items-center justify-between gap-3 rounded-md bg-muted/50 p-2.5">
                  <code className="break-all text-xs text-foreground/90">
                    {record.value}
                  </code>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    aria-label="Copy DNS value"
                    onClick={() => copyValue(record.value, index)}
                  >
                    {copied === index ? (
                      <Check className="size-4 text-foreground" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          DNS instructions are currently unavailable.
        </p>
      )}

      <p className="text-xs leading-5 text-muted-foreground">
        DNS changes may take time to propagate.
      </p>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="text-sm text-foreground">
          {message}
        </p>
      )}

      <Button
        type="button"
        variant="outline"
        disabled={pending}
        onClick={verify}
        className="bg-card"
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <RefreshCw className="size-4" />
        )}

        {pending ? "Checking..." : "Check verification"}
      </Button>
    </div>
  )
}