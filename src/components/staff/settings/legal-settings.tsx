"use client"

import { useState } from "react"

import {
  FileText,
  ShieldCheck,
  Eye,
  Pencil,
  Info,
} from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"

import type { FormAction } from "@/types/action-result"

interface LegalSettingsProps {
  terms: string
  privacy: string
  startName: string
  startContact: string
  action: FormAction
  canManage: boolean
}

type LegalDocument = "terms" | "privacy"

const MAX_LENGTH = 40000

export default function LegalSettings({
  terms: initialTerms,
  privacy: initialPrivacy,
  startName,
  startContact,
  action,
  canManage,
}: LegalSettingsProps) {
  const [terms, setTerms] = useState(initialTerms)
  const [privacy, setPrivacy] = useState(initialPrivacy)

  const [activeDocument, setActiveDocument] =
    useState<LegalDocument>("terms")

  const [preview, setPreview] = useState(false)

  const hasChanges =
    terms !== initialTerms ||
    privacy !== initialPrivacy

  const documents = [
    {
      id: "terms",
      title: "Terms of service",
      icon: FileText,
    },
    {
      id: "privacy",
      title: "Privacy policy",
      icon: ShieldCheck,
    },
  ] as const

  const activeTitle =
    activeDocument === "terms"
      ? "Terms of service"
      : "Privacy policy"

  const activeValue =
    activeDocument === "terms" ? terms : privacy

  const saveLegal: FormAction = async (previous, data) => {
    if (!canManage) {
      return {
        error: "You do not have permission to edit legal documents.",
      }
    }

    if (
      terms.length > MAX_LENGTH ||
      privacy.length > MAX_LENGTH
    ) {
      return {
        error: "Each document must be within 40,000 characters.",
      }
    }

    data.set("terms", terms)
    data.set("privacy", privacy)
    data.set("startName", startName)
    data.set("startContact", startContact)

    return action(previous, data)
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-muted p-2.5">
            <ShieldCheck className="size-5 text-foreground" />
          </div>

          <div>
            <h2 className="font-semibold text-foreground">
              Legal documents
            </h2>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Manage the terms of service and privacy policy
              displayed on your academy website.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <ActionForm
          action={saveLegal}
          submit="Save legal documents"
          pendingText="Saving documents..."
          disabled={!canManage || !hasChanges}
          className="space-y-6"
          buttonClassName="bg-primary text-primary-foreground hover:bg-primary"
        >
          <input
            type="hidden"
            name="startName"
            value={startName}
          />

          <input
            type="hidden"
            name="startContact"
            value={startContact}
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {documents.map((document) => {
                const Icon = document.icon

                return (
                  <button
                    key={document.id}
                    type="button"
                    aria-pressed={activeDocument === document.id}
                    onClick={() => {
                      setActiveDocument(document.id)
                      setPreview(false)
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium",
                      activeDocument === document.id
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/50"
                    )}
                  >
                    <Icon className="size-4" />

                    {document.title}
                  </button>
                )
              })}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPreview(!preview)}
            >
              {preview ? (
                <>
                  <Pencil className="size-4" />
                  Edit
                </>
              ) : (
                <>
                  <Eye className="size-4" />
                  Preview
                </>
              )}
            </Button>
          </div>

          {preview ? (
            <article className="min-h-96 rounded-lg border border-border bg-card p-5 sm:p-8">
              <div className="mx-auto max-w-3xl">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {activeTitle}
                </h3>

                {activeValue.trim() ? (
                  <div className="mt-6 whitespace-pre-wrap break-words text-sm leading-7 text-foreground/90">
                    {activeValue}
                  </div>
                ) : (
                  <p className="mt-6 text-sm text-muted-foreground">
                    No content available for preview.
                  </p>
                )}
              </div>
            </article>
          ) : (
            <div className="space-y-3">
              <Label htmlFor="legal-document">
                {activeTitle}
              </Label>

              <Textarea
                key={activeDocument}
                id="legal-document"
                value={activeValue}
                onChange={(event) => {
                  if (activeDocument === "terms") {
                    setTerms(event.target.value)
                  } else {
                    setPrivacy(event.target.value)
                  }
                }}
                placeholder={
                  activeDocument === "terms"
                    ? "Enter your academy's terms of service..."
                    : "Enter your academy's privacy policy..."
                }
                maxLength={MAX_LENGTH}
                disabled={!canManage}
                rows={20}
                className="min-h-96 resize-y px-4 py-4 text-sm leading-7"
              />

              <div className="flex justify-between gap-3 text-xs text-muted-foreground">
                <span>Plain text</span>

                <span>
                  {activeValue.length.toLocaleString()}/40,000
                </span>
              </div>
            </div>
          )}

          <input type="hidden" name="terms" value={terms} />

          <input
            type="hidden"
            name="privacy"
            value={privacy}
          />

          <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
            <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

            <p className="text-sm leading-6 text-muted-foreground">
              Both documents are saved together. Review your academy
              name, contact details and policies before publishing changes.
            </p>
          </div>

          {hasChanges && (
            <p className="text-xs font-medium text-amber-700">
              You have unsaved changes.
            </p>
          )}

          {!canManage && (
            <p className="text-sm text-muted-foreground">
              You have read-only access to these documents.
            </p>
          )}
        </ActionForm>
      </div>
    </section>
  )
}