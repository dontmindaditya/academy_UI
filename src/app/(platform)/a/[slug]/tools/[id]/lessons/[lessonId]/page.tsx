import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  FileCode2,
  FileText,
  FolderOpen,
  Film,
  Wrench,
  CircleHelp,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import LessonForm from "@/components/staff/lessons/lesson-form"
import FileManager from "@/components/staff/lessons/file-manager"
import VideoUpload from "@/components/staff/lessons/video-upload"

import QuizBuilder from "@/components/staff/quiz/quiz-builder"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import { requireAcademy } from "@/lib/auth"

import { getManagedCourse } from "@/lib/courses"

import {
  getManagedLesson,
  getLessonFiles,
  getLessonQuiz,
} from "@/lib/lessons"

import {
  saveLesson,
  deleteLesson,
  startUpload,
  checkVideo,
  removeVideo,
  removeFile,
  setDownload,
  saveQuestion,
  removeQuestion,
  savePassMark,
} from "../../../../courses/actions"

export const metadata: Metadata = {
  title: "Edit resource content",
  description: "Manage resource instructions, files and assessments.",
}

interface ToolLessonPageProps {
  params: Promise<{
    slug: string
    id: string
    lessonId: string
  }>
}

export default async function ToolLessonPage({
  params,
}: ToolLessonPageProps) {
  const { slug, id, lessonId } = await params

  const { academy } = await requireAcademy(
    slug,
    "content"
  )

  const resource = await getManagedCourse(
    academy.id,
    id
  )

  if (
    !resource ||
    !["script", "tool"].includes(resource.kind)
  ) {
    notFound()
  }

  const lesson = await getManagedLesson(
    academy.id,
    resource.id,
    lessonId
  )

  if (!lesson || lesson.courseId !== resource.id) {
    notFound()
  }

  const [files, quiz] = await Promise.all([
    getLessonFiles(academy.id, lesson.id),

    getLessonQuiz(academy.id, lesson.id),
  ])

  const isScript = resource.kind === "script"

  const ResourceIcon = isScript ? FileCode2 : Wrench

  const resourceLabel = isScript ? "Script" : "Tool"

  const resourceHref =
    `/a/${encodeURIComponent(slug)}/tools/${encodeURIComponent(resource.id)}`

  const lessonData = {
    id: lesson.id,
    title: lesson.title,
    body: lesson.body ?? "",
    published: lesson.published,
    sectionId: lesson.sectionId,
    courseId: lesson.courseId,
    seconds: lesson.seconds ?? null,
    videoStatus: lesson.videoStatus ?? null,
  }

  const lessonFiles = files.map((file) => ({
    id: file.id,
    name: file.name,
    size: file.size ?? undefined,
    status: file.status,
    downloadAllowed: file.downloadAllowed,
  }))

  const quizData = {
    passPercent: quiz.passPercent,

    questions: quiz.questions.map((question) => ({
      id: question.id,
      prompt: question.prompt,
      options: question.options,
      correct: question.correct,
      explanation: question.explanation ?? "",
    })),
  }

  const readyFiles = lessonFiles.filter(
    (file) => file.status === "ready"
  ).length

  const checkingFiles = lessonFiles.filter(
    (file) => file.status === "checking"
  ).length

  const blockedFiles = lessonFiles.filter(
    (file) => file.status === "blocked"
  ).length

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Page header */}

      <div className="space-y-5">
        <Link
          href={resourceHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to {resourceLabel.toLowerCase()}
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">
              <ResourceIcon
                className="size-6 text-foreground"
                strokeWidth={1.7}
              />
            </div>

            <div className="min-w-0">
              <p className="mb-2 break-words text-sm font-medium text-foreground">
                {resource.title}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {lesson.title}
                </h1>

                <StatusBadge
                  status={
                    lesson.published
                      ? "published"
                      : "draft"
                  }
                />
              </div>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Manage instructions, supporting resources and
                learning assessments.
              </p>
            </div>
          </div>

          <ConfirmDialog
            title="Delete resource content?"
            description={`Permanently delete “${lesson.title}”? Review its attached resources, video and quiz before continuing.`}
            confirmText="Delete content"
            pendingText="Deleting..."
            destructive
            confirmAction={deleteLesson.bind(
              null,
              slug,
              resource.id,
              lesson.id
            )}
            trigger={
              <Button
                variant="outline"
                className="border-red-200 bg-card text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />

                Delete content
              </Button>
            }
          />
        </div>
      </div>

      {/* Main content */}

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_370px]">
        <div className="min-w-0 space-y-7">
          {/* Instructions and content */}

          <LessonForm
            key={lesson.id}
            lesson={lessonData}
            action={saveLesson.bind(
              null,
              slug,
              lesson.id
            )}
          />

          {/* Video management */}

          <VideoUpload
            key={`video-${lesson.id}`}
            slug={slug}
            lessonId={lesson.id}
            initialStatus={lesson.videoStatus ?? null}
            startUploadAction={startUpload}
            checkVideoAction={checkVideo}
            removeAction={removeVideo.bind(
              null,
              slug,
              lesson.id
            )}
            canManage
          />

          {/* Quiz management */}

          <QuizBuilder
            key={`quiz-${lesson.id}`}
            quiz={quizData}
            canManage
            savePassMarkAction={savePassMark.bind(
              null,
              slug,
              lesson.id
            )}
            saveQuestionAction={saveQuestion.bind(
              null,
              slug,
              lesson.id
            )}
            removeQuestionAction={removeQuestion.bind(
              null,
              slug
            )}
          />
        </div>

        {/* Right sidebar */}

        <aside className="min-w-0 space-y-6">
          {/* Resource files */}

          <FileManager
            slug={slug}
            lessonId={lesson.id}
            files={lessonFiles}
            canManage
            removeAction={removeFile.bind(
              null,
              slug
            )}
            downloadAction={setDownload.bind(
              null,
              slug
            )}
          />

          {/* Content summary */}

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold text-foreground">
                Content overview
              </h2>

              <FileText
                className="size-5 text-muted-foreground"
                strokeWidth={1.7}
              />
            </div>

            <dl className="mt-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ResourceIcon className="size-4" />

                  Resource type
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {resourceLabel}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="size-4" />

                  Visibility
                </dt>

                <dd>
                  <StatusBadge
                    status={
                      lesson.published
                        ? "published"
                        : "draft"
                    }
                  />
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Film className="size-4" />

                  Video
                </dt>

                <dd className="text-sm font-medium capitalize text-foreground">
                  {lesson.videoStatus ?? "Not uploaded"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FolderOpen className="size-4" />

                  Attached files
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {lessonFiles.length}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CircleHelp className="size-4" />

                  Quiz questions
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {quizData.questions.length}
                </dd>
              </div>

              {quizData.questions.length > 0 && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">
                    Passing score
                  </dt>

                  <dd className="text-sm font-semibold text-foreground">
                    {quizData.passPercent}%
                  </dd>
                </div>
              )}
            </dl>
          </section>

          {/* File processing status */}

          {lessonFiles.length > 0 && (
            <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <h2 className="font-semibold text-foreground">
                File status
              </h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Security and processing status of uploaded resources.
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="size-2 rounded-full bg-primary" />

                    <span className="text-sm text-muted-foreground">
                      Ready
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-foreground">
                    {readyFiles}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="size-2 rounded-full bg-amber-400" />

                    <span className="text-sm text-muted-foreground">
                      Checking
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-foreground">
                    {checkingFiles}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="size-2 rounded-full bg-red-400" />

                    <span className="text-sm text-muted-foreground">
                      Blocked
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-foreground">
                    {blockedFiles}
                  </span>
                </div>
              </div>

              {blockedFiles > 0 && (
                <div className="mt-5 rounded-lg bg-red-50 p-4">
                  <p className="text-xs leading-5 text-red-700">
                    Blocked files are unavailable to students.
                    Remove them and upload a valid replacement.
                  </p>
                </div>
              )}
            </section>
          )}
        </aside>
      </div>
    </div>
  )
}