"use client"

import { useActionState, useState } from "react"
import { unstable_rethrow } from "next/navigation"
import { BookOpen, FileText, Wrench } from "lucide-react"

import SubmitButton from "@/components/shared/submit-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { cn } from "@/lib/utils"

import type { RedirectFormAction } from "@/types/action-result"

interface CreateCourseFormProps {
  action: RedirectFormAction
}

const contentTypes = [
  {
    value: "course",
    label: "Course",
    description: "Organize lessons into sections.",
    icon: BookOpen,
  },
  {
    value: "script",
    label: "Script",
    description: "Publish a script or code resource.",
    icon: FileText,
  },
  {
    value: "tool",
    label: "Tool",
    description: "Share a learning tool or utility.",
    icon: Wrench,
  },
] as const

export default function CreateCourseForm({
  action,
}: CreateCourseFormProps) {
  const [title, setTitle] = useState("")
  const [kind, setKind] = useState("course")

  const [state, formAction, pending] = useActionState(
    async (
      previous: { error: string } | null,
      formData: FormData
    ) => {
      try {
        const result = await action(previous, formData)

        return result ?? null
      } catch (error) {
        unstable_rethrow(error)

        return {
          error: "Unable to create the course. Please try again.",
        }
      }
    },
    null
  )

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-7"
    >
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Create new content
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Start with a title and choose a content type.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>

        <Input
          id="title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter a title"
          minLength={2}
          maxLength={120}
          required
        />

        <p className="text-right text-xs text-muted-foreground">
          {title.length}/120
        </p>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Content type
        </legend>

        <div className="grid gap-3 sm:grid-cols-3">
          {contentTypes.map((item) => {
            const Icon = item.icon
            const selected = kind === item.value

            return (
              <label
                key={item.value}
                className={cn(
                  "cursor-pointer rounded-lg border p-4 focus-within:ring-2 focus-within:ring-ring",
                  selected
                    ? "border-border bg-muted"
                    : "border-border hover:bg-muted/50"
                )}
              >
                <input
                  type="radio"
                  name="kind"
                  value={item.value}
                  checked={selected}
                  onChange={() => setKind(item.value)}
                  className="sr-only"
                />

                <Icon
                  className={cn(
                    "mb-3 size-5",
                    selected ? "text-foreground" : "text-muted-foreground"
                  )}
                />

                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </label>
            )
          })}
        </div>
      </fieldset>

      {state?.error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <SubmitButton
        disabled={pending || title.trim().length < 2}
        pendingText="Creating..."
        className="bg-primary text-primary-foreground hover:bg-primary"
      >
        Create {kind}
      </SubmitButton>
    </form>
  )
}