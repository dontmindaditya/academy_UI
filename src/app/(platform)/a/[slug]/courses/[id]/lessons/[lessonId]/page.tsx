import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import { ArrowLeft, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"

import LessonForm from "@/components/staff/lessons/lesson-form"
import FileManager from "@/components/staff/lessons/file-manager"
import QuizBuilder from "@/components/staff/quiz/quiz-builder"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import Video from "./video"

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
  removeFile,
  setDownload,
  saveQuestion,
  removeQuestion,
  savePassMark,
} from "../../../actions"

// Use the original backend query helpers and authorization
// guards if their exported names differ.

export const metadata: Metadata = {
  title: "Manage lesson",
  description: "Manage lesson content, videos, resources and quizzes.",
}

interface LessonPageProps {
  params: Promise<{
    slug: string
    id: string
    lessonId: string
  }>
}

export default async function LessonPage({
  params,
}: LessonPageProps) {
  const { slug, id, lessonId } = await params

  const { academy } = await requireAcademy(slug, "content")

  const course = await getManagedCourse(academy.id, id)

  if (!course) {
    notFound()
  }

  const lesson = await getManagedLesson(
    academy.id,
    course.id,
    lessonId
  )

  if (!lesson || lesson.courseId !== course.id) {
    notFound()
  }

  const [files, quiz] = await Promise.all([
    getLessonFiles(academy.id, lesson.id),
    getLessonQuiz(academy.id, lesson.id),
  ])

  const courseHref =
    `/a/${encodeURIComponent(slug)}/courses/${encodeURIComponent(course.id)}`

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

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="space-y-4">
        <Link
          href={courseHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to course
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="mb-2 break-words text-sm font-medium text-foreground">
              {course.title}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {lesson.title}
              </h1>

              <StatusBadge
                status={lesson.published ? "published" : "draft"}
              />
            </div>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Manage lesson content, learning resources and assessments.
            </p>
          </div>

          <ConfirmDialog
            title="Delete lesson?"
            description={`Permanently delete “${lesson.title}”? Review the attached resources, video and quiz before continuing. This action cannot be undone.`}
            confirmText="Delete lesson"
            pendingText="Deleting..."
            destructive
            confirmAction={deleteLesson.bind(
              null,
              slug,
              course.id,
              lesson.id
            )}
            trigger={
              <Button
                variant="outline"
                className="border-red-200 bg-card text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />

                Delete lesson
              </Button>
            }
          />
        </div>
      </div>

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_370px]">
        <div className="min-w-0 space-y-7">
          <LessonForm
            key={lesson.id}
            lesson={lessonData}
            action={saveLesson.bind(
              null,
              slug,
              lesson.id
            )}
          />

          <Video
            key={`video-${lesson.id}`}
            slug={slug}
            lessonId={lesson.id}
            initialStatus={lesson.videoStatus ?? null}
          />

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

        <aside className="min-w-0 space-y-6">
          <FileManager
            slug={slug}
            lessonId={lesson.id}
            files={lessonFiles}
            canManage
            removeAction={removeFile.bind(null, slug)}
            downloadAction={setDownload.bind(null, slug)}
          />

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-semibold text-foreground">
              Lesson overview
            </h2>

            <dl className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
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
                <dt className="text-sm text-muted-foreground">
                  Video
                </dt>

                <dd className="text-sm font-medium capitalize text-foreground">
                  {lesson.videoStatus ?? "Not uploaded"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Resources
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {lessonFiles.length}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Quiz questions
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {quizData.questions.length}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Passing score
                </dt>

                <dd className="text-sm font-semibold text-foreground">
                  {quizData.passPercent}%
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  )
}