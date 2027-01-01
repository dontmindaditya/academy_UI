"use client"

import { useState, useTransition } from "react"
import { useRouter, unstable_rethrow } from "next/navigation"

import {
  Mail,
  RefreshCw,
  Loader2,
  Trash2,
} from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import type { AcademyEmailSender } from "@/types/academy"
import type {
  ActionResult,
  FormAction,
} from "@/types/action-result"

interface EmailSenderFormProps {
  sender?: AcademyEmailSender | null
  addAction: FormAction
  checkAction: () => Promise<ActionResult | void>
  removeAction: () => Promise<ActionResult | void>
  canManage: boolean
}

export default function EmailSenderForm({
  sender,
  addAction,
  checkAction,
  removeAction,
  canManage,
}: EmailSenderFormProps) {
  const router = useRouter()

  const [address, setAddress] = useState("")
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [pending, startTransition] = useTransition()

  function checkVerification() {
    if (pending || !canManage) return

    setError("")
    setMessage("")

    startTransition(async () => {
      try {
        const result = await checkAction()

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
        setError("Unable to check sender verification.")
      }
    })
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Mail className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Email sender
          </h2>

          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Manage the sender address used for academy emails.
          </p>
        </div>
      </div>

      {sender ? (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-4">
            <div className="min-w-0">
              <p className="break-all text-sm font-medium text-foreground">
                {sender.address}
              </p>

              <div className="mt-2">
                <StatusBadge
                  status={sender.verified ? "verified" : "pending"}
                  label={
                    sender.verified
                      ? "Verified sender"
                      : "Awaiting verification"
                  }
                />
              </div>
            </div>

            {canManage && (
              <ConfirmDialog
                title="Remove email sender?"
                description={`Remove ${sender.address} from your academy's email configuration?`}
                confirmText="Remove sender"
                pendingText="Removing..."
                destructive
                confirmAction={removeAction}
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Remove sender"
                    className="text-muted-foreground hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                }
              />
            )}
          </div>

          {!sender.verified && canManage && (
            <>
              <p className="text-sm leading-6 text-muted-foreground">
                Complete the sender verification process and
                check the status again.
              </p>

              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={checkVerification}
              >
                {pending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <RefreshCw className="size-4" />
                )}

                {pending ? "Checking..." : "Check verification"}
              </Button>
            </>
          )}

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
        </div>
      ) : canManage ? (
        <ActionForm
          action={addAction}
          submit="Add sender"
          pendingText="Adding..."
          disabled={!address.trim()}
          className="mt-6 space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="address">Sender email address</Label>

            <Input
              id="address"
              name="address"
              type="email"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="hello@example.com"
              autoComplete="email"
              maxLength={254}
              required
            />

            <p className="text-xs leading-5 text-muted-foreground">
              Use an email address you own and can verify.
            </p>
          </div>
        </ActionForm>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">
          No custom email sender configured.
        </p>
      )}
    </section>
  )
}