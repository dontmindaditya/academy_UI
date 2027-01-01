"use client"

import { useState } from "react"
import { BookOpen, CalendarDays } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import type { FormAction } from "@/types/action-result"

interface CourseOption {
  id: string
  title: string
}

interface GrantAccessFormProps {
  courses: CourseOption[]
  action: FormAction
  minimumDate?: string
}

export default function GrantAccessForm({
  courses,
  action,
  minimumDate,
}: GrantAccessFormProps) {
  const [courseId, setCourseId] = useState("")
  const [until, setUntil] = useState("")

  const grantAction: FormAction = async (previous, data) => {
    const result = await action(previous, data)

    if (result && "ok" in result) {
      setCourseId("")
      setUntil("")
    }

    return result
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <BookOpen className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Grant course access
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Enroll this student in a course.
          </p>
        </div>
      </div>

      {!courses.length ? (
        <p className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
          No courses available to grant.
        </p>
      ) : (
        <ActionForm
          action={grantAction}
          submit="Grant access"
          pendingText="Granting access..."
          disabled={!courseId}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="grant-course">Course</Label>

            <select
              id="grant-course"
              name="courseId"
              value={courseId}
              onChange={(event) =>
                setCourseId(event.target.value)
              }
              required
              className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-border focus:ring-2 focus:ring-ring"
            >
              <option value="">Select a course</option>

              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="grant-until"
              className="flex items-center gap-2"
            >
              <CalendarDays className="size-4 text-muted-foreground" />
              Access expiry
            </Label>

            <Input
              id="grant-until"
              name="until"
              type="date"
              value={until}
              min={minimumDate}
              onChange={(event) => setUntil(event.target.value)}
            />

            <p className="text-xs leading-5 text-muted-foreground">
              Leave empty to grant access without an expiry date.
            </p>
          </div>
        </ActionForm>
      )}
    </section>
  )
}