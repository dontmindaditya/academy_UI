"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import type { ManagedLesson } from "@/types/lesson"
import type { FormAction } from "@/types/action-result"

interface LessonFormProps {
  lesson: ManagedLesson
  action: FormAction
  disabled?: boolean
}

export default function LessonForm({
  lesson,
  action,
  disabled = false,
}: LessonFormProps) {
  const [title, setTitle] = useState(lesson.title)
  const [body, setBody] = useState(lesson.body ?? "")
  const [published, setPublished] = useState(lesson.published)

  const hasChanges =
    title !== lesson.title ||
    body !== (lesson.body ?? "") ||
    published !== lesson.published

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="font-semibold text-foreground">
          Lesson details
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Write the content students will see in this lesson.
        </p>
      </div>

      <ActionForm
        action={action}
        submit="Save lesson"
        pendingText="Saving..."
        disabled={disabled || !hasChanges || title.trim().length < 2}
        className="space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="lesson-title">Lesson title</Label>

          <Input
            id="lesson-title"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Introduction to the lesson"
            minLength={2}
            maxLength={160}
            disabled={disabled}
            required
          />

          <p className="text-right text-xs text-muted-foreground">
            {title.length}/160
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lesson-body">Lesson content</Label>

          <Textarea
            id="lesson-body"
            name="body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Write your explanation, examples and learning instructions here..."
            rows={14}
            maxLength={20000}
            disabled={disabled}
            className="min-h-72 resize-y px-4 py-3 text-sm leading-7"
          />

          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <span>Optional for video-only lessons</span>

            <span>{body.length.toLocaleString()}/20,000</span>
          </div>
        </div>

        <div className="flex items-start justify-between gap-5 rounded-lg border border-border p-4">
          <div className="flex items-start gap-3">
            {published ? (
              <Eye className="mt-0.5 size-5 text-foreground" />
            ) : (
              <EyeOff className="mt-0.5 size-5 text-muted-foreground" />
            )}

            <div>
              <Label htmlFor="lesson-published">
                Publish lesson
              </Label>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {published
                  ? "Students with course access can view this lesson."
                  : "Keep this lesson hidden while you prepare it."}
              </p>
            </div>
          </div>

          <Switch
            id="lesson-published"
            name="published"
            value="on"
            checked={published}
            onCheckedChange={setPublished}
            disabled={disabled}
            className="data-[state=checked]:bg-primary"
          />
        </div>
      </ActionForm>
    </section>
  )
}