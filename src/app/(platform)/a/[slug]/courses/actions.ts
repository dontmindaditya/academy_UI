"use server"

// The handoff requires preserving the original server actions.
// If this file already exists in the backend, keep it unchanged.
//
// These wrappers assume a server-only course service containing
// the original database, storage and authorization operations.
// The service must enforce academy ownership for every resource,
// validate uploads, and maintain the original action contracts.

import { revalidatePath } from "next/cache"
import { redirect, unstable_rethrow } from "next/navigation"

import { requireAcademy } from "@/lib/auth"
import { courseService } from "@/lib/server/course-service"

import type { ActionResult } from "@/types/action-result"

type CourseKind = "course" | "script" | "tool"

type CourseLevel =
    | "all"
    | "beginner"
    | "intermediate"
    | "advanced"

type CourseStatus = "draft" | "published"

type VideoStatus =
    | "uploading"
    | "processing"
    | "ready"
    | "failed"
    | null

type UploadResult =
    | {
        upload: "parts"
    }
    | {
        upload: {
            url: string
            fields: Record<string, string>
        }
    }
    | {
        error: string
    }

const COURSE_KINDS: CourseKind[] = [
    "course",
    "script",
    "tool",
]

const COURSE_LEVELS: CourseLevel[] = [
    "all",
    "beginner",
    "intermediate",
    "advanced",
]

const IMAGE_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp",
])

const MAX_IMAGE_SIZE = 4 * 1024 * 1024

function readText(data: FormData, key: string) {
    const value = data.get(key)

    return typeof value === "string" ? value.trim() : ""
}

function readCheckbox(data: FormData, key: string) {
    return data.get(key) === "on"
}

function validId(value: unknown): value is string {
    return (
        typeof value === "string" &&
        value.length > 0 &&
        value.length <= 128 &&
        /^[a-zA-Z0-9_-]+$/.test(value)
    )
}

function validTitle(
    title: string,
    maxLength = 120
) {
    return title.length >= 2 && title.length <= maxLength
}

function validDate(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false
    }

    const date = new Date(`${value}T00:00:00Z`)

    return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    )
}

function refreshCourses(slug: string) {
    const root = `/a/${encodeURIComponent(slug)}`

    revalidatePath(`${root}/courses`, "layout")
    revalidatePath(`${root}/tools`, "layout")
}

async function mutation(
    operation: () => Promise<void>,
    successMessage: string
): Promise<ActionResult> {
    try {
        await operation()

        return {
            ok: successMessage,
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to complete this action. Please try again.",
        }
    }
}

export async function createCourse(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<{ error: string } | void> {
    const context = await requireAcademy(slug, "content")

    const title = readText(formData, "title")

    const kind = (
        readText(formData, "kind") || "course"
    ) as CourseKind

    if (!validTitle(title)) {
        return {
            error: "Course title must contain 2 to 120 characters.",
        }
    }

    if (!COURSE_KINDS.includes(kind)) {
        return {
            error: "Invalid content type.",
        }
    }

    try {
        const result = await courseService.createCourse(
            context,
            {
                title,
                kind,
            }
        )

        refreshCourses(slug)

        const root = `/a/${encodeURIComponent(slug)}`
        const courseId = encodeURIComponent(result.id)

        if (kind !== "course") {
            if (!result.firstLessonId) {
                return {
                    error: "The first lesson could not be located.",
                }
            }

            redirect(
                `${root}/tools/${courseId}/lessons/${encodeURIComponent(result.firstLessonId)}`
            )
        }

        redirect(`${root}/courses/${courseId}`)
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to create this course.",
        }
    }
}

export async function saveCourse(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    const title = readText(formData, "title")
    const courseSlug = readText(formData, "slug")
    const summary = readText(formData, "summary")
    const description = readText(formData, "description")
    const category = readText(formData, "category")

    const kind = readText(formData, "kind") as CourseKind
    const level = readText(formData, "level") as CourseLevel

    if (!validTitle(title)) {
        return {
            error: "Course title must contain 2 to 120 characters.",
        }
    }

    if (!/^[a-z0-9-]{3,80}$/.test(courseSlug)) {
        return {
            error: "Enter a valid course URL.",
        }
    }

    if (summary.length > 160) {
        return {
            error: "Summary cannot exceed 160 characters.",
        }
    }

    if (description.length > 5000) {
        return {
            error: "Description cannot exceed 5,000 characters.",
        }
    }

    if (category.length > 40) {
        return {
            error: "Category cannot exceed 40 characters.",
        }
    }

    if (!COURSE_KINDS.includes(kind)) {
        return {
            error: "Invalid content type.",
        }
    }

    if (!COURSE_LEVELS.includes(level)) {
        return {
            error: "Invalid difficulty level.",
        }
    }

    return mutation(async () => {
        await courseService.saveCourse(context, courseId, {
            title,
            slug: courseSlug,
            summary,
            description,
            category,
            kind,
            level,
        })

        refreshCourses(slug)
    }, "Course updated successfully.")
}

export async function setCourseStatus(
    slug: string,
    courseId: string,
    status: CourseStatus
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (
        !validId(courseId) ||
        !["draft", "published"].includes(status)
    ) {
        return {
            error: "Invalid course status.",
        }
    }

    return mutation(async () => {
        await courseService.setCourseStatus(
            context,
            courseId,
            status
        )

        refreshCourses(slug)
    }, status === "published" ? "Course published." : "Course unpublished.")
}

export async function saveCover(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    const file = formData.get("file")

    if (!(file instanceof File) || file.size === 0) {
        return {
            error: "Select a valid image.",
        }
    }

    if (!IMAGE_TYPES.has(file.type)) {
        return {
            error: "Only PNG, JPG and WebP images are supported.",
        }
    }

    if (file.size >= MAX_IMAGE_SIZE) {
        return {
            error: "The cover image must be under 4 MB.",
        }
    }

    return mutation(async () => {
        // The storage service must decode and validate the image
        // contents independently of the client-provided MIME type.
        await courseService.saveCover(context, courseId, file)

        refreshCourses(slug)
    }, "Course cover updated.")
}

export async function saveCertificate(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    const enabled = readCheckbox(formData, "certificate")

    return mutation(async () => {
        await courseService.saveCertificate(
            context,
            courseId,
            enabled
        )

        refreshCourses(slug)
    }, "Certificate settings updated.")
}

export async function saveJoining(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "sales")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    const open = readCheckbox(formData, "open")

    return mutation(async () => {
        await courseService.saveJoining(
            context,
            courseId,
            open
        )

        refreshCourses(slug)
    }, "Enrollment settings updated.")
}

export async function savePrice(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "sales")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    const input = formData.get("price")

    if (typeof input !== "string") {
        return {
            error: "A price field is required.",
        }
    }

    const price = input.trim()

    if (
        price !== "" &&
        (
            !/^\d+(\.\d{1,2})?$/.test(price) ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 1
        )
    ) {
        return {
            error: "Enter a price of at least 1.00.",
        }
    }

    return mutation(async () => {
        await courseService.savePrice(
            context,
            courseId,
            price === "" ? null : price
        )

        refreshCourses(slug)
    }, "Course price updated.")
}

export async function deleteCourse(
    slug: string,
    courseId: string
): Promise<{ error: string } | void> {
    const context = await requireAcademy(slug, "content")

    if (!validId(courseId)) {
        return { error: "Invalid course." }
    }

    try {
        const deleted = await courseService.deleteCourse(
            context,
            courseId
        )

        refreshCourses(slug)

        const section =
            deleted.kind === "course" ? "courses" : "tools"

        redirect(`/a/${encodeURIComponent(slug)}/${section}`)
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to delete this course.",
        }
    }
}

export async function addSection(
    slug: string,
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    const title = readText(formData, "title")

    if (!validId(courseId) || !validTitle(title)) {
        return {
            error: "Enter a section title between 2 and 120 characters.",
        }
    }

    return mutation(async () => {
        await courseService.addSection(
            context,
            courseId,
            title
        )

        refreshCourses(slug)
    }, "Section created.")
}

export async function renameSection(
    slug: string,
    sectionId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    const title = readText(formData, "title")

    if (!validId(sectionId) || !validTitle(title)) {
        return {
            error: "Enter a valid section title.",
        }
    }

    return mutation(async () => {
        await courseService.renameSection(
            context,
            sectionId,
            title
        )

        refreshCourses(slug)
    }, "Section renamed.")
}

export async function deleteSection(
    slug: string,
    sectionId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(sectionId)) {
        return { error: "Invalid section." }
    }

    return mutation(async () => {
        await courseService.deleteSection(context, sectionId)

        refreshCourses(slug)
    }, "Section deleted.")
}

export async function addLesson(
    slug: string,
    courseId: string,
    sectionId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<{ error: string } | void> {
    const context = await requireAcademy(slug, "content")

    const title = readText(formData, "title")

    if (!validId(courseId) || !validId(sectionId)) {
        return {
            error: "Invalid course or section.",
        }
    }

    if (!validTitle(title, 160)) {
        return {
            error: "Lesson title must contain 2 to 160 characters.",
        }
    }

    try {
        const lesson = await courseService.addLesson(
            context,
            courseId,
            sectionId,
            title
        )

        refreshCourses(slug)

        const section =
            lesson.courseKind === "course" ? "courses" : "tools"

        redirect(
            `/a/${encodeURIComponent(slug)}/${section}/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lesson.id)}`
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to create the lesson.",
        }
    }
}

export async function saveLesson(
    slug: string,
    lessonId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    const title = readText(formData, "title")
    const body = formData.get("body")
    const published = readCheckbox(formData, "published")

    if (!validId(lessonId)) {
        return { error: "Invalid lesson." }
    }

    if (!validTitle(title, 160)) {
        return {
            error: "Lesson title must contain 2 to 160 characters.",
        }
    }

    if (typeof body !== "string" || body.length > 20000) {
        return {
            error: "Lesson content cannot exceed 20,000 characters.",
        }
    }

    return mutation(async () => {
        await courseService.saveLesson(context, lessonId, {
            title,
            body,
            published,
        })

        refreshCourses(slug)
    }, "Lesson saved.")
}

export async function deleteLesson(
    slug: string,
    courseId: string,
    lessonId: string
): Promise<{ error: string } | void> {
    const context = await requireAcademy(slug, "content")

    if (!validId(courseId) || !validId(lessonId)) {
        return { error: "Invalid lesson." }
    }

    try {
        const result = await courseService.deleteLesson(
            context,
            courseId,
            lessonId
        )

        refreshCourses(slug)

        const section =
            result.courseKind === "course" ? "courses" : "tools"

        redirect(
            `/a/${encodeURIComponent(slug)}/${section}/${encodeURIComponent(courseId)}`
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to delete this lesson.",
        }
    }
}

export async function moveItem(
    slug: string,
    kind: "section" | "lesson",
    itemId: string,
    by: -1 | 1
): Promise<void> {
    const context = await requireAcademy(slug, "content")

    if (
        !validId(itemId) ||
        !["section", "lesson"].includes(kind) ||
        (by !== 1 && by !== -1)
    ) {
        throw new Error("Invalid reorder request.")
    }

    await courseService.moveItem(
        context,
        kind,
        itemId,
        by
    )

    refreshCourses(slug)
}

export async function startUpload(
    slug: string,
    lessonId: string,
    fileName: string,
    size: number
): Promise<UploadResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(lessonId)) {
        return { error: "Invalid lesson." }
    }

    if (
        typeof fileName !== "string" ||
        !fileName.trim() ||
        fileName.length > 255 ||
        /[/\\\u0000-\u001F]/.test(fileName)
    ) {
        return {
            error: "Invalid video filename.",
        }
    }

    if (!Number.isSafeInteger(size) || size <= 0) {
        return {
            error: "Invalid video size.",
        }
    }

    try {
        // The service must enforce upload quotas, maximum size,
        // lesson ownership and short-lived upload authorization.
        return await courseService.startUpload(
            context,
            lessonId,
            fileName,
            size
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to initialize the video upload.",
        }
    }
}

export async function checkVideo(
    slug: string,
    lessonId: string
): Promise<VideoStatus> {
    const context = await requireAcademy(slug, "content")

    if (!validId(lessonId)) {
        throw new Error("Invalid lesson.")
    }

    const status = await courseService.checkVideo(
        context,
        lessonId
    )

    return status
}

export async function removeVideo(
    slug: string,
    lessonId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(lessonId)) {
        return { error: "Invalid lesson." }
    }

    return mutation(async () => {
        await courseService.removeVideo(context, lessonId)

        refreshCourses(slug)
    }, "Video removed.")
}

export async function removeFile(
    slug: string,
    fileId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(fileId)) {
        return { error: "Invalid file." }
    }

    return mutation(async () => {
        await courseService.removeFile(context, fileId)

        refreshCourses(slug)
    }, "File removed.")
}

export async function setDownload(
    slug: string,
    fileId: string,
    on: boolean
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(fileId) || typeof on !== "boolean") {
        return {
            error: "Invalid download settings.",
        }
    }

    return mutation(async () => {
        await courseService.setDownload(context, fileId, on)

        refreshCourses(slug)
    }, "Download settings updated.")
}

export async function saveQuestion(
    slug: string,
    lessonId: string,
    questionId: string | null,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (
        !validId(lessonId) ||
        (questionId !== null && !validId(questionId))
    ) {
        return {
            error: "Invalid lesson or question.",
        }
    }

    const prompt = readText(formData, "prompt")
    const explanation = readText(formData, "explanation")

    if (!prompt || prompt.length > 500) {
        return {
            error: "Question must contain 1 to 500 characters.",
        }
    }

    if (explanation.length > 1000) {
        return {
            error: "Explanation cannot exceed 1,000 characters.",
        }
    }

    const options: string[] = []
    const correct: number[] = []

    for (let index = 0; index < 6; index++) {
        const option = readText(formData, `option-${index}`)
        const right = readCheckbox(formData, `right-${index}`)

        if (!option && right) {
            return {
                error: "A correct answer cannot be empty.",
            }
        }

        if (!option) continue

        if (option.length > 300) {
            return {
                error: "Each answer must be within 300 characters.",
            }
        }

        if (right) {
            correct.push(options.length)
        }

        options.push(option)
    }

    if (options.length < 2) {
        return {
            error: "Provide at least two answer options.",
        }
    }

    if (!correct.length) {
        return {
            error: "Select at least one correct answer.",
        }
    }

    return mutation(async () => {
        await courseService.saveQuestion(
            context,
            lessonId,
            questionId,
            {
                prompt,
                options,
                correct,
                explanation,
            }
        )

        refreshCourses(slug)
    }, questionId ? "Question updated." : "Question added.")
}

export async function removeQuestion(
    slug: string,
    questionId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    if (!validId(questionId)) {
        return {
            error: "Invalid question.",
        }
    }

    return mutation(async () => {
        await courseService.removeQuestion(
            context,
            questionId
        )

        refreshCourses(slug)
    }, "Question removed.")
}

export async function savePassMark(
    slug: string,
    lessonId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "content")

    const input = readText(formData, "pass")

    if (!validId(lessonId)) {
        return {
            error: "Invalid lesson.",
        }
    }

    if (!/^\d{1,3}$/.test(input)) {
        return {
            error: "Enter a valid passing score.",
        }
    }

    const passPercent = Number(input)

    if (passPercent < 1 || passPercent > 100) {
        return {
            error: "Passing score must be between 1 and 100.",
        }
    }

    return mutation(async () => {
        await courseService.savePassMark(
            context,
            lessonId,
            passPercent
        )

        refreshCourses(slug)
    }, "Passing score updated.")
}

export async function grantAccess(
    slug: string,
    userId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    const courseId = readText(formData, "courseId")
    const until = readText(formData, "until")

    if (!validId(userId) || !validId(courseId)) {
        return {
            error: "Invalid student or course.",
        }
    }

    if (until && !validDate(until)) {
        return {
            error: "Enter a valid expiry date.",
        }
    }

    return mutation(async () => {
        await courseService.grantAccess(
            context,
            userId,
            courseId,
            until || null
        )

        revalidatePath(
            `/a/${encodeURIComponent(slug)}/people`,
            "layout"
        )
    }, "Course access granted.")
}

export async function removeAccess(
    slug: string,
    userId: string,
    courseId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    if (!validId(userId) || !validId(courseId)) {
        return {
            error: "Invalid student or course.",
        }
    }

    return mutation(async () => {
        await courseService.removeAccess(
            context,
            userId,
            courseId
        )

        revalidatePath(
            `/a/${encodeURIComponent(slug)}/people`,
            "layout"
        )
    }, "Course access revoked.")
}