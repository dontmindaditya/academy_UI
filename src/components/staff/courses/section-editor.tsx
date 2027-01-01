"use client"

import Link from "next/link"
import { useActionState, useState } from "react"
import { unstable_rethrow } from "next/navigation"

import {
  ChevronDown,
  FileText,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import ConfirmDialog from "@/components/shared/confirm-dialog"
import SubmitButton from "@/components/shared/submit-button"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import ReorderControls from "./reorder-controls"

import { cn } from "@/lib/utils"

import type { LessonSection } from "@/types/lesson"
import type {
  ActionResult,
  FormAction,
  RedirectFormAction,
} from "@/types/action-result"

interface SectionEditorProps {
  slug: string
  courseId: string
  section: LessonSection
  index: number
  total: number
  renameAction: FormAction
  deleteAction: () => Promise<ActionResult | void>
  addLessonAction: RedirectFormAction
  moveItemAction: (
    kind: "section" | "lesson",
    itemId: string,
    by: -1 | 1
  ) => Promise<void>
}

export default function SectionEditor({
  slug,
  courseId,
  section,
  index,
  total,
  renameAction,
  deleteAction,
  addLessonAction,
  moveItemAction,
}: SectionEditorProps) {
  const [expanded, setExpanded] = useState(true)
  const [editing, setEditing] = useState(false)
  const [adding, setAdding] = useState(false)

  const [title, setTitle] = useState(section.title)
  const [lessonTitle, setLessonTitle] = useState("")

  const saveTitle: FormAction = async (previous, data) => {
    const result = await renameAction(previous, data)

    if (result && "ok" in result) {
      setEditing(false)
    }

    return result
  }

  const [lessonState, createLesson, pending] = useActionState(
    async (
      previous: { error: string } | null,
      data: FormData
    ) => {
      try {
        const result = await addLessonAction(previous, data)

        return result ?? null
      } catch (error) {
        unstable_rethrow(error)

        return {
          error: "Unable to create the lesson.",
        }
      }
    },
    null
  )

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-muted/50 px-4 py-3">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`section-${section.id}`}
          onClick={() => setExpanded(!expanded)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted-foreground",
              !expanded && "-rotate-90"
            )}
          />

          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              Section {index + 1}
            </p>

            <h3 className="break-words text-sm font-semibold text-foreground">
              {section.title}
            </h3>
          </div>
        </button>

        <div className="flex items-center gap-1">
          <ReorderControls
            index={index}
            total={total}
            label={section.title}
            action={moveItemAction.bind(null, "section", section.id)}
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground"
            aria-label="Rename section"
            onClick={() => {
              setEditing(true)
              setExpanded(true)
            }}
          >
            <Pencil className="size-4" />
          </Button>

          <ConfirmDialog
            title="Delete section?"
            description={`Delete “${section.title}”? Review the lessons inside this section before continuing.`}
            confirmText="Delete section"
            pendingText="Deleting..."
            destructive
            confirmAction={deleteAction}
            trigger={
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                aria-label="Delete section"
              >
                <Trash2 className="size-4" />
              </Button>
            }
          />
        </div>
      </header>

      <div id={`section-${section.id}`} hidden={!expanded}>
        {editing && (
          <ActionForm
            action={saveTitle}
            submit="Save title"
            pendingText="Saving..."
            className="space-y-3 border-b p-4"
          >
            <Label htmlFor={`rename-${section.id}`}>
              Section title
            </Label>

            <Input
              id={`rename-${section.id}`}
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              minLength={2}
              maxLength={120}
              required
            />

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setTitle(section.title)
                setEditing(false)
              }}
            >
              Cancel
            </Button>
          </ActionForm>
        )}

        <div className="divide-y divide-border">
          {section.lessons.map((lesson, lessonIndex) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <Link
                href={`/a/${encodeURIComponent(slug)}/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lesson.id)}`}
                className="flex min-w-0 items-center gap-3 text-sm text-foreground/90 hover:text-foreground"
              >
                <FileText className="size-4 shrink-0 text-muted-foreground" />

                <span className="break-words">
                  {lesson.title}
                </span>
              </Link>

              <ReorderControls
                index={lessonIndex}
                total={section.lessons.length}
                label={lesson.title}
                action={moveItemAction.bind(
                  null,
                  "lesson",
                  lesson.id
                )}
              />
            </div>
          ))}

          {section.lessons.length === 0 && (
            <p className="px-4 py-5 text-sm text-muted-foreground">
              No lessons in this section.
            </p>
          )}
        </div>

        <div className="border-t border-border p-4">
          {adding ? (
            <form action={createLesson} className="space-y-3">
              <Label htmlFor={`lesson-${section.id}`}>
                Lesson title
              </Label>

              <Input
                id={`lesson-${section.id}`}
                name="title"
                value={lessonTitle}
                onChange={(event) =>
                  setLessonTitle(event.target.value)
                }
                minLength={2}
                maxLength={160}
                placeholder="Enter lesson title"
                autoFocus
                required
              />

              {lessonState?.error && (
                <p role="alert" className="text-sm text-red-600">
                  {lessonState.error}
                </p>
              )}

              <div className="flex gap-2">
                <SubmitButton
                  disabled={pending || lessonTitle.trim().length < 2}
                  pendingText="Creating..."
                >
                  Create lesson
                </SubmitButton>

                <Button
                  type="button"
                  variant="ghost"
                  disabled={pending}
                  onClick={() => {
                    setAdding(false)
                    setLessonTitle("")
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <Button
              type="button"
              variant="ghost"
              className="text-foreground hover:bg-muted"
              onClick={() => setAdding(true)}
            >
              <Plus className="size-4" />
              Add lesson
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}