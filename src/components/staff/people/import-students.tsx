"use client"

import { useMemo, useState } from "react"
import { Users, Info } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import type { FormAction } from "@/types/action-result"

interface ImportStudentsProps {
  courses: {
    id: string
    title: string
  }[]

  action: FormAction
  minimumDate?: string
}

const MAX_STUDENTS = 1000

export default function ImportStudents({
  courses,
  action,
  minimumDate,
}: ImportStudentsProps) {
  const [list, setList] = useState("")
  const [courseId, setCourseId] = useState("")
  const [until, setUntil] = useState("")

  const analysis = useMemo(() => {
    const emails = list
      .split(/\r?\n/)
      .map((email) => email.trim())
      .filter(Boolean)

    const unique = Array.from(new Set(emails))

    const invalid = unique.filter(
      (email) =>
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )

    return {
      emails: unique,
      invalid,
      duplicates: emails.length - unique.length,
      count: unique.length,
    }
  }, [list])

  const valid =
    analysis.count > 0 &&
    analysis.count <= MAX_STUDENTS &&
    analysis.invalid.length === 0

  const importAction: FormAction = async (previous, data) => {
    if (!valid) {
      return { error: "Review the email addresses before importing." }
    }

    data.set("list", analysis.emails.join("\n"))
    data.set("until", courseId ? until : "")

    const result = await action(previous, data)

    if (result && "ok" in result) {
      setList("")
      setCourseId("")
      setUntil("")
    }

    return result
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-lg bg-muted p-2.5">
          <Users className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">
            Import students
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Add multiple students to your academy at once.
          </p>
        </div>
      </div>

      <ActionForm
        action={importAction}
        submit={
          analysis.count
            ? `Import ${analysis.count} students`
            : "Import students"
        }
        pendingText="Importing students..."
        disabled={!valid}
        className="space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="student-list">Email addresses</Label>

          <Textarea
            id="student-list"
            name="list"
            value={list}
            onChange={(event) => setList(event.target.value)}
            placeholder={"student@example.com\nlearner@example.com"}
            rows={10}
            maxLength={256000}
            spellCheck={false}
            required
            className="min-h-52 resize-y font-mono text-sm leading-6"
          />

          <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
            <span>One email address per line</span>

            <span>
              {analysis.count.toLocaleString()}/1,000 students
            </span>
          </div>
        </div>

        {analysis.duplicates > 0 && (
          <p className="text-sm text-amber-700">
            {analysis.duplicates} duplicate entries will be removed.
          </p>
        )}

        {analysis.count > MAX_STUDENTS && (
          <p role="alert" className="text-sm text-red-600">
            You can import up to 1,000 students at a time.
          </p>
        )}

        {analysis.invalid.length > 0 && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
          >
            <p className="font-medium">
              {analysis.invalid.length} invalid email addresses
            </p>

            <ul className="mt-2 space-y-1">
              {analysis.invalid.slice(0, 5).map((email) => (
                <li key={email} className="break-all">
                  {email}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="import-course">
              Assign course
            </Label>

            <select
              id="import-course"
              name="courseId"
              value={courseId}
              onChange={(event) => {
                setCourseId(event.target.value)

                if (!event.target.value) {
                  setUntil("")
                }
              }}
              className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-border"
            >
              <option value="">No course assignment</option>

              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="import-until">
              Access expiry
            </Label>

            <Input
              id="import-until"
              name="until"
              type="date"
              value={until}
              min={minimumDate}
              disabled={!courseId}
              onChange={(event) => setUntil(event.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 rounded-lg bg-muted p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-foreground" />

          <p className="text-sm leading-6 text-muted-foreground">
            Review the email addresses and selected course before
            importing. Leave the expiry date empty for ongoing access.
          </p>
        </div>
      </ActionForm>
    </section>
  )
}