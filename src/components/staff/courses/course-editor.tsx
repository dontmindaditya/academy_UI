"use client"

import { useState } from "react"

import ActionForm from "@/components/shared/action-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import type { ManagedCourse } from "@/types/course"
import type { FormAction } from "@/types/action-result"

interface CourseEditorProps {
  course: ManagedCourse
  action: FormAction
}

const selectClassName =
  "h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-border focus:ring-2 focus:ring-ring"

export default function CourseEditor({
  course,
  action,
}: CourseEditorProps) {
  const [title, setTitle] = useState(course.title)
  const [slug, setSlug] = useState(course.slug)
  const [summary, setSummary] = useState(course.summary ?? "")
  const [description, setDescription] = useState(
    course.description ?? ""
  )
  const [category, setCategory] = useState(course.category ?? "")
  const [kind, setKind] = useState<string>(course.kind)
  const [level, setLevel] = useState<string>(course.level)

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Course information
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Update the details students see on your course page.
        </p>
      </div>

      <ActionForm
        action={action}
        submit="Save changes"
        pendingText="Saving..."
        className="space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="title">Course title</Label>

          <Input
            id="title"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Introduction to computer science"
            minLength={2}
            maxLength={120}
            required
          />

          <p className="text-right text-xs text-muted-foreground">
            {title.length}/120
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Course URL</Label>

          <div className="flex overflow-hidden rounded-md border border-border focus-within:border-border">
            <span className="flex items-center bg-muted/50 px-3 text-sm text-muted-foreground">
              /courses/
            </span>

            <input
              id="slug"
              name="slug"
              value={slug}
              onChange={(event) =>
                setSlug(event.target.value.toLowerCase())
              }
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              minLength={3}
              maxLength={80}
              required
              className="h-10 min-w-0 flex-1 px-3 text-sm outline-none"
            />
          </div>

          <p className="text-xs leading-5 text-muted-foreground">
            Use lowercase letters, numbers and hyphens.
            Changing this may affect existing links.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary">Short description</Label>

          <Textarea
            id="summary"
            name="summary"
            rows={3}
            maxLength={160}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="Describe what students will learn."
            className="resize-y"
          />

          <p className="text-right text-xs text-muted-foreground">
            {summary.length}/160
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Full description</Label>

          <Textarea
            id="description"
            name="description"
            rows={9}
            maxLength={5000}
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Explain the curriculum, learning outcomes and prerequisites."
            className="min-h-48 resize-y leading-6"
          />

          <p className="text-right text-xs text-muted-foreground">
            {description.length}/5000
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="kind">Content type</Label>

            <select
              id="kind"
              name="kind"
              value={kind}
              onChange={(event) => setKind(event.target.value)}
              className={selectClassName}
            >
              <option value="course">Course</option>
              <option value="script">Script</option>
              <option value="tool">Tool</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="level">Difficulty level</Label>

            <select
              id="level"
              name="level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className={selectClassName}
            >
              <option value="all">All levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>

          <Input
            id="category"
            name="category"
            value={category}
            maxLength={40}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Computer science"
          />
        </div>
      </ActionForm>
    </section>
  )
}