import Link from "next/link"
import { ArrowLeft, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import LessonForm from "./lesson-form"
import VideoUpload from "./video-upload"
import FileManager from "./file-manager"

import type { ComponentProps, ReactNode } from "react"
import type { ManagedLesson } from "@/types/lesson"

import type {
  FormAction,
  ActionResult,
} from "@/types/action-result"

interface LessonEditorProps {
  slug: string
  lesson: ManagedLesson
  saveAction: FormAction
  deleteAction: () => Promise<ActionResult | void>

  video: ComponentProps<typeof VideoUpload>
  resources: ComponentProps<typeof FileManager>

  quiz?: ReactNode
  canManage: boolean
}

export default function LessonEditor({
  slug,
  lesson,
  saveAction,
  deleteAction,
  video,
  resources,
  quiz,
  canManage,
}: LessonEditorProps) {
  const backHref =
    `/a/${encodeURIComponent(slug)}/courses/${encodeURIComponent(lesson.courseId)}`

  return (
    <div className="mx-auto w-full max-w-6xl space-y-7">
      <div className="space-y-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to course
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground">
                {lesson.title}
              </h1>

              <StatusBadge
                status={lesson.published ? "published" : "draft"}
              />
            </div>

            <p className="mt-1.5 text-sm text-muted-foreground">
              Manage lesson content, video and resources.
            </p>
          </div>

          {canManage && (
            <ConfirmDialog
              title="Delete lesson?"
              description={`Permanently delete “${lesson.title}”? This action cannot be undone.`}
              confirmText="Delete lesson"
              pendingText="Deleting..."
              destructive
              confirmAction={deleteAction}
              trigger={
                <Button
                  variant="outline"
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="size-4" />
                  Delete lesson
                </Button>
              }
            />
          )}
        </div>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <LessonForm
            key={lesson.id}
            lesson={lesson}
            action={saveAction}
            disabled={!canManage}
          />

          <VideoUpload
            {...video}
            canManage={canManage}
          />

          {quiz}
        </div>

        <aside className="min-w-0 space-y-6">
          <FileManager
            {...resources}
            canManage={canManage}
          />
        </aside>
      </div>
    </div>
  )
}