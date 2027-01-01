"use server"

// Preserve the original server actions if supplied.
// The service layer below represents the backend operations
// described in the handoff and requires their implementation.

import { revalidatePath } from "next/cache"
import { redirect, unstable_rethrow } from "next/navigation"

import { requireAcademy } from "@/lib/auth"
import { academyService } from "@/lib/server/academy-service"

import type { ActionResult } from "@/types/action-result"

type InviteRole = "admin" | "instructor" | "support"

type MemberStatus = "active" | "blocked"

type ImageKind = "logo" | "icon" | "cover" | "about"

type PostKind = "question" | "reply"

const INVITE_ROLES: InviteRole[] = [
    "admin",
    "instructor",
    "support",
]

const IMAGE_KINDS: ImageKind[] = [
    "logo",
    "icon",
    "cover",
    "about",
]

const IMAGE_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp",
])

const MAX_IMAGE_SIZE = 4 * 1024 * 1024

function text(data: FormData, key: string) {
    const value = data.get(key)

    return typeof value === "string" ? value.trim() : ""
}

function checked(data: FormData, key: string) {
    return data.get(key) === "on"
}

function validId(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^[a-zA-Z0-9_-]{1,128}$/.test(value)
    )
}

function validEmail(value: string) {
    return (
        value.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    )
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

function validColor(value: string) {
    return /^#[0-9a-fA-F]{6}$/.test(value)
}

function refreshAcademy(slug: string) {
    revalidatePath(
        `/a/${encodeURIComponent(slug)}`,
        "layout"
    )
}

async function mutation(
    slug: string,
    operation: () => Promise<void>,
    message: string
): Promise<ActionResult> {
    try {
        await operation()

        refreshAcademy(slug)

        return { ok: message }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to complete this action. Please try again.",
        }
    }
}

/* Membership */

export async function updateMember(
    slug: string,
    userId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    if (!validId(userId)) {
        return { error: "Invalid member." }
    }

    const role = text(formData, "role")
    const status = text(formData, "status")

    const management = await academyService.getMemberManagement(
        context,
        userId
    )

    if (!management.canManage) {
        return {
            error: "You cannot modify this membership.",
        }
    }

    if (role && !management.allowedRoles.includes(role)) {
        return {
            error: "You cannot assign this role.",
        }
    }

    if (status && !["active", "blocked"].includes(status)) {
        return {
            error: "Invalid membership status.",
        }
    }

    if (!role && !status) {
        return {
            error: "No membership changes were provided.",
        }
    }

    return mutation(
        slug,
        async () => {
            // Recheck target authority inside the database transaction.
            await academyService.updateMember(context, userId, {
                role: role || undefined,
                status: status
                    ? (status as MemberStatus)
                    : undefined,
            })
        },
        "Membership updated."
    )
}

/* Staff invitations */

export async function inviteStaff(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "staff")

    const email = text(formData, "email").toLowerCase()

    const role = text(formData, "role") as InviteRole

    if (!validEmail(email)) {
        return {
            error: "Enter a valid email address.",
        }
    }

    if (!INVITE_ROLES.includes(role)) {
        return {
            error: "Invalid staff role.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.inviteStaff(context, {
                email,
                role,
            })
        },
        "Staff invitation sent."
    )
}

export async function cancelInvite(
    slug: string,
    inviteId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "staff")

    if (!validId(inviteId)) {
        return {
            error: "Invalid invitation.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.cancelInvite(
                context,
                inviteId
            )
        },
        "Invitation cancelled."
    )
}

/* Student import */

export async function importAction(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    const list = text(formData, "list")
    const courseId = text(formData, "courseId")
    const until = text(formData, "until")

    if (!list || list.length > 256000) {
        return {
            error: "Enter a valid student list.",
        }
    }

    const lines = list
        .split(/\r?\n/)
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean)

    if (lines.length === 0 || lines.length > 1000) {
        return {
            error: "Import between 1 and 1,000 students.",
        }
    }

    const emails = Array.from(new Set(lines))

    if (emails.some((email) => !validEmail(email))) {
        return {
            error: "One or more email addresses are invalid.",
        }
    }

    if (courseId && !validId(courseId)) {
        return {
            error: "Invalid course selection.",
        }
    }

    if (until && (!courseId || !validDate(until))) {
        return {
            error: "Invalid course expiry date.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.importStudents(context, {
                emails,
                courseId: courseId || null,
                until: until || null,
            })
        },
        "Student import completed."
    )
}

/* Course access requests */

export async function answerRequestAction(
    slug: string,
    userId: string,
    courseId: string,
    yes: boolean
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    if (
        !validId(userId) ||
        !validId(courseId) ||
        typeof yes !== "boolean"
    ) {
        return {
            error: "Invalid access request.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.answerAccessRequest(
                context,
                userId,
                courseId,
                yes
            )
        },
        yes ? "Course access approved." : "Access request declined."
    )
}

/* Student deletion */

export async function deleteStudent(
    slug: string,
    userId: string
): Promise<{ error: string } | void> {
    const context = await requireAcademy(slug, "staff")

    if (!validId(userId)) {
        return {
            error: "Invalid student.",
        }
    }

    const management = await academyService.getMemberManagement(
        context,
        userId
    )

    if (!management.canDelete) {
        return {
            error: "You cannot delete this student.",
        }
    }

    try {
        await academyService.deleteStudent(
            context,
            userId
        )

        refreshAcademy(slug)

        redirect(`/a/${encodeURIComponent(slug)}/people`)
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to delete this student.",
        }
    }
}

/* Certificates */

export async function removeCertificateAction(
    slug: string,
    id: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "students")

    if (!validId(id)) {
        return {
            error: "Invalid certificate.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.removeCertificate(context, id)
        },
        "Certificate revoked."
    )
}

/* Discussions */

export async function answerQuestionAction(
    slug: string,
    questionId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "questions")

    const body = text(formData, "body")

    if (!validId(questionId)) {
        return {
            error: "Invalid question.",
        }
    }

    if (!body || body.length > 3000) {
        return {
            error: "Reply must contain 1 to 3,000 characters.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.answerQuestion(
                context,
                questionId,
                body
            )
        },
        "Reply posted."
    )
}

export async function removePostAction(
    slug: string,
    kind: PostKind,
    id: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "questions")

    if (
        !validId(id) ||
        !["question", "reply"].includes(kind)
    ) {
        return {
            error: "Invalid discussion item.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.removePost(context, kind, id)
        },
        kind === "question"
            ? "Question removed."
            : "Reply removed."
    )
}

/* Announcements */

export async function publishNewsAction(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "news")

    const title = text(formData, "title")
    const body = text(formData, "body")
    const courseId = text(formData, "courseId")
    const email = checked(formData, "email")

    if (title.length < 2 || title.length > 120) {
        return {
            error: "Title must contain 2 to 120 characters.",
        }
    }

    if (!body || body.length > 5000) {
        return {
            error: "Announcement must contain 1 to 5,000 characters.",
        }
    }

    if (courseId && !validId(courseId)) {
        return {
            error: "Invalid course selection.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.publishNews(context, {
                title,
                body,
                courseId: courseId || null,
                email,
            })
        },
        "Announcement published."
    )
}

export async function removeNewsAction(
    slug: string,
    id: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "news")

    if (!validId(id)) {
        return {
            error: "Invalid announcement.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.removeNews(context, id)
        },
        "Announcement removed."
    )
}

/* Branding */

export async function saveBranding(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "branding")

    const primaryColor = text(formData, "primaryColor")
    const shellColor = text(formData, "shellColor")
    const font = text(formData, "font")
    const corners = text(formData, "corners")

    if (!validColor(primaryColor) || !validColor(shellColor)) {
        return {
            error: "Enter valid six-digit hexadecimal colours.",
        }
    }

    if (
        !["geist", "figtree", "grotesk", "nunito", "serif"].includes(
            font
        )
    ) {
        return {
            error: "Unsupported font.",
        }
    }

    if (!["square", "soft", "round"].includes(corners)) {
        return {
            error: "Invalid corner style.",
        }
    }

    const requiredFields = [
        "tagline",
        "heroTitle",
        "heroBody",
        "aboutTitle",
        "aboutBody",
        "loginMessage",
        "footerText",
        "supportEmail",
        "emailSenderName",
    ]

    if (
        requiredFields.some(
            (field) => typeof formData.get(field) !== "string"
        )
    ) {
        return {
            error: "Some branding fields are missing.",
        }
    }

    const supportEmail = text(formData, "supportEmail")

    if (supportEmail && !validEmail(supportEmail)) {
        return {
            error: "Invalid support email address.",
        }
    }

    const questions = formData.getAll("faqQuestion")
    const answers = formData.getAll("faqAnswer")

    if (
        questions.length !== answers.length ||
        questions.length > 8
    ) {
        return {
            error: "You can add up to eight FAQ entries.",
        }
    }

    const faq: {
        question: string
        answer: string
    }[] = []

    for (let index = 0; index < questions.length; index++) {
        const question = questions[index]
        const answer = answers[index]

        if (
            typeof question !== "string" ||
            typeof answer !== "string"
        ) {
            return {
                error: "Invalid FAQ content.",
            }
        }

        if (!question.trim() && !answer.trim()) {
            continue
        }

        if (!question.trim() || !answer.trim()) {
            return {
                error: "Every FAQ requires a question and an answer.",
            }
        }

        faq.push({
            question: question.trim(),
            answer: answer.trim(),
        })
    }

    return mutation(
        slug,
        async () => {
            await academyService.saveBranding(context, {
                primaryColor,
                shellColor,
                font,
                corners,

                tagline: text(formData, "tagline"),
                heroTitle: text(formData, "heroTitle"),
                heroBody: text(formData, "heroBody"),

                aboutTitle: text(formData, "aboutTitle"),
                aboutBody: text(formData, "aboutBody"),

                loginMessage: text(formData, "loginMessage"),
                footerText: text(formData, "footerText"),

                supportEmail,
                emailSenderName: text(formData, "emailSenderName"),

                showPlatformCredit: checked(
                    formData,
                    "showPlatformCredit"
                ),

                faq,
            })
        },
        "Branding updated."
    )
}

export async function uploadImage(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "branding")

    const kind = text(formData, "kind") as ImageKind
    const file = formData.get("file")

    if (!IMAGE_KINDS.includes(kind)) {
        return {
            error: "Invalid image type.",
        }
    }

    if (!(file instanceof File) || file.size === 0) {
        return {
            error: "Choose a valid image.",
        }
    }

    if (!IMAGE_TYPES.has(file.type)) {
        return {
            error: "Only PNG, JPG and WebP images are supported.",
        }
    }

    if (file.size >= MAX_IMAGE_SIZE) {
        return {
            error: "Image must be under 4 MB.",
        }
    }

    return mutation(
        slug,
        async () => {
            // Decode and validate image contents inside the service.
            await academyService.uploadImage(context, kind, file)
        },
        "Image uploaded."
    )
}

export async function removeImage(
    slug: string,
    kind: ImageKind
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "branding")

    if (!IMAGE_KINDS.includes(kind)) {
        return {
            error: "Invalid image type.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.removeImage(context, kind)
        },
        "Image removed."
    )
}

/* General settings */

export async function saveSettings(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "settings")

    const name = text(formData, "name")
    const signupsOpen = checked(formData, "signupsOpen")

    if (name.length < 2 || name.length > 80) {
        return {
            error: "Academy name must contain 2 to 80 characters.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.saveSettings(context, {
                name,
                signupsOpen,
            })
        },
        "Academy settings updated."
    )
}

/* Legal documents */

export async function saveLegalAction(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "settings")

    const terms = formData.get("terms")
    const privacy = formData.get("privacy")
    const startName = formData.get("startName")
    const startContact = formData.get("startContact")

    if (
        typeof terms !== "string" ||
        typeof privacy !== "string" ||
        typeof startName !== "string" ||
        typeof startContact !== "string"
    ) {
        return {
            error: "Required legal document fields are missing.",
        }
    }

    if (terms.length > 40000 || privacy.length > 40000) {
        return {
            error: "Each legal document is limited to 40,000 characters.",
        }
    }

    return mutation(
        slug,
        async () => {
            // Hidden fields are untrusted. Compare their values with
            // server-side state before applying template changes.
            await academyService.saveLegal(context, {
                terms,
                privacy,
                startName,
                startContact,
            })
        },
        "Legal documents updated."
    )
}

/* Custom domains */

export async function addDomain(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    if (process.env.SITE_HOST) {
        return {
            error: "Custom domains are unavailable for this installation.",
        }
    }

    const hostname = text(formData, "hostname").toLowerCase()

    const hostnamePattern =
        /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/

    if (
        hostname.length > 253 ||
        !hostnamePattern.test(hostname)
    ) {
        return {
            error: "Enter a valid domain name.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.addDomain(context, hostname)
        },
        "Domain added. Complete DNS verification."
    )
}

export async function verifyDomain(
    slug: string,
    domainId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    if (process.env.SITE_HOST || !validId(domainId)) {
        return {
            error: "Domain verification is unavailable.",
        }
    }

    try {
        const verified = await academyService.verifyDomain(
            context,
            domainId
        )

        refreshAcademy(slug)

        if (!verified) {
            return {
                error: "DNS verification is still pending.",
            }
        }

        return {
            ok: "Domain verified successfully.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to verify this domain.",
        }
    }
}

export async function removeDomain(
    slug: string,
    domainId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    if (process.env.SITE_HOST || !validId(domainId)) {
        return {
            error: "Invalid domain.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.removeDomain(context, domainId)
        },
        "Domain removed."
    )
}

/* Email sender */

export async function addSenderAction(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    const address = text(formData, "address").toLowerCase()

    if (!validEmail(address)) {
        return {
            error: "Enter a valid sender email address.",
        }
    }

    return mutation(
        slug,
        async () => {
            await academyService.addSender(context, address)
        },
        "Sender added. Complete email verification."
    )
}

export async function checkSenderAction(
    slug: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    try {
        const verified = await academyService.checkSender(context)

        refreshAcademy(slug)

        if (!verified) {
            return {
                error: "Sender verification is still pending.",
            }
        }

        return {
            ok: "Email sender verified.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to check sender verification.",
        }
    }
}

export async function removeSenderAction(
    slug: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "domains")

    return mutation(
        slug,
        async () => {
            await academyService.removeSender(context)
        },
        "Email sender removed."
    )
}