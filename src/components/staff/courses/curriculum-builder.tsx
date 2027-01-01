"use client"

import { useState } from "react"
import { BookOpen, Plus } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import SectionEditor from "./section-editor"

import type { LessonSection } from "@/types/lesson"
import type {
  ActionResult,
  FormAction,
} from "@/types/action-result"

interface CurriculumBuilderProps {
  slug: string
  courseId: string
  sections: LessonSection[]
  addSectionAction: FormAction

  renameSectionAction: (
    sectionId: string,
    previous: ActionResult | null,
    data: FormData
  ) => Promise<ActionResult>

  deleteSectionAction: (
    sectionId: string
  ) => Promise<ActionResult | void>

  addLessonAction: (
    sectionId: string,
    previous: ActionResult | null,
    data: FormData
  ) => Promise<{ error: string } | void>

  moveItemAction: (
    kind: "section" | "lesson",
    itemId: string,
    by: -1 | 1
  ) => Promise<void>
}

export default function CurriculumBuilder({
  slug,
  courseId,
  sections,
  addSectionAction,
  renameSectionAction,
  deleteSectionAction,
  addLessonAction,
  moveItemAction,
}: CurriculumBuilderProps) {
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState("")

  const lessonCount = sections.reduce(
    (total, section) => total + section.lessons.length,
    0
  )

  const createSection: FormAction = async (previous, data) => {
    const result = await addSectionAction(previous, data)

    if (result && "ok" in result) {
      setTitle("")
      setShowForm(false)
    }

    return result
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Curriculum
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {sections.length} sections · {lessonCount} lessons
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setShowForm(true)}
          disabled={showForm}
        >
          <Plus className="size-4" />
          Add section
        </Button>
      </div>

      {sections.length === 0 && !showForm && (
        <div className="rounded-xl border border-dashed border-input bg-card px-5 py-12 text-center">
          <BookOpen className="mx-auto size-7 text-muted-foreground" />

          <h3 className="mt-4 font-medium text-foreground">
            Start building your curriculum
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Add a section to organize your first lessons.
          </p>
        </div>
      )}

      {sections.map((section, index) => (
        <SectionEditor
          key={section.id}
          slug={slug}
          courseId={courseId}
          section={section}
          index={index}
          total={sections.length}
          renameAction={renameSectionAction.bind(null, section.id)}
          deleteAction={deleteSectionAction.bind(null, section.id)}
          addLessonAction={addLessonAction.bind(null, section.id)}
          moveItemAction={moveItemAction}
        />
      ))}

      {showForm && (
        <div className="rounded-xl border border-border bg-card p-5">
          <ActionForm
            action={createSection}
            submit="Create section"
            pendingText="Creating..."
            disabled={title.trim().length < 2}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="section-title">Section title</Label>

              <Input
                id="section-title"
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Getting started"
                minLength={2}
                maxLength={120}
                autoFocus
                required
              />
            </div>

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setShowForm(false)
                setTitle("")
              }}
            >
              Cancel
            </Button>
          </ActionForm>
        </div>
      )}
    </section>
  )
}