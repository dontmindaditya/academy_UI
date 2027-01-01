"use server"

// Preserve the original learning server actions where supplied.
// The learningService below represents the protected backend
// operations required by the UI handoff.

import { revalidatePath } from "next/cache"

import {
    redirect,
    unstable_rethrow,
} from "next/navigation"

import { requireStudent } from "@/lib/auth"
import { learningService } from "@/lib/server/learning-service"

import type { ActionResult } from "@/types/action-result"

type PlaybackResult =
    | {
        stream: string
        mark: string
    }
    | {
        src: string
    }
    | {
        busy: true
    }
    | {
        error: string
    }

interface QuizSubmission {
    questionId: string
    selected: number[]
}

interface QuizResult {
    score: number
    total: number
    passed: boolean
}

function validId(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^[a-zA-Z0-9_-]{1,128}$/.test(value)
    )
}

function readText(data: FormData, key: string) {
    const value = data.get(key)

    return typeof value === "string"
        ? value.trim()
        : ""
}

function refreshLearning() {
    revalidatePath("/site/learn", "layout")
    revalidatePath("/site/account")
}

/* Protected video playback */

export async function play(
    lessonId: string,
    takeOver = false
): Promise<PlaybackResult> {
    const context = await requireStudent()

    if (
        !validId(lessonId) ||
        typeof takeOver !== "boolean"
    ) {
        return {
            error: "Invalid playback request.",
        }
    }

    try {
        // The server must enforce lesson access, published status,
        // device restrictions and short-lived playback authorization.

        const result = await learningService.startPlayback(
            context,
            {
                lessonId,
                takeOver,
            }
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        if ("busy" in result) {
            return {
                busy: true,
            }
        }

        if ("stream" in result) {
            return {
                stream: result.stream,
                mark: result.mark,
            }
        }

        if ("src" in result) {
            return {
                src: result.src,
            }
        }

        return {
            error: "Video playback is unavailable.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to start video playback.",
        }
    }
}

/* Playback heartbeat */

export async function beat(
    lessonId: string,
    visible: boolean
) {
    const context = await requireStudent()

    if (
        !validId(lessonId) ||
        typeof visible !== "boolean"
    ) {
        return {
            error: "Invalid playback session.",
        }
    }

    try {
        // The player sends this heartbeat every 30 seconds.
        // The service must calculate elapsed time server-side,
        // enforce session ownership and reject stale sessions.

        return await learningService.playbackHeartbeat(
            context,
            {
                lessonId,
                visible,
            }
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to verify playback session.",
        }
    }
}

/* Lesson completion */

export async function completeLesson(
    lessonId: string
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(lessonId)) {
        return {
            error: "Invalid lesson.",
        }
    }

    try {
        // Completion requirements and quiz results must
        // be checked independently by the backend.

        const result = await learningService.completeLesson(
            context,
            lessonId
        )

        if (!result.success) {
            return {
                error: result.error,
            }
        }

        refreshLearning()

        return {
            ok: "Lesson completed.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to complete this lesson.",
        }
    }
}

/* Learning history */

export async function recordLessonVisit(
    lessonId: string
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(lessonId)) {
        return {
            error: "Invalid lesson.",
        }
    }

    try {
        await learningService.recordLessonVisit(
            context,
            lessonId
        )

        revalidatePath("/site/learn")

        return {
            ok: "Learning history updated.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update learning history.",
        }
    }
}

/* Protected resource downloads */

export async function download(
    fileId: string
): Promise<
    | {
        url: string
    }
    | {
        error: string
    }
> {
    const context = await requireStudent()

    if (!validId(fileId)) {
        return {
            error: "Invalid resource.",
        }
    }

    try {
        // The service must check enrollment, lesson ownership,
        // scan status and download permission.
        // Video downloads must always be rejected.

        const result = await learningService.downloadResource(
            context,
            fileId
        )

        if (!result?.url) {
            return {
                error: "This resource is unavailable for download.",
            }
        }

        return {
            url: result.url,
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to download this resource.",
        }
    }
}

/* Quiz submission */

export async function submitQuiz(
    lessonId: string,
    answers: QuizSubmission[]
): Promise<QuizResult | { error: string }> {
    const context = await requireStudent()

    if (!validId(lessonId) || !Array.isArray(answers)) {
        return {
            error: "Invalid quiz submission.",
        }
    }

    const questionIds = new Set<string>()

    for (const answer of answers) {
        if (
            !answer ||
            typeof answer !== "object" ||
            !validId(answer.questionId) ||
            !Array.isArray(answer.selected)
        ) {
            return {
                error: "Invalid quiz answer.",
            }
        }

        if (questionIds.has(answer.questionId)) {
            return {
                error: "Duplicate question submission.",
            }
        }

        questionIds.add(answer.questionId)

        if (
            answer.selected.length > 6 ||
            answer.selected.some(
                (option) =>
                    !Number.isInteger(option) ||
                    option < 0 ||
                    option > 5
            )
        ) {
            return {
                error: "Invalid answer selection.",
            }
        }

        if (
            new Set(answer.selected).size !==
            answer.selected.length
        ) {
            return {
                error: "Duplicate answer selection.",
            }
        }
    }

    try {
        // The backend must load the authoritative quiz,
        // verify question membership, grade answers and determine
        // completion without trusting client-provided scores.

        const result = await learningService.submitQuiz(
            context,
            {
                lessonId,
                answers: answers.map((answer) => ({
                    questionId: answer.questionId,
                    selected: answer.selected,
                })),
            }
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        refreshLearning()

        // Correct answers remain protected until a verified pass.

        return {
            score: result.score,
            total: result.total,
            passed: result.passed,
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to submit your quiz.",
        }
    }
}

/* Student questions */

export async function askQuestion(
    lessonId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(lessonId)) {
        return {
            error: "Invalid lesson.",
        }
    }

    const body = readText(formData, "body")

    if (!body || body.length > 3000) {
        return {
            error: "Question must contain 1 to 3,000 characters.",
        }
    }

    try {
        await learningService.askQuestion(context, {
            lessonId,
            body,
        })

        revalidatePath("/site/learn", "layout")

        return {
            ok: "Your question has been posted.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to post your question.",
        }
    }
}

/* Discussion replies */

export async function replyToQuestion(
    questionId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(questionId)) {
        return {
            error: "Invalid question.",
        }
    }

    const body = readText(formData, "body")

    if (!body || body.length > 3000) {
        return {
            error: "Reply must contain 1 to 3,000 characters.",
        }
    }

    try {
        await learningService.replyToQuestion(context, {
            questionId,
            body,
        })

        revalidatePath("/site/learn", "layout")

        return {
            ok: "Your reply has been posted.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to post your reply.",
        }
    }
}

/* Remove own discussion posts */

export async function deletePost(
    kind: "question" | "reply",
    id: string
): Promise<ActionResult> {
    const context = await requireStudent()

    if (
        !validId(id) ||
        !["question", "reply"].includes(kind)
    ) {
        return {
            error: "Invalid discussion item.",
        }
    }

    try {
        // The service must enforce post ownership and
        // the academy's discussion deletion policy.

        await learningService.deleteOwnPost(
            context,
            {
                kind,
                id,
            }
        )

        revalidatePath("/site/learn", "layout")

        return {
            ok: kind === "question"
                ? "Question deleted."
                : "Reply deleted.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to remove this post.",
        }
    }
}

/* Certificate generation */

export async function claimCertificate(
    courseId: string
): Promise<
    | {
        code: string
    }
    | {
        error: string
    }
> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    try {
        // The backend must verify course completion,
        // certificate eligibility and existing issuance.

        const result = await learningService.claimCertificate(
            context,
            courseId
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        refreshLearning()

        return {
            code: result.code,
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to issue your certificate.",
        }
    }
}

/* Course enrollment */

export async function joinAction(
    courseId: string
): Promise<{ error: string } | void> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    try {
        const result = await learningService.joinCourse(
            context,
            courseId
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        refreshLearning()

        redirect(
            `/learn/${encodeURIComponent(result.courseSlug)}`
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to enroll in this course.",
        }
    }
}

/* Restricted course access */

export async function askAction(
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    const note = readText(formData, "note")

    if (note.length > 500) {
        return {
            error: "Your message cannot exceed 500 characters.",
        }
    }

    try {
        await learningService.requestAccess(
            context,
            {
                courseId,
                note,
            }
        )

        revalidatePath("/site/courses", "layout")

        return {
            ok: "Your access request has been submitted.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to submit your access request.",
        }
    }
}

/* Course purchase */

export async function buyAction(
    courseId: string
): Promise<{ error: string } | void> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    if (!process.env.STRIPE_SECRET_KEY) {
        return {
            error: "Payments are currently unavailable.",
        }
    }

    try {
        // Resolve amount, currency, course ownership and
        // connected payment account entirely on the server.

        const result = await learningService.createCheckout(
            context,
            courseId
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        const url = new URL(result.url)

        if (
            url.protocol !== "https:" ||
            url.hostname !== "checkout.stripe.com" ||
            url.username ||
            url.password ||
            url.port
        ) {
            return {
                error: "Invalid checkout destination.",
            }
        }

        redirect(url.toString())
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to start checkout.",
        }
    }
}